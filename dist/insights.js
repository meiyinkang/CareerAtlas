'use strict';
const markets7={DE:'Germany',FR:'France',NL:'Netherlands',PL:'Poland',RO:'Romania',CH:'Switzerland',UK:'United Kingdom'};
const stage7={junior:'Junior',regular:'Mid-level',senior:'Senior'};
function selector7(title,items,value){
 let select=el('select');select.setAttribute('aria-label',title);
 for(let [k,v] of Object.entries(items))select.add(new Option(v,k));
 if(Object.hasOwn(items,value))select.value=value;
 return select
}
function field7(title,node){let root=el('label',title,'field7');root.append(node);return root}
function regions7(initial){
 let a=show('European pay sources'),country=selector7('Market',Object.fromEntries([...Object.entries(db.markets).map(([k,v])=>[k,k==='EU27_2020'?'European Union':v.name]),['UK','United Kingdom'],['CH','Switzerland']]),initial),panel=el('div');
 a.append(el('p','Open the original tables for detail by occupation, location or experience. Each source covers different workers.'),field7('Country',country),panel);
 function paint(){
  let k=country.value;
  panel.replaceChildren();
  if(localSources[k])link(panel,localSources[k][3]+' · employee earnings',localSources[k][4]);
  if(k==='LV')link(panel,'Central Statistical Bureau · earnings by occupation','https://data.stat.gov.lv/pxweb/en/OSP_OD/OSP_OD__apsekojumi__ds_struktura/DSS220.px/');
  if(k==='FR')link(panel,'Apec · professional pay by job family',apecURL);
  if(k==='UK'){
   panel.append(el('h3','UK cybersecurity hiring'),el('p','Core cyber job ads rose 7% in 2025 after falling 33% in 2024. The median was £58,050 among ads showing pay. Three in four omitted salary.'));
   link(panel,'UK government · 2026 skills study','https://www.gov.uk/government/publications/cyber-security-skills-in-the-uk-labour-market-2026/cyber-security-skills-in-the-uk-labour-market-2026')
  }
  if(Object.hasOwn(markets7,k)){
   panel.append(el('h3','Tech salary listings'),el('p','Find '+markets7[k]+' in the City, Technology or Experience tables. The figures come from separate samples of advertised pay.'));
   link(panel,'Open 2026 IT salary report',report)
  }
  if(db.markets[k]&&!localSources[k])panel.append(el('p','The app uses a 2022 average for a broad occupational group here. Use it as background when comparing local offers.'));
  if(db.markets[k])link(panel,'Eurostat · gross annual earnings by broad group','https://ec.europa.eu/eurostat/databrowser/view/earn_ses22_28/default/table?lang=en')
 }
 country.onchange=paint;paint()
}
function signal7(d){
 let growth=eu?d.trend:d.growth, high=['Very high','Substantial'].includes(level(d));
 let title=growth==null?'The employment picture is unclear':growth<0?(eu?'This field has shrunk':'Fewer jobs are projected'):growth===0?'Employment looks steady':eu?'This field has grown':'More jobs are projected';
 let text=eu?(growth==null?'No usable local employment trend.':change(d)+' in '+d.family.toLowerCase()+' from 2022 to 2025.'):pct(d.growth)+' projected for this occupation from 2025 to 2035.'+(d.past==null?'':' Employment changed by '+past(d)+' from 2022 to 2025.');
 if(eu&&geo==='ES')text+=' Spain uses a different employment definition.';
 let msg=!eu?level(d)+' overlap with tasks people use AI for.':high?'AI could help with many tasks. Check which of yours still need human review.':level(d)+' exposure to generative AI. Other forms of automation can still affect this work.';
 let root=el('section',null,'signal7');
 root.append(el('small',eu?'Recent employment · '+place():'Employment outlook · United States'),el('h3',title),el('p',text+' '+msg));
 let detail=el('details');detail.append(el('summary','How closely does this fit my job?'),el('p',(eu?'The trend covers a whole field. '+(locPay(d)?'Check the pay group below for the closest match.':'Pay covers a broad group only.'):'The projection covers a US occupation across all experience levels.')+' '+(eu?'The ILO rating covers “'+d.title+'”.':'The AI rating compares this job with other US occupations in the Microsoft study.')+' Neither trend nor exposure can predict a personal layoff.'));
 root.append(detail,button('Assess my workweek →',()=>week(d),'solid'),button('Share card',()=>studio8(d),'outline'));return root
}
const specialties7={
 'SOC analyst · first line':'Compare an automated alert summary with the original evidence. Show which signals need escalation.',
 'Senior security analyst':'Write a short incident decision record. Explain what you would contain, what you would leave running and why.',
 'Detection engineer':'Document a detection test with false alarms, missed events and a review plan.',
 'Cloud security engineer':'Review a sample cloud change and document the failure impact and recovery steps.',
 'Identity security architect':'Map how a new access rule affects employees, service accounts and emergency access.',
 'Security operations lead':'Design an escalation exercise and define what a good handover looks like.',
 'CISO':'Present two security investments to a board with costs, uncertainties and measurable outcomes.'
};
function plan7(d,body,items,inputs,summary,update,reference){
 let routes=db.paths[d.id]||[],cyber=d.id===(eu?'2529':'15-1212'),skills=[...new Set(routes.flatMap(x=>x[1]))],checks=[];
 let box=el('div',null,'plan7'),stage=selector7('Experience',{any:'All levels',...stage7},'any'),special=selector7('Security focus',{general:'General cybersecurity',...Object.fromEntries(Object.keys(specialties7).map(x=>[x,x]))},'general');
 box.append(el('strong',heading(d)+' · '+(eu?place():'United States')),field7('Experience',stage));
 if(cyber)box.append(field7('Security focus · guidance only',special));
 if(skills.length){
  box.append(el('p','Which skills can you demonstrate?'));
  for(let skill of skills){let label=el('label',null,'check7'),x=el('input');x.type='checkbox';label.append(x,el('span',skill));checks.push([x,skill]);box.append(label)}
 }
 let extra=el('input');extra.className='other7';extra.oninput=update;extra.type='number';extra.min=0;extra.max=168;extra.step='any';extra.placeholder='0';extra.inputMode='decimal';
 box.append(field7('Hours on work missing from this list',extra));
 let result=el('div',null,'result7');result.tabIndex=-1;
 let run=button('Build my career report',()=>{
  let h=inputs.map(i=>i.valueAsNumber||0),unrated=extra.valueAsNumber||0,total=h.reduce((a,b)=>a+b,unrated),flag=h.reduce((s,n,i)=>s+(items[i][0]?n:0),0);
  result.replaceChildren();
  if(!total||total>168||[extra,...inputs].some(x=>!x.validity.valid))result.append(el('p','Add at least one hour or fraction of an hour. Use nonnegative values totaling at most 168.'));
  else{
   let chosen=checks.filter(([x])=>x.checked).map(x=>x[1]),profession=cyber&&special.value!=='general'?special.value:heading(d);
   result.append(el('small','Your week · '+(eu?place():'United States')+' · '+stage.selectedOptions[0].text),el('h3',profession),el('small','Task reference · '+reference+' (US O*NET). Pay and employment refer to the selected occupation.'),el('p',eu?'Employment change in the wider field · '+change(d)+' (2022–25)':'Projected US employment change · '+pct(d.growth)+' (2025–35)'),el('strong',+flag.toFixed(2)+' of '+ +total.toFixed(2)+' hours on tasks AI may help with'),el('p',+unrated.toFixed(2)+' hours unassessed. This measures time spent on flagged tasks. Actual time saved depends on your workflow.'));
   let priority=h.map((n,i)=>[n,i]).filter(([n,i])=>n&&items[i][0]).sort((a,b)=>b[0]-a[0])[0];
   if(priority)result.append(el('h3','Where to try AI first'),el('p',items[priority[1]][1]),el('small','Start with a fictional example. Compare quality and time including corrections. Keep decisions with a qualified person.'));
   let local=eu&&locPay(d),benchmark=eu?local?unit(geo,local.amount)+' · '+local.name+' · '+localSources[geo][3]+' · '+localSources[geo][0]:annual(d)+' · broad group average, 2022':money(d.wage)+' · US median, 2025';
   result.append(el('h3','Annual pay · all levels'),el('p',benchmark),el('small',(eu&&!local?'Group · '+d.payGroup:'Occupation · '+d.title)+(cyber?' Your specialty changes the advice only.':'')));
   let ranked=routes.map(([id,s,g])=>[id,s.filter(t=>chosen.includes(t)),g]).sort((a,b)=>b[1].length-a[1].length);
   if(ranked[0]?.[1].length){let [id,overlap,gaps]=ranked[0];result.append(el('h3','Explore '+readable(rows.find(x=>x.id===id))),el('p','Skills you selected · '+overlap.join(' · ')),el('small','Best overlap among the suggested paths. '+(gaps.length?'Skills to check · '+gaps.join(' · '):'Check local qualification requirements.')))}
   result.append(el('h3','Next step'),el('p',(cyber&&specialties7[special.value]||projects[d.id]||'Compare three local vacancies. Pick one repeated requirement and make a short work sample.')+' '+({junior:'Ask an experienced colleague to review it.',regular:'Show how you handle an unusual case.',senior:'Include a trade-off and a measure of business impact.',any:'Record the result for your portfolio.'})[stage.value]));
   let tools=el('div',null,'actions'),area=el('div');
   tools.append(report8(result,d),button('Preview share card',()=>{area.replaceChildren();studio8(d,area,+flag.toFixed(2)+' / '+ +total.toFixed(2)+' h')},'outline'));
   result.append(el('small','Save a private HTML report to read offline or print as PDF. Share cards hide your answers by default.'),tools,area);
  }
  result.append(button('Edit answers',()=>{stage.focus();modal.scrollTop=0},'link'),button('Done',()=>modal.close(),'link'));result.focus();result.scrollIntoView({block:'start'})
 },'solid');
 let list=body.querySelector('.task6');
 if(inputs.length>5){
  let more=button('Show all '+inputs.length+' tasks',()=>{
   let collapsed=list.classList.toggle('short7');
   more.textContent=collapsed?'Show all '+inputs.length+' tasks':'Show fewer tasks';
   more.setAttribute('aria-expanded',String(!collapsed));
   if(collapsed)list.scrollIntoView({block:'start'})
  },'link');
  list.classList.add('short7');more.setAttribute('aria-expanded','false');list.after(more)
 }
 body.prepend(box);body.append(run,result);

 body.oninput=e=>{if(!result.contains(e.target))result.replaceChildren()};
}
