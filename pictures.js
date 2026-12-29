// Draws the problem pictures as SVG, so there are no image files to load.
window.pic = look => {
  const G="#4f9a4a", V="#2f6b35", wrap=(b,l)=>`<svg viewBox="0 0 120 110" role="img" aria-label="${l||look}">${b}</svg>`;
  const c=(x,y,r,f,e="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const hairs=(x,y,f="#f6f3e6")=>`<path d="M${x} ${y}q-9-10-13-20M${x} ${y}q9-10 13-20" stroke="${f}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  const stem=`<path d="M60 108V8M60 66L22 40M60 66L98 40" stroke="#5c9450" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  if(["male","female","herm"].includes(look)){
    const pod=(x,y)=>`<path d="M${x-7} ${y}q0-14 7-18q7 4 7 18q-7 6-14 0z" fill="#7dbb62" stroke="${V}"/>`;
    const balls=[[44,52],[36,62],[47,64],[76,52],[84,62],[73,64]].map(a=>c(a[0],a[1],6,"#a9cf6b",`stroke="${V}"`)).join("");
    return wrap(`<rect width="120" height="110" rx="10" fill="#33443a"/>`+stem+(look==="male"?balls:hairs(46,42)+hairs(74,42)+pod(46,58)+pod(74,58)+(look==="herm"?`<path d="M34 70q-5 10 3 18M86 70q5 10-3 18M52 74q-3 9 3 15" stroke="#f3d13c" stroke-width="7" stroke-linecap="round" fill="none"/>`:"")),look==="herm"?"hermaphrodite flower":look+" flower"); }
  if(["clear","cloudy","amber"].includes(look)){
    const f={clear:"rgba(255,255,255,.18)",cloudy:"#f1f0ea",amber:"#d98a25"}[look];
    return wrap(`<rect width="120" height="110" rx="10" fill="#33543a"/>`+[[24,40],[48,24],[72,42],[96,26],[60,66]].map(a=>`<path d="M${a[0]} ${a[1]}V${a[1]+42}" stroke="#dbe7dd" stroke-width="4" opacity=".7"/>`+c(a[0],a[1],11,f,'stroke="#fff" stroke-width="1.5"')+c(a[0]-3,a[1]-4,2.5,"#fff",'opacity=".8"')).join(""),look+" resin heads"); }
  if(look==="rot") return wrap(`<path d="M60 108V80" stroke="#5c9450" stroke-width="7"/>`+[[60,22],[46,38],[74,38],[40,58],[80,58],[60,48],[52,74],[70,74]].map((a,i)=>c(a[0],a[1],15,i%2?"#5da053":"#4f8f49")).join("")+[[58,48],[70,54],[52,58]].map(a=>c(a[0],a[1],11,"#8b8378")).join("")+[[56,44],[66,50],[58,58]].map(a=>c(a[0],a[1],5,"#c9c4ba")).join("")+`<path d="M74 40l22-18" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>`,"bud with grey rot");
  if(look==="root") return wrap(`<path d="M28 30h64l-8 60H36z" fill="#6d4c35"/><path d="M60 32q-10 20-4 54M60 32q12 24 6 52M52 38q-14 18-8 40M70 38q12 18 8 40" stroke="#a5713a" stroke-width="4" fill="none"/><path d="M60 30V14q-16-2-24 10M60 14q16-2 24 10" stroke="#7f9a4a" stroke-width="5" fill="none"/>`,"brown roots");
  if(look.startsWith("seed")){const g=look==="seedgreen",k=look==="seedcrack";
    return wrap([[34,58,-18,1],[78,48,14,1.12]].map(([x,y,r,z])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})"><path d="M0-30C18-22 24 2 14 20Q0 32-14 20C-24 2-18-22 0-30z" fill="${g?"#cfdca0":k?"#a59a88":"#8b6a45"}" stroke="${g?"#9fb06c":"#4f3a24"}" stroke-width="1.5"/>${g?"":`<path d="M-9-10q5 8 0 18M0-22q4 12-2 22M9-8q-6 9 0 20M-3 8q5 5 1 14" stroke="${k?"#7d7365":"#3d2b19"}" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="-6" cy="-12" rx="3" ry="7" fill="#fff" opacity="${k?0:.28}"/>`}${k?'<path d="M2-30l-6 14 9 10-8 14 6 18" stroke="#1d1610" stroke-width="3" fill="none"/>':""}</g>`).join(""),g?"unripe pale seeds":k?"cracked seeds":"ripe striped seeds");}
  if(look==="lanky") return wrap(`<path d="M60 108C56 80 64 50 60 14" stroke="#9cb878" stroke-width="3" fill="none"/>`+[[60,16,1],[60,44,1],[59,76,1]].map(a=>`<path d="M${a[0]} ${a[1]}q-16-10-28 2q14 8 28-2q16-10 28 2q-14 8-28-2z" fill="#a5c277"/>`).join(""),"tall thin plant");
  if(look==="damp") return wrap(`<path d="M0 84h120v26H0z" fill="#5b4030"/><path d="M50 84V74" stroke="#6b4a2c" stroke-width="2"/><path d="M50 74q4-14 34-6" stroke="#9cb878" stroke-width="5" fill="none"/><path d="M84 68q14-12 22 0q-10 10-22 0zM84 68q4 16 18 14q-2-12-18-14z" fill="#8db565"/>`,"fallen seedling");
  if(look==="fox") return wrap(`<path d="M60 108V88" stroke="#5c9450" stroke-width="7"/>`+[[60,74],[44,70],[76,70],[60,56]].map(a=>c(a[0],a[1],16,"#569a4f")).join("")+[[44,1],[60,0],[76,1]].map(a=>[0,1,2,3].map(k=>c(a[0]+(k%2?2:-2),46-k*11+a[1]*6,8-k*1.3,"#74b566")).join("")).join(""),"towering buds");
  if(look==="gnat") return wrap(`<path d="M0 78h120v32H0z" fill="#5b4030"/>`+[[30,60],[62,44],[92,64],[50,82]].map(a=>`<ellipse cx="${a[0]-6}" cy="${a[1]-5}" rx="7" ry="3.5" fill="#b9c6c2" transform="rotate(-25 ${a[0]-6} ${a[1]-5})"/><ellipse cx="${a[0]+6}" cy="${a[1]-5}" rx="7" ry="3.5" fill="#b9c6c2" transform="rotate(25 ${a[0]+6} ${a[1]-5})"/><ellipse cx="${a[0]}" cy="${a[1]}" rx="3" ry="6" fill="#1d1d1d"/>`).join(""),"small flies above soil");
  const base={yellow:"#dcc94a",vein:"#e0d357",purple:"#5b4a6e",claw:"#1f5a2c",bleach:"#eef0c8",silver:"#7ea77a",curl:"#a9b548",droop:"#5f9552"}[look]||G;
  const ang=look==="droop"?[-165,-140,-120,180,120,140,165]:[-112,-74,-37,0,37,74,112], len=[28,42,54,60,54,42,28], w=look==="taco"?4:look==="curl"?7:10;
  const leaf=ang.map((a,i)=>{const L=len[i]*(look==="curl"?.75:look==="droop"?.72:1);
    let o=`<path d="M0 0C${w} ${-L*.3} ${w*.8} ${-L*.75} 0 ${-L}C${-w*.8} ${-L*.75} ${-w} ${-L*.3} 0 0z" fill="${base}" ${look==="edge"?'stroke="#a8702c" stroke-width="3.5"':look==="taco"?'stroke="#9ccf86" stroke-width="3"':""}/><path d="M0 0V${-L*.88}${[.3,.5,.7].map(k=>`M0 ${-L*k+4}l${w*.55} -5M0 ${-L*k+4}l${-w*.55} -5`).join("")}" stroke="${look==="vein"?"#2f7a35":look==="yellow"?"#b9a838":V}" stroke-width="${look==="vein"?2.2:1}" fill="none"/>`;
    if(look==="tips") o+=`<path d="M0 ${-L}C${w*.5} ${-L*.92} ${w*.5} ${-L*.86} ${w*.45} ${-L*.82}H${-w*.45}C${-w*.5} ${-L*.86} ${-w*.5} ${-L*.92} 0 ${-L}z" fill="#9a5b22"/>`;
    if(look==="claw") o+=`<path d="M0 ${-L+2}q9-5 9 8" stroke="#1f5a2c" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const dots=(n,r,f)=>Array.from({length:n},(_,j)=>c(((j*7+i*3)%9-4)*w/9,-L*(.2+.62*((j*5+i)%n)/n),r,f)).join("");
    if(look==="spots") o+=dots(5,2.6,"#8f4e1e"); if(look==="dots") o+=dots(9,1.2,"#f2efc0"); if(look==="holes") o+=dots(3,4,"var(--card)"); if(look==="mildew") o+=dots(5,4.5,"rgba(255,255,255,.85)"); if(look==="aphid") o+=dots(5,2.2,"#1c1c1c");
    if(look==="ring") o+=[.35,.6].map((k,j)=>c((i+j)%2?2:-2,-L*k,4.6,"#6b4420")+c((i+j)%2?2:-2,-L*k,3.2,"#cda66a")+c((i+j)%2?2:-2,-L*k,1.2,"#6b4420")).join("");
    if(look==="tunnel") o+=`<path d="M-3 ${-L*.2}q7 ${-L*.1} 0 ${-L*.2}t2 ${-L*.25}" stroke="#eef0cf" stroke-width="2.4" fill="none"/>`;
    if(look==="white") o+=dots(3,3,"#fff"); if(look==="cotton"&&i%2) o+=c(0,-L*.12,7,"#fff",'stroke="#cfd8d0"')+c(4,-L*.2,5,"#fff");
    if(look==="silver") o+=[.3,.5,.68].map(k=>`<path d="M-3 ${-L*k}l6 -6" stroke="#e8ecea" stroke-width="2.5"/>`).join("")+dots(4,.9,"#111");
    return `<g transform="rotate(${a})">${o}</g>`;}).join("");
  const y=look==="droop"?34:70;
  return wrap(`<path d="M60 ${y}V${look==="droop"?6:106}" stroke="#7a9a55" stroke-width="4"/><g transform="translate(60 ${y})">${leaf}</g>`+(look==="dots"?`<path d="M22 60L52 30M30 72L66 26M88 26L98 62" stroke="#dfe5df" stroke-width="1"/>`:""));
};
