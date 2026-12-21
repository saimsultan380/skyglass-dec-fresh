// Local preview for the bundled static website. No packages required.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'dist');
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml',
  '.ttf':'font/ttf', '.webp':'image/webp', '.png':'image/png', '.txt':'text/plain; charset=utf-8'
};
function serve(req,res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {Allow:'GET, HEAD'}).end();
    return;
  }
  const route = req.url.split('?')[0];
  const name = route === '/' ? 'index.html' : route.slice(1);
  const type = types[path.extname(name)];
  if (!type || !/^\/[A-Za-z0-9_.-]*$/.test(route)) {
    res.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(root,name),(err,data)=>{
    if (err) return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type':type, 'Content-Length':data.length,
      'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD' ? undefined : data);
  });
}
if (require.main === module) {
  const server = http.createServer(serve);
  let port = Number(process.argv[2] || 4173);
  const start = () => server.listen(port,'127.0.0.1');
  server.on('error', err => {
    if(err.code==='EADDRINUSE' && !process.argv[2] && port < 4183){port++;start();return}
    console.error(err.message); process.exitCode=1;
  });
  server.on('listening', () => console.log('Sky Glass IPTV  http://127.0.0.1:'+server.address().port+'/'));
  start();
}
module.exports = serve;
