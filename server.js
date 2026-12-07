const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = path.resolve(__dirname);

const MIME_TYPES = {
    ".html": "text/html; charset=UTF-8",
    ".css": "text/css; charset=UTF-8",
    ".js": "application/javascript; charset=UTF-8",
    ".json": "application/json; charset=UTF-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=UTF-8"
};

const server = http.createServer(function (req, res) {
    const rawUrl = (req.url || "/").split("?")[0];
    let safePath = decodeURIComponent(rawUrl);
    if (safePath === "/") {
        safePath = "/index.html";
    }

    const targetPath = path.resolve(ROOT_DIR, "." + safePath);
    if (!targetPath.startsWith(ROOT_DIR)) {
        res.writeHead(403, { "Content-Type": "text/plain" });
        res.end("Forbidden");
        return;
    }

    fs.stat(targetPath, function (statErr, stats) {
        if (statErr || !stats.isFile()) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Not Found");
            return;
        }

        const ext = path.extname(targetPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || "application/octet-stream";

        fs.readFile(targetPath, function (readErr, data) {
            if (readErr) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Internal Server Error");
                return;
            }
            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
        });
    });
});

server.listen(PORT, "0.0.0.0", function () {
    console.log("Static server listening on http://0.0.0.0:" + PORT);
});
