/**
 * Minimal zero-dependency static server for local preview of the
 * Waincetel LLC / ChartDesk Studio marketing site.
 *
 * Serves the project folder and resolves clean URLs:
 *   /pricing  ->  /pricing/index.html
 *   /contact  ->  /contact/index.html
 *
 * Run with:  node server.js   (then open http://localhost:4173)
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const PORT = process.env.PORT || 4173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
};

function send(res, status, body, type) {
  res.writeHead(status, { "Content-Type": type || "text/plain; charset=utf-8" });
  res.end(body);
}

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    urlPath = path.posix.normalize(urlPath);
    if (urlPath.indexOf("..") !== -1) return send(res, 400, "Bad request");

    let filePath = path.join(ROOT, urlPath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    if (!fs.existsSync(filePath) && !path.extname(filePath)) {
      const asHtml = filePath + ".html";
      const asIndex = path.join(filePath, "index.html");
      if (fs.existsSync(asHtml)) filePath = asHtml;
      else if (fs.existsSync(asIndex)) filePath = asIndex;
    }

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return send(res, 404, "404 — Not Found", "text/plain; charset=utf-8");
    }

    const ext = path.extname(filePath).toLowerCase();
    const data = fs.readFileSync(filePath);
    res.writeHead(200, {
      "Content-Type": TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    res.end(data);
  } catch (error) {
    send(res, 500, "Server error");
  }
});

server.listen(PORT, () => {
  console.log("ChartDesk Studio site running at http://localhost:" + PORT);
});
