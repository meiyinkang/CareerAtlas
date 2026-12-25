import json,pathlib,math
P=pathlib.Path
us,eu,g,r=[json.loads(P('inputs/'+n+'.json').read_text()) for n in ('us','eu','groups','robots')]
assert len(g)==40
meta={n:json.loads(P('inputs/'+n+'.json').read_text()) for n in ('markets','paygroups','links','national','work')}
assert len(meta['markets'])==28 and meta['markets']['EU27_2020']['trend']['25']==18
assert set(meta['links'])=={x['id'] for x in us}
assert all(k in {x['id'] for x in eu}|{'?'} for a in meta['links'].values() for k in a)
for rows,n in [(us,779),(eu,427)]:
 assert len(set(d['id'] for d in rows))==len(rows)==n
 for d in rows:
  assert 0<=d['score']<=1 and len(d['title'])>2
  if n==779:
   d['robot']=r.get(d['id'])
   assert d['wage']>0 and math.isfinite(d['growth']) and d['employment']>0
   d['employment']=round(d['employment'])
  else:
   d['family']=g[d['id'][:2]]
   assert 0<=d['sd']<1 and d['family']
assert all(0<=v<=3 for v in r.values())
print('US robot matches',sum(x['robot']!=None for x in us))
for country,entries in meta['national'].items():
 assert country in meta['markets']
 for k,v in entries.items():
  assert k in {d['id'] for d in eu} and v['amount']>0
  if 'range' in v:assert v['range'][0]<=v['amount']<=v['range'][1]
assert len(meta['work'])==779
for d in us:
 a=meta['work'][d['id']]
 assert a['range'][0]<=d['wage']<=a['range'][1]
 assert all(k in meta['work'] for k in a.get('near',[]))
# Local salaries, market indicators and occupation links
paths,tasks=[json.loads(P('inputs/'+f+'.json').read_text()) for f in ('paths','taskmap')]
assert set(meta['national'])=={'CZ','DE','FI','ES','SE'}
assert len(tasks)==744 and all(v in [0,1,2] and t for l in tasks.values() for v,t in l)
for rows in [us,eu]:
 keys={d['id'] for d in rows}
 for k in keys:
  for j,common,diff in paths.get(k,[]):assert j in keys and j!=k and len(common)>=2 and not set(common)&set(diff)
P('dist/tasks.json').write_text(json.dumps(tasks,ensure_ascii=False,separators=(',',':')))
P('dist/data.json').write_text(json.dumps(dict(us=us,eu=eu,paths=paths,**meta),ensure_ascii=False,separators=(',',':'),allow_nan=False))

# Refresh integrity tags after changing scripts, CSS or data.
import base64,hashlib,re
def sri(name):
 return 'sha384-'+base64.b64encode(hashlib.sha384(P('dist',name).read_bytes()).digest()).decode()
app=P('dist/app.js')
checks={k:sri(k) for k in ('data.json','tasks.json')}
code,count=re.subn(r'^const integrity9=.*?;$','const integrity9='+json.dumps(checks)+';',app.read_text(),flags=re.M)
assert count==1
app.write_text(code)
index=P('dist/index.html')
html=index.read_text()
for asset in ['app.js','studio.js','insights.js','style.css']:
 pattern=r'((?:src|href)="'+re.escape(asset)+r')(?:\?v=[0-9a-f]+)?"(?: integrity="[^"]*")?'
 version=hashlib.sha256(P('dist',asset).read_bytes()).hexdigest()[:12]
 html,n=re.subn(pattern,lambda m:m[1]+'?v='+version+'" integrity="'+sri(asset)+'"',html)
 assert n==1,asset
index.write_text(html)
