"""Check the exact release files, content policies and optional deployed HTTPS origin."""
import json,re,hashlib,base64,sys,subprocess
from pathlib import Path
from urllib.request import urlopen,Request
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[1]/'dist'
expected={'index.html','app.js','studio.js','insights.js','style.css','data.json','tasks.json','mark.svg','Task-LICENSE.txt','credits.txt','_headers'}
assert {p.name for p in root.iterdir()}==expected
assert not any(p.is_symlink() for p in root.iterdir())
headers=dict(l.strip().split(': ',1) for l in (root/'_headers').read_text().splitlines() if l.startswith('  '))
html=(root/'index.html').read_text()
assert headers['Content-Security-Policy'].replace(" frame-ancestors 'none';",'') in html
assert 'unsafe-inline' not in headers['Content-Security-Policy']
assert not re.search(r'\son\w+=|<script(?! [^>]*src=)',html,re.I)
for name in expected:
 if name.endswith('.js'):
  subprocess.run(['node','--check',str(root/name)],check=True)
  code=(root/name).read_text()
  assert not re.search(r'innerHTML\s*=|\beval\(|new Function\(|document\.write\(|localStorage|sessionStorage|sendBeacon',code)
 if name.endswith(('.js','.css','.json')):
  digest='sha384-'+base64.b64encode(hashlib.sha384((root/name).read_bytes()).digest()).decode()
  assert digest in ((root/'app.js').read_text() if name.endswith('.json') else html)
db=json.loads((root/'data.json').read_text())
assert not {'regions','offers','cz'}&db.keys()
assert set(db['national'])=={'DE','ES','SE','FI','CZ'}
assert db['national']['DE']['2529']['amount']==80160
assert all(not x.get('advertised') for a in db['national'].values() for x in a.values())
print('Validated release directory, integrity hashes, source filters and policy.')
if len(sys.argv)>1:
 base=sys.argv[1].rstrip('/')
 u=urlparse(base)
 assert u.scheme=='https' and u.hostname and not (u.username or u.password or u.query or u.fragment)
 for name in sorted(expected-{'_headers'}):
  url=base+'/'+('' if name=='index.html' else name)
  with urlopen(Request(url,headers={'Accept-Encoding':'identity'}),timeout=15) as r:
   assert r.url==url and r.status==200,url
   assert r.read()==(root/name).read_bytes(),name+' differs from the release'
   for k,v in headers.items():
    assert v.lower() in r.headers.get(k,'').lower(),(url,k,'header mismatch')
   print('Verified',name)

# Ensure the public headline and comparisons are still supported by the snapshot.
version = (root.parent/'VERSION').read_text().strip()
assert version in html and version in (root/'credits.txt').read_text()
assert (root.parent/'LICENSE').read_text().strip() in (root/'credits.txt').read_text()
assert 'community:start' in html and 'community:end' in html
assert {k for k,m in db['markets'].items() if not m['trend']} == {'FR','DK','BG'}
assert {k:(len(rows), len({r['code'] for r in rows.values()}))
        for k,rows in db['national'].items()} == {
        'ES':(366,14),'CZ':(228,228),'SE':(168,168),'FI':(358,358),'DE':(5,5)}
for code, expected in [('43-9021',-25.5),('15-1252',10.2)]:
    job = next(row for row in db['us'] if row['id']==code)
    assert job['growth']==expected
    assert sum(row['score']<job['score'] for row in db['us'])/len(db['us'])>=.75
print('Verified release notices, national group counts and headline examples.')
