const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function resolveFile(pathname) {
  if (pathname === "/assets/bg-princess.jpg") {
    pathname = "/in-vitely-com/assets/bg-princess-BircISX8.jpg";
  } else if (pathname.startsWith("/assets/") || pathname.startsWith("/themes/")) {
    pathname = "/in-vitely-com" + pathname;
  }

  const file = path.resolve(root, "." + pathname);
  const relative = path.relative(root, file);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  return file;
}

function sendHtml(response, content) {
  const html = content
    .toString("utf8")
    .replace(
      /<script\b(?=[^>]*\bsrc="(?:analytics-tiktok-com|www-googletagmanager-com|connect-facebook-net|static-cloudflareinsights-com)\/[^"]*")[^>]*>\s*<\/script>/gi,
      "",
    );
  response.writeHead(200, { "Content-Type": mimeTypes[".html"] });
  response.end(html);
}

http.createServer((request, response) => {
  let pathname;
  let encodedPathname;
  try {
    encodedPathname = new URL(request.url, "http://localhost").pathname;
    pathname = decodeURIComponent(encodedPathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  if (pathname === "/index.html") {
    response.writeHead(302, { Location: "/" }).end();
    return;
  }

  if (pathname.startsWith("/cdn-cgi/")) {
    response.writeHead(204).end();
    return;
  }

  if (pathname === "/" || pathname.endsWith("/")) pathname += "index.html";
  if (encodedPathname === "/" || encodedPathname.endsWith("/")) encodedPathname += "index.html";
  let file = resolveFile(encodedPathname);
  if (!file || !fs.existsSync(file)) file = resolveFile(pathname);

  if (!file) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(file, (error, content) => {
    if (error && (request.headers.accept || "").includes("text/html")) {
      file = path.join(root, "index.html");
      fs.readFile(file, (fallbackError, fallbackContent) => {
        if (fallbackError) {
          response.writeHead(500).end("Could not read index.html");
          return;
        }
        sendHtml(response, fallbackContent);
      });
      return;
    }

    if (error) {
      response.writeHead(404).end("Not found");
      return;
    }

    const type = pathname.endsWith("/css2")
      ? mimeTypes[".css"]
      : pathname.endsWith("/gtag/js")
        ? mimeTypes[".js"]
        : mimeTypes[path.extname(file)] || "application/octet-stream";
    if (type === mimeTypes[".html"]) {
      sendHtml(response, content);
      return;
    }
    response.writeHead(200, { "Content-Type": type });
    response.end(content);
  });
}).listen(4173, "127.0.0.1", () => {
  console.log("Local site: http://127.0.0.1:4173");
});
