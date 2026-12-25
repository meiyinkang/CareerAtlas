from pathlib import Path
import zipfile,openpyxl,json,csv,collections,re,sys
root=Path(sys.argv[1])
def read(k):return json.load(open(root/(k+'.json')))
def sheet(f,index=0):return openpyxl.load_workbook(f,read_only=True,data_only=True).worksheets[index].values
def ok(x):return isinstance(x,(int,float)) and x>0
us={d['id']:d for d in read('us')}
eu={d['id']:d for d in read('eu')}
def oews(y):
 z=zipfile.ZipFile(str(y)+'.zip')
 return {r[8]:r for r in sheet(z.open(z.namelist()[-1])) if r[10]=='detailed'}
old,new=oews(2022),oews(2025)
work=collections.defaultdict(dict)
for k,d in us.items():
 a,b=old.get(k),new.get(k)
 if a and b and all(ok(r[11]) and ok(r[12]) and r[12]<=10 for r in (a,b)):
  work[k]['past']=[a[11],b[11]]
 if b and b[27]==d['wage'] and ok(b[26]) and ok(b[28]):work[k]['range']=[b[26],b[28]]
for r in sheet('Task%20Statements.xlsx'):
 k=r[0][:7]
 if k in us and r[0].endswith('.00') and r[4]=='Core' and len(r[3])<=230:
  ts=work[k].setdefault('tasks',[])
  if len(ts)<3:ts.append(r[3])
for r in sheet('Related%20Occupations.xlsx'):
 k=r[0][:7];z=r[2][:7]
 if k in us and z in us and k!=z and r[0].endswith('.00') and r[2].endswith('.00') and r[4].startswith('Primary'):
  a=work[k].setdefault('near',[])
  if len(a)<4 and z not in a:a.append(z)
print(collections.Counter(a for d in work.values() for a in d),work['15-1212'])
def rows(f,key,offset,stride):
 s=json.load(open(f+'.json'));a=s['dimension'][key]['category']
 return {k:(a['label'][k],s['value'][offset+i*stride:offset+(i+1)*stride]) for k,i in a['index'].items()}
def pay(t,x,low=None,high=None,code=''):
 assert ok(x)
 o={'name':t.strip(),'amount':round(12*x),'code':code}
 if ok(low) and ok(high) and low<=x<=high:o['range']=[round(low*12),round(high*12)]
 return o
fi={}
for k,(t,v) in rows('fi','ammatti_19_20180101',698*9,9).items():
 if k in eu and ok(v[3]):fi[k]=pay(t[5:],v[3],v[2],v[4],k)
sw=rows('sweden','Yrke2012',0,12)
matches=collections.defaultdict(set)
for r in list(sheet('sw.xlsx',1))[4:]:
 if r[0] in sw and r[2]:
  keys=str(r[2]).split(', ')
  if len(keys)==1:matches[keys[0]].add(r[0])
se={}
for k,vs in matches.items():
 if k in eu and len(vs)==1:
  sc=next(iter(vs));t,v=sw[sc]
  if ok(v[1]):se[k]=pay(t,v[1],v[3],v[4],sc)
for k,sc in [('2512','2512'),('2221','2221')]:
 t,v=sw[sc];se[k]=pay(t,v[1],v[3],v[4],sc)
cz={}
for r in sheet('cz.xlsx'):
 k=str(r[0]).strip().split(' ')[0]
 if k in eu and ok(r[2]) and 'A' in r:cz[k]=pay(r[0].strip()[5:],r[2],r[4],r[5],k)
sp={}
for a,b,c,d in list(csv.reader(open('es',encoding='utf-8-sig'),delimiter=';'))[1:]:
 if b=='Ambos sexos' and c=='2024' and d!='..':sp[a[0]]=dict(name=a[2:],amount=round(float(d.replace('.','').replace(',','.'))),code=a[0])
groups={'A':'11 12 13 14','B':'22 23','C':'21 24 25 26','D':'31 32 33 34 35','E':'41 43','F':'42','G':'52 512 513','H':'53','I':'54','K':'71 7411','L':'72 73 75','M':'81 82','N':'83','P':'92 93'}
es={k:sp[g] for g,z in groups.items() for k in eu if k.startswith(tuple(z.split())) and g in sp}
nat=dict(SE=se,FI=fi,DE=read("national")["DE"],CZ=cz,ES=es)
for g,m in nat.items():print(g,len(m),len(set(r['code'] for r in m.values())),m.get('2529'))
for k,x in dict(national=nat,work=work).items():(root/(k+'.json')).write_text(json.dumps(x,ensure_ascii=False,separators=(',',':')))
