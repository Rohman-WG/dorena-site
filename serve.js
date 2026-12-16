// Server lokal DORENA (hanya butuh Node.js). Jalankan: node serve.js [port]
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = +process.argv[2] || 3000;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const f = path.join(__dirname, path.normalize(p));
  if (!f.startsWith(__dirname)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end("Tidak ditemukan"); }
    res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(d);
  });
}).listen(PORT, "127.0.0.1", () => console.log(`DORENA berjalan di http://localhost:${PORT} (Ctrl+C untuk berhenti)`));
