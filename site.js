const $=id=>document.getElementById(id);
const mode=document.querySelector(".mode");
const root=document.documentElement;
mode.setAttribute("aria-pressed",root.dataset.theme==="dark");
mode.onclick=()=>{
  const dark=root.dataset.theme!=="dark";
  root.dataset.theme=dark?"dark":"light";
  mode.setAttribute("aria-pressed",dark);
  try{localStorage.theme=root.dataset.theme}catch{}
  if(typeof drawBracket==="function")drawBracket();
};


function slider(id,render){
  const el=$(id);
  if(!el)return;
  const update=()=>{
    el.style.setProperty("--fill",100*(el.value-el.min)/(el.max-el.min)+"%");
    render(Number(el.value));
  };
  el.addEventListener("input",update);
  update();
}
slider("offset",n=>{
  $("mm").textContent=n+" mm";
  $("torque").textContent=(100*n/1000).toFixed(2)+" N·m";
});
slider("units",n=>{
  $("count").textContent=n;
  $("bound").textContent=(100*Math.pow(.05,1/n)).toFixed(1)+"%";
});
const letter=$("letter");
if(letter){
  const hex=n=>"0x"+n.toString(16).toUpperCase();
  const trace=()=>{
    const key=letter.value, code=key.charCodeAt(0), upper=code-32;
    $("registers").textContent=key+" "+hex(code)+" → "+key.toUpperCase()+" "+hex(upper)+" → KBD "+hex(upper|0x80);
  };
  letter.addEventListener("change",trace);
  trace();
}
