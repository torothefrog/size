"use strict";
const NS="http://www.w3.org/2000/svg";
// art: w,h = viewBox size ; svg = inner markup ; padL/padR = transparent side margins in art units.
// Orientation is decided by the pool, not stored here.
const pencilInner=`<rect x="0" y="0" width="14" height="20" rx="3" fill="#f58aa8"/><rect x="14" y="0" width="8" height="20" fill="#b9c2cc"/><rect x="22" y="0" width="128" height="20" fill="#ffd23f"/><rect x="22" y="6" width="128" height="3" fill="#f0b400"/><polygon points="150,0 190,10 150,20" fill="#f2cf9c"/><polygon points="176,6 190,10 176,14" fill="#333"/>`;
const ART={
pencil:{w:190,h:20,padL:0,padR:0,svg:pencilInner},
pencilV:{w:20,h:190,padL:0,padR:0,svg:`<g transform="translate(0,190) rotate(-90)">${pencilInner}</g>`},
cat:{w:100,h:62,padL:2,padR:3,svg:`<ellipse cx="46" cy="38" rx="38" ry="18" fill="#f2a65a"/><circle cx="82" cy="28" r="15" fill="#f2a65a"/><polygon points="72,17 74,2 83,13" fill="#f2a65a"/><polygon points="85,13 94,2 96,19" fill="#f2a65a"/><circle cx="78" cy="27" r="2.2" fill="#333"/><circle cx="89" cy="27" r="2.2" fill="#333"/><polygon points="82,32 86,32 84,35" fill="#e0607e"/><rect x="18" y="48" width="8" height="14" rx="3" fill="#e08f3f"/><rect x="62" y="48" width="8" height="14" rx="3" fill="#e08f3f"/><path d="M10,36 C-2,20 6,8 14,10" stroke="#e08f3f" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(8,4)"/>`},
elephant:{w:130,h:90,padL:24,padR:0,svg:`<ellipse cx="68" cy="44" rx="42" ry="30" fill="#9aa5b5"/><rect x="34" y="60" width="16" height="30" rx="5" fill="#8793a5"/><rect x="82" y="60" width="16" height="30" rx="5" fill="#8793a5"/><circle cx="108" cy="32" r="20" fill="#9aa5b5"/><path d="M122,40 C134,52 128,76 118,82" stroke="#9aa5b5" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="96" cy="34" rx="12" ry="16" fill="#8793a5"/><circle cx="114" cy="26" r="2.6" fill="#222"/><path d="M114,40 Q124,40 126,46" stroke="#fff" stroke-width="4" fill="none"/>`},
giraffe:{w:70,h:130,padL:14,padR:4,svg:`<rect x="32" y="12" width="12" height="62" rx="5" fill="#f5c04a"/><ellipse cx="30" cy="9" rx="14" ry="9" fill="#f5c04a"/><rect x="38" y="2" width="3" height="8" fill="#a0642a"/><rect x="26" y="1" width="3" height="8" fill="#a0642a"/><ellipse cx="38" cy="86" rx="28" ry="18" fill="#f5c04a"/><rect x="16" y="96" width="8" height="34" rx="3" fill="#e7ab2e"/><rect x="48" y="96" width="8" height="34" rx="3" fill="#e7ab2e"/><circle cx="24" cy="8" r="2" fill="#222"/><circle cx="34" cy="80" r="4.5" fill="#b86f2c"/><circle cx="48" cy="92" r="4.5" fill="#b86f2c"/><circle cx="26" cy="92" r="4" fill="#b86f2c"/><circle cx="38" cy="40" r="3" fill="#b86f2c"/><circle cx="38" cy="58" r="3" fill="#b86f2c"/>`},
whale:{w:200,h:70,padL:2,padR:2,svg:`<path d="M2,36 C30,2 120,0 170,30 L198,12 L194,42 L198,66 L168,46 C120,70 40,66 2,36Z" fill="#4a7fb5"/><path d="M14,44 C60,62 120,62 160,46 C120,56 60,54 14,44Z" fill="#cfe3f5"/><circle cx="26" cy="34" r="3" fill="#10243a"/><path d="M60,10 C58,0 50,-2 46,2 M60,10 C62,0 70,-2 74,2" stroke="#8fc1ee" stroke-width="3" fill="none"/>`},
bus:{w:130,h:50,padL:0,padR:0,svg:`<rect x="0" y="0" width="130" height="40" rx="8" fill="#f6b800"/><rect x="8" y="8" width="20" height="14" rx="2" fill="#cfeaff"/><rect x="32" y="8" width="20" height="14" rx="2" fill="#cfeaff"/><rect x="56" y="8" width="20" height="14" rx="2" fill="#cfeaff"/><rect x="80" y="8" width="20" height="14" rx="2" fill="#cfeaff"/><rect x="106" y="8" width="18" height="26" rx="2" fill="#cfeaff"/><rect x="0" y="28" width="130" height="3" fill="#d89a00"/><circle cx="28" cy="42" r="8" fill="#333"/><circle cx="102" cy="42" r="8" fill="#333"/><circle cx="28" cy="42" r="3" fill="#bbb"/><circle cx="102" cy="42" r="3" fill="#bbb"/>`}
,
chair:{w:50,h:90,padL:0,padR:0,svg:`<rect x="4" y="0" width="8" height="90" rx="2" fill="#b5733a"/><rect x="4" y="6" width="34" height="5" fill="#b5733a"/><rect x="4" y="18" width="34" height="5" fill="#b5733a"/><rect x="4" y="44" width="42" height="8" rx="2" fill="#d08a4a"/><rect x="38" y="52" width="8" height="38" rx="2" fill="#b5733a"/>`},
person:{w:40,h:100,padL:0,padR:0,svg:`<circle cx="20" cy="10" r="9" fill="#f1c27d"/><rect x="10" y="20" width="20" height="36" rx="6" fill="#4a90d9"/><rect x="3" y="22" width="7" height="30" rx="3" fill="#4a90d9"/><rect x="30" y="22" width="7" height="30" rx="3" fill="#4a90d9"/><rect x="11" y="55" width="8" height="45" rx="3" fill="#3b5b8c"/><rect x="21" y="55" width="8" height="45" rx="3" fill="#3b5b8c"/><circle cx="17" cy="9" r="1.4" fill="#222"/><circle cx="23" cy="9" r="1.4" fill="#222"/>`},
car:{w:120,h:40,padL:0,padR:0,svg:`<path d="M2,30 L2,22 Q4,17 18,15 L34,3 Q38,0 48,0 L84,0 Q92,0 98,8 L106,15 Q118,17 118,24 L118,30Z" fill="#e2543e"/><polygon points="38,6 50,3 62,3 62,15 30,15" fill="#cfeaff"/><polygon points="66,3 84,3 94,15 66,15" fill="#cfeaff"/><circle cx="28" cy="31" r="9" fill="#333"/><circle cx="92" cy="31" r="9" fill="#333"/><circle cx="28" cy="31" r="3.5" fill="#bbb"/><circle cx="92" cy="31" r="3.5" fill="#bbb"/>`},
house:{w:100,h:80,padL:0,padR:0,svg:`<rect x="10" y="30" width="80" height="50" fill="#f2d7a0"/><polygon points="0,32 50,2 100,32" fill="#c0503a"/><rect x="42" y="50" width="16" height="30" fill="#8a5a2b"/><rect x="18" y="42" width="16" height="16" fill="#cfeaff"/><rect x="66" y="42" width="16" height="16" fill="#cfeaff"/><rect x="70" y="8" width="8" height="16" fill="#8a5a2b"/>`},
block:{w:100,h:48,padL:0,padR:0,svg:`<rect x="0" y="0" width="100" height="48" fill="#b9b2a6"/>${[0,1,2,3].map(r=>[0,1,2,3,4,5].map(c=>`<rect x="${7+c*15}" y="${4+r*11}" width="9" height="7" fill="#cfeaff"/>`).join("")).join("")}`},
deck:{w:90,h:20,padL:0,padR:0,svg:`<rect x="0" y="0" width="90" height="20" rx="2" fill="#fff" stroke="#999"/><rect x="0" y="0" width="90" height="4" rx="2" fill="#e2543e"/><rect x="2" y="8" width="86" height="1" fill="#ccc"/><rect x="2" y="12" width="86" height="1" fill="#ccc"/><rect x="2" y="16" width="86" height="1" fill="#ccc"/>`},
brick:{w:64,h:23,padL:0,padR:0,svg:`${[0,1,2,3].map(i=>`<rect x="${4+i*16}" y="0" width="8" height="4" rx="1" fill="#d63a3a"/>`).join("")}<rect x="0" y="4" width="64" height="19" rx="2" fill="#e2543e"/><rect x="0" y="19" width="64" height="4" rx="2" fill="#b32f2f"/>`},
legofig:{w:30,h:40,padL:0,padR:0,svg:`<rect x="12" y="0" width="6" height="2" fill="#ffd23f"/><rect x="9" y="2" width="12" height="9" rx="3" fill="#ffd23f"/><rect x="6" y="11" width="18" height="14" fill="#2e86de"/><rect x="1" y="12" width="5" height="12" fill="#2e86de"/><rect x="24" y="12" width="5" height="12" fill="#2e86de"/><rect x="7" y="25" width="8" height="15" fill="#274c77"/><rect x="15" y="25" width="8" height="15" fill="#274c77"/><circle cx="13" cy="6" r="1" fill="#222"/><circle cx="17" cy="6" r="1" fill="#222"/>`},
broom:{w:30,h:140,padL:0,padR:0,svg:`<rect x="13" y="0" width="4" height="102" fill="#b5733a"/><polygon points="6,100 24,100 30,140 0,140" fill="#e0b84a"/><rect x="6" y="98" width="18" height="6" fill="#555"/>`},
apple:{w:80,h:80,padL:0,padR:0,svg:`<circle cx="28" cy="50" r="28" fill="#e23e3e"/><circle cx="52" cy="50" r="28" fill="#e23e3e"/><rect x="38" y="6" width="4" height="18" fill="#6b4423"/><ellipse cx="52" cy="14" rx="11" ry="5" fill="#5cb85c"/>`},
banana:{w:190,h:60,padL:0,padR:0,svg:`<path d="M4,10 C30,66 140,70 186,6 C150,48 50,48 4,10Z" fill="#ffd23f" stroke="#c9a000" stroke-width="2"/><circle cx="5" cy="10" r="3" fill="#6b4423"/><circle cx="185" cy="7" r="3" fill="#6b4423"/>`},
dog:{w:100,h:70,padL:0,padR:0,svg:`<path d="M12,28 Q0,12 8,4" stroke="#8b5a2b" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="30" rx="35" ry="16" fill="#c08a5a"/><rect x="18" y="40" width="8" height="30" rx="3" fill="#a9724a"/><rect x="60" y="40" width="8" height="30" rx="3" fill="#a9724a"/><circle cx="82" cy="20" r="13" fill="#c08a5a"/><ellipse cx="88" cy="10" rx="5" ry="9" fill="#8b5a2b"/><ellipse cx="94" cy="25" rx="6" ry="5" fill="#e8c9a4"/><circle cx="98" cy="23" r="2" fill="#222"/><circle cx="82" cy="17" r="2" fill="#222"/>`},
horse:{w:150,h:100,padL:0,padR:0,svg:`<path d="M26,32 Q6,44 12,80" stroke="#3b2414" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="70" cy="40" rx="48" ry="22" fill="#8b5a2b"/><rect x="34" y="55" width="8" height="45" rx="3" fill="#74481f"/><rect x="52" y="58" width="8" height="42" rx="3" fill="#74481f"/><rect x="88" y="58" width="8" height="42" rx="3" fill="#74481f"/><rect x="104" y="55" width="8" height="45" rx="3" fill="#74481f"/><polygon points="102,32 122,2 138,10 124,50" fill="#8b5a2b"/><polygon points="124,4 148,14 146,28 132,26 122,14" fill="#8b5a2b"/><polygon points="122,2 126,0 128,8" fill="#3b2414"/><circle cx="134" cy="14" r="2" fill="#222"/>`},
mouse:{w:60,h:35,padL:0,padR:0,svg:`<ellipse cx="30" cy="24" rx="28" ry="11" fill="#b8b8c0"/><circle cx="42" cy="9" r="8" fill="#b8b8c0"/><circle cx="42" cy="9" r="4.5" fill="#f2b8c6"/><circle cx="57" cy="23" r="2.5" fill="#f2829e"/><circle cx="50" cy="20" r="1.6" fill="#222"/>`},
bike:{w:170,h:100,padL:0,padR:0,svg:`<circle cx="30" cy="70" r="28" fill="none" stroke="#ddd" stroke-width="4"/><circle cx="140" cy="70" r="28" fill="none" stroke="#ddd" stroke-width="4"/><path d="M30,70 L70,70 L55,30 M70,70 L110,28 M55,30 L110,28 M110,28 L140,70 M110,28 L104,16 L120,16 M48,28 L62,28" stroke="#ffb703" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`},
door:{w:90,h:200,padL:0,padR:0,svg:`<rect x="0" y="0" width="90" height="200" rx="4" fill="#8a5a2b"/><rect x="10" y="12" width="70" height="70" fill="#74481f"/><rect x="10" y="100" width="70" height="90" fill="#74481f"/><circle cx="76" cy="105" r="5" fill="#ffd23f"/>`}
};
// Real sizes in metres. Each item lives in the L (length) pool, the H (height) pool, or both.
// An item in both pools has a size and an art orientation for each: a pencil lies down for
// length and stands on its end for height.
const ITEMS={
pencil:{n:"a pencil",L:{m:.19,art:"pencil",note:"long"},H:{m:.19,art:"pencilV",note:"tall",label:"a pencil standing up"}},
cat:{n:"a cat",L:{m:.48,art:"cat",note:"long (nose to bottom)"},H:{m:.23,art:"cat",note:"tall (to its shoulder)"}},
dog:{n:"a medium dog",L:{m:.8,art:"dog",note:"long (nose to bottom)"},H:{m:.56,art:"dog",note:"tall (to its shoulder)"}},
horse:{n:"a horse",L:{m:2.4,art:"horse",note:"long (nose to bottom)"},H:{m:1.6,art:"horse",note:"tall (to its shoulder)"}},
mouse:{n:"a mouse",L:{m:.09,art:"mouse",note:"long (not counting the tail)"},H:{m:.04,art:"mouse",note:"tall"}},
elephant:{n:"an elephant",L:{m:6,art:"elephant",note:"long (trunk tip to tail)"},H:{m:3.2,art:"elephant",note:"tall (to its shoulder)"}},
giraffe:{n:"a giraffe",H:{m:4.8,art:"giraffe",note:"tall"}},
whale:{n:"a blue whale",L:{m:25,art:"whale",note:"long"}},
bus:{n:"a city bus",L:{m:12,art:"bus",note:"long"},H:{m:3,art:"bus",note:"tall"}},
car:{n:"a car",L:{m:4.5,art:"car",note:"long"},H:{m:1.5,art:"car",note:"tall"}},
bike:{n:"a bicycle",L:{m:1.7,art:"bike",note:"long"},H:{m:1,art:"bike",note:"tall"}},
house:{n:"a house",L:{m:9,art:"house",note:"wide"},H:{m:6,art:"house",note:"tall (to the roof tip)"}},
block:{n:"an apartment block with 4 floors",L:{m:25,art:"block",note:"wide"},H:{m:12,art:"block",note:"tall"}},
chair:{n:"a chair",H:{m:.9,art:"chair",note:"tall (to the top of the back)"}},
person:{n:"a grown-up",H:{m:1.7,art:"person",note:"tall"}},
door:{n:"a door",H:{m:2,art:"door",note:"tall"}},
broom:{n:"a broom",H:{m:1.4,art:"broom",note:"tall"}},
deck:{n:"a deck of cards",L:{m:.09,art:"deck",note:"long (one card is this tall)"},H:{m:.02,art:"deck",note:"tall (the whole stack)"}},
brick:{n:"a Lego brick",L:{m:.032,art:"brick",note:"long (a 2 by 4 brick)"},H:{m:.0113,art:"brick",note:"tall (with the studs)"}},
legofig:{n:"a Lego person",H:{m:.04,art:"legofig",note:"tall"}},
apple:{n:"an apple",L:{m:.08,art:"apple",note:"wide"},H:{m:.08,art:"apple",note:"tall"}},
banana:{n:"a banana",L:{m:.19,art:"banana",note:"long (along the curve)"}}
};
// Pairs are built on the fly: both items always come from the same pool, and the mystery item is
// between 1.5x and 15x bigger or smaller than the reference, so the guess is always possible to estimate.
const ROUNDS_PER_GAME=5,MAX_STARS=10;
function poolItems(p){return Object.keys(ITEMS).filter(k=>ITEMS[k][p])}
function makeRounds(){
 const out=[],used=new Set();let guard=0;
 while(out.length<ROUNDS_PER_GAME&&guard++<500){
  const p=Math.random()<.5?"L":"H",pool=poolItems(p);
  const a=pool[Math.floor(Math.random()*pool.length)];
  if(used.has(a))continue;
  const ok=pool.filter(b=>{if(b==a)return false;const r=ITEMS[a][p].m/ITEMS[b][p].m;return r>=1.5&&r<=15||r<=1/1.5&&r>=1/15});
  if(!ok.length)continue;
  const b=ok[Math.floor(Math.random()*ok.length)];
  used.add(a);out.push([a,b,p])}
 return out}
const LO=Math.log(1/20),HI=Math.log(100);
const BEST_KEY="size-it-up:best-stars-10";
const TOTAL=ROUNDS_PER_GAME*MAX_STARS;
let round=0,stars=0,cur,ref,locked=false,order=[],finished=false,guessG=1,trueG=1,curG=1,animating=false,timers=[];
const $=i=>document.getElementById(i);
const fmt=m=>m<.1?(+(m*100).toFixed(1))+" cm":m<1?Math.round(m*100)+" cm":(m<10?(+m.toFixed(1)):Math.round(m))+" m";
function ratio(){return Math.exp(LO+(HI-LO)*$("s").value/1000)}
function sliderFor(g){return Math.round((Math.log(g)-LO)/(HI-LO)*1000)}
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e}
const ICON={
 L:`<svg viewBox="0 0 24 24"><rect x="1.5" y="8" width="21" height="8" rx="2" fill="#7ee081"/><rect x="5" y="8" width="1.6" height="4" fill="#0b1d13"/><rect x="9" y="8" width="1.6" height="4" fill="#0b1d13"/><rect x="13" y="8" width="1.6" height="4" fill="#0b1d13"/><rect x="17" y="8" width="1.6" height="4" fill="#0b1d13"/></svg>`,
 H:`<svg viewBox="0 0 24 24"><rect x="8" y="1.5" width="8" height="21" rx="2" fill="#7ee081"/><rect x="8" y="5" width="4" height="1.6" fill="#0b1d13"/><rect x="8" y="9" width="4" height="1.6" fill="#0b1d13"/><rect x="8" y="13" width="4" height="1.6" fill="#0b1d13"/><rect x="8" y="17" width="4" height="1.6" fill="#0b1d13"/></svg>`};
// g = how big the mystery item is drawn (as a multiple of the reference). ghost = the player's guess
// (drawn faded behind the answer after locking), or null while still sliding. showTrue = reveal the real size text.
function draw(g,ghost,showTrue){
 if(finished)return;
 curG=g;
 const svg=$("stage");const W=svg.clientWidth||600,H=svg.clientHeight||300;svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML="";
 const tgt=ART[cur.art],rf=ART[ref.art];
 const dim=(a,axis)=>axis=="w"?a.w:a.h;
 const kRef=ref.m/dim(rf,ref.axis),kT=ref.m/dim(tgt,cur.axis);// metres per art unit at g=1 for mystery
 const sizeOf=(a,k)=>({w:a.w*k,h:a.h*k});
 const rs=sizeOf(rf,kRef);
 const at=x=>sizeOf(tgt,kT*x);
 const gs=[g];if(ghost)gs.push(ghost);if(ghost)gs.push(trueG);
 const slotW=Math.max(...gs.map(x=>at(x).w)),slotH=Math.max(...gs.map(x=>at(x).h));
 const pad=34,floor=H-70,top=18,gap=40;
 const sc=Math.min((W-2*pad-gap)/(rs.w+slotW),(floor-top)/Math.max(rs.h,slotH));
 const total=(rs.w+slotW)*sc+gap;let x=(W-total)/2;
 el("rect",{x:0,y:floor,width:W,height:H-floor,fill:"#1d5c38"},svg);
 el("rect",{x:0,y:floor,width:W,height:3,fill:"#2e8b57"},svg);
 const gold={stroke:"#ffb703","stroke-width":3};
 const measure=(a,axis,xi,pw,ph,color)=>{
  const c=color||"#ffb703";
  if(axis=="w"){[[xi,xi+pw,floor+8,floor+8],[xi,xi,floor+3,floor+13],[xi+pw,xi+pw,floor+3,floor+13]].forEach(l=>el("line",{x1:l[0],x2:l[1],y1:l[2],y2:l[3],stroke:c,"stroke-width":3},svg))}
  else{const lx=xi-8;[[lx,lx,floor-ph,floor],[lx-5,lx+5,floor-ph,floor-ph],[lx-5,lx+5,floor,floor]].forEach(l=>el("line",{x1:l[0],x2:l[1],y1:l[2],y2:l[3],stroke:c,"stroke-width":3},svg))}};
 const label=(cx,w,l1,l2,l3)=>{
  const fs=W<500?11:13;const longest=Math.max(l1.length,l2.length,(l3||"").length);const half=longest*fs*0.63/2;
  const c=Math.max(half+2,Math.min(W-half-2,cx));
  const t1=el("text",{x:c,y:floor+24,"text-anchor":"middle","font-size":fs,"font-weight":"800",fill:"#e8f5e9"},svg);t1.textContent=l1.toUpperCase();
  const t2=el("text",{x:c,y:floor+24+fs+3,"text-anchor":"middle","font-size":fs,fill:"#9fc8aa"},svg);t2.textContent=l2;
  if(l3){const t3=el("text",{x:c,y:floor+24+2*(fs+3),"text-anchor":"middle","font-size":fs,"font-weight":"800",fill:"#f2b8c6"},svg);t3.textContent=l3}};
 // reference
 {const pw=rs.w*sc,ph=rs.h*sc;const e=el("g",{transform:`translate(${x},${floor-ph}) scale(${pw/rf.w},${ph/rf.h})`},svg);e.innerHTML=rf.svg;
  measure(rf,ref.axis,x,pw,ph);label(x+pw/2,pw,ref.n,fmt(ref.m)+" "+ref.note);x+=pw+gap}
 // mystery slot
 const sw=slotW*sc,cx=x+sw/2;
 const place=(gg,opacity,dashed)=>{const s=at(gg);const pw=s.w*sc,ph=s.h*sc,xi=cx-pw/2;
  const e=el("g",{transform:`translate(${xi},${floor-ph}) scale(${pw/tgt.w},${ph/tgt.h})`,opacity},svg);e.innerHTML=tgt.svg;
  if(dashed)el("rect",{x:xi,y:floor-ph,width:pw,height:ph,fill:"none",stroke:"#f2b8c6","stroke-width":2,"stroke-dasharray":"6 5",rx:4},svg);
  return{xi,pw,ph}};
 if(ghost){place(ghost,.28,true);}
 const p=place(g,1,false);
 measure(tgt,cur.axis,p.xi,p.pw,p.ph);
 label(cx,sw,cur.n,showTrue?fmt(cur.m)+" "+cur.word:"?",ghost?"your guess: "+fmt(ghost*ref.m):null);
}
function clearTimers(){timers.forEach(clearTimeout);timers=[];animating=false}
function start(){clearTimers();locked=false;const r=order[round];const word=r[2]=="L"?"long":"tall";
 const ti=ITEMS[r[0]][r[2]],ri=ITEMS[r[1]][r[2]];
 cur={n:ITEMS[r[0]].n,m:ti.m,art:ti.art,note:ti.note,word:word,axis:r[2]=="L"?"w":"h"};
 ref={n:ri.label||ITEMS[r[1]].n,m:ri.m,art:ri.art,note:ri.note,axis:r[2]=="L"?"w":"h"};
 $("q-icon").innerHTML=ICON[r[2]];
 $("q").textContent=`How ${word} is ${cur.n}?`;
 $("round-num").textContent=`${round+1} / ${ROUNDS_PER_GAME}`;
 $("s").disabled=false;$("s").value=sliderFor(1);$("msg").innerHTML="";$("hint").style.visibility="visible";$("go").disabled=false;$("go").textContent="Lock it in!";draw(ratio(),null,false)}
function slide(){if(!locked)draw(ratio(),null,false)}
$("s").oninput=slide;
window.onresize=()=>{if(finished)return;if(locked&&!animating)draw(trueG,guessG,true);else if(!locked)draw(ratio(),null,false)};
function starIcon(on){return `<svg class="star${on?" on":""}" viewBox="0 0 24 24"><polygon points="12,1.5 15,8.5 22.5,9.2 16.8,14.2 18.6,21.6 12,17.7 5.4,21.6 7.2,14.2 1.5,9.2 9,8.5"/></svg>`}
function starsFor(err){return Math.max(0,Math.min(MAX_STARS,Math.round(MAX_STARS*(1-Math.log(err)/Math.log(4)))))}
const CHEER=s=>s>=9?"Wow, spot on!":s>=7?"Great guess!":s>=4?"Getting warmer!":s>=1?"Good try!":"Not quite. You can do the next one!";
$("go").onclick=()=>{
 if(animating)return;
 if(finished){restart();return}
 if(locked){round++;if(round>=ROUNDS_PER_GAME){end();return}start();return}
 guessG=ratio();trueG=cur.m/ref.m;
 const err=Math.max(guessG,trueG)/Math.min(guessG,trueG);
 const st=starsFor(err);
 locked=true;animating=true;$("s").disabled=true;$("hint").style.visibility="hidden";$("go").disabled=true;
 $("msg").innerHTML=`<div class="meter" aria-label="${st} out of ${MAX_STARS} stars">${starIcon(false).repeat(MAX_STARS)}</div><div id="cheer"></div>`;
 // 1) the guess stays as a faded outline, the picture grows or shrinks to the real size
 const t0=performance.now(),D=900;
 const frame=now=>{const q=Math.min(1,(now-t0)/D),e=1-Math.pow(1-q,3);
  draw(guessG*Math.pow(trueG/guessG,e),guessG,q>=1);
  if(q<1)requestAnimationFrame(frame);else fillStars(st)};
 requestAnimationFrame(frame)};
// 2) stars light up one by one
function fillStars(st){
 const els=document.querySelectorAll("#msg .star");
 for(let i=0;i<st;i++)timers.push(setTimeout(()=>els[i]&&els[i].classList.add("on"),150+i*110));
 timers.push(setTimeout(()=>{
  stars+=st;showTotal();
  $("cheer").innerHTML=`${CHEER(st)} ${st} of ${MAX_STARS} stars<small>${cur.n} is about ${fmt(cur.m)} ${cur.note}.</small>`;
  animating=false;$("go").disabled=false;$("go").textContent=round==ROUNDS_PER_GAME-1?"See my stars!":"Next"},300+st*110))}
function end(){finished=true;const svg=$("stage");svg.innerHTML=`<g transform="translate(${(svg.clientWidth-120)/2},40) scale(5)"><polygon points="12,1.5 15,8.5 22.5,9.2 16.8,14.2 18.6,21.6 12,17.7 5.4,21.6 7.2,14.2 1.5,9.2 9,8.5" fill="#ffb703" stroke="#b07800"/></g>`;
 saveBest();
 $("q").textContent="All done!";$("q-icon").innerHTML="";$("msg").innerHTML=`You won ${stars} of ${TOTAL} stars!`;$("s").style.display="none";$("hint").style.display="none";$("go").textContent="Play again"}
function restart(){finished=false;round=0;stars=0;showTotal();$("s").style.display="";$("hint").style.display="";$("hint").style.visibility="visible";pick();start()}
function showTotal(){$("stars").innerHTML=`${starIcon(true)}<b>${stars}</b> / ${TOTAL}`}
function getBest(){try{return +localStorage.getItem(BEST_KEY)||0}catch(e){return 0}}
function saveBest(){const b=getBest();if(stars>b){try{localStorage.setItem(BEST_KEY,""+stars)}catch(e){}}$("best").textContent=Math.max(b,stars)}
function showBest(){$("best").textContent=getBest()}
function pick(){order=makeRounds()}
window.__t={get state(){return{round,stars,locked,finished,animating,cur:cur&&cur.n,ref:ref&&ref.n,word:cur&&cur.word,curArt:cur&&cur.art,refArt:ref&&ref.art,curAxis:cur&&cur.axis,refAxis:ref&&ref.axis,best:getBest(),order}},makeRounds,ITEMS,ART};
showBest();showTotal();pick();start();
