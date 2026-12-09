"use strict";

const { randomUUID } = require("node:crypto");
const { createReadStream, existsSync, mkdirSync, statSync } = require("node:fs");
const { createServer } = require("node:http");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const root = __dirname;
const port = Number.parseInt(process.env.PORT || "8080", 10);
const dataDirectory =
  process.env.AHONTA_DATA_DIR ||
  process.env.RAILWAY_VOLUME_MOUNT_PATH ||
  path.join(root, "data");

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

mkdirSync(dataDirectory, { recursive: true });
const database = new DatabaseSync(path.join(dataDirectory, "visitors.sqlite3"));
database.exec(`
  CREATE TABLE IF NOT EXISTS visitors (
    visitor_id TEXT PRIMARY KEY,
    first_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS active_visitors (
    visitor_id TEXT PRIMARY KEY,
    last_seen_at INTEGER NOT NULL
  );
`);

const registerVisitor = database.prepare(
  "INSERT OR IGNORE INTO visitors (visitor_id) VALUES (?)"
);
const touchActiveVisitor = database.prepare(
  "INSERT OR REPLACE INTO active_visitors (visitor_id, last_seen_at) VALUES (?, ?)"
);
const removeInactiveVisitors = database.prepare(
  "DELETE FROM active_visitors WHERE last_seen_at < ?"
);
const countVisitors = database.prepare("SELECT COUNT(*) AS count FROM visitors");
const countActiveVisitors = database.prepare(
  "SELECT COUNT(*) AS count FROM active_visitors WHERE last_seen_at >= ?"
);
function recordVisit(visitorId, now) {
  registerVisitor.run(visitorId);
  touchActiveVisitor.run(visitorId, now);
  removeInactiveVisitors.run(now - 90);
  return {
    totalVisitors: countVisitors.get().count,
    activeVisitors: countActiveVisitors.get(now - 90).count,
  };
}

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".mp4", "video/mp4"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
]);

function sendText(response, statusCode, message) {
  response.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": Buffer.byteLength(message),
    "X-Content-Type-Options": "nosniff",
  });
  response.end(message);
}

function handleVisitors(request, response) {
  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET", "Content-Length": "0" });
    response.end();
    return;
  }

  const cookies = request.headers.cookie || "";
  const match = cookies.match(/(?:^|;\s*)ahonta_visitor=([0-9a-f]{32})(?:;|$)/i);
  const isNewVisitor = !match;
  const visitorId = match ? match[1].toLowerCase() : randomUUID().replace(/-/g, "");
  const now = Math.floor(Date.now() / 1000);

  try {
    const result = recordVisit(visitorId, now);
    const headers = {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    };
    if (isNewVisitor) {
      const forwardedProto = (request.headers["x-forwarded-proto"] || "")
        .split(",")[0]
        .trim();
      const secure = forwardedProto === "https" || process.env.NODE_ENV === "production";
      headers["Set-Cookie"] =
        "ahonta_visitor=" +
        visitorId +
        "; Path=/; Max-Age=315360000; HttpOnly; SameSite=Lax" +
        (secure ? "; Secure" : "");
    }
    const body = JSON.stringify(result);
    headers["Content-Length"] = Buffer.byteLength(body);
    response.writeHead(200, headers);
    response.end(body);
  } catch (error) {
    console.error("Could not update visitor counts:", error);
    sendText(response, 500, "Visitor count unavailable");
  }
}

function serveFile(request, response, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD", "Content-Length": "0" });
    response.end();
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    sendText(response, 400, "Invalid path");
    return;
  }

  const relativePath = decodedPath.replace(/^\/+/, "") || "index.html";
  const filePath = path.resolve(root, relativePath);
  const resolvedRelativePath = path.relative(root, filePath);
  const isPublicFile =
    resolvedRelativePath === "index.html" ||
    resolvedRelativePath.startsWith("assets" + path.sep);
  if (
    !isPublicFile ||
    (filePath !== root && !filePath.startsWith(root + path.sep))
  ) {
    sendText(response, 404, "Not found");
    return;
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    sendText(response, 404, "Not found");
    return;
  }

  const headers = {
    "Cache-Control": "public, max-age=300",
    "Content-Length": statSync(filePath).size,
    "Content-Type": contentTypes.get(path.extname(filePath).toLowerCase()) ||
      "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  };
  response.writeHead(200, headers);
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(filePath)
    .on("error", (error) => {
      console.error("Could not stream static file:", error);
      if (!response.headersSent) {
        sendText(response, 500, "Could not read file");
      } else {
        response.destroy(error);
      }
    })
    .pipe(response);
}

const server = createServer((request, response) => {
  const pathname = new URL(request.url || "/", "http://localhost").pathname;
  if (pathname === "/api/visitors") {
    handleVisitors(request, response);
    return;
  }
  serveFile(request, response, pathname);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`AHON TA! website listening on port ${port}`);
});

function shutdown() {
  server.close((error) => {
    if (error) {
      console.error("Could not close the HTTP server cleanly:", error);
      process.exitCode = 1;
    }
    database.close();
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
