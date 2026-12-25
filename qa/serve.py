"""Loopback-only test server. Serve the release by default and browser QA fixtures only with --test."""
import sys,threading,urllib.request
from urllib.parse import urlsplit
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
import mimetypes
root=Path(__file__).resolve().parents[1]
dist=root/'dist'
files={'/'+p.name:p for p in dist.iterdir() if p.name!='_headers' and p.is_file()}
files['/']=dist/'index.html'
headers=dict(s.strip().split(': ',1) for s in (dist/'_headers').read_text().splitlines() if s.startswith('  '))
test='--test' in sys.argv
if test:
 for name in ('check.html','check.js','mobile-test.html'):files['/'+name]=root/'qa'/name
class Handler(BaseHTTPRequestHandler):
 def do_HEAD(self):self.do_GET(False)
 def do_GET(self,body=True):
  p=files.get(urlsplit(self.path).path)
  if p is None:self.send_error(404);return
  data=p.read_bytes()
  self.send_response(200)
  if not test:
   for k,v in headers.items():self.send_header(k,v)
  self.send_header('Content-Type',mimetypes.guess_type(p.name)[0] or 'application/octet-stream')
  self.send_header('Content-Length',str(len(data)))
  self.end_headers()
  if body:self.wfile.write(data)
server=ThreadingHTTPServer(('127.0.0.1',0 if '--verify' in sys.argv else 8080),Handler)
if '--verify' in sys.argv:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 try:
  for path,p in files.items():
   with urllib.request.urlopen('http://127.0.0.1:%s%s'%(server.server_port,path)) as r:
    assert r.read()==p.read_bytes() and all(r.headers.get(k)==v for k,v in headers.items())
  print('Local policy simulation passed for',len(files),'paths')
 finally:server.shutdown()
else:server.serve_forever()
