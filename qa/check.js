const frame=document.querySelector('iframe'),log=document.querySelector('#log');
const assert=(ok,t)=>{if(!ok)throw Error(t);log.append(document.createElement('br'),'Pass · '+t)};
async function check(){
 let doc=frame.contentDocument, w=frame.contentWindow, get=s=>doc.querySelector(s),wait=async s=>{for(let i=0;i<100;i++){if(get(s))return get(s);await new Promise(r=>setTimeout(r,80))}throw Error(s)};
 (await wait('.signal7 .solid')).click();
 let number=await wait('.task6 input');number.value=7;number.dispatchEvent(new Event('input',{bubbles:true}));
 get('.result7').previousElementSibling.click();
 let report=get('.result7 a.file8'),html=await (await fetch(report.href)).text(),copy=new DOMParser().parseFromString(html,'text/html');
 assert(report.download.endsWith('.html')&&copy.body.innerText.includes('7 of 7 hours')&&html.includes('CareerAtlas'),'personal HTML file contains calculated hours');
 assert(!copy.querySelector('script,input,form,iframe,img,link')&&html.includes('Content-Security-Policy'),'offline report without executable scripts or remote embeds');
 report.nextElementSibling.click();
 let sel=get('.studio8 select');
 for(let [key,width,height] of [['wide',1200,630],['tall',1080,1350]]){
  sel.value=key;sel.dispatchEvent(new Event('change'));
  let a=get('.studio8 a.file8'),blob=await(await fetch(a.href)).blob(),png=await createImageBitmap(blob);
  assert(blob.type==='image/png'&&png.width===width&&png.height===height&&a.download.endsWith('.png'),key+' PNG decoded at '+width+' × '+height)
 }
 assert(!get('.studio8 textarea').value.includes('7 / 7'),'suggested post omits personal answers by default');
 get('.studio8 input').click();assert(get('.studio8 textarea').value.includes('7 / 7'),'explicit consent adds hours');
 number.value=8;number.dispatchEvent(new Event('input',{bubbles:true}));assert(!get('.result7 a'),'stale report cleared on edits');
 log.prepend(' Complete.')
}
frame.onload=()=>check().catch(e=>log.prepend(' Error '+e.message));
