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
};
// Real sizes in metres. Each item lives in the L (length) pool, the H (height) pool, or both.
// An item in both pools has a size and an art orientation for each: a pencil lies down for
// length and stands on its end for height, exactly as Toro described.
const ITEMS={
pencil:{n:"a pencil",L:{m:.19,art:"pencil",note:"long"},H:{m:.19,art:"pencilV",note:"tall",label:"a pencil standing up"}},
cat:{n:"a cat",L:{m:.48,art:"cat",note:"long (nose to bottom)"},H:{m:.23,art:"cat",note:"tall (to its shoulder)"}},
elephant:{n:"an elephant",H:{m:3.2,art:"elephant",note:"tall (to its shoulder)"}},
giraffe:{n:"a giraffe",H:{m:4.8,art:"giraffe",note:"tall"}},
whale:{n:"a blue whale",L:{m:25,art:"whale",note:"long"}},
bus:{n:"a city bus",L:{m:12,art:"bus",note:"long"}}
};
// Rounds: [mystery item, known reference item, pool]. Both items always come from the same pool.
const ROUNDS=[["cat","pencil","L"],["elephant","pencil","H"],["whale","bus","L"],["giraffe","elephant","H"],["bus","cat","L"]];
const LO=Math.log(1/20),HI=Math.log(100);
const BEST_KEY="size-it-up:best-stars";
let round=0,stars=0,cur,ref,locked=false,order=[],finished=false;
const $=i=>document.getElementById(i);
const fmt=m=>m<1?Math.round(m*100)+" cm":(m<10?(+m.toFixed(1)):Math.round(m))+" m";
function ratio(){return Math.exp(LO+(HI-LO)*$("s").value/1000)}
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e}
// flat pool icons (length: horizontal ruler, height: vertical ruler)
const ICON={
 L:`<svg viewBox="0 0 24 24"><rect x="1.5" y="8" width="21" height="8" rx="2" fill="#7ee081"/><rect x="5" y="8" width="1.6" height="4" fill="#0b1d13"/><rect x="9" y="8" width="1.6" height="4" fill="#0b1d13"/><rect x="13" y="8" width="1.6" height="4" fill="#0b1d13"/><rect x="17" y="8" width="1.6" height="4" fill="#0b1d13"/></svg>`,
 H:`<svg viewBox="0 0 24 24"><rect x="8" y="1.5" width="8" height="21" rx="2" fill="#7ee081"/><rect x="8" y="5" width="4" height="1.6" fill="#0b1d13"/><rect x="8" y="9" width="4" height="1.6" fill="#0b1d13"/><rect x="8" y="13" width="4" height="1.6" fill="#0b1d13"/><rect x="8" y="17" width="4" height="1.6" fill="#0b1d13"/></svg>`};
function draw(){
 if(finished)return;
 const svg=$("stage");const W=svg.clientWidth||600,H=svg.clientHeight||300;svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML="";
 const tgt=ART[cur.art],rf=ART[ref.art];
 const g=(locked?cur.m/ref.m:ratio());
 // axis comes from the pool: L measures width, H measures height. Both items share it.
 const items=[{a:rf,m:ref.m,label:ref.n,sub:fmt(ref.m)+" "+ref.note,fix:true,axis:ref.axis},{a:tgt,m:ref.m*g,label:cur.n,sub:fmt(cur.m)+" "+cur.word,fix:false,axis:cur.axis}];
 const pad=34,floor=H-58,top=18,gap=40;
 // px per metre so both fit
 items.forEach(i=>{const dimPx=i.axis=="w"?i.a.w:i.a.h;const k=i.m/dimPx;// metres per art unit
   i.k=k;const aw=i.a.w*k,ah=i.a.h*k;i.aw=aw;i.ah=ah});
 const tw=items[0].aw+items[1].aw,mh=Math.max(items[0].ah,items[1].ah);
 const sc=Math.min((W-2*pad-gap)/tw,(floor-top)/mh);
 items.forEach(i=>{i.pw=i.aw*sc;i.ph=i.ah*sc});
 const total=items[0].pw+items[1].pw+gap;let x=(W-total)/2;
 el("rect",{x:0,y:floor,width:W,height:H-floor,fill:"#1d5c38"},svg);
 el("rect",{x:0,y:floor,width:W,height:3,fill:"#2e8b57"},svg);
 items.forEach((i,idx)=>{
  const gEl=el("g",{transform:`translate(${x},${floor-i.ph}) scale(${i.pw/i.a.w},${i.ph/i.a.h})`},svg);gEl.innerHTML=i.a.svg;
  // measure line along the pool's axis, pond gold
  if(i.axis=="w"){el("line",{x1:x,x2:x+i.pw,y1:floor+8,y2:floor+8,stroke:"#ffb703","stroke-width":3},svg);el("line",{x1:x,x2:x,y1:floor+3,y2:floor+13,stroke:"#ffb703","stroke-width":3},svg);el("line",{x1:x+i.pw,x2:x+i.pw,y1:floor+3,y2:floor+13,stroke:"#ffb703","stroke-width":3},svg)}
  else{const scx=i.pw/i.a.w;const lx=x+(i.a.padL||0)*scx-8;el("line",{x1:lx,x2:lx,y1:floor-i.ph,y2:floor,stroke:"#ffb703","stroke-width":3},svg);el("line",{x1:lx-5,x2:lx+5,y1:floor-i.ph,y2:floor-i.ph,stroke:"#ffb703","stroke-width":3},svg);el("line",{x1:lx-5,x2:lx+5,y1:floor,y2:floor,stroke:"#ffb703","stroke-width":3},svg)}
  const fs=W<500?11:13;const scx2=i.pw/i.a.w;const visC=x+(((i.a.padL||0)+(i.a.w-(i.a.padR||0)))/2)*scx2;
  const longest=Math.max(i.label.length,i.sub.length);const half=longest*fs*0.63/2;
  const cx=Math.max(half+2,Math.min(W-half-2,visC));
  const t1=el("text",{x:cx,y:floor+24,"text-anchor":"middle","font-size":fs,"font-weight":"800",fill:"#e8f5e9"},svg);t1.textContent=i.label.toUpperCase();
  const t2=el("text",{x:cx,y:floor+24+fs+3,"text-anchor":"middle","font-size":fs,fill:"#9fc8aa"},svg);t2.textContent=(i.fix||locked)?i.sub:"?";
  x+=i.pw+gap});
}
function start(){locked=false;const r=order[round];const word=r[2]=="L"?"long":"tall";
 const ti=ITEMS[r[0]][r[2]],ri=ITEMS[r[1]][r[2]];
 cur={n:ITEMS[r[0]].n,m:ti.m,art:ti.art,note:ti.note,word:word,axis:r[2]=="L"?"w":"h"};
 ref={n:ri.label||ITEMS[r[1]].n,m:ri.m,art:ri.art,note:ri.note,axis:r[2]=="L"?"w":"h"};
 $("q-icon").innerHTML=ICON[r[2]];
 $("q").textContent=`How ${word} is ${cur.n}?`;
 $("round-num").textContent=`${round+1} / 5`;
 $("s").disabled=false;$("s").value=500;$("msg").innerHTML="";$("hint").style.visibility="visible";$("go").textContent="Lock it in!";draw()}
$("s").oninput=draw;window.onresize=draw;
$("go").onclick=()=>{
 if(finished){restart();return}
 if(locked){round++;if(round>=5){end();return}start();return}
 const g=ratio()*ref.m;const err=Math.max(g,cur.m)/Math.min(g,cur.m);
 const st=err<=1.3?3:err<=1.8?2:err<=3?1:0;stars+=st;locked=true;$("s").disabled=true;$("hint").style.visibility="hidden";
 showStars();
 $("msg").innerHTML=["Not quite. You can do the next one!","Getting warmer! +1 star","Great guess! +2 stars","Perfect! +3 stars"][st]+`<small>${cur.n} is about ${fmt(cur.m)} ${cur.note}.</small>`;
 $("go").textContent=round==4?"See my stars!":"Next";draw()};
function end(){finished=true;const svg=$("stage");svg.innerHTML=`<g transform="translate(${(svg.clientWidth-120)/2},40) scale(5)"><polygon points="12,1.5 15,8.5 22.5,9.2 16.8,14.2 18.6,21.6 12,17.7 5.4,21.6 7.2,14.2 1.5,9.2 9,8.5" fill="#ffb703" stroke="#b07800"/></g>`;
 saveBest();
 $("q").textContent="All done!";$("q-icon").innerHTML="";$("msg").innerHTML=`You won ${stars} of 15 stars!`;$("s").style.display="none";$("hint").style.display="none";$("go").textContent="Play again"}
function restart(){finished=false;round=0;stars=0;showStars();$("s").style.display="";$("hint").style.display="";$("hint").style.visibility="visible";pick();start()}
function starSvg(c,sz){return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" style="vertical-align:middle"><polygon points="12,1.5 15,8.5 22.5,9.2 16.8,14.2 18.6,21.6 12,17.7 5.4,21.6 7.2,14.2 1.5,9.2 9,8.5" fill="${c}" stroke="#b07800" stroke-width="1"/></svg>`}
function showStars(){let h="";for(let i=0;i<Math.min(stars,15);i++)h+=starSvg("#ffb703",26);$("stars").innerHTML=h}
function getBest(){try{return +localStorage.getItem(BEST_KEY)||0}catch(e){return 0}}
function saveBest(){const b=getBest();if(stars>b){try{localStorage.setItem(BEST_KEY,""+stars)}catch(e){}}$("best").textContent=Math.max(b,stars)}
function showBest(){$("best").textContent=getBest()}
function pick(){order=[...ROUNDS].sort(()=>Math.random()-.5).slice(0,5)}
window.__t={get state(){return{round,stars,locked,finished,cur:cur&&cur.n,ref:ref&&ref.n,word:cur&&cur.word,curArt:cur&&cur.art,refArt:ref&&ref.art,curAxis:cur&&cur.axis,refAxis:ref&&ref.axis,best:getBest()}}};
showBest();pick();start();
