const el=s=>document.querySelector(s),fr=location.search.includes('fr'),L=(f,e)=>fr?f:e;
document.documentElement.lang=fr?'fr':'en';
const locale=fr?'fr-FR':'en-GB';
const date=s=>new Date(s+'T12:00:00Z').toLocaleDateString(locale,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const one=el('#one'),two=el('#two'),metric=el('#metric'),year=el('#year'),time=el('#time'),svg=el('svg');
const colors=['#79efc2','#ffbc70'];
async function init(){
const {dates,series}=await (await fetch('archive.json')).json();
const countries=Object.keys(series);
el('#period').textContent=L('Archives','Archive')+' · '+date(dates[0])+' – '+date(dates.at(-1))+' · '+countries.length+' '+L('pays et territoires','countries and territories');
const labels=L(['Pays ou territoire','Comparer avec','Indicateur','Période'],['Country or territory','Compare with','Metric','Period']);
document.querySelectorAll('label span').forEach((node,i)=>node.textContent=labels[i]);
for(const field of [one,two])for(const name of countries)field.add(new Option(name,name));
one.value='Morocco';two.value='Tunisia';
for(const m of L(['Cas confirmés','Décès déclarés'],['Confirmed cases','Reported deaths']))metric.add(new Option(m));
for(const y of [L('Toute la période','All dates'),'2020','2021','2022'])year.add(new Option(y));
time.ariaLabel=L('Date observée','Observation date');
el('footer').textContent=L('Cumuls bruts au premier relevé puis au dernier relevé de chaque mois. Avril 2022 s’arrête au 16. Les écarts ne tiennent pas compte de la population ni des pratiques de dépistage.','Raw totals at the first observation and the last available date each month. April 2022 ends on the 16th. Differences do not account for population or testing practices.')+' · ';
const link=document.createElement('a');
link.href='https://github.com/Hamzakiry/covid-main/blob/7302968c5a0c62a4141fc8337d37b5589f857f71/data/countries-aggregated.csv';
link.target='_blank';link.rel='noopener';link.textContent='Source CSV';el('footer').append(link);
let ids=[],left=0,right=0;
function reset(){
 ids=dates.map((_,i)=>i).filter(i=>!year.selectedIndex||dates[i].startsWith(year.value));
 time.max=ids.length-1;time.value=time.max;draw();
}
function values(c){return ids.map(i=>series[c][i][metric.selectedIndex])}
function draw(){
const cs=[one.value,two.value],arr=cs.map(values),k=Number(time.value),n=ids.length;
const W=svg.clientWidth;if(!W)return;
const small=W<550,H=small?220:272,top=18,base=H-36;
left=small?55:73;right=W-12;
const peak=Math.max(1,...arr.flat()),step=10**Math.floor(Math.log10(peak/4)),max=4*step*Math.ceil(peak/(4*step));
const x=i=>left+(right-left)*(i/(n-1)),y=v=>base-(base-top)*v/max;
el('#headline').textContent=metric.value+L(' · cumul',' · cumulative');
el('#stamp').textContent=date(dates[ids[k]]);time.setAttribute('aria-valuetext',el('#stamp').textContent);
el('.stats').replaceChildren();
cs.forEach((c,j)=>{const card=document.createElement('article');card.style.setProperty('--c',colors[j]);const label=document.createElement('span'),count=document.createElement('strong');label.textContent=c;count.textContent=arr[j][k].toLocaleString(locale);card.append(label,count);el('.stats').append(card)});
svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('aria-label',el('#headline').textContent+' · '+cs.join(' / '));
svg.replaceChildren();
function mark(tag,attrs,text=''){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,val] of Object.entries(attrs))node.setAttribute(key,val);
 node.textContent=text;svg.append(node);
}
const font={fill:'#b4c9df','font-size':11,'text-anchor':'end'};
for(let i=0;i<=4;i++){
 const v=i*max/4,pos=y(v),tick=new Intl.NumberFormat(locale,{notation:'compact',maximumFractionDigits:2}).format(v);
 mark('path',{stroke:'#29415b',d:'M'+left+' '+pos+'H'+right});
 mark('text',{...font,x:left-7,y:pos+4},tick);
}
const ticks=Math.min(n,small?3:6);
for(let a=0;a<ticks;a++){const i=Math.round(a*(n-1)/(ticks-1));mark('text',{...font,'text-anchor':a===ticks-1?'end':'middle',x:x(i),y:H-10},dates[ids[i]].slice(0,7))}
mark('path',{stroke:'#b6cbe1','stroke-dasharray':'3 4',d:'M'+x(k)+' '+top+'V'+base});
arr.forEach((vs,j)=>{
 mark('polyline',{fill:'none',stroke:colors[j],'stroke-width':3,'stroke-linejoin':'round',points:vs.map((v,i)=>x(i)+','+y(v)).join(' ')});
 mark('circle',{fill:colors[j],cx:x(k),cy:y(vs[k]),r:5});
});
}
for(const field of [one,two,metric])field.onchange=()=>{if(one.value===two.value)(field===one?two:one).selectedIndex=(field.selectedIndex+1)%countries.length;draw()};
time.oninput=draw;year.onchange=reset;window.onresize=draw;
svg.onpointermove=svg.onpointerdown=e=>{time.value=Math.round((e.clientX-svg.getBoundingClientRect().left-left)/(right-left)*(ids.length-1));draw()};
el('#csv').onclick=()=>{
const cs=[one.value,two.value],rows=ids.map((idx,i)=>[dates[idx],...cs.map(c=>values(c)[i])]);
const a=document.createElement('a');
const header=['Date',...cs.map(c=>'"'+c.replaceAll('"','""')+' '+metric.value+'"')];
a.href=URL.createObjectURL(new Blob([[header,...rows].map(r=>r.join(',')).join('\n')],{type:'text/csv'}));
a.download='covid-'+(metric.selectedIndex?'deaths':'confirmed')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
reset()}
init().catch(()=>el('#period').textContent=L('Archive indisponible','Archive unavailable'));
