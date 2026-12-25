'use strict';
const $=id=>document.getElementById(id), modal=document.querySelector('dialog'), canvas=document.querySelector('canvas');
const el=(tag,t,cl)=>{const a=document.createElement(tag);if(t!=null)a.textContent=t;if(cl)a.className=cl;return a};
const button=(t,fn,cl)=>{const b=el('button',t,cl);b.onclick=fn;return b};
const tech=[
['15-1212','2529','Cybersecurity','security analyst cybersecurity analyst SOC security operations detection engineer IAM Entra GRC cyber security incident response security architect cloud security','AI can summarize alerts and draft incident timelines. A senior responder weighs the cost of containment, checks the evidence and decides when to interrupt production. For identity work, test whether an access exception changes who can reach sensitive data.'],
['15-2051','2120','Data science','data scientist machine learning AI statistics','Models can draft analyses and feature definitions. Analysts still need to detect leakage, define meaningful outcomes and explain what the data cannot establish.'],
['15-1221','2519','AI research','artificial intelligence ML AI engineer LLM research scientist','Agents can generate experiments and analyze logs. Designing evaluations that expose weaknesses and deciding whether the evidence justifies release remain central responsibilities.'],
['15-1252','2512','Software development','software engineer full stack backend frontend AI developer DevOps','Code generation can accelerate implementation. Senior engineers own interfaces, reliability and release decisions. Evaluate generated changes against failure cases and long-term maintenance costs.'],
['15-1241','2523','Network architecture','cloud architect Azure AWS networking','AI can produce configuration drafts and diagrams. Architects validate trust boundaries, dependencies and recovery paths across the live environment.'],
['15-1244','2522','Systems administration','sysadmin cloud SRE DevOps Windows Linux infrastructure','Automation can handle repeatable provisioning. Reliability engineering still involves choosing service objectives, managing change and recovering from ambiguous failures.'],
['15-1232','3512','IT support','help desk service desk IT support','Assistants can triage tickets and suggest fixes. Account recovery and privileged actions need verified identity, escalation paths and audit trails.'],
['11-3021','1330','IT leadership','CIO CTO CISO IT manager director','AI can assemble status updates and summarize proposals. Leaders decide budgets, risk tolerance and who is accountable when projects fail.'],
['15-1253','2519','Software testing','QA tester test automation','Generating test cases is easy to automate. Finding the defects that matter calls for realistic scenarios, good test oracles and independent verification.'],
['15-1242','2521','Database operations','DBA database administrator','Assistants can suggest queries and indexing changes. Operators validate consistency, backup recovery and performance under realistic load.']
];
let db,eu=false,rows=[],filtered=[],current,other,points=[],page=0,sort='score',dir=-1,filter='All roles',timer;
const market=()=>eu?'EU':'US',fmt=n=>n.toLocaleString('en-US'),pct=n=>(n>0?'+':'')+n.toFixed(1)+'%',money=n=>'$'+fmt(n),compact=n=>Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:2}).format(n);
const tracks=d=>tech.filter(a=>a[+eu]===d.id), aliases=d=>tracks(d).map(a=>a[2]+' '+a[3]).join(' ');
const name=d=>eu&&d.id==='2529'?'Other database & network professionals':d.title;
const color=d=>eu?(d.band.endsWith('4')||d.band.endsWith('3')?'#8555b0':d.band.startsWith('Gradient')?'#386eb6':'#518881'):(d.growth<0?'#ce603c':d.growth>=3.5?'#00846d':'#637eab');
const fields=()=>eu?{title:'Occupation',score:'ILO score',sd:'Task differences',band:'AI exposure',pay:'Annual group pay · 2022',trend:'Field trend · 2022–25'}:{title:'Occupation',score:'Microsoft score',wage:'Median pay',growth:'Job growth',employment:'Jobs',robot:'Robotics'};
const val=(d,k)=>k==='past'?past(d):k==='localAnnual'?d.localAnnual?unit(geo,d.localAnnual):'—':k==='pay'?annual(d):k==='trend'?change(d):k==='title'?name(d):k==='band'?band(d):k==='growth'?pct(d[k]):k==='wage'?money(d[k]):k==='score'?d.score.toFixed(eu?2:3):k==='robot'?d.robot?.toFixed(2)??'—':typeof d[k]==='number'?fmt(d[k]):d[k];
const examples=[
['43-9021','4132','Data entry clerk','typing data input keyer','AI can copy details from invoices into records. People still need to resolve missing information and check unusual entries.'],
['29-1141','2221','Registered nurse','nurse nursing RN','AI can help draft shift notes. A nurse still checks the patient, notices changes and decides when to call for help.'],
['25-2021','2341','Primary school teacher','school teacher elementary primary educator','AI can suggest lesson plans or practice questions. Teachers adapt them to the children in the room and notice who needs extra help.'],
['47-2111','7411','Electrician','electrician electrical installer','AI can help look up manuals or draft estimates. Inspecting wiring and verifying that an installation is safe still take hands-on work.'],
['29-1215','2211','Family doctor','doctor GP physician general practitioner','Drafting a visit summary is different from examining a patient, weighing symptoms and agreeing on care together.'],
['13-2011','2411','Accountant','accountant auditor','AI can flag unusual entries. An accountant investigates the evidence and decides how to handle exceptions.'],
['35-1011','3434','Chef','chef kitchen cook','AI can suggest menus or scale recipes. A chef tastes dishes, supervises the kitchen and adjusts service in real time.'],
['41-2031','5223','Retail salesperson','shop assistant retail store sales clerk','AI can suggest products and answer routine questions. Staff still handle stock, returns and unusual requests.'],
['53-3032','8332','Truck driver','truck driver lorry HGV','AI can help plan routes and complete paperwork. Driverless technology is a separate issue that a writing assistant score cannot capture.'],
['47-2152','7126','Plumber','plumber plumbing','AI can draft a quote from inspection notes. Finding the leak and fitting the repair still require work on site.'],
['27-1024','2166','Graphic designer','graphic designer creative artist','AI can generate rough layouts. Designers still interpret the brief, choose a direction and check how the design works in context.'],
['23-1011','2611','Lawyer','attorney lawyer solicitor','AI can help organize a case file. Lawyers must verify sources and decide which arguments serve their client.'],
['39-5012','5141','Hairdresser','hairdresser hair stylist salon','AI can suggest styles. A stylist assesses the client’s hair and carries out the cut.'],
['43-4171','4226','Receptionist','front desk receptionist','AI can answer routine booking questions. A receptionist handles unexpected requests and visitors who need personal assistance.'],
['35-3031','5131','Waiter','waiter waitress restaurant server','AI can help with orders and bookings. Serving food and noticing what guests need remain in-person tasks.'],
['47-2031','7115','Carpenter','carpenter joiner','AI can help estimate materials. A carpenter measures the site, fits parts and adjusts for real conditions.']
];
const sectors=[
['Tech & AI','Software, security, IT','15 11-3021','25 35 1330','M3 4h18v13H3z M9 21h6m-3-4v4M10 8l-3 3 3 3m4-6 3 3-3 3'],
['Healthcare','Nurses, doctors, carers','29 31','22 32 53','M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z'],
['Education','Teachers, tutors, librarians','25','23 262','M2 9l10-5 10 5-10 5Z M6 11v6q6 5 12 0v-6M22 9v8'],
['Skilled trades','Builders, electricians, mechanics','47 49 51','7 81 82','M14 4a6 6 0 0 0-5 8L3 18a2 2 0 0 0 3 3l7-7a6 6 0 0 0 8-7l-4 4-4-4 3-3Z'],
['Business & law','Managers, lawyers, finance','11 13 23 43','1 24 261 33 4','M3 7h18v13H3zM8 7V4h8v3M3 12q9 5 18 0M12 12v4'],
['Arts & media','Designers, writers, performers','27','216 264 265 34','M4 20l5-1L21 7l-4-4L5 15zM13 7l4 4M5 15l4 4'],
['Service & sales','Shops, restaurants, hotels','35 37 39 41','51 52 91 94','M4 11v10h16V11M2 10l3-6h14l3 6q-2 5-7 1-3 4-6 0-4 4-7-1ZM10 21v-6h4v6'],
['Transport','Drivers, pilots, warehouse staff','53','83 93 315','M2 17V5h12v12H8m-6 0h2m10-9h4l4 5v4h-2m-6 0h2M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0']
];
let chosen=false;
const example=d=>examples.find(t=>t[+eu]===d.id);
const rankOf=d=>Math.floor(rows.filter(x=>x.score<d.score).length/rows.length*100);
const band=d=>({'Not Exposed':'Very little','Minimal Exposure':'Minimal','Gradient 1':'Some','Gradient 2':'Moderate','Gradient 3':'Substantial','Gradient 4':'Very high'})[d.band];
function readable(d){return example(d)?.[2]||name(d)}
function focusJob(d){
 $('more').open=false;
 current=d;chosen=true;$('matches').hidden=true;$('query').value='';filter='All roles';other=undefined;refresh();map8();$('list').hidden=true;$('answer').focus({preventScroll:true});$('answer').scrollIntoView({block:'start'})
}
let geo='EU27_2020';
const place=()=>geo==='EU27_2020'?'EU-27':db.markets[geo].name;
const ilo=d=>eu?d:db.eu.find(x=>x.id===d.match);
const international=d=>ilo(d)?band(ilo(d)):d.options.length?'Varies':'Unmatched';
const level=d=>eu?band(d):d.overlap;
const aiTitle=()=>eu?'AI exposure':'AI task overlap';
const aiNote=()=>eu?'The ILO estimates which tasks generative AI could help with.':'Microsoft compared Copilot conversations with work tasks. The rating is relative to the 779 US occupations here.';
const incomeSource=()=>eu?'European pay sources':'US pay sources';
function paySources(){
 if(eu)return regions7(geo);
 const a=show('US pay sources');
 a.append(el('h3','Where does the pay figure come from?'),el('p','CareerAtlas shows the 2025 national median annual wage. Half of workers earned more and half earned less. The range covers the middle half across experience levels.'));
 link(a,'US Bureau of Labor Statistics · occupations and pay','https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm');
 a.append(el('h3','Check pay closer to home'),el('p','Compare the same occupation in your state or metro area. Check the survey year and whether pay is hourly or annual.'));
 link(a,'BLS · state and metro wage tables','https://www.bls.gov/oes/tables.htm');
}

const annual=d=>d.pay?'€'+fmt(d.pay):'Unavailable';
const change=d=>d.trend==null?'Unavailable':pct(d.trend);
const localSources={
 DE:['2025','€','Related occupation','Bundesagentur für Arbeit · Entgeltatlas','https://web.arbeitsagentur.de/entgeltatlas/'],
 CZ:['2025','Kč','Occupation','ISPV · Czech wage sector','https://www.ispv.cz/archiv/CR_254_MZS_M8r.xlsx'],
 FI:['2025*','€','Occupation','Statistics Finland · full-time employees, preliminary','https://statfin.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__pra/15au.px/'],
 SE:['2025','SEK','Occupation','Statistics Sweden · all sectors','https://www.statistikdatabasen.scb.se/pxweb/en/ssd/START__AM__AM0110__AM0110A/LoneSpridSektYrk4AN/'],
 ES:['2024','€','Broad group','INE · employee earnings','https://www.ine.es/jaxiT3/Tabla.htm?t=28186'],
};
const unit=(g,n)=>localSources[g][1]==='€'?'€'+fmt(n):fmt(n)+' '+localSources[g][1];
const past=d=>d.past==null?'—':pct(d.past);
const locPay=(d,g=geo)=>db.national[g]?.[d.id];
const avg=g=>g==='ES';
const source9=(g,r)=>g==='DE'?localSources.DE[4]+'beruf/'+r.code+'?alter=1':localSources[g][4];
function payText(g,r){
 let s=localSources[g];
 if(g==='DE')return r.name+'. Related German occupation group. Monthly full-time gross median × 12. All experience levels.';
 return s[2]+' · '+r.name+'. '+(g==='ES'?'Gross annual mean.':avg(g)?'Monthly mean × 12.':'Monthly median × 12.')+(r.range?' '+(g==='FI'?'Middle 80%':'Middle 50%')+' earned about '+r.range.map(n=>unit(g,n)).join(' – ')+' annualized.':'')+' '+s[3]+'.'
}
function countries(d){
 let a=show('Pay across Europe');
 a.append(button('Find more salary sources →',()=>regions7(geo),'link'));

 a.append(el('h3',heading(d)),el('p','Gross annual amounts in local currency. The year, job group and type of average differ. Use these as local references, not a ranking.'));
 for(let [g,s] of Object.entries(localSources)){
  let r=locPay(d,g);if(!r)continue;
  a.append(el('h3',db.markets[g].name+' · '+s[0]),el('strong',r?unit(g,r.amount):'No national match'));
  if(r){a.append(el('p',payText(g,r)));link(a,'Source · '+s[3],source9(g,r))}
  a.append(button('View '+db.markets[g].name,()=>{modal.close();geo=g;$('country').value=g;init('eu',d.id);$('answer').scrollIntoView()},'outline'))
 }
 if(!Object.keys(localSources).some(g=>locPay(d,g)))a.append(el('p','No national match for this occupation. Choose a country to check broader pay data and local sources.'));
 let info=el('details');info.append(el('summary','Where do we have local pay data?'),el('p','Occupation matches out of '+db.eu.length+'. Some jobs share a pay group. Select a market above to see the source.'));
 for(let g of Object.keys(localSources))info.append(el('p',db.markets[g].name+' · '+Object.keys(db.national[g]).length+' matches'+(locPay(d,g)?' · includes this job':'')));
 a.append(info);
 a.append(el('p','For other EU countries use the country selector. Their 2022 Eurostat figures cover nine broad occupational groups.'));
}
const report='https://report.devitjobs.fr/2026/text/';
const apecURL='https://corporate.apec.fr/files/live/sites/corporate/files/Nos%20etudes/PDF/Les%20remunerations%20des%20cadres%20dans%20111%20familles%20de%20metiers%20ed%202026.pdf';
function lines(a,labels,values,format){
 const grid=el('div',null,'bars6'),max=Math.max(...values.map(Math.abs),1);
 values.forEach((v,i)=>{let r=el('div'),b=el('span'),fill=el('i');fill.style.width=Math.abs(v)/max*100+'%';if(v<0)fill.className='loss';b.append(fill);r.append(el('span',labels[i]),b,el('b',format(v)));grid.append(r)});a.append(grid)
}
function stages(d){
 let a=show('What the pay range tells you');
 a.append(el('h3',heading(d)),el('p','Pay ranges mix experience levels, employers and locations. A lower salary in the range does not necessarily mean a junior role.'));
 let r=eu?locPay(d):null,range=eu?r?.range:[d.low,d.high];
 if(range){
  a.append(el('small',eu?payText(geo,r):'US annual wages · 2025 · middle half of workers'));
  lines(a,['Lower end','Median','Upper end'],[range[0],eu?r.amount:d.wage,range[1]],n=>eu?unit(geo,n):money(n))
 }
 a.append(el('h3','Check a role at your level'),el('p','Compare three openings with similar responsibilities. Look for decision authority, mentoring and ownership of outcomes. Compare base pay separately from equity, bonuses and on-call allowances.'));
 if(!eu){
  link(a,'Indeed · hiring by career stage','https://www.hiringlab.org/2026/07/23/the-labor-market-is-tilting-toward-seniority/');
  if(d.id==='15-1252')link(a,'Levels.fyi · 2025 software compensation','https://www.levels.fyi/2025/')
 }else a.append(button('Find local salary sources →',()=>regions7(geo),'outline'))
}
const integrity9={"data.json": "sha384-VPi1BT+8ZoT+iFulECGE1KUuAu6BMKqO/YkbRQoiBP2210hvzIamrNYzbyvYWzUb", "tasks.json": "sha384-DuormawX1ytUeNk951fXTmny15u7ZPOgyIlPwsQBwGCU6Gr+L+VMwXGQE78JnNza"};
async function loadData9(name){
 const response=await fetch(name+'?v='+integrity9[name].slice(7,19).replace(/[^a-zA-Z0-9]/g,''),{integrity:integrity9[name],mode:'same-origin',redirect:'error'});
 if(!response.ok)throw Error('Missing local dataset');
 return response.json()
}
let taskBank;
async function week(d){
 let a=show('Your workweek & career plan'),root=el('div','Loading task examples…');a.append(root);
 try{taskBank??=await loadData9('tasks.json')}catch{root.textContent='Could not load task examples. Close and reopen to retry.';return}
 if(!root.isConnected||!modal.open)return;
 let choices=db.us.filter(x=>taskBank[x.id]).sort((a,b)=>a.title.localeCompare(b.title));
 let first=eu?choices.find(x=>x.match===d.id&&x.id===(example(d)||tracks(d)[0])?.[0]):choices.find(x=>x===d);
 let near=eu?choices.filter(x=>x.options.includes(d.id)):choices.filter(x=>x.id.startsWith(d.id.slice(0,2)));
 let pick=el('select');pick.setAttribute('aria-label','Occupation for task examples');pick.add(new Option('Choose the closest occupation',''));
 for(let r of [...new Set([first,...near,...(!first&&!near.length?choices:[])].filter(Boolean))])pick.add(new Option(r.title,r.id));
 pick.value=first?.id||(eu&&near.length===1?near[0].id:'');
 let body=el('div');
 root.replaceChildren(el('p',(eu?'These examples come from US occupations. Use only tasks that fit your local job. ':'Enter hours for the tasks you actually do. ')+(pick.length>2?'Changing the list resets your answers. ':'')+'Answers stay in this dialog.'),field7('Task examples · US O*NET',pick),body);
 function redraw(){
  body.replaceChildren();let items=taskBank[pick.value];if(!items){body.append(el('p','No automatic match. Choose a related occupation above and check each task before using it.'));return}
  let summary=el('div',null,'calc6'),list=el('div',null,'task6'),inputs=[];
  summary.setAttribute('aria-live','polite');
  function update(){
   let h=[0,0,0];inputs.forEach((x,i)=>h[items[i][0]]+=x.valueAsNumber||0);
   let otherHours=body.querySelector('.other7'),unrated=otherHours?.valueAsNumber||0;let total=h.reduce((s,n)=>s+n,unrated);summary.replaceChildren();
   if(total>168||otherHours&&!otherHours.validity.valid||inputs.some(x=>x.value!==''&&!x.validity.valid)){summary.append(el('strong','Enter nonnegative hours totaling at most 168.'));return}
   if(!total){summary.append(el('strong','Add hours to see your task mix.'));return}
   const hr=n=>Number(n.toFixed(2))+' h';
   summary.append(el('strong',hr(total)+' entered · '+hr(h[1]+h[2])+' in tasks flagged for AI assistance'));
   lines(summary,['Chat alone','Extra tools','Below threshold'],[h[1],h[2],h[0]],hr);
   summary.append(el('small',hr(unrated)+' unassessed. These are hours on tasks, not hours saved.'));
  }
  items.forEach(([rating,t])=>{let label=el('label'),input=el('input');input.type='number';input.inputMode='decimal';input.placeholder='0';input.min='0';input.max='168';input.step='any';input.oninput=update;let desc=el('span',t);desc.append(el('small',['Below threshold','Chat alone','Extra tools'][rating]));label.append(desc,input);list.append(label);inputs.push(input)});
  body.append(summary,el('p','In a 2023 study, human reviewers judged whether a chatbot alone or with extra software could cut task time by at least half at similar quality. Below threshold means neither met that test. Capabilities have changed.'),el('small','Weekly hours per task'),list,button('Clear hours',()=>{body.querySelectorAll('input[type=number]').forEach(x=>x.value='');body.querySelector('.result7').replaceChildren();update()},'outline'));
  plan7(d,body,items,inputs,summary,update,pick.selectedOptions[0].text);
  link(body,'Eloundou et al. · study and data','https://github.com/openai/GPTs-are-GPTs');update()
 }
 pick.onchange=redraw;redraw()
}
function moves(d){
 let a=show('Where could your skills transfer?');
 a.append(el('h3',heading(d)),el('p',eu?'These jobs share essential skills in European occupation profiles. Recommendations stay within your field.':'These related occupations share skills that US job analysts rated important. The closest skill profiles appear first.'));
 let picks=db.paths[d.id]||[];
 if(!picks.length){a.append(el('p','Too little shared skill evidence for a recommendation. Choose a job to compare manually.'),button('Compare jobs',compare,'solid'));return}
 for(let [id,shared,gaps] of picks){
  let x=rows.find(y=>y.id===id),b=el('section',null,'route6');
  b.append(el('h3',readable(x)),el('small',eu?'Field employment 2022–25 · '+change(x):'US projected jobs 2025–35 · '+pct(x.growth)),el('p','Shared skills include '+shared.join(' · ')+'.'));
  if(gaps.length)b.append(el('p','Skills to check — '+gaps.join(' · ')+'.'));
  b.append(button('Compare with my job',()=>{other=x;compare()},'outline'));a.append(b)
 }
 a.append(el('p','Try this with three current vacancies. Mark the requirements you can demonstrate, identify any mandatory qualifications and make a work sample for one missing skill.'),el('small','Based on occupations, not your personal qualifications or actual career moves. No prediction of hiring success.'));
 link(a,eu?'ESCO skills and occupations':'O*NET skills and related jobs',eu?'https://esco.ec.europa.eu/en/structure-esco-downloadable-datasets':'https://www.onetcenter.org/database.html')
}

const projects={
 '25-2021':'Take one lesson and design two ways to explain it. Try each with a learner and record what helped them understand the idea.',
 '29-1215':'Use a fictional case to compare a draft visit summary with your own notes. Mark omissions that would change follow-up care.',
 '13-2011':'Reconcile two sample ledgers with deliberate discrepancies. Show which errors a rule catches and which need investigation.',
 '35-1011':'Cost a menu for two different guest counts. Explain how you would avoid waste if a supplier cancels.',
 '41-2031':'Write responses to three tricky returns. Ask a teammate to flag promises that conflict with store policy.',
 '53-3032':'Plan two routes for a sample delivery. Explain what you would change for a delay, a rest break or a changed loading window.',
 '47-2152':'Draft a quote for a fictional repair. Separate known costs from items that require an on-site inspection.',
 '27-1024':'Turn a fictional brief into two contrasting designs. Test readability at phone size and document why you chose the final version.',
 '23-1011':'Summarize a public court ruling. Trace every claim to a passage in the decision and mark where legal judgment is needed.',
 '39-5012':'Create a consultation checklist that connects a client’s desired look to maintenance time, budget and hair condition.',
 '43-4171':'Plan a response to a double booking. Write the message to each guest and the rule for escalating an exception.',
 '35-3031':'Practice a busy service handover. Identify which guest requests need explicit confirmation from the kitchen.',
 '47-2031':'Create a cutting list for two material sizes. Compare waste and document the measurements to verify on site.',
 '15-1212':'Take a fictional security alert. Draft a one-page incident timeline, mark what still needs verification and explain when you would isolate a device. Ask a colleague to challenge your decision.',
 '15-2051':'Build a forecast with public data. Compare it with a simple baseline, identify who bears the cost of mistakes and explain when you would reject the model.',
 '15-1221':'Create a small evaluation set for an AI assistant. Record the failures and define a release criterion before comparing models.',
 '15-1252':'Build a small feature with an AI assistant. Show a test that catches a real defect, explain the fix and document how to roll it back.',
 '15-1241':'Draw a small network and mark single points of failure. Show how a failed connection would affect users and compare two recovery plans.',
 '15-1244':'In a lab, restore a test service from backup. Record recovery time and prove that the restored data is complete.',
 '15-1232':'Write a troubleshooting guide for a common sign-in issue. Have someone else follow it and note where a human needs to verify identity.',
 '11-3021':'Compare two IT investments in a one-page decision memo. Include ongoing costs, risk, success measures and a reason to stop.',
 '15-1253':'Choose one customer journey and write tests for a costly failure. Show how you would confirm the tests catch it.',
 '15-1242':'Use a sample database to compare query plans before and after a change. Check that results match and document the trade-off.',
 '43-9021':'Use a sample spreadsheet to flag duplicates and missing values. Measure how many errors the checks catch and list cases that require review.',
 '29-1141':'Use a fictional patient handover to practice spotting omissions. Explain what you would confirm in person before passing the information on.',
 '47-2111':'Prepare a sample estimate from a drawing. Highlight assumptions a qualified electrician must check on site before work starts.'
};
function guidance(a,d){
 let u=eu?db.us.find(x=>x.match===d.id&&x.id===(example(d)||(tracks(d).length===1?tracks(d)[0]:null))?.[0]):d,w=db.work[u?.id];
 let section=el('section',null,'practice');a.append(section);
 section.append(el('h3','A practical next step'));
 let tasks=w?.tasks||[];
 section.append(el('p',projects[u?.id]||(tasks.length?'Choose a task below. Make a short work sample using fictional information. Show what you checked, what could go wrong and when you would ask for help.':'Find three recent local job ads for this role. Pick a skill that appears twice and create a work sample that demonstrates it. Ask someone in the field to review it.')));
 if(tasks.length){
 let z=el('details');z.append(el('summary','See real tasks for '+u.title),el('small','US O*NET examples'+(eu?' for a related occupation. Local responsibilities can differ.':'.')));
 let ul=el('ul');for(let t of tasks)ul.append(el('li',t));z.append(ul);link(z,'Full O*NET job profile','https://www.onetonline.org/link/summary/'+u.id+'.00');section.append(z)
 }
 let options=eu?rows.filter(x=>x!==d&&x.id.slice(0,3)===d.id.slice(0,3)):w.near?.map(k=>rows.find(x=>x.id===k))||[];
 if(eu&&!options.length)options=rows.filter(x=>x!==d&&x.family===d.family);
 options=options.filter(Boolean);if(options.length&&!db.paths[d.id]?.length){
 section.append(el('h3',eu?'Compare jobs in this field':'Compare related careers'),el('small',eu?'Related by occupation group. Check qualifications before planning a move.':'O*NET related occupations. Each link opens a side-by-side comparison.'));
 let strip=el('div',null,'paths');for(let x of options.slice(0,3))strip.append(button(readable(x)+' →',()=>{other=x;compare()},'outline'));section.append(strip)
 }
}

function localize(){
 let m=db.markets[geo];
 for(let d of db.eu){
 d.pay=m.pay[d.id[0]]??null;d.payGroup=db.paygroups['OC'+d.id[0]];d.trend=m.trend[d.id.slice(0,2)]??null;d.country=place();
 let r=locPay(d);d.localAnnual=r?.amount??null;d.localTitle=r?.name||'';d.localYear=r?localSources[geo][0]:'';d.currency=r?localSources[geo][1]:'';d.localBasis=r?localSources[geo][3]:''
 }
}
function setup(){
 $('regional').onclick=paySources;
 for(let d of db.us){let a=db.work[d.id];d.past=a.past?Math.round((a.past[1]/a.past[0]-1)*1000)/10:null;[d.low,d.high]=a.range}

 for(let [k,v] of Object.entries(db.markets))$('country').add(new Option(k==='EU27_2020'?'European Union':v.name+(localSources[k]?' · local data':''),k));
 for(let d of db.us){
 let links=db.links[d.id],pair=[...examples,...tech].find(t=>t[0]===d.id&&links.includes(t[1]));
 d.options=links.filter(k=>k!=='?');d.match=pair?.[1]||(links.length===1&&links[0]!=='?'?links[0]:null);
 if(d.id==='15-1221')d.match=null;
 d.iloBand=international(d);
 d.rank=db.us.filter(x=>x.score<d.score).length/db.us.length;
 d.overlap=d.rank>=.75?'High':d.rank<.25?'Low':'Moderate'
 }
 $('country').onchange=()=>{geo=$('country').value;localize();overview();profile();results();table();draw();route()};
}
function overview(){
 $('chartTitle').textContent=eu?place()+' · ILO exposure':'US · Microsoft task overlap';
 $('regional').textContent=incomeSource()+' →';
 $('sample').querySelector('h2').textContent=(eu?place():'US')+' · compare careers';
 $('query').placeholder=eu?'Search EU roles, e.g. nurse':'Search US roles, e.g. nurse';
 $('subtitle').textContent=eu?'Explore 427 occupations. Check which tasks AI could help with, how employment has changed in your field and what workers earn.':'Compare 779 occupations by pay, projected job growth and how closely their tasks match the work people do with AI.';
 map8();
 let b=$('bench');b.replaceChildren();b.className=market();
 let h=el('div',null,'statrow');for(let [t,l] of [['Occupation',eu?place():'US'],[aiTitle(),eu?'ILO study':'Microsoft study'],[eu?'Field trend':'Job outlook',eu?'2022–25':'2025–35'],eu?localSources[geo]?[avg(geo)?'Group pay':'Annual pay',localSources[geo][0]+(avg(geo)?' mean':' est.')]:['Group pay','2022 mean']:['Annual pay','2025 median']]){let cell=el('span',t);cell.append(el('small',l));h.append(cell)}b.append(h);
 for(let [u,e,title] of [['43-9021','4132','Data entry clerk'],['15-1252','2512','Software developer'],['15-1212','2529',eu?'Security analyst¹':'Security analyst'],['29-1141','2221','Registered nurse'],['47-2111','7411','Electrician']]){
 let d=rows.find(x=>x.id===(eu?e:u)),r=button(null,()=>focusJob(d),'statrow'),m=el('span',level(d),'grade');
 let bars=el('i');bars.setAttribute('aria-hidden','true');
 let n=eu?bins8.indexOf(level(d))+1:['Low','Moderate','High'].indexOf(level(d))+1;
 for(let j=0;j<(eu?6:3);j++)bars.append(el('i',null,j<n?'on':''));m.prepend(bars);
 let v=eu?d.trend:d.growth;
 r.append(el('span',title),m,el('span',v==null?'—':pct(v),v==null?'':v<0?'minus':'plus'),el('span',eu?localSources[geo]?val(d,'localAnnual'):d.pay?annual(d):'—':money(d.wage)),el('span','→'));b.append(r)}
 $('caution').textContent=eu?(localSources[geo]?localSources[geo][3]+(geo==='ES'?' · annual group averages. ':' · monthly medians × 12. '):'Eurostat pay covers broad occupational groups. ')+'Employment trends cover whole fields. A dash means no usable match. ¹ Security is part of a wider network and database group.': 'The outlook shows projected changes in US employment. AI overlap is relative to other occupations. Neither predicts individual layoffs.';
 if(eu){
  const entries=Object.values(db.national[geo]||{}),groups=new Set(entries.map(r=>r.code)).size;
  const pay=entries.length?entries.length+' of '+rows.length+' roles match '+groups+' national pay groups.':'Only broad 2022 pay groups are available here.';
  $('scope').textContent=pay+(!rows.some(d=>d.trend!=null)?' No employment trend passed our quality checks.':'')
 }else $('scope').textContent='';
}
const heading=d=>eu&&d.id==='2529'?'Cybersecurity & related roles':eu&&d.id==='2519'?'Software & application specialists':readable(d);
function results(){
 let a=$('answer');a.replaceChildren();a.hidden=!chosen||!current;if(a.hidden)return;
 let d=current,group=tracks(d),row=el('div',null,'top');
 row.append(el('h2',heading(d)),button('Close',()=>{chosen=false;other=undefined;a.hidden=true;route();$('query').focus()}));a.append(row);
 a.append(el('small',eu?place():'United States'));
 if(heading(d)!==d.title){let detail=el('details');detail.append(el('summary','Which jobs are included?'),el('p',(eu?'ISCO-08 ':'SOC ')+d.id+' · '+d.title));a.append(detail)}
 if(eu&&group.length)a.append(el('small','Related specialties · '+group.map(t=>t[2]).join(', ')+'. Figures cover the wider occupation.'));
 a.append(signal7(d));
 let box=el('div',null,'blocks');function block(k,n,p){let b=metric(k,n);b.append(el('p',p));box.append(b)}
 block(aiTitle()+(eu?' · ILO':' · Microsoft'),level(d),aiNote());
 if(eu){
 let r=locPay(d);
 if(r)block((avg(geo)?'Annual group mean':'Annual pay estimate')+' · '+localSources[geo][0],unit(geo,r.amount),payText(geo,r));else block('Broad group only · 2022',annual(d),d.payGroup+' · '+place()+'. No local occupation figure. This is the gross annual average for the wider group.');
 block('Field employment · 2022–25',change(d),d.family+' · '+place()+'. This measures people employed, including those already in work.');
 }else{
 block('Employment · 2022–25',d.past==null?'Unavailable':past(d),d.past==null?'No suitable pair of wage and salary employment estimates.':'Change between two US surveys in May. Sampling and method changes may affect the comparison.');
 block('Typical annual pay',money(d.wage),'US median · 2025. The middle half earned '+money(d.low)+' to '+money(d.high)+'.');
 }a.append(box);
 let range=eu?locPay(d)?.range:db.work[d.id].range;
 if(range&&range[1]>range[0]){
 let g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.setAttribute('class','payScale');g.setAttribute('aria-hidden','true');g.setAttribute('viewBox','0 0 300 28');
 let x=10+280*((eu?d.localAnnual:d.wage)-range[0])/(range[1]-range[0]);
 for(let [tag,attrs] of [['rect',{x:10,y:11,width:280,height:6,rx:3,fill:'#b9cced'}],...([10,290,x].map(cx=>['circle',{cx,cy:14,r:cx===x?7:4,fill:'#174dc6'}]))]){
 let node=document.createElementNS(g.namespaceURI,tag);for(let [k,v] of Object.entries(attrs))node.setAttribute(k,v);g.append(node)}
 let host=box.children[eu?1:2];host.querySelector('strong').after(g);g.after(el('small','Low to high in the range · dot marks the median'))
 }
 if(eu){
 a.append(button('Compare pay across Europe →',()=>countries(d),'link'));
 if(locPay(d))link(a,'Pay source · '+localSources[geo][3],source9(geo,locPay(d)));
 if(geo==='DE')link(a,'Look up a specific German occupation in Entgeltatlas','https://web.arbeitsagentur.de/entgeltatlas/');
 if(geo==='EE')link(a,'Look up Estonian wages by occupation and county','https://palgad.stat.ee/en');
}
 let actions6=el('div',null,'actions6');
 for(let [t,h,fn] of [['Day rate calculator','Estimate your invoice target',rate8],['Pay and experience','Check what the range means',stages],['Career moves','Compare transferable skills',moves]]){
 let b=button(null,()=>fn(d));b.append(el('strong',t+' →'),el('small',h));actions6.append(b)}
 a.append(actions6); guidance(a,d);
 if(!eu){
 let z=el('details'),ref=ilo(d);
 z.append(el('summary','Compare with the international AI study'),el('p','The ILO estimates potential AI assistance across international job groups. Microsoft measured task overlap with chatbot use. The two scales answer different questions.'));
 if(ref)z.append(el('strong',ref.title+' · '+band(ref)+' exposure'));
 else z.append(el('p',d.options.length?'Several groups could match. No single ILO rating was assigned.':'No reliable international match.'));
 for(let k of d.options.filter(k=>k!==ref?.id)){let x=db.eu.find(y=>y.id===k);if(x)z.append(el('p',x.title+' · '+band(x)))}
 a.append(z)
 }
 let note=example(d)?.[4]||(group.length===1?group[0]?.[4]:null);if(note)a.append(el('h3','What could change at work'),el('p',note));
 if(!eu)a.append(el('small','The chatbot measure excludes physical automation.'+(d.robot==null?' No separate robotics estimate is available.':' Robotics score of '+val(d,'robot')+' out of 3. Higher scores mean robots can handle tasks in less predictable settings.')));
 let action=el('div',null,'actions');action.append(button('Compare jobs',compare,'solid'),button('Copy link',share,'outline'),button('Sources',method));a.append(action)
}
function sectorView(){
 $('sectors').replaceChildren();for(const [title,sub,,,path] of sectors){let b=button(null,()=>browse(title));b.setAttribute('aria-pressed',String(filter===title));let icon=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(icon.namespaceURI,'path');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');p.setAttribute('d',path);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.8');p.setAttribute('stroke-linejoin','round');p.setAttribute('stroke-linecap','round');icon.append(p);b.append(icon,title,el('small',sub));$('sectors').append(b)}
}
function browse(title){other=undefined;$('more').open=false;filter=title;chosen=false;$('query').value='';$('matches').hidden=true;$('list').hidden=false;sort='title';dir=1;refresh();$('list').scrollIntoView()}
const clean10=q=>q.toLowerCase().trim().replace(/^(?:senior|junior|sr\.?|jr\.?)\s+/,'').replace(/[-/]+/g,' ').replace(/\s+/g,' ');
const shortcuts10={'soc analyst':['15-1212','2529'],'security analyst':['15-1212','2529'],'cybersecurity analyst':['15-1212','2529'],'information security analyst':['15-1212','2529'],'nurse':['29-1141','2221'],'rn':['29-1141','2221'],'software engineer':['15-1252','2512'],'software developer':['15-1252','2512'],'data scientist':['15-2051','2120'],'it support':['15-1232','3512'],'ai engineer':['15-1221','2519'],'machine learning engineer':['15-2051','2120'],'ciso':['11-3021','1330'],'security operations analyst':['15-1212','2529']};
function exact10(d,input){
 const q=clean10(input);
 return (Object.hasOwn(shortcuts10,q)&&shortcuts10[q][+eu]===d.id)||[d.id,d.title,readable(d),heading(d),...tracks(d).map(t=>t[2])].some(t=>clean10(t)===q)
}
function matches(){
 let q=clean10($('query').value);if(!q)return [];
 let words=q.split(' ');
 return rows.filter(d=>{
  if(exact10(d,q))return true;
  let key=clean10([d.title,heading(d),aliases(d),example(d)?.[3]||'',d.id].join(' '));
  return words.every(w=>w.length<=2?key.split(' ').includes(w):key.includes(w))
 }).sort((a,b)=>weight(b)-weight(a)||a.title.localeCompare(b.title));
 function weight(d){return (exact10(d,q)?100:0)+(clean10(readable(d)).startsWith(q)?12:0)+(example(d)?5:0)+(tracks(d).length?1:0)}
}
function suggest(){
 let a=$('matches'),list=matches();a.replaceChildren();a.hidden=!$('query').value.trim();for(let d of list.slice(0,8))a.append(button(heading(d)+(eu&&tracks(d).length?' · wider group':''),()=>focusJob(d)));
 if(!list.length)a.append(el('p','No match yet. Try a shorter job title or explore a field below.'));if(list.length>8)a.append(button('See all '+list.length+' matches',()=>{a.hidden=true;filter='All roles';chosen=false;other=undefined;$('list').hidden=false;refresh();$('list').scrollIntoView()},'link'))
}
$('query').oninput=suggest;$('query').onfocus=suggest;$('find').onsubmit=e=>{e.preventDefault();let list=matches(),d=list[0];if(list.length>1&&!exact10(d,$('query').value)){$('matches').hidden=true;filter='All roles';chosen=false;other=undefined;$('list').hidden=false;sort='title';dir=1;refresh();$('list').scrollIntoView()}else if(d)focusJob(d);else if(!$('query').value.trim())browse('All roles');else suggest()};
document.addEventListener('focusin',e=>{if(!e.target.closest('.intro'))$('matches').hidden=true});
document.addEventListener('click',e=>{if(!e.target.closest('.intro'))$('matches').hidden=true});
$('query').onkeydown=e=>{if(e.key==='Escape')$('matches').hidden=true;if(e.key==='ArrowDown'&&!$('matches').hidden){e.preventDefault();$('matches').querySelector('button')?.focus()}};
$('all').onclick=()=>browse('All roles');

function init(region,id,second){
 $('matches').hidden=true;
 chosen=false;$('list').hidden=true;$('matches').hidden=true;$('more').open=false;
 eu=region==='eu';$('loc').hidden=!eu;localize();rows=eu?db.eu:db.us;current=rows.find(d=>d.id===id)||rows.find(d=>d.id===tech[0][+eu]);other=rows.find(d=>d.id===second&&d!==current);
 chosen=current.id===id; for(const k of ['us','eu'])$(k).setAttribute('aria-pressed',String(k===market().toLowerCase()));
 overview();
 $('legend').replaceChildren();for(const [c,l] of eu?[['#518881','Little or none'],['#386eb6','Some to moderate'],['#8555b0','Substantial to highest']]:[['#00846d','Growth ≥ 3.5%'],['#637eab','Growth 0–3.4%'],['#ce603c','Decline']]){let span=el('span'),i=el('i');i.style.backgroundColor=c;span.append(i,l);$('legend').append(span)}
 $('axis').replaceChildren();for(const [k,l] of eu?[['trend','Field trend'],['pay','Group pay'],['sd','Task differences']]:[['wage','Median pay'],['growth','Job growth'],['robot','Robotics']])$('axis').add(new Option(l,k));
 $('query').value='';filter='All roles';sort='score';dir=-1;refresh();if(other)compare()
}
function refresh(){
 $('all').textContent='Browse all '+rows.length+' jobs';
 const selected=sectors.find(t=>t[0]===filter);
 filtered=selected?rows.filter(d=>selected[2+Number(eu)].split(' ').some(code=>d.id.startsWith(code))):$('query').value.trim()?matches():[...rows];
 sectorView();
 if(!filtered.includes(current)||(!chosen&&$('query').value.trim())){current=filtered[0];other=undefined};$('compare').disabled=!current;page=0;profile();results();table();draw();
}
function route(second){if(!current||(!chosen&&!second)){history.replaceState(null,'',location.pathname+(eu?'#eu///'+geo:''));return}history.replaceState(null,'','#'+market().toLowerCase()+'/'+current.id+'/'+(second?.id||'')+(eu?'/'+geo:''))}
function metric(label,value){let b=el('div');b.append(el('small',label),el('strong',value));return b}
function profile(){
 const a=$('profile');a.replaceChildren();if(!current){chosen=false;other=undefined;route();a.append(el('h2','No matching roles'),button('Clear filters',()=>init(market().toLowerCase()),'outline'));return}
 let d=current;route();let title=el('div');title.append(el('small',(eu?'ISCO-08 ':'SOC ')+d.id+' · '+market()),el('h2',name(d)));a.append(title);
 if(eu&&tracks(d).length)a.append(el("small","Related jobs · "+tracks(d).map(t=>t[2]).join(", ")+" (wider group)"));let m=el('div',null,'metrics');for(let [l,k] of eu?[['AI score','score'],['Task differences','sd'],['Field trend','trend'],['Group pay · 2022','pay'],['AI exposure','band']]:[['Median pay','wage'],['Projected growth · 2025–35','growth'],['Jobs in 2025','employment'],['Robotics / 3','robot']])m.append(metric(l,val(d,k)));a.append(m);
 let rank=rankOf(d);
 let box=el('div');box.append(el('strong',eu?'International task exposure':'AI applicability · '+val(d,'score')),el('div',null,'meter'),el('small','Higher than '+rank+'% of listed '+market()+' occupations'));let fill=el('div');fill.style.width=rank+'%';box.querySelector('.meter').append(fill);a.append(box);
 a.append(el('p',eu?place()+' · '+d.family+' employment, 2022–25. Annual average pay for '+d.payGroup+', 2022.':d.growth<0?'BLS projects a decline in headcount. Replacement hiring can still create openings.':'Projected employment growth is '+(d.growth===3.5?'equal to':d.growth>3.5?'above':'below')+' the US benchmark of 3.5%.'));
 if(tracks(d).length)a.append(button('What this means at work',()=>guide(d),'link'));
 const act=el('div',null,'actions');act.append(button('Copy link',()=>{chosen=true;route();share()},'solid'),button('Share card',card));a.append(act)
}
function pick(d){if($('more').open&&document.activeElement?.closest('table')==null){current=d;other=undefined;chosen=true;profile();results();draw();if(innerWidth<951)$('profile').scrollIntoView({block:'nearest'})}else focusJob(d)}
function table(){
 $('list').querySelector('.scroll').scrollTop=0;
 $('count').textContent=(filter==='All roles'?'':filter+' · ')+filtered.length+(filtered.length===1?' job':' jobs');let h=el('tr');$('head').replaceChildren(h);
 for(const [k,v] of Object.entries($('more').open?fields():eu?{title:'Job title',band:'AI exposure',trend:'Field trend 2022–25',...(localSources[geo]?{localAnnual:'Local pay '+localSources[geo][0]}:{pay:'Group pay 2022'})}:{title:'Job title',score:'AI task overlap',past:'Trend 2022–25',growth:'Jobs 2025–35',wage:'Annual pay'})){let th=el('th');th.scope='col';if(k===sort)th.setAttribute('aria-sort',dir===1?'ascending':'descending');th.append(button(v+(k===sort?(dir===1?' ▴':' ▾'):''),()=>{dir=sort===k?-dir:k==='title'?1:-1;sort=k;page=0;table()}));h.append(th)}
 filtered.sort((a,b)=>sort==='band'?dir*(['Not Exposed','Minimal Exposure','Gradient 1','Gradient 2','Gradient 3','Gradient 4'].indexOf(a.band)-['Not Exposed','Minimal Exposure','Gradient 1','Gradient 2','Gradient 3','Gradient 4'].indexOf(b.band)):a[sort]==null?(b[sort]==null?0:1):b[sort]==null?-1:dir*(typeof a[sort]==='string'?a[sort].localeCompare(b[sort]):a[sort]-b[sort]));
 $('body').replaceChildren();for(let d of filtered.slice(page*15,page*15+15)){let tr=el('tr');if(d===current)tr.className='active';for(let k in ($('more').open?fields():eu?{title:1,score:1,trend:1,[localSources[geo]?'localAnnual':'pay']:1}:{title:1,score:1,past:1,growth:1,wage:1})){let td=el('td');td.append(k==='title'?button(readable(d),()=>focusJob(d)):k==='score'&&!$('more').open?level(d):val(d,k));tr.append(td)}$('body').append(tr)}
 $('page').textContent=filtered.length?'Page '+(page+1)+' of '+Math.ceil(filtered.length/15):'No matches';$('prev').disabled=!page;$('next').disabled=(page+1)*15>=filtered.length
}
function draw(){
 if(!db||!canvas.clientWidth)return;let W=canvas.clientWidth,H=canvas.clientHeight,r=devicePixelRatio||1;canvas.width=W*r;canvas.height=H*r;let c=canvas.getContext('2d');c.scale(r,r);
 let k=$('axis').value,L=56,R=W-16,T=22,B=H-52,max=eu?.75:.5;
 let ticks={wage:[30000,50000,75000,100000,150000,250000,500000,600000],growth:[-60,-40,-20,0,20,40,60],robot:[0,.5,1,1.5,2,2.5,3],trend:[-60,-30,0,30,60,90,130],pay:[0,25000,50000,75000,100000,125000,160000],sd:[0,.05,.1,.15,.2,.25,.3,.35]}[k];
 let scale=k==='wage'?Math.log:n=>n,lo=scale(ticks[0]),hi=scale(ticks.at(-1)),x=n=>L+n/max*(R-L),y=n=>B-(scale(n)-lo)/(hi-lo)*(B-T);
 c.font='12px system-ui';c.fillStyle='#546e71';c.strokeStyle='#e2eae8';c.lineWidth=1;
 for(let n of ticks){let py=y(n);c.textAlign='right';c.fillText(k==='wage'?'$'+compact(n):k==='growth'||k==='trend'?n+'%':compact(n),L-8,py+4);c.beginPath();c.moveTo(L,py);c.lineTo(R,py);c.stroke()}
 c.textAlign='center';for(let j=0;j<=5;j++){let px=x(max*j/5);c.fillText((max*j/5).toFixed(eu?2:1),px,B+19);c.beginPath();c.moveTo(px,T);c.lineTo(px,B);c.stroke()}
 c.font='bold 13px system-ui';c.fillText(eu?'ILO task exposure · 2025':'Microsoft AI applicability',(L+R)/2,H-5);
 points=filtered.filter(d=>d[k]!=null).map(d=>({d,x:x(d.score),y:y(d[k])}));let seen=new Set();
 for(let p of points){let key=p.x+'-'+p.y;if(seen.has(key))continue;seen.add(key);c.globalAlpha=points.length>100?.52:.85;c.fillStyle=color(p.d);c.beginPath();c.arc(p.x,p.y,points.length>100?3.7:5,0,7);c.fill()}
 c.globalAlpha=1;
 const taken=[];for(let p of [...points].sort((a,b)=>Number(b.d===current)-Number(a.d===current))){
 let d=p.d,active=d===current,t=(eu&&tracks(d).length?name(d):tracks(d)[0]?.[2])||({'27-3091':'Translators','29-1021':'Dentists','53-2011':'Airline pilots','41-9041':'Telemarketers','4132':'Data entry','2310':'University teaching','2211':'General practitioners','2513':'Web developers','8322':'Car drivers'})[d.id];
 if(!active&&(!t||taken.length>=(W<520?4:10)))continue;
 if(active){c.beginPath();c.arc(p.x,p.y,7,0,7);c.fillStyle='#003e39';c.fill();c.strokeStyle='white';c.lineWidth=2;c.stroke()}
 t=t||name(d);if(t.length>26)t=t.slice(0,24)+'…';c.font=(active?'bold ':'')+'12px system-ui';let width=c.measureText(t).width+14;
 for(let [dx,dy] of [[10,-25],[-width-10,-25],[10,5],[-width-10,5],[0,-30],[0,10]]){
 let left=Math.max(L,Math.min(R-width,p.x+dx)),top=p.y+dy;if(!active&&points.some(z=>z.d===current&&z.x>left-7&&z.x<left+width+7&&z.y>top-7&&z.y<top+28))continue;if(top<0||top+21>B+5||taken.some(([a,b,w])=>left<a+w+3&&left+width+3>a&&Math.abs(top-b)<24))continue;
 taken.push([left,top,width]);c.fillStyle=active?'#063e3b':'#ffffffec';c.beginPath();c.roundRect(left,top,width,21,5);c.fill();c.fillStyle=active?'white':'#213f45';c.fillText(t,left+width/2,top+15);break}}
 $('note').textContent=({wage:'US yearly pay in 2025. Equal steps up the chart show equal percentage increases.',growth:'US employment change, 2025–35.',robot:'Anthropic robotics index, 0–3. '+(filtered.length-points.length)+' unmatched roles omitted.',trend:place()+' · Employment change across fields, 2022–25 (%). Missing or unreliable values omitted.',pay:place()+' · Gross annual averages for broad occupational groups, 2022 (€).',sd:'Higher values mean AI can help much more with some tasks than others.'})[k]+' Exposure does not predict job loss.'+(points.length>seen.size?' Some points overlap. Use the table to select each role.':'');
}
function hit(e){let r=canvas.getBoundingClientRect(),best,dist=14;for(let p of points){let n=Math.hypot(e.clientX-r.left-p.x,e.clientY-r.top-p.y);if(n<dist){best=p;dist=n}}return best}
canvas.onpointermove=e=>{let p=hit(e),a=$('tip');a.hidden=!p;canvas.style.cursor=p?'pointer':'default';if(p){a.textContent=name(p.d)+' · '+val(p.d,'score')+' · '+val(p.d,$('axis').value);a.style.left=Math.max(0,Math.min(p.x+8,canvas.clientWidth-a.offsetWidth))+'px';a.style.top=Math.max(0,p.y-a.offsetHeight-8)+'px'}};
canvas.onpointerleave=()=>{$('tip').hidden=true};canvas.onclick=e=>{let p=hit(e);if(p)pick(p.d);$('tip').hidden=true};
function show(title){let a=$('content'),h=el('h2',title);h.id='modalTitle';a.replaceChildren(h);if(!modal.open)modal.showModal();modal.scrollTop=0;return a}
function guide(d){let a=show(d?heading(d):'Tech careers · '+(eu?place():'US'));a.append(el('p','These examples show how work could change. Each link opens the closest job group we have data for. The figures cover people at all experience levels.'));for(let t of d?tracks(d):tech){let role=rows.find(x=>x.id===t[+eu]);a.append(el('h3',t[2]),el('p',t[4]),button('View '+heading(role),()=>{modal.close();init(market().toLowerCase(),role.id);$('answer').scrollIntoView({block:'nearest'})},'outline'))}
 if(eu){a.append(el('p','Several specialties can share one occupational group. Pay and employment cover the group.'));return}
 a.append(el('h3','Does experience matter?'),el('p','Stanford’s August 2026 payroll study found a relative employment gap for workers aged 22–25 in exposed US occupations, primarily through reduced hiring. Experienced workers showed no comparable gap. This is descriptive evidence across occupations, with no causal estimate for any individual role.'));link(a,'Stanford employment indicators','https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/')}
function link(a,t,url){let dest=new URL(url,location.href);if(dest.protocol!=='https:'&&dest.origin!==location.origin)return;let l=el('a',t);l.href=dest.href;l.target='_blank';l.rel='noopener noreferrer';let p=el('p');p.append(l);a.append(p)}
function method(){
 const a=show(eu?'How the EU figures work':'How the US figures work');
 function part(title,text,...links){a.append(el('h3',title),el('p',text));for(let l of links)link(a,...l)}
 if(eu){
  part('AI exposure · ILO','The 2025 ILO study estimates which tasks generative AI could assist with. We show six bands, from very little to very high. Each international occupation has the same rating in every country. These are potential capabilities, not local adoption rates.',['ILO–NASK · Working Paper 140','https://www.ilo.org/sites/default/files/2025-05/WP140_web.pdf']);
  part('Employment in '+place(),'The change from 2022 to 2025 covers the whole occupation family, ages 15–74. Several jobs share a trend. Missing, unreliable and broken series are suppressed. Small fields can fluctuate.'+(geo==='ES'?' Spain uses a different employment definition.':''),['Eurostat · Labour Force Survey','https://ec.europa.eu/eurostat/databrowser/view/lfsa_egai2d/default/table?lang=en']);
  let source=localSources[geo];
  if(source)part('Local pay · '+place(),source[3]+' · '+source[0]+'. '+({CZ:'Wage-sector monthly medians × 12, quality A occupation codes.',DE:'Selected related German full-time occupations. Monthly medians × 12.',ES:'Annual averages matched to broad Spanish occupation groups.',SE:'Annualized monthly medians, with selected related roles. Ranges cover the middle half.',FI:'Preliminary full-time monthly earnings × 12. Ranges cover the middle 80%.'})[geo],[source[3],source[4]]);
  part('Broad pay benchmarks','Where a local occupation is missing, the profile shows the 2022 gross annual average for a much wider group. The survey covers employers with at least ten employees in selected industries. Amounts are in euros, without cost-of-living adjustments.',['Eurostat · Structure of Earnings Survey','https://ec.europa.eu/eurostat/databrowser/view/earn_ses22_28/default/table?lang=en']);
  part('Career paths','We compare essential skills in ESCO occupations within the same field. Skills shared across several profiles carry more weight.',['European Commission · ESCO','https://esco.ec.europa.eu/en/use-esco/download']);
 }else{
  part('AI task overlap · Microsoft','Researchers compared Copilot conversations from 2024 with the tasks of US occupations. We use 779 published scores with matching wage data. Low means the bottom quarter, high the top quarter, and moderate the middle half. These relative bands are CareerAtlas labels. They do not measure jobs at risk.',['Microsoft Research · Working with AI','https://github.com/microsoft/working-with-ai']);
  part('Pay and projected jobs','The 2025 wage is the national median. The outlook is the projected percentage change in employment from 2025 to 2035. Many factors affect this projection.',['US Bureau of Labor Statistics · projections and wages','https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm']);
  part('Recent employment','We compare May 2022 and May 2025 national employment estimates for matching occupations with relative standard errors no higher than 10% at both dates. Changes in survey methods may affect the comparison.',['BLS · employment and wage estimates','https://www.bls.gov/oes/tables.htm']);
  part('Other measures','The optional ILO comparison estimates potential AI assistance by international job group. A US job may match several groups. The separate Anthropic robotics index describes physical tasks.',['ILO · 2025 exposure study','https://www.ilo.org/sites/default/files/2025-05/WP140_web.pdf'],['Anthropic · robot exposure','https://huggingface.co/datasets/Anthropic/EconomicIndex/tree/main/robot_exposure']);
  part('Career paths','We rank related occupations using the importance of the skills they share. Suggested moves are starting points for research.',['O*NET · US Department of Labor','https://www.onetcenter.org/database.html'])
 }
 part('Your workweek',(eu?'The task planner uses a US reference occupation. Check that the tasks fit your local job. ':'')+'Human reviewers in 2023 judged whether AI could cut task time by half at similar quality. Your report counts time on those tasks. It cannot measure hours saved or predict a layoff. Career advice is editorial.',['Task ratings · Eloundou et al.','https://github.com/openai/GPTs-are-GPTs']);
 part('Privacy and reuse','Your entries stay in this browser. Downloaded reports contain personal answers. Shared links include occupation and market. Hosting providers may keep request logs.',['Credits and licences for all markets','credits.txt'])
}
function compare(){
 if(!current)return;let a=show('Compare jobs · '+(eu?place():market()));a.append(el('p','Choose two jobs. Neither AI ratings nor employment trends can predict who will lose a job.'));let grid=el('div',null,'compareGrid');a.append(grid);
 other=other&&other!==current?other:rows.find(d=>d.id===tech[current.id===tech[1][+eu]?0:1][+eu]);
 for(let i of [0,1]){let d=i?other:current,col=el('div'),s=el('select');s.setAttribute('aria-label','Role '+(i+1));for(let r of [...rows].sort((a,b)=>a.title.localeCompare(b.title)))if(r!==(i?current:other))s.add(new Option(heading(r),r.id));s.value=d.id;s.onchange=()=>{let x=rows.find(d=>d.id===s.value);if(i)other=x;else{chosen=true;current=x;filter='All roles';$('query').value='';refresh()}compare()};col.append(s,el('h3',heading(d)));col.append(metric(aiTitle(),level(d)));for(let [k,l] of Object.entries(eu?{trend:'Field employment · 2022–25',...(!locPay(d)?{pay:'Broad group mean · 2022'}:{})}:{wage:'Typical annual pay',growth:'Projected jobs · 2025–35'}))col.append(metric(l,val(d,k)));if(eu&&locPay(d))col.append(metric(localSources[geo][0]+(avg(geo)?' group mean':' annual estimate'),unit(geo,d.localAnnual)),el('small',localSources[geo][3]));if(!eu)col.append(metric('Employment · 2022–25',past(d)),metric('Middle 50% · 2025',money(d.low)+' – '+money(d.high)));if(eu)col.append(el('p','Employment · '+d.family),el('p','Pay · '+(d.localTitle||d.payGroup)));grid.append(col)}
 route(other);a.append(el('p',eu?place()+' · Employment trends cover job families. Check the pay groups and years before comparing.':'US median annual wage, 2025. Employment change, 2025–35.'),button('Copy comparison link',share,'solid'))
}
async function share(){try{await navigator.clipboard.writeText(location.origin+location.pathname+location.hash);$('status').textContent='Link copied';clearTimeout(timer);timer=setTimeout(()=>$('status').textContent='',1900)}catch{prompt('Copy this link',location.origin+location.pathname+location.hash)}}
function save(url,file){let a=el('a');a.href=url;a.download=file;a.click()}
function card(){if(current)studio8(current)}
$('csv').onclick=()=>{const keys=['id',...Object.keys(fields()),...(eu?['family','country','payGroup','localAnnual','localYear','localBasis','currency','localTitle']:['overlap','match','iloBand','past','low','high'])];let data=[keys,...filtered.map(d=>keys.map(k=>d[k]??''))].map(r=>r.map(v=>'"'+(typeof v==='string'&&/^[\s]*[=+@-]/.test(v)?"'"+v:String(v)).replaceAll('"','""')+'"').join(',')).join('\r\n');let url=URL.createObjectURL(new Blob([data],{type:'text/csv'}));save(url,'CareerAtlas-'+market()+'.csv');setTimeout(()=>URL.revokeObjectURL(url),2000)};
$('close').onclick=()=>modal.close();modal.onclose=()=>{if(!modal.open){$('content').replaceChildren();route()}};$('method').onclick=$('sources').onclick=method;$('guide').onclick=()=>guide();$('compare').onclick=compare;$('axis').onchange=draw;
for(let k of ['us','eu'])$(k).onclick=()=>{if(k!==market().toLowerCase()){let mapped=chosen&&current?(eu?db.us.find(x=>x.match===current.id&&x.id===(example(current)||tracks(current)[0])?.[0])?.id||(db.us.filter(x=>x.match===current.id).length===1?db.us.find(x=>x.match===current.id)?.id:undefined):current.match):undefined,missing=chosen&&!mapped;init(k,mapped);if(mapped&&chosen)$('subtitle').textContent='Showing a related occupation. The job group and AI measure differ between markets.';if(missing)$('subtitle').textContent='No direct match in this market. Search again to choose a related job.'}};
for(let k of ['prev','next'])$(k).onclick=()=>{page+=k==='prev'?-1:1;table();$('count').scrollIntoView({block:'nearest'})};
$('more').ontoggle=()=>{if(db){table();draw()}};new ResizeObserver(draw).observe(canvas);function start(){if(modal.open)modal.close();geo='EU27_2020';let [m,i,j,g]=location.hash.slice(1,110).split('/');if(Object.hasOwn(db.markets,g))geo=g;$('country').value=geo;init(m,i,j);if(chosen&&!other)$('answer').scrollIntoView()}
loadData9('data.json').then(data=>{db=data;setup();start();window.onhashchange=start}).catch(e=>{$('subtitle').textContent='Unable to load data. Reload the hosted page.';console.error(e)});
