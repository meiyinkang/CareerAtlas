'use strict';
const auditLog=document.createElement('article');
document.body.prepend(auditLog);
const audit10=async()=>{
 let count=0;
 function check(test,reason){if(!test)throw Error(reason);count++}
 function log(t){auditLog.append(el('p',t))}
 for(let i=0;i<100&&!$('bench').children.length;i++)await new Promise(r=>setTimeout(r,80));
 check(db&&$('bench').children.length,'Boot');
 let problems=/\b(?:NaN|undefined|null|Infinity)\b/;
 for(let region of ['us','eu']){
  geo='EU27_2020';init(region);
  let wrong=eu?/US pay sources|US job outlook|Microsoft Research|Stanford|Bureau of Labor Statistics/:/European pay sources|Eurostat|Apec|Entgeltatlas|European Union ·|European Commission/;
  check(!wrong.test($('regional').textContent+ $('caution').textContent),'Market home');
  for(let f of [method,paySources,guide,compare]){
   f();check(!wrong.test($('content').innerText),region+' '+f.name);modal.close()
  }
  check($('map8').querySelectorAll('circle').length===rows.filter(d=>!eu||d.trend!=null).length+1,'Missing chart points');
  for(let [q,ids] of Object.entries(shortcuts10)){
   $('query').value=q;check(matches()[0]?.id===ids[+eu],q+' in '+region)
  }
  $('query').value='analyst';$('find').requestSubmit();
  check(!chosen&&!$('list').hidden&&filtered.length>1,'Ambiguous search '+region);
  $('query').value='senior SOC analyst';$('find').requestSubmit();
  check(chosen&&current.id===shortcuts10['soc analyst'][+eu]&&!other,'Specialist search '+region);
  for(let f of [stages,moves,rate8]){f(current);check(!wrong.test($('content').innerText),region+' '+f.name);modal.close()}
  if(!eu){check($('answer').innerText.includes('Compare with the international AI study'),'Study disclosure')}
  $('query').value='';
  chosen=true;
  for(let role of rows){
   current=role;results();
   check(!problems.test($('answer').textContent),role.id+' missing value');
   check(!wrong.test($('answer').textContent),role.id+' foreign content');
   check($('answer').querySelector('.blocks strong').textContent===level(role),'Rating drift '+role.id);
   check($('answer').textContent.includes('Compare pay across Europe')===eu,'Wrong action '+role.id);
   check(pay8(role).length===3,'Card pay '+role.id)
  }
  log(region+' · checked '+rows.length+' profiles, map, 4 dialogs and '+Object.keys(shortcuts10).length+' search shortcuts')
 }
 for(let k of Object.keys(db.markets)){
  current=rows.find(d=>d.id==='2529');$('country').value=k;$('country').onchange();
  check($('chartTitle').textContent.startsWith(place()+' ·')&&$('map8').textContent.includes(place()),'Wrong chart area '+k);
  check(geo===k&&location.hash==='#eu/2529//'+k,'Country link '+k);
  $('answer').querySelector('button.link').click();check($('content').innerText.includes('Germany'),'Pay comparison '+k);modal.close();paySources();
  check($('content').querySelector('select').value===k,'Wrong salary source country '+k);
  check(!problems.test($('answer').textContent+$('bench').textContent),'Missing value '+k);
  check(rows.every(d=>d.country===place()&&d.localAnnual===(db.national[k]?.[d.id]?.amount??null)),k+' stale salary');
  modal.close()
 }
 log('EU aggregate + 27 countries · matched salary records, selected sources and missing values')
 log('Passed '+count+' checks')
};
audit10().catch(err=>auditLog.append(el('p','Failed · '+err.message+' '+err.stack.slice(0,200))));
