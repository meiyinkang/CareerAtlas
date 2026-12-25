'use strict';
const blue8='#164abe',ink8='#102342',mint8='#7de3c4';
const bins8=['Very little','Minimal','Some','Moderate','Substantial','Very high'];
function map8(){
 let panel=$('map8'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),foot=el('button',null,'mapfoot'),top=el('div',null,'maptop');
 panel.replaceChildren(top,svg,foot);
 let kind=eu?'Field employment change · 2022–25':'Median annual pay · 2025';
 top.append(el('strong',kind),el('span',eu?place():'US'));
 svg.setAttribute('viewBox','0 0 510 265');svg.setAttribute('role','img');svg.setAttribute('aria-label',kind+' by '+aiTitle().toLowerCase()+'. Open any role using search or the job table.');
 function draw(tag,attrs,t){let s=document.createElementNS(svg.namespaceURI,tag);for(let key in attrs)s.setAttribute(key,attrs[key]);if(t)s.textContent=t;svg.append(s);return s}
 let pts=rows.map(d=>[d,eu?bins8.indexOf(level(d)):d.rank,eu?d.trend:d.wage]).filter(([,i,v])=>i>=0&&Number.isFinite(v));
 if(!pts.length){panel.replaceChildren(el('p',place()+' · No reliable trend for this selection. Try another market.'));return}
 let unit=eu?5:50000,lo=Math.min(0,...pts.map(p=>p[2])),hi=Math.max(0,...pts.map(p=>p[2])),step=Math.max(1,Math.ceil((hi-lo)/unit/4))*unit;
 lo=Math.floor(lo/step)*step;hi=Math.max(lo+step,Math.ceil(hi/step)*step);
 let x=i=>eu?84+72*i:56+420*i,y=v=>eu?187-166*(v-lo)/(hi-lo):187-166*Math.log2(v/25000)/5;
 let ticks=[];for(let v=lo;v<=hi;v+=step)ticks.push(v);
 if(!eu)for(let f of [.25,.75])draw('line',{x1:x(f),x2:x(f),y1:16,y2:194,stroke:'#7394b8','stroke-dasharray':'4 5'});
 for(let v of eu?ticks:[25000,50000,100000,200000,400000,800000]){
  draw('line',{x1:49,x2:483,y1:y(v),y2:y(v),stroke:v?'#355275':'#7590ae'});
  draw('text',{x:42,y:y(v)+4,'text-anchor':'end'},eu?v+'%':'$'+v/1000+'k')
 }
 if(eu)for(let i=0;i<6;i++)draw('text',{x:x(i),y:210+(i%2)*18,'text-anchor':'middle'},bins8[i]);
 else for(let [i,t] of [[.125,'Low'],[.5,'Moderate'],[.875,'High']])draw('text',{x:x(i),y:214,'text-anchor':'middle'},t);
 draw('text',{x:265,y:254,'text-anchor':'middle',fill:mint8},eu?'Exposure to generative AI  →':'AI task overlap · US ranking  →');
 let pin=draw('circle',{r:7,fill:'#fff',stroke:mint8,'stroke-width':3,'pointer-events':'none'}),locked;
 function highlight(p){let [d,i,v,cx]=p;pin.setAttribute('cx',cx);pin.setAttribute('cy',y(v));svg.append(pin);foot.textContent=heading(d).replace('¹','')+'  ·  '+(eu?pct(v):money(v))+'  →';foot.onclick=()=>focusJob(d)}
 for(let p of pts){
  let [d,i,v]=p;let seed=Array.from(d.id).reduce((a,c)=>(a*31+c.charCodeAt(0))%997,0);
  p.push(x(i)+(eu?46*((seed*67%997)/997-.5):0));
  let dot=draw('circle',{cx:p[3],cy:y(v),r:3.3,fill:mint8,opacity:.6});dot.onpointerenter=()=>highlight(p);dot.onclick=()=>{locked=p;highlight(p)}
 }
 locked=(chosen&&pts.find(p=>p[0]===current))||pts.find(p=>p[0].id===(eu?'2529':'15-1212'))||pts[0];highlight(locked);
 panel.append(el('small',(eu?pts.length+' of '+rows.length+' roles with field data':pts.length+' jobs · Each step up doubles pay')+' · Select a dot, then open the job.','key8'));
 svg.onpointerleave=()=>highlight(locked)
}
function pay8(d){
 let r=eu&&locPay(d);
 if(!eu)return [money(d.wage),'US median pay · 2025','BLS'];
 if(!r)return [d.pay?annual(d):'No data','Group mean · 2022','Eurostat'];
 return [unit(geo,r.amount),(avg(geo)?'Group mean':'Est. median')+' · '+localSources[geo][0],localSources[geo][3]]
}
function canvas8(d,portrait,personal){
 let c=el('canvas'),w=c.width=portrait?1080:1200,h=c.height=portrait?1350:630,g=c.getContext('2d'),pad=portrait?72:56;
 function rect(x,y,width,height,color){g.fillStyle=color;g.fillRect(x,y,width,height)}
 function type(str,x,y,size,color='#fff',max=w-2*pad,font='600 SIZEpx system-ui'){
  function set(){g.font=font.replace('SIZE',size)}set();while(g.measureText(str).width>max&&size>17){size--;set()}
  g.fillStyle=color;g.fillText(str,x,y,max)
 }
 rect(0,0,w,h,ink8);rect(0,0,w,10,mint8);
 if($('logo').complete&&$('logo').naturalWidth)g.drawImage($('logo'),pad,34,52,52);
 type('CareerAtlas',pad+65,73,34);type((eu?place():'United States')+'   /   '+d.id,w-pad-355,70,26,mint8,355);
 let title=heading(d).replace('¹',''),parts=[''],size=portrait?76:60,maxLines=portrait?3:2;
 do{
  parts=[''];g.font=size+'px Georgia';
  for(let word of title.split(' ')){let line=(parts.at(-1)+' '+word).trim();if(g.measureText(line).width>w-2*pad)parts.push(word);else parts[parts.length-1]=line}
  if(parts.length<=maxLines)break;size-=2
 }while(size>24);
 parts.forEach((s,i)=>type(s,pad,(portrait?205:150)+i*(size+5),size,'#fff',w-2*pad,'SIZEpx Georgia'));
 let [pay,caption,src]=pay8(d),items=[[aiTitle(),level(d)],[eu?'Field change · 2022–25':'Forecast · 2025–35',eu?change(d):pct(d.growth)],[caption,pay]];
 if(personal)items[2]=['My flagged hours',personal];
 items.forEach(([label,v],i)=>{
  let x=pad+(portrait?0:i*368),y=portrait?429+i*174:260;
  rect(x,y,portrait?936:335,2,'#49647e');type(label,x,y+(portrait?46:42),portrait?32:25,'#c7d7ec',portrait?930:330);
  type(v,x,y+(portrait?130:112),portrait?70:48,mint8,portrait?930:330)
 });
 let a=portrait?1010:431;
 type(personal?'Hours on tasks AI may assist / total hours entered.':eu?'AI exposure describes tasks. It cannot predict layoffs.':'Overlap with AI use cannot predict individual layoffs.',pad,a,portrait?34:29);
 type(eu?'Employment covers '+d.family.toLowerCase()+'.':'Job growth is a US projection for this occupation.',pad,a+(portrait?62:46),portrait?30:24,'#c4d6eb');
 type(personal?'Hours shown are time spent, not time saved.':eu&&d.id==='2529'?'AI rating covers a wider network and database group.':eu&&locPay(d)?'Pay group · '+locPay(d).name:eu?'Pay covers a broad occupation group.':'Pay covers all experience levels.',pad,a+(portrait?111:84),portrait?28:23,'#c4d6eb');
 rect(pad,h-97,w-2*pad,1,'#47607e');
 type((eu?'ILO–NASK 2025  /  Eurostat':'Microsoft Research  /  US BLS')+(personal?'  /  My workweek · Eloundou et al.':eu&&src!=='Eurostat'?'  /  '+src:''),pad,h-43,portrait?25:20,'#b4cbe6',w-2*pad-275);
 type('By MeiYin Kang',w-pad-226,h-43,23,'#fff',226);
 return c
}
function studio8(d,host,privateHours){
 let root=host||show('Share this career'),panel=el('section',null,'studio8'),preview=el('div',null,'preview8'),actions=el('div',null,'actions'),note=el('small'),mode=selector7('Card format',{wide:'Landscape · 1200 × 630',tall:'Portrait · 1080 × 1350'},'wide'),consent=el('input'),post=el('textarea');
 consent.type='checkbox';note.setAttribute('role','status');
 post.readOnly=true;post.rows=5;post.setAttribute('aria-label','Suggested post');
 if(privateHours){let label=el('label',null,'check7');label.append(consent,el('span','Include my flagged and total hours instead of pay'));panel.append(label)}
 let file,download=el('a','Download PNG','solid file8');
 function paint(){
  let c=canvas8(d,mode.value==='tall',consent.checked?privateHours:null);file=c.toDataURL();download.href=file;download.download='CareerAtlas-'+(eu?geo:'US')+'-'+d.id+'-'+mode.value+'.png';let img=el('img');img.src=file;img.alt='Preview for '+heading(d)+' in '+(eu?place():'United States');preview.replaceChildren(img);
  let url=location.origin+location.pathname+'#'+(eu?'eu':'us')+'/'+d.id+(eu?'//'+geo:'');
  post.value=heading(d).replace('¹','')+' · '+(eu?place():'United States')+'\n\n'+(eu?d.trend==null?'Field employment data unavailable.':'Employment in the wider field changed by '+change(d)+' from 2022 to 2025.':'US employment is projected to change by '+pct(d.growth)+' between 2025 and 2035.')+(' '+aiTitle()+' is '+level(d).toLowerCase()+(eu?' in the ILO study.':' relative to other US roles in the Microsoft study.')+' This cannot predict individual job losses.')+(consent.checked?' My flagged hours / total entered · '+privateHours+'.':'')+'\n\nExplore the evidence in CareerAtlas\n'+url;note.textContent=''
 }
 mode.onchange=consent.onchange=paint;
 actions.append(download,button('Copy post',async()=>{try{await navigator.clipboard.writeText(post.value);note.textContent='Post copied'}catch{post.focus();post.select();note.textContent='Select Copy in your browser.'}},'outline'));
 panel.append(el('p','Only the job and market appear in the link. Copying the post does not publish it.'),mode,preview,actions,post,note);root.append(panel);paint();if(host)panel.scrollIntoView({block:'start'})
}
function report8(result,d){
 let doc=document.implementation.createHTMLDocument('CareerAtlas · '+heading(d)),main=doc.createElement('main');
 for(let [name,content] of [['viewport','width=device-width, initial-scale=1'],['referrer','no-referrer']]){let m=doc.createElement('meta');m.name=name;m.content=content;doc.head.append(m)}
 let style=doc.createElement('style');style.textContent='body{margin:5% auto;padding:0 6%;max-width:680px;color:#102342;font:17px/1.5 system-ui}h1{font:40px Georgia;border-top:6px solid #164abe;padding-top:18px}h3{margin:1em 0 .3em;color:#1247a0;break-after:avoid}p{margin:.5em 0}strong{font-size:21px}small{display:block;color:#455875}footer{margin-top:24px;padding-top:12px;border-top:1px solid #ddd;font-size:14px}@media print{body{font-size:11pt;margin:0}h1{font-size:22pt}}';doc.head.append(style);
 main.append(el('h1','CareerAtlas · My workweek'),el('small','Created '+new Date().toLocaleDateString('en-GB')+' · '+d.title));
 for(let child of result.children)if(['H3','SMALL','P','STRONG'].includes(child.tagName))main.append(el(child.tagName,child.textContent));
 main.append(el('footer','Task ratings from Eloundou et al. (2023) and US O*NET task descriptions. Employment from '+(eu?'Eurostat':'US BLS')+'. Potential AI assistance does not predict job loss. Suggested moves reflect skill overlap. This personal file contains your answers.'));doc.body.append(main);
 let url=URL.createObjectURL(new Blob(['<!doctype html>',doc.documentElement.outerHTML.replace('<head>','<head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'">')],{type:'text/html;charset=utf-8'}));let a=el('a','Save personal report','solid file8');a.download='CareerAtlas-personal-'+d.id+'.html';a.href=url;let cleanup=new MutationObserver(()=>{if(!a.isConnected){URL.revokeObjectURL(url);cleanup.disconnect()}});cleanup.observe(modal,{childList:true,subtree:true});return a
}
function rate8(d){
 let a=show('Salary to contractor day rate'),g=eu?geo:'US',r=eu&&locPay(d),currency=eu?(localSources[g]?.[1]||({PL:'PLN',HU:'HUF',RO:'RON',DK:'DKK',CZ:'Kč',SE:'SEK'})[g]||'€'):'$',out=el('div',null,'slice7');
 a.append(el('strong',heading(d)+' · '+(eu?place():'United States')),el('p','Estimate the daily invoice amount needed to cover your target pay, benefits and costs. Change the example assumptions to match your situation.'));
 let cash=n=>['€','$'].includes(currency)?currency+fmt(n):fmt(n)+' '+currency;
 if(eu&&!r)a.append(el('p','Enter your own annual target. The broad 2022 group average is too general to prefill.'));
 let inputs=[['Target annual gross pay · '+currency,eu?r?.amount||'':d.wage],['Annual benefits to replace · '+currency,0],['Annual business costs · '+currency,0],['Billable days per year',180]].map(([label,v])=>{let i=el('input');i.type='number';i.min=0;i.max=1000000000;i.step='any';i.value=v;i.oninput=update;a.append(field7(label,i));return i});
 inputs[3].max=366;inputs[3].step=1;
 function update(){
  let [pay,benefits,cost,days]=inputs.map(i=>i.valueAsNumber),total=pay+benefits+cost;
  out.replaceChildren();
  if(inputs.some(i=>!i.validity.valid)||!Number.isFinite(total)||pay<=0||!days){out.append(el('p','Use a positive salary, amounts from 0 to 1 billion and 1 to 366 whole billable days.'));return}
  out.append(el('small','Daily invoice target before tax'),el('strong',cash(Math.ceil(total/days))+' / day'),el('p',cash(total)+' per year across '+days+' billable days.'))
 }
 a.append(out,el('small','Planning estimate only. Excludes VAT, income tax and contributions. Add your own allowance for insurance, equipment and benefits. Use fewer billable days for unpaid holidays or gaps between contracts. This does not measure market rates.'));update()
}
