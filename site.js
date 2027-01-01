const $=id=>document.getElementById(id);
const mode=document.querySelector(".mode");
const root=document.documentElement;
mode.setAttribute("aria-pressed",root.dataset.theme==="dark");
mode.onclick=()=>{
  const dark=root.dataset.theme!=="dark";
  root.dataset.theme=dark?"dark":"light";
  mode.setAttribute("aria-pressed",dark);
  try{localStorage.theme=root.dataset.theme}catch{}
  drawBracket();
};

// Decorative drawings, separate from actual project measurements.
function illustration(id,content){
  $(id).innerHTML='<svg viewBox="0 0 400 220" aria-hidden="true" fill="none" stroke="var(--blue)">'+content+'</svg>';
}
let spring='<defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#315a9a"/><stop offset=".15" stop-color="#cde4ff"/><stop offset=".33" stop-color="#6795df"/><stop offset=".67" stop-color="#1350c4"/><stop offset="1" stop-color="#052866"/></linearGradient></defs>';
spring+='<g transform="rotate(-19 200 110)"><path d="M41 110H359" stroke-dasharray="12 4 2 4" opacity=".6"/>';
for(let x=85;x<=295;x+=35){
  spring+='<path d="M'+x+' 162 c-23 0 -5 -104 17.5 -104" stroke="#143982" stroke-width="14" stroke-linecap="round"/>';
}
for(let x=85;x<=295;x+=35){
  spring+='<path d="M'+(x+17.5)+' 58 c24 0 40 104 17.5 104" stroke="url(#metal)" stroke-width="14" stroke-linecap="round"/>';
}
illustration("spring",spring+'</g>');
let curve="",d="";
for(let i=0;i<=6;i++)curve+='<path d="M'+(60+48*i)+' 29v146 M60 '+(29+24*i)+'h288" opacity=".17"/>';
const life=t=>174-145*(1-Math.exp(-Math.pow(t*1.94,2.4)));
for(let i=0;i<=288;i++)d+=(i?"L":"M")+(60+i)+" "+life(i/288);
curve+='<path d="M60 29V174H348" stroke="var(--ink)"/><path d="'+d+'" stroke-width="4"/>';
for(let i=0;i<9;i++)curve+='<circle cx="'+(60+36*i)+'" cy="'+life(i/8)+'" r="4.5" fill="var(--bg)" stroke-width="2.8"/>';
illustration("curve",curve+'<g font-family="monospace" font-size="13" fill="var(--ink)" stroke="none"><text x="182" y="198">Time</text><text x="19" y="38">100%</text><text x="34" y="177">0%</text></g>');
let bars="";
for(let j=0;j<3;j++)for(let i=0;i<6;i++){
  const x=98+34*i+23*j,y=137+17*j-4*i,h=[34,64,44,81,102,96][i]-j*11+Math.sin(i+j)*9;
  bars+='<g transform="translate('+x+' '+y+')" stroke="var(--paper)" stroke-width=".9"><path fill="#1556d8" d="M0 0l-16 -10v-'+h+'l16 10Z"/><path fill="#093497" d="M0 0l16 -5v-'+h+'l-16 5Z"/><path fill="'+(i===4&&j===0?"#ef4345":"#83b9ff")+'" d="M0 -'+h+'l16 -5 -16 -10 -16 5Z"/></g>';
}
illustration("bars",bars);
let tree='<path d="M200 47V73H106V107M200 73H294V107M106 107V139H59V174M106 139H153V174M294 107V139H247V174M294 139H341V174" stroke-width="2.6"/>';
for(const [x,y] of [[200,38],[106,103],[294,103],[59,176],[153,176],[247,176],[341,176]]){
  tree+='<circle cx="'+x+'" cy="'+y+'" r="17" stroke-width="3" fill="'+(x===247?"var(--red)":"var(--bg)")+'"/>';
}
illustration("tree",tree);
const stories={
  rig:["Applied mechanics · Test engineering","Building the test bench and checking the model",
    "I led the design and commissioning of a rig for static push and pull tests. That meant translating a load requirement into hardware that could hold the part and apply force in the intended direction.",
    "In my vibration work, I used modal testing to check how a structure moved and strain gauges to measure local deformation. Those measurements answered different questions about the same finite element model.",
    "I brought comparisons between the simulation and the bench into design reviews so the team could see where the model agreed with the hardware and where it needed more work."],
  reliability:["Physics of failure · Qualification","From durability risks to design decisions",
    "I led qualification work for hardware that sees repeated mechanical use. My job was to identify how a component could degrade and decide what test would expose that mechanism.",
    "I worked with design and test engineers to choose stresses, sample sizes and acceptance criteria. When failures surfaced in service, I helped reproduce them and verify corrective changes.",
    "I also coached engineers on how to explain what a passing test establishes and what uncertainty remains."],
  analytics:["Scripting · Data analytics","Making field data comparable",
    "I built dashboards for engineers who needed to compare reliability across groups of hardware. I used SQL to organize service records and Python to analyze time in service and plot failure trends.",
    "A newer group has had less time to accumulate failures. I used life data analysis to put the observations in context and made the assumptions behind the comparison explicit.",
    "I also used Python and PowerShell to automate recurring analysis and reporting, making it easier for colleagues to repeat the work as new observations arrived."],
  apu:["Personal project · C","Inside an Apple-1 emulator",
    "After years of using computers I wanted to understand what happens between an instruction in memory and a character on the screen. I used that curiosity to relearn C and explore machine code.",
    "APU1 is my simplified Apple-1 emulator for Unix-like systems. It’s a work in progress. I’ve also explored the MOS 6502 processor in a separate CPU emulator called six502."],
  ai:["Engineering tools · AI","Teaching engineers to challenge an AI answer",
    "I built AI-assisted tools for reliability analysis and taught colleagues how to use them. A recurring question was how to distinguish a plausible explanation from a finding we could defend.",
    "For example, when reviewing a proposed failure mechanism, I ask what physical evidence it predicts and what other mechanism could produce the same symptom.",
    "That gives the engineer a concrete next step. Choose a measurement that separates the two explanations, then compare the result with the prediction." ]};
const modal=document.querySelector("dialog");
document.querySelectorAll("[data-story]").forEach(b=>{
  b.setAttribute("aria-haspopup","dialog");
  b.onclick=()=>{
    const [topic,title,...body]=stories[b.dataset.story];
    $("topic").textContent=topic;$("title").textContent=title;
    $("story").replaceChildren();
    for(const copy of body){
      const p=document.createElement("p");p.textContent=copy;$("story").append(p);
    }
    if(b.dataset.story==="apu"){
      for(const repo of ["apu1","six502"]){
        const a=document.createElement("a");a.href="https://github.com/manjevas/"+repo;
        a.textContent=(repo==="apu1"?"APU1":repo)+" on GitHub ↗";$("story").append(a);
      }
    }
    modal.showModal();modal.scrollTop=0;
  };
});
modal.onclick=e=>{
  const r=modal.getBoundingClientRect();
  if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close();
};
