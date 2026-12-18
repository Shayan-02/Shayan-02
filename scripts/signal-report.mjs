const P=['#f19142','#e5bf81','#8c9a83','#a3aba5','#cfa56f','#a07863','#78958e','#b9b29f','#b2a581','#8e9386'];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const date=()=>new Date().toISOString().slice(0,10),font='system-ui, -apple-system, Segoe UI, sans-serif';
const tx=(x,y,t,size=14,fill='#eee5d3',weight=500,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(t)}</text>`;
const rect=(x,y,w,h,fill,rx=10,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
function shell(title,subtitle,total,top,height,content){return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${height}" viewBox="0 0 900 ${height}" role="img" aria-label="${esc(title)}">
<defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#262622"/><stop offset="1" stop-color="#2d2c27"/></linearGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="#98917f" stroke-opacity=".045" fill="none"/></pattern></defs>
${rect(0,0,900,height,'url(#bg)',3)}${rect(0,0,900,height,'url(#grid)',3)}${rect(24,22,6,40,P[0],3)}
${tx(44,40,title,23,'#f5eddd',750)}${tx(44,65,subtitle,12,'#bdb3a3',500)}
${tx(872,40,total,17,'#f5eddd',750,'end')}${tx(872,65,top,12,'#bdb3a3',500,'end')}
<path d="M24 83H876" stroke="#6b6355"/> ${content}</svg>`}
export function renderOverview({title='GitHub • Overview',subtitleLeft,totalText,topText,items,generatedDate=date()}){
const subtitle=subtitleLeft||`Report saved: ${generatedDate} • Since 2021 • Includes private totals`;
let content=''; const ww=270;
items.forEach((v,i)=>{const x=24+(i%3)*288,y=105+Math.floor(i/3)*91;content+=`<path d="M${x} ${y+77}H${x+ww}" stroke="#6b6355" stroke-width="1"/>`+rect(x+15,y,46,3,P[i%P.length],2)+tx(x+16,y+29,v.label,13,'#d7cdbb',500)+tx(x+16,y+58,v.value,26,'#f5eddd',750)});
return shell(title,subtitle,totalText,topText,105+Math.ceil(items.length/3)*91+17,content)}
export function renderDistribution({title,subtitleLeft,totalText,topText,rows,generatedDate=date()}){
const subtitle=subtitleLeft||`Report saved: ${generatedDate} • All-time recorded activity`;
const height=Math.max(280,124+rows.length*39+22),centerX=113,centerY=186,r=65,c=2*Math.PI*r;
let content=`<circle cx="${centerX}" cy="${centerY}" r="${r}" fill="none" stroke="#514c40" stroke-width="23"/>`,acc=0;
rows.forEach((row,i)=>{const v=Math.max(0,Math.min(100-acc,Number(row.percent)||0));if(v>0)content+=`<circle cx="${centerX}" cy="${centerY}" r="${r}" fill="none" stroke="${P[i%P.length]}" stroke-width="23" stroke-dasharray="${c*v/100} ${c*(100-v)/100}" stroke-dashoffset="${-c*acc/100}" transform="rotate(-90 ${centerX} ${centerY})"/>`;acc+=v});
content+=tx(centerX,centerY+5,(rows[0]?.percent||0).toFixed(2)+'%',23,'#f5eddd',800,'middle')+tx(centerX,centerY+26,'Largest share',11,'#c5bbaa',500,'middle');
rows.forEach((row,i)=>{const y=117+i*39,color=P[i%P.length],x=242,barX=585,barW=213,v=Math.max(0,Math.min(100,Number(row.percent)||0));content+=tx(x,y,`#${i+1}`,11,'#bdb3a3',650)+tx(x+37,y,row.name,14,'#f0e9d8',650)+tx(barX-12,y,row.valueText??row.time,12,'#bdb3a3',500,'end')+rect(barX,y-13,barW,10,'#514c40',5)+rect(barX,y-13,barW*v/100,10,color,5)+tx(872,y,v.toFixed(2)+'%',13,'#f0e9d8',650,'end')});
return shell(title,subtitle,totalText,topText,height,content)}
