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
  rig:["Applied mechanics · Model validation","What if the test disagrees with the model?",
    "I’ve designed test fixtures and used strain gauges and modal tests to check finite element models. The interesting part is often the mismatch between a prediction and a measurement.",
    "Take the bracket on this page as an example. A model might assume a perfectly rigid support. On a bench, the fixture can flex too. That extra motion can shift the frequency at which the assembly resonates.",
    "I’d measure motion at the support as well as at the tip. That gives me a way to check the boundary condition before I change the material properties in the model."],
  reliability:["Physics of failure · Test design","What would change the diagnosis?",
    "I work with design and test engineers to identify ways hardware might fail and choose tests that distinguish between them.",
    "Imagine a spring that no longer delivers the expected force. It might have taken a permanent set, or it might be installed at the wrong height. A single force reading leaves both explanations open.",
    "I’d compare its unloaded length with a reference spring, measure the installed height and plot force against deflection. Each measurement tests a different part of the explanation."],
  analytics:["Scripting · Data analytics","When do equal failure counts mean different things?",
    "I use SQL to organize observations and Python to automate calculations and plots. Before comparing two groups, I check how long each was in use.",
    "Here’s a fictional example. Two groups of pumps each have three failures. One group ran for 1,000 pump-hours in total, the other for 3,000. Their observed rates are three failures per 1,000 pump-hours for the first group and one per 1,000 for the second.",
    "With so few events, I’d look at uncertainty and operating conditions before concluding that one design is more reliable."],
  apu:["Personal project · C","Inside an Apple-1 emulator",
    "After years of using computers I wanted to understand what happens between an instruction in memory and a character on the screen. I used that curiosity to relearn C and explore machine code.",
    "APU1 is my simplified Apple-1 emulator for Unix-like systems. It’s a work in progress. I’ve also explored the MOS 6502 processor in a separate CPU emulator called six502."],
  ai:["AI · Engineering judgment","How do I check an AI-generated hypothesis?",
    "I build tools that help engineers organize possible failure causes and identify the evidence needed to evaluate them.",
    "Suppose a desk fan stops turning. An AI assistant might suggest a loss of power, a jammed rotor or a failed motor. That list only becomes useful when each idea comes with an observation that could rule it out.",
    "I ask which assumptions the suggestions share, what the list misses and which observation would narrow the search. I keep proposed explanations separate from confirmed findings."]};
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
