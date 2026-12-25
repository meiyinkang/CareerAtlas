import json,urllib.request
def fetch(out,url,sel,shape):
 d=json.load(urllib.request.urlopen(url,timeout=60))
 assert len(sel)==len(d['variables'])
 q=[{'code':x['code'],'selection':{'filter':'item','values':a or x['values']}} for x,a in zip(d['variables'],sel)]
 request=urllib.request.Request(url,json.dumps({'query':q,'response':{'format':'json-stat2'}}).encode(),{'Content-Type':'application/json'})
 s=json.load(urllib.request.urlopen(request,timeout=90))
 assert s['size']==shape,'Recheck table structure'
 with open(out+'.json','w') as f:json.dump(s,f)
fetch('fi','https://statfin.stat.fi/PxWeb/api/v1/en/StatFin/pra/15au.px',[['2024','2025'],['S0'],None,['SSS'],None],[2,1,698,1,9])
fetch('sweden','https://api.scb.se/OV0104/v1/doris/en/ssd/START/AM/AM0110/AM0110A/LoneSpridSektYrk4AN',[['0'],None,['1+2'],None,['2025']],[1,432,1,12,1])
