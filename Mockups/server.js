const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const mime = { '.html': 'text/html', '.js': 'text/javascript; charset=utf-8' };

http
  .createServer((req, res) => {
    if (req.method !== 'GET') {
      res.writeHead(405).end();
      return;
    }
    let file = req.url === '/' ? 'index.html' : req.url.slice(1);
    if (file.includes('..') || path.isAbsolute(file)) {
      res.writeHead(403).end();
      return;
    }
    const full = path.join(__dirname, file);
    fs.readFile(full, (err, data) => {
      if (err) {
        res.writeHead(404).end('404');
        return;
      }
      const type = mime[path.extname(full)] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type }).end(data);
    });
  })
  .listen(PORT, () => {
    console.log(`Abre http://localhost:${PORT}`);
  });
