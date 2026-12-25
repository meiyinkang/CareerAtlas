import openpyxl,csv,json,collections,re,pathlib
P=pathlib.Path
root=P('../inputs')
us,eu=[json.load(open(root/(f+'.json'))) for f in ['us','eu']]
ids={x['id']:x for x in eu}
e={x['conceptUri']:x['iscoGroup'] for x in csv.DictReader(open('esco'))}
pairs=collections.defaultdict(set)
for a in list(csv.reader(open('cross')))[17:]:
 if len(a)<7:continue
 k=a[0][:7];code=e.get(a[3],a[3].split('/')[-1]);pairs[k].add(code if code in ids else '?')
cross={x['id']:sorted(pairs[x['id']]) for x in us}
print(collections.Counter(map(len,cross.values())))
for k in '15-1212 15-2051 15-1252 43-9021 29-1141 47-2111 15-1221'.split():print(k,cross[k])
def val(d,**kw):
 i=0
 for k,n in zip(d['id'],d['size']):i=i*n+d['dimension'][k]['category']['index'][kw.get(k,'A')]
 return d['value'].get(str(i)),d.get('status',{}).get(str(i))
p,t=[json.load(open(f)) for f in ['e28','lfsa_egai2d']]
allgeo=p['dimension']['geo']['category']['label']
out={}
for geo in sorted(set(allgeo) & set("EU27_2020 AT BE BG HR CY CZ DK EE FI FR DE EL HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split())):
 if geo.startswith('EA'):continue
 a={};b={}
 for i in range(1,10):
  v,s=val(p,geo=geo,time='2022',sex='T',indic_se='ERN',isco08='OC'+str(i),age='TOTAL',sizeclas='GE10',unit='EUR')
  if v:a[str(i)]=v
 for i in sorted(set(k[:2] for k in ids)):
  if 'OC'+i not in t['dimension']['isco08']['category']['index']:continue
  vs=[val(t,geo=geo,time=str(y),sex='T',isco08='OC'+i,age='Y15-74',unit='THS_PER') for y in range(2022,2026)]
  if all(v and s in (None,'d') for v,s in vs):b[i]=round((vs[-1][0]/vs[0][0]-1)*100,1)
 out[geo]=dict(name='EU average' if geo=='EU27_2020' else allgeo[geo],pay=a,trend=b)
print([(g,len(z['pay']),len(z['trend'])) for g,z in out.items()])
for g in ['EU27_2020','CZ','ES']:print(g,out[g]['pay'].get('2'),out[g]['trend'].get('25'))
for f,obj in dict(markets=out,links=cross,paygroups=p['dimension']['isco08']['category']['label']).items():(root/(f+'.json')).write_text(json.dumps(obj,ensure_ascii=False))
