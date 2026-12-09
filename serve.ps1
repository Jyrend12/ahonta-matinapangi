$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$port = 8080
if ($env:AHONTA_PORT) {
    $requestedPort = 0
    if (-not [int]::TryParse($env:AHONTA_PORT, [ref]$requestedPort) -or $requestedPort -lt 1 -or $requestedPort -gt 65535) {
        throw "AHONTA_PORT must be a valid TCP port."
    }
    $port = $requestedPort
}
$databasePath = if ($env:AHONTA_VISITOR_DB) {
    [IO.Path]::GetFullPath($env:AHONTA_VISITOR_DB)
}
elseif ($env:LOCALAPPDATA) {
    Join-Path $env:LOCALAPPDATA "Ahon Ta\visitors.sqlite3"
}
else {
    Join-Path $HOME ".ahonta\visitors.sqlite3"
}
$databaseDirectory = Split-Path -Parent $databasePath
New-Item -ItemType Directory -Path $databaseDirectory -Force | Out-Null

Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Text;

public static class VisitorCounterStore
{
    [DllImport("winsqlite3.dll", CharSet = CharSet.Unicode)]
    private static extern int sqlite3_open16(string filename, out IntPtr database);

    [DllImport("winsqlite3.dll", EntryPoint = "sqlite3_exec")]
    private static extern int sqlite3_exec(IntPtr database, byte[] sql, IntPtr callback, IntPtr argument, out IntPtr error);

    [DllImport("winsqlite3.dll")]
    private static extern int sqlite3_prepare_v2(IntPtr database, byte[] sql, int length, out IntPtr statement, IntPtr tail);

    [DllImport("winsqlite3.dll")]
    private static extern int sqlite3_step(IntPtr statement);

    [DllImport("winsqlite3.dll")]
    private static extern long sqlite3_column_int64(IntPtr statement, int column);

    [DllImport("winsqlite3.dll")]
    private static extern int sqlite3_finalize(IntPtr statement);

    [DllImport("winsqlite3.dll", CharSet = CharSet.Unicode)]
    private static extern IntPtr sqlite3_errmsg16(IntPtr database);

    [DllImport("winsqlite3.dll")]
    private static extern void sqlite3_free(IntPtr memory);

    [DllImport("winsqlite3.dll")]
    private static extern int sqlite3_close(IntPtr database);

    private static byte[] EncodeSql(string sql)
    {
        return Encoding.UTF8.GetBytes(sql + "\0");
    }

    private static IntPtr Open(string path)
    {
        IntPtr database;
        int result = sqlite3_open16(path, out database);
        if (result != 0)
        {
            string message = database == IntPtr.Zero ? "could not open database" : Marshal.PtrToStringUni(sqlite3_errmsg16(database));
            if (database != IntPtr.Zero) sqlite3_close(database);
            throw new InvalidOperationException("SQLite open failed: " + message);
        }
        return database;
    }

    private static void Execute(IntPtr database, string sql)
    {
        IntPtr error;
        int result = sqlite3_exec(database, EncodeSql(sql), IntPtr.Zero, IntPtr.Zero, out error);
        if (result != 0)
        {
            string message = Marshal.PtrToStringUni(sqlite3_errmsg16(database));
            if (error != IntPtr.Zero) sqlite3_free(error);
            throw new InvalidOperationException("SQLite command failed: " + message);
        }
    }

    public static void Initialize(string path)
    {
        IntPtr database = Open(path);
        try
        {
            Execute(database, "CREATE TABLE IF NOT EXISTS visitors (visitor_id TEXT PRIMARY KEY, first_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)");
            Execute(database, "CREATE TABLE IF NOT EXISTS active_visitors (visitor_id TEXT PRIMARY KEY, last_seen_at INTEGER NOT NULL)");
        }
        finally
        {
            sqlite3_close(database);
        }
    }

    private static long QueryInteger(IntPtr database, string sqlText)
    {
        byte[] sql = EncodeSql(sqlText);
        IntPtr statement;
        int result = sqlite3_prepare_v2(database, sql, sql.Length - 1, out statement, IntPtr.Zero);
        if (result != 0)
        {
            throw new InvalidOperationException("SQLite query preparation failed: " + Marshal.PtrToStringUni(sqlite3_errmsg16(database)));
        }
        try
        {
            result = sqlite3_step(statement);
            if (result != 100)
            {
                throw new InvalidOperationException("SQLite count query failed: " + Marshal.PtrToStringUni(sqlite3_errmsg16(database)));
            }
            return sqlite3_column_int64(statement, 0);
        }
        finally
        {
            sqlite3_finalize(statement);
        }
    }

    public static long RegisterVisit(string path, string visitorId)
    {
        IntPtr database = Open(path);
        try
        {
            Execute(database, "INSERT OR IGNORE INTO visitors (visitor_id) VALUES ('" + visitorId + "')");
            return QueryInteger(database, "SELECT COUNT(*) FROM visitors");
        }
        finally
        {
            sqlite3_close(database);
        }
    }

    public static long RegisterActiveVisitor(string path, string visitorId)
    {
        IntPtr database = Open(path);
        try
        {
            Execute(database, "INSERT OR REPLACE INTO active_visitors (visitor_id, last_seen_at) VALUES ('" + visitorId + "', CAST(strftime('%s','now') AS INTEGER))");
            Execute(database, "DELETE FROM active_visitors WHERE last_seen_at < CAST(strftime('%s','now') AS INTEGER) - 90");
            return QueryInteger(database, "SELECT COUNT(*) FROM active_visitors WHERE last_seen_at >= CAST(strftime('%s','now') AS INTEGER) - 90");
        }
        finally
        {
            sqlite3_close(database);
        }
    }
}
'@

[VisitorCounterStore]::Initialize($databasePath)
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://127.0.0.1:$port/")
$listener.Start()
Write-Output "Serving HTTP on 127.0.0.1 port $port"
$contentTypes = @{
    ".css" = "text/css; charset=utf-8"
    ".html" = "text/html; charset=utf-8"
    ".jpg" = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".js" = "text/javascript; charset=utf-8"
    ".mp4" = "video/mp4"
    ".pdf" = "application/pdf"
    ".png" = "image/png"
    ".svg" = "image/svg+xml"
}
try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $response = $context.Response
        $responseAborted = $false
        try {
            $streamFilePath = $null
            $streamOffset = [long]0
            $streamLength = [long]0
            if ($context.Request.Url.AbsolutePath -eq "/api/visitors") {
                if ($context.Request.HttpMethod -ne "GET") {
                    $response.StatusCode = 405
                    $response.Headers.Add("Allow", "GET")
                    $body = [Text.Encoding]::UTF8.GetBytes("Method not allowed")
                    $response.ContentType = "text/plain; charset=utf-8"
                }
                else {
                    $cookieHeader = $context.Request.Headers["Cookie"]
                    if ($null -eq $cookieHeader) {
                        $cookieHeader = ""
                    }
                    $visitorMatch = [regex]::Match($cookieHeader, "(?:^|;\s*)ahonta_visitor=([0-9a-f]{32})(?:;|$)", [Text.RegularExpressions.RegexOptions]::IgnoreCase)
                    $isNewVisitor = -not $visitorMatch.Success
                    if ($isNewVisitor) {
                        $visitorId = [guid]::NewGuid().ToString("N")
                    }
                    else {
                        $visitorId = $visitorMatch.Groups[1].Value.ToLowerInvariant()
                    }
                    $totalVisitors = [VisitorCounterStore]::RegisterVisit($databasePath, $visitorId)
                    $activeVisitors = [VisitorCounterStore]::RegisterActiveVisitor($databasePath, $visitorId)
                    if ($isNewVisitor) {
                        $response.Headers.Add("Set-Cookie", "ahonta_visitor=$visitorId; Path=/; Max-Age=315360000; HttpOnly; SameSite=Lax")
                    }
                    $response.Headers.Add("Cache-Control", "no-store")
                    $body = [Text.Encoding]::UTF8.GetBytes((@{ totalVisitors = $totalVisitors; activeVisitors = $activeVisitors } | ConvertTo-Json -Compress))
                    $response.ContentType = "application/json; charset=utf-8"
                }
            }
            else {
                $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
                if ([string]::IsNullOrWhiteSpace($relativePath)) {
                    $relativePath = "index.html"
                }
                $filePath = [IO.Path]::GetFullPath((Join-Path $root $relativePath))
                $rootPrefix = $root.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
                if (-not $filePath.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase) -or -not [IO.File]::Exists($filePath)) {
                    $response.StatusCode = 404
                    $body = [Text.Encoding]::UTF8.GetBytes("Not found")
                    $response.ContentType = "text/plain; charset=utf-8"
                }
                else {
                    $extension = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
                    $response.ContentType = $contentTypes[$extension]
                    if (-not $response.ContentType) {
                        $response.ContentType = "application/octet-stream"
                    }
                    if ($extension -eq ".mp4") {
                        $fileLength = [long](Get-Item -LiteralPath $filePath).Length
                        $streamEnd = $fileLength - 1
                        $rangeHeader = $context.Request.Headers["Range"]
                        $rangeIsValid = $true
                        if ($rangeHeader) {
                            $rangeMatch = [regex]::Match($rangeHeader, "^bytes=(\d*)-(\d*)$", [Text.RegularExpressions.RegexOptions]::IgnoreCase)
                            if (-not $rangeMatch.Success -or ($rangeMatch.Groups[1].Value -eq "" -and $rangeMatch.Groups[2].Value -eq "")) {
                                $rangeIsValid = $false
                            }
                            else {
                                $startText = $rangeMatch.Groups[1].Value
                                $endText = $rangeMatch.Groups[2].Value
                                if ($startText -eq "") {
                                    $suffixLength = [long]0
                                    if (-not [long]::TryParse($endText, [ref]$suffixLength) -or $suffixLength -le 0 -or $fileLength -eq 0) {
                                        $rangeIsValid = $false
                                    }
                                    else {
                                        $streamOffset = [Math]::Max([long]0, $fileLength - $suffixLength)
                                    }
                                }
                                else {
                                    if (-not [long]::TryParse($startText, [ref]$streamOffset)) {
                                        $rangeIsValid = $false
                                    }
                                    if ($endText -ne "") {
                                        $requestedEnd = [long]0
                                        if (-not [long]::TryParse($endText, [ref]$requestedEnd)) {
                                            $rangeIsValid = $false
                                        }
                                        else {
                                            $streamEnd = [Math]::Min($requestedEnd, $fileLength - 1)
                                        }
                                    }
                                }
                            }
                            if ($streamOffset -lt 0 -or $streamOffset -ge $fileLength -or $streamEnd -lt $streamOffset) {
                                $rangeIsValid = $false
                            }
                        }

                        $response.Headers.Add("Accept-Ranges", "bytes")
                        if (-not $rangeIsValid) {
                            $response.StatusCode = 416
                            $response.Headers.Add("Content-Range", "bytes */$fileLength")
                            $body = [Text.Encoding]::UTF8.GetBytes("Requested range is not satisfiable")
                        }
                        else {
                            if ($rangeHeader) {
                                $response.StatusCode = 206
                                $response.Headers.Add("Content-Range", "bytes $streamOffset-$streamEnd/$fileLength")
                            }
                            $streamFilePath = $filePath
                            $streamLength = $streamEnd - $streamOffset + 1
                            $body = [byte[]]::Empty
                        }
                    }
                    else {
                        $body = [IO.File]::ReadAllBytes($filePath)
                    }
                }
            }
            if ($null -ne $streamFilePath) {
                $response.ContentLength64 = $streamLength
                if ($context.Request.HttpMethod -ne "HEAD") {
                    $mediaStream = [IO.File]::OpenRead($streamFilePath)
                    try {
                        [void]$mediaStream.Seek($streamOffset, [IO.SeekOrigin]::Begin)
                        $buffer = New-Object byte[] 65536
                        $remaining = $streamLength
                        while ($remaining -gt 0) {
                            $readLength = [int][Math]::Min([long]$buffer.Length, $remaining)
                            $bytesRead = $mediaStream.Read($buffer, 0, $readLength)
                            if ($bytesRead -le 0) {
                                throw [IO.EndOfStreamException]::new("The film file ended before the requested range was read.")
                            }
                            try {
                                $response.OutputStream.Write($buffer, 0, $bytesRead)
                            }
                            catch [System.Management.Automation.MethodInvocationException] {
                                Write-Warning "Film transfer ended before the requested range was sent: $($_.Exception.InnerException.Message)"
                                $responseAborted = $true
                                $response.Abort()
                                break
                            }
                            $remaining -= $bytesRead
                        }
                    }
                    finally {
                        $mediaStream.Dispose()
                    }
                }
            }
            elseif ($context.Request.HttpMethod -eq "HEAD") {
                $response.ContentLength64 = 0
            }
            else {
                $response.ContentLength64 = $body.Length
                $response.OutputStream.Write($body, 0, $body.Length)
            }
        }
        catch {
            Write-Error "Request failed: $_"
            $response.StatusCode = 500
            $body = [Text.Encoding]::UTF8.GetBytes("Internal server error")
            $response.ContentType = "text/plain; charset=utf-8"
            if ($context.Request.HttpMethod -eq "HEAD") {
                $response.ContentLength64 = 0
            }
            else {
                $response.ContentLength64 = $body.Length
                $response.OutputStream.Write($body, 0, $body.Length)
            }
        }
        finally {
            if (-not $responseAborted) {
                $response.Close()
            }
        }
    }
}
finally {
    $listener.Stop()
    $listener.Close()
}
