const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const allowed = new Set(["index.html","style.css","app.js","theme.js","apps.json"]);
http.createServer((req,res) => {
  const name = new URL(req.url, "http://localhost").pathname.slice(1) || "index.html";
  if (!allowed.has(name)) { res.writeHead(404); res.end("Not found"); return; }
  const type = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8"}[path.extname(name)];
  res.writeHead(200, {"Content-Type":type,"Cache-Control":"no-store"});
  fs.createReadStream(path.join(root,name)).pipe(res);
}).listen(4173,"127.0.0.1",() => console.log("http://localhost:4173/"));
