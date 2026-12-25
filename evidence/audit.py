import re,json,csv
db=json.load(open('../dist/data.json'))
ms={r[0]:float(r[2]) for r in list(csv.reader(open('ms')))[1:]}
bls={}
for row in open('bls').read().split('</tr>'):
 c=[re.sub('<[^>]+>','',s).strip().replace(',','') for s in re.findall('<td[^>]*>(.*?)</td>',row,re.S)]
 if len(c)>=11:bls[c[0]]=c
print(len(ms),len(bls),bls.get('15-1212'))
for x in db['us']:
 k=x['id'];r=bls[k]
 if ms[k]!=x['score'] or float(r[7])!=x['growth'] or float(r[10])!=x['wage'] or round(float(r[2])*1000)!=x['employment']:print(k,r[7],r[10],x)
t=re.sub(r'Minimal\s+Exposure','Minimal Exposure',open('ilo.txt').read())
n=0
for x in db['eu']:
 m=re.search(r'(Gradient [1-4]|Minimal Exposure|Not Exposed)\s+'+x['id']+r'\s+.*?\s+(0\.\d+)\s+(0\.\d+)',t)
 if not m or (m[1],float(m[2]),float(m[3]))!=(x['band'],x['score'],x['sd']):print('check',x['id'],m and m.groups(),x['score'],x['sd'])
 else:n+=1
print(n)
