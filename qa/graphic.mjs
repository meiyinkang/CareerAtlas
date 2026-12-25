import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {us}=JSON.parse(fs.readFileSync('dist/data.json'));
const mint='#89e7ca',white='#ffffff',fog='#c8d7e8',blue='#102342',rule='#3c526f';
const cmd=['-size','1080x1350','xc:'+blue];
function rect(x,y,w,h,c){cmd.push('-fill',c,'-draw','rectangle '+x+','+y+' '+(x+w)+','+(y+h))}
function text(t,x,y,size,c=white,weight='400Regular'){cmd.push('-font','/usr/share/fonts/truetype/artifacts/inter/Inter_'+weight+'.ttf','-pointsize',String(size),'-fill',c,'-annotate','+'+x+'+'+y,t.replaceAll('%','%%'))}
const bold='700Bold';
rect(0,0,1080,12,mint);text('CareerAtlas',62,93,40,white,bold);text('US    /    BETA 0.10.0',667,90,25,mint,bold);
text('AI overlap and',58,226,86,white,bold);text('job growth',58,320,86,mint,bold);
text('Two jobs rank high. Their forecasts diverge.',62,400,36);
let points=[['43-9021','4132','Data entry clerks'],['15-1252','2512','Software developers'],['15-1212','2529','InfoSec analysts'],['29-1141','2221','Registered nurses'],['47-2111','7411','Electricians']];
for(let [s,x] of [['Occupation',62],['AI task overlap',452],['Median pay',706],['Jobs',910]])text(s,x,511,26,fog,bold);
for(let [s,x] of [['US role',62],['Relative level',452],['2025',706],['2025–35',910]])text(s,x,551,23,fog);
points.forEach(([id,k,n],i)=>{
 let r=us.find(x=>x.id===id),rank=us.filter(x=>x.score<r.score).length/us.length,b=rank<.25?0:rank<.75?1:2,y=633+99*i;
 rect(62,y-53,956,1,rule);text(n,62,y,31,white,bold);text(['Low','Moderate','High'][b],452,y-7,29);
 for(let j=0;j<3;j++)rect(453+j*28,y+9,21,7,j<=b?mint:rule);
 text('$'+r.wage.toLocaleString('en-US'),706,y,30);text((r.growth>0?'+':'')+r.growth.toFixed(1)+'%',905,y,29,r.growth>0?mint:'#ffbf96',bold)
});
rect(62,1076,956,1,rule);text('Job growth is projected. AI overlap measures tasks.',62,1137,32,white,bold);
text('Neither tells you the odds of losing your job.',62,1182,30);
text('AI overlap ranks 779 jobs by how closely their tasks match Copilot use.',62,1250,23,fog);
text('Sources   US BLS · Microsoft Research',62,1301,24,fog);text('By MeiYin Kang',826,1301,23,mint);
execFileSync('magick',[...cmd,'-depth','8',process.argv[2]]);
