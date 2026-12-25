from pathlib import Path
import collections as c, csv,json,openpyxl,re,sys,math
P=Path(sys.argv[1])
load=lambda a:json.load(open(P/(a+'.json')))
ids={r['id'] for r in load('us')}
eu={r['id'] for r in load('eu')}
def save(k,v):(P/(k+'.json')).write_text(json.dumps(v,ensure_ascii=False,separators=(',',':')))
def sheet(f):return openpyxl.load_workbook(f,read_only=True,data_only=True).worksheets[0].values
tasks=c.defaultdict(list)
labs={(r['O*NET-SOC Code'],int(float(r['Task ID']))):(r['human_exposure_agg'],r['Task']) for r in csv.DictReader(open('full_labelset.tsv'),delimiter='\t') if r['Task ID']}
for r in sheet('Task%20Statements.xlsx'):
 k=r[0][:7];z=labs.get((r[0],r[2]))
 if k in ids and r[0].endswith('.00') and z and z[1].strip()==r[3].strip():tasks[k].append([int(z[0][1]),r[3]])
print('tasks',len(tasks),sum(map(len,tasks.values())))
save('taskmap',tasks)
skills=c.defaultdict(dict)
for f in ['Essential','Transferable']:
 for r in sheet(f+'.xlsx'):
  k=r[0][:7]
  if k in ids and r[0].endswith('.00') and r[4]=='IM' and r[11]=='N' and r[6]>=3:skills[k][r[3]]=r[6]
codes={r['conceptUri']:r['iscoGroup'] for r in csv.DictReader(open('esco'))}
freq=c.defaultdict(c.Counter)
for r in csv.DictReader(open('occupationSkillRelations_en')):
 k=codes.get(r['occupationUri'])
 if k in eu and r['relationType']=='essential' and len(r['skillLabel'])<=67:freq[k][r['skillLabel']]+=1
for k,f in freq.items():skills[k]={a:round(math.sqrt(n),3) for a,n in f.most_common(45)}
out={}
work=load('work')
for k,x in skills.items():
 options=work[k].get('near',[]) if k in ids else sorted(j for j in freq if j!=k and j[:2]==k[:2])
 pairs=[]
 for j in options:
  y=skills.get(j,{})
  common=x.keys()&y.keys()
  if len(common)<2:continue
  score=sum(x[v]*y[v] for v in sorted(common))/math.sqrt(sum(v*v for v in x.values())*sum(v*v for v in y.values()))
  shared=sorted(common,key=lambda v:(-x[v]*y[v],v))[:3]
  gaps=sorted([v for v in y if v not in shared and (v not in x or y[v]>x[v]+.35)],key=lambda v:(-y[v],v))[:2]
  pairs.append((-score,j,shared,gaps))
 if pairs:out[k]=[r[1:] for r in sorted(pairs)[:3]]
print('routes',len(out),len(eu&out.keys()),out.get('2529'),out.get('15-1212'));save('paths',out)
