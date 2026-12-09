"use strict";

const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { createServer, request } = require("node:http");
const { mkdtempSync, rmSync } = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, before, test } = require("node:test");

const projectRoot = __dirname;
const serverPath = path.join(projectRoot, "server.js");
let child;
let baseUrl;
let dataDirectory;

function requestPage(pathname, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(pathname, baseUrl);
    const req = request(
      url,
      { method: options.method || "GET", headers: options.headers || {} },
      (response) => {
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () => {
          resolve({
            statusCode: response.statusCode,
            headers: response.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

before(async () => {
  const portProbe = createServer();
  await new Promise((resolve, reject) => {
    portProbe.once("error", reject);
    portProbe.listen(0, "127.0.0.1", resolve);
  });
  const address = portProbe.address();
  await new Promise((resolve, reject) => {
    portProbe.close((error) => (error ? reject(error) : resolve()));
  });

  dataDirectory = mkdtempSync(path.join(os.tmpdir(), "ahonta-server-test-"));
  baseUrl = `http://127.0.0.1:${address.port}`;
  child = spawn(process.execPath, [serverPath], {
    env: {
      ...process.env,
      PORT: String(address.port),
      AHONTA_DATA_DIR: dataDirectory,
      NODE_ENV: "test",
    },
    stdio: "ignore",
  });

  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Website server exited with code ${child.exitCode}`);
    }
    try {
      const response = await requestPage("/");
      if (response.statusCode === 200) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }
  throw new Error("Website server did not start in time");
});

after(async () => {
  if (child && child.exitCode === null) {
    child.kill();
    await new Promise((resolve) => child.once("exit", resolve));
  }
  if (dataDirectory) {
    rmSync(dataDirectory, { recursive: true, force: true });
  }
});

test("serves public assets without exposing server files", async () => {
  const css = await requestPage("/assets/style.css");
  assert.equal(css.statusCode, 200);
  assert.match(css.headers["content-type"], /^text\/css/);

  const source = await requestPage("/server.js");
  const traversal = await requestPage("/assets/%2e%2e/server.js");
  assert.equal(source.statusCode, 404);
  assert.equal(traversal.statusCode, 404);
});

test("counts unique visitors and returns the expected API shape", async () => {
  const first = await requestPage("/api/visitors");
  const firstCounts = JSON.parse(first.body);
  const cookie = first.headers["set-cookie"][0].split(";")[0];

  assert.deepEqual(Object.keys(firstCounts).sort(), ["activeVisitors", "totalVisitors"]);
  assert.equal(firstCounts.totalVisitors, 1);
  assert.equal(firstCounts.activeVisitors, 1);
  assert.match(cookie, /^ahonta_visitor=[0-9a-f]{32}$/);

  const returning = await requestPage("/api/visitors", {
    headers: { Cookie: cookie },
  });
  const returningCounts = JSON.parse(returning.body);
  assert.equal(returningCounts.totalVisitors, 1);
  assert.equal(returningCounts.activeVisitors, 1);

  const otherVisitor = await requestPage("/api/visitors");
  assert.equal(JSON.parse(otherVisitor.body).totalVisitors, 2);
});

test("rejects unsupported visitor API methods", async () => {
  const response = await requestPage("/api/visitors", { method: "POST" });
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.allow, "GET");
});
