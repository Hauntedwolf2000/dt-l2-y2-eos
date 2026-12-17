"use strict";
const LEVEL=2,INTRO=[
  "Hey, creative problem-solvers! You've explored the world of Design Thinking, learning how to empathise, ideate, prototype, and create innovative solutions.",
  "Now, it's time to see how much you've advanced! Here's what's to expect: You'll answer 18 multiple choice questions. Read each one carefully and choose the best answer.",
  "Think critically and apply what you've learned. Stay focused, trust your judgement, and have fun!"
],OUTRO=[
  "You've completed the End of Skill challenge! This was the final step in your learning journey. So far, you have explored 6 interesting design thinking concepts, worked on exciting projects and the mega capstone project as well!",
  "Good luck applying all that you have learned in the real world!",
  "Remember, you learn by doing. So, keep practising and keep exploring!"
],SUBMIT="Use Back to review your answers. Choose Confirm submit to see your score. Once you submit, you can’t change your answers.";
/* Options are shuffled the same way every time (a fixed seed for each question). The right answer is then moved
   to the place CORRECT_AT gives it, so the right answers are spread evenly (6 first, 6 second, 6 third). */
function shuffle(list,seed){
  const a=list.slice();
  let x=(seed>>>0)||123456789;
  for(let i=a.length-1;i>0;i--){x=(1664525*x+1013904223)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function arrangeOptions(q,i){
  const a=shuffle(q.options.map((text,original)=>({text,original})),(i+1)*997+q.question.length);
  const from=a.findIndex(o=>o.original===q.correct);
  [a[from],a[CORRECT_AT[i]]]=[a[CORRECT_AT[i]],a[from]];
  return a;
}

// A widget's index is its position on screen. Only the engine handles the original sheet index.
const BTN={switches:"Check",thumbs:"Check",padlock:"Check",ballot:"Check",bars:"Check",tabs:"Check",stairs:"Check",
  dropdown:"Check",drop:"Submit",stamp:"Submit",connect:"Submit",carousel:"Submit",swipe:"Submit",hold:"Submit",
  slider:"Submit",bin:"Confirm",pin:"Pin it",chat:"Send"};
const WIDGETS={
  pin:{title:"Tap a note to pin your answer"},
  drop:{title:"Drag your answer into the box or tap it",shape:"plain",slot:"Drop your answer here"},
  stairs:{title:"Tap a step to choose your answer"},
  carousel:{title:"Flip through all three cards, then choose one",use:"Choose this card",noun:"Card"},
  chat:{title:"Tap the reply you would send"},
  padlock:{title:"Tap a lock to open it"},
  tabs:{title:"Open the tab with your answer",opened:"Your choice"},
  slider:{title:"Slide the dial to your answer"},
  swipe:{title:"Swipe left for another card or right to choose",noun:"Card"},
  thumbs:{title:"Give one answer a thumbs up"},
  switches:{title:"Switch on the answer you choose"},
  dropdown:{title:"Open the menu and choose one answer",ph:"Select an answer",pick:"Your choice"},
  stamp:{title:"Drag the stamp onto your answer",mark:"PICK"},
  bars:{title:"Tap the bar for your answer to raise it"},
  bin:{title:"Drag your choice into the answer bin",ph:"Answer bin",done:"Answer saved"},
  ballot:{title:"Tick one box to vote for your answer"},
  hold:{title:"Hold your answer until the ring fills"},
  connect:{title:"Connect the plug to your answer"}
};
const widgets=list=>list.split(" ").map(k=>({k,...WIDGETS[k]}));
const commonCopy={
  start:"Start assessment",introSpeech:INTRO.join(" "),again:"You can change your answer",
  waiting:"Read the question",ready:"Choose one answer",points:"Points earned"
};

// In order: empathy, investigation, ideas, iterations, prototype and testing.
const GLYPHS=[
  '<path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M12 14l-3.5-3.3C6 8 10 6 12 8.6 14 6 18 8 15.5 10.7Z" fill="currentColor" stroke-width="1"/>',
  '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10q0-3 3-3"/>',
  '<path d="M9 16c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM9 19h6m-5 3h4m-2-6V9m-3-1 3 3 3-3"/>',
  '<path d="M3 10a9 9 0 0 1 15-5l3 3m0-6v6h-6M21 14a9 9 0 0 1-15 5l-3-3m0 6v-6h6"/>',
  '<path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10M8 4.5l9 5"/>',
  '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="m8 13 3 3 5-6"/>',
  '<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M2 8h20M7 8v10m1 3h8m-4-3v3"/>',
  '<path d="M12 21V9M5 3q7 0 7 7-7 0-7-7ZM12 13q0-8 8-8 0 8-8 8ZM4 16h16M9 16l-4 5m10-5 4 5"/>'
];
function icon(i){
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[i]}</svg>`;
}
function awards(symbol){
  return ["#8999b0","#3695db","#7755cd","#ef9a17"].map((colour,n)=>{
    const stars=Array.from({length:n+1},(_,j)=>`<path transform="translate(${100+(j-n/2)*34},156)" d="M0-14 4-5 14-4 7 3 9 13 0 8-9 13-7 3-14-4-4-5Z" fill="#ffe174" stroke-width="3"/>`).join("");
    return `<svg viewBox="0 0 200 200" aria-hidden="true" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round">
      <path d="M48 87 24 181l38-9 25 20 13-75 14 75 25-20 37 9-24-94Z" fill="${colour}"/>
      <circle cx="100" cy="78" r="71" fill="${colour}"/><circle cx="100" cy="78" r="55" fill="#fff8df"/>
      <g transform="translate(64 43) scale(3)" stroke-width="2" stroke-linecap="round" fill="none">${GLYPHS[symbol]}</g>
      <rect x="19" y="135" width="162" height="42" rx="13" fill="var(--bar)"/><g stroke="${colour}">${stars}</g></svg>`;
  });
}
function drawProg(){
  const got=QUESTIONS.filter((q,i)=>isAnswered(i)).length;
  prog.innerHTML=SECTIONS.map((sec,k)=>{
    const places=Array.from({length:SIZE[k]},(_,j)=>START[k]+j);
    const full=places.every(isAnswered);
    const dots=places.map(i=>`<i class="${isAnswered(i)?"on":""}${screen==="question"&&index===i?" now":""}"></i>`).join("");
    return `<div class="pg${full?" full":""}" style="--c:${sec.col};--n:${SIZE[k]}" title="${esc(sec.name)}"><span class="pi">${full?stamp(k,k,false):k+1}</span><span class="sg">${dots}</span></div>`;
  }).join("")+`<span class="pct">${Math.round(got/TOTAL*100)}%</span>`;
  prog.setAttribute("aria-valuenow",got);
}
function block(content,label){
  book.innerHTML=`<div class="blk">${content}</div>`;
  book.setAttribute("aria-label",label);
}
function paragraphs(lines){
  const [lead,...rest]=lines;
  const end=lead.indexOf("!")+1;
  return `<h1>${esc(lead.slice(0,end))}</h1>`+[lead.slice(end).trim(),...rest].map(line=>`<p>${esc(line)}</p>`).join("");
}
function introHTML(){
  return `<div class="sub">Design Thinking · Level ${LEVEL}</div>${listenBtn("introListen")}${paragraphs(INTRO)}`;
}
function endHTML(){
  return `<div class="sub">Design Thinking · Level ${LEVEL}</div>${paragraphs(OUTRO)}`;
}
function milestoneHTML(k,done){
  return `<div class="sub">${COPY.unit} ${k+1} of ${NSEC} · ${done} answers saved</div>
    <h1>${esc(SECTIONS[k].name)} complete!</h1><p>${esc(SECTIONS[k].gain)}</p>
    <div class="upcoming" style="--c:${SECTIONS[k+1].col}">${icon(SECTIONS[k+1].symbol)}<div><small>Up next</small>${esc(SECTIONS[k+1].name)}</div></div>`;
}
function confirmHTML(){
  return `<div class="sub">18 of 18 answers saved</div><h1>Ready to submit?</h1><p>${COPY.finished}</p><p>${SUBMIT}</p>`;
}
function resultRows(s){
  return SECTIONS.map((sec,k)=>{
    const {p,max}=s.ilm[k];
    return `<div class="summaryRow" style="--c:${sec.col}">${stamp(k,k,false)}<div><h3>${esc(sec.name)}</h3><div class="meter"><b style="width:${100*p/max}%"></b></div></div><strong>${p}/${max}</strong></div>`;
  }).join("");
}

const CORRECT_AT=[1,2,0,2,0,1,0,1,2,1,2,0,2,0,1,0,1,2];
const UI=widgets("pin drop stairs carousel chat padlock tabs slider swipe thumbs switches dropdown stamp bars bin ballot hold connect");
const SECTIONS=[
  ["Listening Treehouse","Empathise","#137664",0,"You collected three stamps by exploring how users express their needs."],
  ["Magnifier Meadow","Define","#ac4a1a",1,"You explored how the four Ws and one H help define a problem."],
  ["Blueprint Barn","Ideate","#3563bb",2,"You explored how people find their way around a space."],
  ["Screen Studio","Prototype","#7841ad",6,"You explored how wireframes help people move between sections."],
  ["Testing Playground","Test","#b22e64",5,"You explored how feedback helps designers improve a prototype."],
  ["Root Cave","Refine","#2d6c83",7,"You explored how to trace the root cause of a problem."]
].map(([name,stage,col,symbol,gain],i)=>({name,stage,col,symbol,gain,topic:ILM_NAMES[i],short:stage}));
const REWARDS=["Curious Explorer","Young Tinkerer","Clever Builder","Master Inventor"];
const PRIZE=awards(2);
const COPY={...commonCopy,unit:"Workshop",rewardLabel:"Journal level",finished:"You’ve collected all 18 stamps in your journal!"};

function stamp(k,q,fresh){
  const sec=SECTIONS[k];
  return `<svg class="stamp${fresh?" fresh":""}" style="color:${sec.col};transform:rotate(${[-8,7,-4][q%3]}deg)" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="55" fill="#fffefa" stroke="currentColor" stroke-width="6"/>
    <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-width="2.5"/>
    <g transform="translate(30 21) scale(2.5)" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">${GLYPHS[sec.symbol]}</g>
    <g fill="currentColor">${[-1,0,1].map(n=>`<path transform="translate(${60+16*n} ${92-3*Math.abs(n)})" d="M0-7 2-2 7-2 3 1 4 6 0 3-4 6-3 1-7-2-2-2Z"/>`).join("")}</g></svg>`;
}
const tink='<img class="tink" src="img/tink.png" alt="Tink, your robot inventor">';
function notebook(html){
  return `<div class="rings">${"<i></i>".repeat(11)}</div>${html}`;
}
function drawCover(final=false){
  const list=SECTIONS.map((s,k)=>`<li style="--c:${s.col}">${final?stamp(k,k,false):icon(s.symbol)}${s.name}</li>`).join("");
  block(notebook(`<div class="cover">
    <div class="label"><small>END OF SKILL</small><h2>Innovator’s Journal</h2></div>
    <div class="art">${tink}
      <svg class="doodles" viewBox="0 0 660 390" aria-hidden="true" fill="none" stroke="#573650" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M26 292q85-28 58-55c-27-27-62 86 61 53" stroke-dasharray="8 12"/>
        <path d="m126 279 23 10-18 17M90 50l17 26m-58 7 29 15m-46 34 36-3M526 242q91-61 80 1t-21 5q0-26 55-44" stroke-dasharray="11 11"/>
        <path fill="#fff4bf" d="M520 71l105-28-49 88-14-33-42-27Zm42 27 63-55-75 46-6 26 18-17Z"/>
        <path d="M50 182h30m-15-15v30m491 119h42m-21-21v42" stroke="#fffcdd" stroke-width="9"/>
      </svg><span class="hello">${final?"We did it!":"Hi, I’m Tink!"}</span></div>
    <ul class="stops">${list}</ul>
  </div>`),`Innovator’s Journal with Tink. ${final?"All six workshops completed.":SECTIONS.map(s=>s.name).join(", ")}`);
}
function drawBook(k,done,fresh){
  const s=SECTIONS[k];
  const slots=Array.from({length:3},(_,j)=>{
    const q=START[k]+j;
    return q<done?stamp(k,q,fresh&&done===q+1):`<span class="blank">${j+1}</span>`;
  }).join("");
  block(notebook(`<div class="leaf" style="--c:${s.col}">
    <small>Workshop ${k+1} of 6 · ${s.stage}</small><h2>${s.name}</h2>
    <div class="landscape">${scene(k)}${tink}</div>
    <div class="prints">${slots}</div></div>`),
    `${s.name}, ${done-START[k]} of 3 stamps. ${s.topic}`);
}
function drawResults(s){
  block(notebook(`<div class="leaf summary"><small>Your journal</small><h2>Workshop scores</h2>${resultRows(s)}</div>`),
    SECTIONS.map((sec,k)=>`${sec.name}, ${s.ilm[k].p} of 20`).join(". "));
}

// Six illustrated workshop pages. The robot sits over the garden in the foreground.
function scene(k){
  const trees=`<g fill="#148971"><path d="M-28 280 18 135l50 145Zm505 0 48-172 53 172Zm66 0 60-200 65 200Z"/>
    <path d="M14 279v-78m512 78v-89m75 89v-99"/></g>`;
  const sky=`<rect width="640" height="330" fill="#b8eaf1" stroke="none"/>
    <circle cx="506" cy="63" r="36" fill="#ffd351"/>
    <path d="M-7 86h158q1-22-26-24-3-44-50-26-27-17-38 18-43-8-44 32Zm373 15h88q-6-21-24-15-16-32-39 0-22-6-25 15Z" fill="#fffdf0" stroke="none"/>
    <path d="M-12 216Q68 139 211 210T443 195Q551 134 667 181V345H-12" fill="#96d386" stroke="none"/>
    ${trees}<path d="M-5 281Q162 224 303 257T645 230V345H-5" fill="#b9dd6f"/>`;
  const scenes=[
    `<path fill="#a96139" d="M154 277q55-50 31-127l-66-62 22-20 71 58 83-84 26 24-83 99q-8 76 39 112Z"/>
    <path fill="#3cb37a" d="M95 165C-22 126 50 5 124 48c14-63 118-72 146-21 64-55 120 1 114 37 86-9 93 124-32 101Z"/>
    <path fill="#ffca78" d="M129 102h209v98H129Z"/><path d="M106 110 231 38l132 72Z" fill="#f96b51"/>
    <path d="M113 199h253v15H113Zm43-71h49v42h-49Zm94 70v-70h49v70M181 128v42m-25-21h48" fill="#fffae0"/>
    <path d="M309 214l-18 88m64-88-18 88m-28-71h40m-47 23h42m-48 23h44"/>
    <path fill="#fff" d="M379 48h84q16 0 16 16v47q0 16-16 16h-50l-29 20v-20q-21 0-21-16V64q0-16 16-16Z"/>
    <path d="M390 89h4m23 0h4m23 0h4" stroke-width="12"/>`,
    `<path d="M187 270Q190 191 153 161m35 89q19-59 52-67M59 294v-99" stroke="#37794e" stroke-width="9"/>
    <g fill="#fff8f1">${[["151",139],["251",165],["59",185]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cy="-25" rx="16" ry="25"/>`).join("")}<circle r="19" fill="#ffce42"/></g>`).join("")}</g>
    <path d="M321 184 428 287" stroke-width="48"/><path d="M321 184 428 287" stroke="#ff9a50" stroke-width="36"/>
    <circle cx="260" cy="125" r="103" fill="#87e3ee" fill-opacity=".45"/><circle cx="260" cy="125" r="96" stroke="#197e9a" stroke-width="10"/>
    <path d="M190 97q10-33 52-45" stroke="#fff" stroke-width="12"/>
    <path d="M391 101q-12-31 22-33t13 38l-13 12v12m0 19v1" stroke-width="12"/>`,
    `<path d="M63 267V116l40-58 110-42 104 42 36 58v151Z" fill="#ee6652"/>
    <path d="m47 120 47-71 119-43 114 43 46 71" stroke-width="16"/>
    <path d="M98 267V136h120v131m-120-131 120 131m0-131L98 267M174 66h70v40h-70Z" fill="#ffdd99" stroke="#fff6db" stroke-width="8"/>
    <g transform="rotate(7 330 180)"><rect x="247" y="115" width="226" height="163" rx="8" fill="#3476c4"/>
    <path stroke="#fff" stroke-width="4" d="M270 138h176v112H270Zm57 0v39h-57m57 29v44m36-112v68h83m-50 0v44"/>
    <path stroke="#ffe063" stroke-dasharray="7 10" d="M285 220h24v-28h37v36h29"/></g>`,
    `<path fill="#f8b462" d="M0 263h640v44H0Z"/><path fill="#a7a6db" d="M217 193h85v68H217Z"/>
    <rect x="71" y="27" width="375" height="207" rx="16" fill="#4d4280"/><rect x="88" y="44" width="341" height="160" rx="6" fill="#fff"/>
    <path fill="#b7a5f6" d="M103 59h309v27H103Zm0 43h81v84h-81Z"/><path d="M200 102h112v84H200Z" fill="#62cfbd"/>
    <path d="M327 106h78m-78 24h53m-53 25h73m-73 24h48M175 263h168" stroke-width="8"/>
    <path d="M273 126 357 161l-33 9 23 34-24 15-20-36-18 28Z" fill="#ffd74c"/>`,
    `<path fill="#ffc84a" d="M38 287q104 0 139-151h106v30h-79Q154 311 38 310Z"/>
    <path d="M180 126V75h90v59m-90 16v120m93-120v120m-90-66h85m-85 33h85" stroke-width="11"/>
    <path d="M145 81 224 24l78 57Z" fill="#e85a62"/>
    <path d="m292 272 64-194h80l70 194m-150-194-31 194m111-194 37 194" stroke="#354374" stroke-width="12"/>
    <path d="M375 78v127m47-127v127"/><rect x="357" y="204" width="81" height="18" rx="5" fill="#ff7984"/>
    <circle cx="216" cy="280" r="36" fill="#ff7f4c"/><path d="M181 276h70m-35-32q-28 33 0 72"/>`,
    `<rect width="640" height="330" fill="#53477e"/><path fill="#32295d" d="M50 310Q125 78 300 71t260 239Z"/>
    <path fill="#b87a51" d="M-10-5h660v65Q410 33 338 58L300 117l-6 57-19-44-58 49 25-59-56 10-63 44 32-55 65-24 21-40Q137 29-10 56Z"/>
    <path d="M294 120 365 165l26 67m-26-67 83 4m-24-12 30-43" stroke="#e8a772" stroke-width="15"/>
    <path d="M-10 285q160-36 299 10t363-27v80H-10Z" fill="#8a699f"/>
    <path fill="#6de6dc" d="m69 283-24-50 10-38 38 30 12 58 32-78 36-9-9 43-36 49Z"/>
    <path d="M188 272h100l-17-85h-66Z" fill="#ffe57a"/><path d="M194 185h86m-88 91h96m-77-90q0-55 27-55t30 55" stroke="#fa9950" stroke-width="14"/>
    <path d="M234 214v32m-17-16h34m-57-49-26-13m133 36 27-12" stroke="#fff" stroke-width="8"/>`
  ];
  return `<svg viewBox="0 0 640 330" fill="none" stroke="#332751" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${k===5?"":sky}${scenes[k]}</svg>`;
}

/* ================= Assessment engine (shared by Level 2 and Level 3) =================
   Needs from the theme part above: SECTIONS, UI, BTN, CORRECT_AT, REWARDS, PRIZE, COPY, stamp(), drawProg(),
   drawBook(), drawCover(), drawResults(), introHTML(), milestoneHTML(), confirmHTML(), endHTML(). */
const POINTS={"Recall/Understand":4,"Application":6,"HOTS":10};
const TOTAL=QUESTIONS.length;                              // 18
const NSEC=SECTIONS.length;                                // 6 sections of 3 questions
const SEC_OF=QUESTIONS.map(q=>q.ilm);
const SIZE=SECTIONS.map((_,k)=>SEC_OF.filter(x=>x===k).length);
const START=SIZE.map((_,k)=>SIZE.slice(0,k).reduce((a,b)=>a+b,0));
const READ_LONG=8000,READ_SHORT=5000,LONG_QUESTION=85;     // reading time before the options open
const isAnswered=i=>answers[i]!==null&&answers[i]!==undefined;

const $=id=>document.getElementById(id);
const stage=$("stage"),nextBtn=$("nextBtn"),backBtn=$("backBtn"),prog=$("prog"),book=$("book"),pad=$("pad");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let screen="intro",index=0,answers=[],order=[],sound=false,readTimer=null,moving=false;

const SPEAKER='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 15h8l9-8v26l-9-8H6Z" fill="currentColor"/><path d="M29 14q6 6 0 12M33 9q10 11 0 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const listenBtn=id=>`<button class="listen" id="${id}" type="button" aria-label="Read it aloud">${SPEAKER}Listen</button>`;

/* ---------- Screens ---------- */
function say(html){pad.className="pad";pad.innerHTML=`<div class="card say">${html}</div>`;}
function intro(){
  show("intro","",COPY.start);
  drawCover();
  say(introHTML());
  $("introListen").onclick=()=>playVO("intro",COPY.introSpeech);
}
function question(){
  const q=QUESTIONS[index],k=SEC_OF[index],u=UI[index];
  show("question","",BTN[u.k]||"Next");
  drawBook(k,index,false);
  const again=isAnswered(index);                       // coming back to a question already answered: no waiting
  pad.className="pad";
  pad.innerHTML=`<div class="card ask" style="--c:${SECTIONS[k].col}">
    <div class="meta"><span class="gate">${esc(SECTIONS[k].stage)}</span>${"speechSynthesis" in window||window.NARRATION?listenBtn("listen"):""}</div>
    <div class="qtext" id="qtext" tabindex="-1">${esc(q.question)}</div>
    <div class="status${again?" ready":""}" id="status"><i></i><span>${again?COPY.again:COPY.waiting}</span><div class="wait"><b id="wait"></b></div></div>
    <div class="inp k-${u.k}${again?"":" locked"}" id="inp" role="group" aria-labelledby="qtext"${again?"":" inert"}>${Inputs.html(CTX,u,order[index])}</div></div>`;
  const host=$("inp");
  host.querySelectorAll(".opt[data-i]:not(.drg)").forEach(b=>{b.onclick=()=>choose(+b.dataset.i);});
  Inputs.bind(CTX,host,u,order[index]);
  const w=$("wait");
  if(again){w.style.transform="scaleX(1)";refresh();}
  else{
    const time=q.question.length>LONG_QUESTION?READ_LONG:READ_SHORT;
    w.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:time,easing:"linear",fill:"forwards"});
    nextBtn.disabled=true;
    $("qtext").focus({preventScroll:true});
    readTimer=setTimeout(()=>{host.classList.remove("locked");host.inert=false;$("status").classList.add("ready");$("status").querySelector("span").textContent=COPY.ready;refresh();},time);
  }
  const l=$("listen");if(l)l.onclick=speak;
  autoVO("q"+(index+1));
}
function milestone(k){
  const done=START[k]+SIZE[k];
  show("milestone",`${SECTIONS[k].name} complete`,"Continue");
  drawBook(k,done,false);
  say(milestoneHTML(k,done));
  autoVO("m"+(k+1));
}
function confirmScreen(){
  show("confirm","Final submission","Confirm submit");
  drawBook(NSEC-1,TOTAL,false);
  say(confirmHTML());
  autoVO("submit");
}
function report(){
  const s=score();
  show("report","Result report","End");
  drawResults(s);
  pad.className="pad result";
  pad.innerHTML=`<h1>You scored ${s.pct.toFixed(1)}%</h1>
    <div class="card prize"><div class="award">${PRIZE[s.reward-1]}<div><strong>${REWARDS[s.reward-1]}</strong><span>${COPY.rewardLabel} ${s.reward} of 4</span></div></div>
      <div class="points"><strong>${s.points}/${s.max}</strong><span>${COPY.points}</span></div></div>
    <div class="card levels"><h2>Results by thinking level</h2>${levelBars(s)}</div>`;
  autoVO("r"+s.reward);
}
function end(){
  show("end","","");
  drawCover(true);
  say(endHTML());
  autoVO("end");
}

function fit(){                               // fixed 1920 x 1080 stage, scaled to fit the window
  const s=Math.min(innerWidth/1920,innerHeight/1080);
  stage.style.transform=`translate(-50%,-50%) scale(${s})`;
}
const SPK='<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>';
function setSound(on){
  sound=on;
  const b=$("soundBtn");
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+SPK+(on?'<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>')+'</svg>';
  b.setAttribute("aria-pressed",on);
  b.setAttribute("aria-label",on?"Sound on":"Sound off");
  const a=$("bgm");
  if(!on){stopVO();a.pause();return;}
  a.volume=.16;
  const p=a.play();
  if(p)p.catch(()=>{if(sound)setSound(false);});
}
function show(name,label,button){
  clearTimeout(readTimer);
  stopVO();
  screen=name;
  stage.dataset.screen=name;
  nextBtn.hidden=!button;
  nextBtn.textContent=button;
  nextBtn.disabled=false;
  backBtn.style.visibility=(name==="question"&&index>0)||name==="milestone"||name==="confirm"?"visible":"hidden";
  drawProg();
}
function start(){
  index=0;
  answers=QUESTIONS.map(()=>null);
  order=QUESTIONS.map(arrangeOptions);
  setSound(true);
  question();
}
/* What the widgets use to talk to this page. Places are the order the options are shown in. */
const CTX={
  multi:false,
  pick:i=>choose(i),
  sel:()=>order[index].map(o=>answers[index]===o.original),
  seq:()=>[],
  scale:()=>stage.getBoundingClientRect().width/1920
};
function choose(i){
  const host=$("inp");
  if(moving||screen!=="question"||!host||host.classList.contains("locked")||!order[index][i])return;
  answers[index]=order[index][i].original;
  if(["swipe","carousel"].includes(UI[index].k))host._cur=i;
  refresh();
}
// Shows the choice already made, tells the widget, and switches the green button on when there is an answer.
function refresh(){
  const host=$("inp");
  if(screen!=="question"||!host)return;
  const sel=CTX.sel();
  host.querySelectorAll(".opt[data-i]").forEach(b=>{const on=sel[+b.dataset.i];b.classList.toggle("selected",on);b.setAttribute("aria-checked",on);});
  Inputs.update(CTX,host,UI[index],order[index]);
  nextBtn.disabled=host.classList.contains("locked")||!isAnswered(index);
  drawProg();
}
/* ---------- Voice-over ----------
   Level 2 has recorded clips: vo/<clip id>.mp3 (made from narration.js). Level 3 has none; its Listen button uses the browser voice. */
let clip=null;const noClip={};
function browserSpeak(text){
  if(!("speechSynthesis" in window))return;
  const u=new SpeechSynthesisUtterance(text);
  u.lang="en-GB";u.rate=.92;
  speechSynthesis.speak(u);
}
function stopVO(){
  if(clip){clip.onended=clip.onerror=null;clip.pause();clip=null;}
  if("speechSynthesis" in window)speechSynthesis.cancel();
  $("bgm").volume=.16;
}
function playVO(id,fallback){
  stopVO();
  if(!window.NARRATION||noClip[id]){if(fallback)browserSpeak(fallback);return;}
  const a=clip=new Audio("vo/"+id+".mp3");
  const back=()=>{if(clip===a){clip=null;$("bgm").volume=.16;}};
  a.onended=back;
  a.onerror=()=>{noClip[id]=true;back();if(fallback)browserSpeak(fallback);};
  $("bgm").volume=.05;                                   // the music steps back while the voice talks
  const p=a.play();
  if(p&&p.catch)p.catch(back);
}
const autoVO=id=>{if(sound&&window.NARRATION&&NARRATION[id])playVO(id);};
const speak=()=>playVO("q"+(index+1),[QUESTIONS[index].question,...order[index].map((o,i)=>`${i+1}. ${o.text}`)].join(" "));
const isRight=(q,i)=>answers[i]===q.correct;
function score(){
  const level={},sec=SECTIONS.map(()=>({p:0,max:0}));
  Object.keys(POINTS).forEach(k=>{level[k]={p:0,max:0};});
  let points=0,correct=0,max=0;
  QUESTIONS.forEach((q,i)=>{
    const v=POINTS[q.thinking],k=SEC_OF[i];
    max+=v;level[q.thinking].max+=v;sec[k].max+=v;
    if(!isRight(q,i))return;
    points+=v;correct++;level[q.thinking].p+=v;sec[k].p+=v;
  });
  const pct=Math.round(points/max*1000)/10;
  return {level,ilm:sec,points,correct,max,pct,reward:pct>=85?4:pct>=70?3:pct>=50?2:1};
}
function levelBars(s){
  return Object.entries(s.level).map(([k,v])=>
    `<div class="bar"><span>${esc(k)}</span><em>${v.p}/${v.max}</em><i><b style="width:${v.max?v.p/v.max*100:0}%"></b></i></div>`).join("");
}
function next(){
  if(moving||nextBtn.disabled||nextBtn.hidden)return;
  if(screen==="intro")start();
  else if(screen==="question"){
    const i=index,k=SEC_OF[i];
    glide(k,i+1,()=>{
      index=i+1;
      if(index>=TOTAL)confirmScreen();               // the last section goes straight to the submit page
      else if(SEC_OF[index]!==k)milestone(k);else question();
    });
  }
  else if(screen==="milestone"){question();}
  else if(screen==="confirm"){$("bgm").pause();report();}     // the music stops, the voice stays on for the result
  else if(screen==="report"){end();$("helpBtn").disabled=true;}
}
// Back goes to the question before; the answer is still there and can be changed until you submit.
function back(){
  if(moving)return;
  if(screen==="question"&&index>0){index--;question();}
  else if(screen==="milestone"){index--;question();}
  else if(screen==="confirm"){index=TOTAL-1;question();}
}
/* After each answer the progress block grows in beside the question and the question shrinks.
   When the next question comes, it slides out again and the question fills the screen. These always play. */
const EASE="cubic-bezier(.25,.9,.3,1)";
const slideIn=el=>{if(el.animate)el.animate([{transform:"translateX(40px)",opacity:.2},{transform:"none",opacity:1}],{duration:500,easing:EASE});};
function glide(k,done,go){
  if(!pad.animate){go();return;}
  moving=true;nextBtn.disabled=true;backBtn.disabled=true;
  stopVO();
  $("inp").inert=true;
  $("status").querySelector("span").textContent="Answer saved";
  drawBook(k,done,true);
  book.querySelectorAll(".stamp.fresh").forEach(e=>{e.style.animationDelay=".7s";});
  stage.classList.add("with-block");
  setTimeout(()=>{
    stage.classList.remove("with-block");
    backBtn.disabled=false;moving=false;
    go();slideIn(pad);
  },2400);
}
const dialogOpen=()=>document.querySelector(".overlay:not([hidden])");
const HAND='<svg class="hand" id="hand" viewBox="0 0 64 76" aria-hidden="true"><path d="M17 46V10a7 7 0 0 1 14 0v24c0-4 3-6 6-6s6 2 6 6c0-3 3-5 6-5s6 2 6 5c0-2 3-4 5-4s5 2 5 5v14c0 12-8 22-22 22h-4c-8 0-12-4-16-10L8 52c-2-3 0-7 4-7 3 0 5 2 5 4Z" fill="#fff" stroke="#14213d" stroke-width="4" stroke-linejoin="round"/><path d="M31 34v10M43 34v8M55 35v8" stroke="#14213d" stroke-width="3" stroke-linecap="round" fill="none"/></svg>';
/* The hint: a hand shows what to do on this question. It taps, drags or holds, and says it in one line. */
const HINT={
  drop:{from:".chip",to:"#slot",t:"Drag an answer into the box. Tapping it works too."},
  bin:{from:".bcard",to:"#bin",t:"Drag your answer into the bin."},
  stamp:{from:"#rub",to:".paper",t:"Drag the stamp onto your answer."},
  connect:{from:"#plug",to:".tgt",t:"Drag the plug to your answer."},
  slider:{from:"#knob",move:[330,0],t:"Slide the dial to your answer."},
  swipe:{from:"#tc",move:[360,0],t:"Swipe the card right to choose it, or tap Choose."},
  hold:{from:".holdc",hold:true,t:"Press and hold your answer until the ring fills."},
  carousel:{from:"#cr",t:"Tap the arrows to flip, then press the choose button."},
  dropdown:{from:"#ddf",t:"Tap the menu, then tap your answer."},
  switches:{t:"Tap a switch to turn it on."},thumbs:{t:"Tap the thumbs up on your answer."},
  traffic:{from:".lamp",t:"Switch on the lamp beside your answer."},padlock:{t:"Tap the lock you want to open."},
  ballot:{t:"Tap a box to tick it."},balloons:{t:"Tap the balloon you choose."},bars:{t:"Tap a bar to raise it."},
  tabs:{t:"Tap the tab you want to open."},pin:{t:"Tap a note to pin it."},sheet:{t:"Tap the action you choose."},
  chat:{t:"Tap a reply to send it."},stairs:{t:"Tap the step you choose."},notify:{t:"Tap the notification you choose."}
};
let handAnims=[];
function help(open){
  const ov=$("overlay");
  handAnims.forEach(a=>a.cancel());handAnims=[];
  if(open&&moving)return;
  ov.hidden=!open;
  if(!open){ov.innerHTML="";$("helpBtn").focus();return;}
  const host=$("inp"),onQ=screen==="question"&&host,spec=onQ?(HINT[UI[index].k]||{}):{};
  const A=(onQ&&host.querySelector(spec.from||".opt"))||nextBtn;
  const B=onQ&&spec.to?host.querySelector(spec.to):null;
  const text=onQ?spec.t||"Tap your answer.":(screen==="intro"?"Press the green button to begin.":"Press the green button to carry on.");
  ov.innerHTML='<div class="hbub">'+text+'<small>Tap anywhere to close</small></div><i class="rip" id="rip"></i>'+HAND;
  const s=CTX.scale(),st=stage.getBoundingClientRect();
  const pt=el=>{const r=el.getBoundingClientRect();return [(r.left+r.width/2-st.left)/s,(r.top+r.height/2-st.top)/s];};
  const [ax,ay]=pt(A);
  let [bx,by]=B?pt(B):spec.move?[ax+spec.move[0],ay+spec.move[1]]:[ax,ay];
  const hand=$("hand"),rip=$("rip"),TX=41,TY=5;
  const at=(x,y,k)=>"translate("+(x-TX)+"px,"+(y-TY)+"px) scale("+(k||1)+")";
  rip.style.left=ax+"px";rip.style.top=ay+"px";
  if(!hand.animate){hand.style.transform=at(ax,ay);return;}
  const drag=B||spec.move;
  const frames=drag
    ?[{transform:at(ax+90,ay+110),opacity:0,offset:0},{transform:at(ax,ay),opacity:1,offset:.2},{transform:at(ax,ay,.88),opacity:1,offset:.28},{transform:at(bx,by,.88),opacity:1,offset:.7},{transform:at(bx,by),opacity:1,offset:.78},{transform:at(bx,by),opacity:0,offset:1}]
    :spec.hold
    ?[{transform:at(ax+90,ay+110),opacity:0,offset:0},{transform:at(ax,ay),opacity:1,offset:.2},{transform:at(ax,ay,.88),opacity:1,offset:.26},{transform:at(ax,ay,.88),opacity:1,offset:.8},{transform:at(ax,ay),opacity:1,offset:.86},{transform:at(ax,ay),opacity:0,offset:1}]
    :[{transform:at(ax+90,ay+110),opacity:0,offset:0},{transform:at(ax,ay),opacity:1,offset:.35},{transform:at(ax,ay,.86),opacity:1,offset:.5},{transform:at(ax,ay),opacity:1,offset:.65},{transform:at(ax,ay),opacity:0,offset:1}];
  const dur=drag?3200:spec.hold?3000:2000;
  handAnims.push(hand.animate(frames,{duration:dur,iterations:Infinity,easing:"ease-in-out"}));
  if(!drag)handAnims.push(rip.animate([{transform:"scale(.3)",opacity:0,offset:0},{transform:"scale(.3)",opacity:.9,offset:spec.hold?.26:.5},{transform:"scale(1.7)",opacity:0,offset:spec.hold?.8:.85},{transform:"scale(1.7)",opacity:0,offset:1}],{duration:dur,iterations:Infinity}));
}
function askRestart(open){
  if(open&&moving)return;
  $("overlayRestart").hidden=!open;
  (open?$("restartNo"):$("restartBtn")).focus();
}
function restart(){
  askRestart(false);
  clearTimeout(readTimer);
  stage.classList.remove("with-block");
  index=0;answers=[];order=[];
  $("helpBtn").disabled=false;
  setSound(false);
  intro();
}
nextBtn.onclick=next;
backBtn.onclick=back;
$("helpBtn").onclick=()=>help(true);
$("overlay").onclick=()=>help(false);
$("soundBtn").onclick=()=>setSound(!sound);
$("restartBtn").onclick=()=>askRestart(true);
$("restartNo").onclick=()=>askRestart(false);
$("restartYes").onclick=restart;
addEventListener("keydown",e=>{
  if(dialogOpen()){
    if(e.key==="Escape"){if(!$("overlay").hidden)help(false);else askRestart(false);}
    if(e.key==="Tab"){
      e.preventDefault();
      if(!$("overlayRestart").hidden)(document.activeElement===$("restartYes")?$("restartNo"):$("restartYes")).focus();
    }
    return;
  }
  const pick={1:0,2:1,3:2}[e.key];
  if(pick!==undefined&&!e.ctrlKey&&!e.metaKey&&!e.altKey)choose(pick);
  else if(e.key==="Enter"&&!e.repeat&&!(e.target.closest&&e.target.closest("button"))){e.preventDefault();next();}
});
addEventListener("resize",fit);
fit();
setSound(false);
intro();
