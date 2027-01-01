/* A projected extrusion with a qualitative stress overlay. No solver data. */
function drawBracket(){
  const canvas=document.querySelector("canvas"), c=canvas.getContext("2d");
  const load=document.querySelector("#load"), f=Number(load.value)/500;
  document.querySelector("output").textContent=load.value+" N";
  load.setAttribute("aria-valuetext",load.value+" newtons");
  load.style.setProperty("--fill",(100*f)+"%");
  const dark=document.documentElement.dataset.theme==="dark";
  const ink=dark?"#eef4ff":"#101621", blue=dark?"#85acff":"#104be1";
  const edge="#364963", mesh="rgba(23,55,99,.34)", tau=2*Math.PI;
  c.setTransform(2,0,0,2,0,0);
  c.clearRect(0,0,720,434);
  c.lineJoin="round"; c.lineCap="round";
  function gradient(x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  }
  function stroke(p,color=edge,w=1){
    c.strokeStyle=color;c.lineWidth=w;c.stroke(p);
  }
  function line(x,y,X,Y,color,w){
    const p=new Path2D();p.moveTo(x,y);p.lineTo(X,Y);stroke(p,color,w);
  }
  function fill(p,color){c.fillStyle=color;c.fill(p,"evenodd")}
  function disc(x,y,r){
    const p=new Path2D();p.arc(x,y,r,0,tau);return p;
  }
  function grid(x,y,width,height,step){
    const p=new Path2D();
    for(let i=x;i<=x+width;i+=step){
      p.moveTo(i,y);p.lineTo(i,y+height);
      for(let j=y;j<y+height;j+=step){
        p.moveTo(i,j);p.lineTo(i+step,j+step);
      }
    }
    for(let j=y;j<=y+height;j+=step){p.moveTo(x,j);p.lineTo(x+width,j)}
    stroke(p,mesh,.65);
  }
  function stress(x,y,r){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    const stops=[[0,"#ef2729"],[.12,"#fc5d43"],[.27,"#95cfff"],[.51,"#1766eb"],[1,"#1463ed00"]];
    stops.forEach(([n,col])=>g.addColorStop(n,col));
    c.save();c.globalAlpha=Math.min(1,2*f);fill(disc(x,y,r),g);c.restore();
  }
  // Four mounting holes, cut through both faces of the plate.
  c.save();c.transform(.75,-.40,0,1,43,131);
  const plate=new Path2D();plate.roundRect(0,0,226,275,27);
  const holes=[[35,39],[191,39],[35,236],[191,236]];
  for(const [x,y] of holes)plate.addPath(disc(x,y,17));
  const metal=gradient(0,-18,0,280,"#f8fbff","#a7bacf","#859bb8","#c4d1e1","#6a829f");
  for(let k=18;k>=1;k--){
    c.save();c.translate(-k,-k*.61);fill(plate,metal);if(k===18)stroke(plate);c.restore();
  }
  fill(plate,gradient(0,0,185,250,"#fff","#dbe6f5","#96b5de","#e6effa"));
  c.save();c.clip(plate,"evenodd");stress(117,74,75+68*f);grid(0,0,240,288,12);c.restore();
  stroke(plate);for(const [x,y] of holes){
    c.save();c.clip(disc(x,y,17));
    fill(disc(x,y,17),gradient(x,y-17,x,y+17,"#243246","#788da7","#bdcfe2"));
    fill(disc(x-18,y-11,17),dark?"#0e1118":"white");c.restore();
    stroke(disc(x,y,19),"#fff",1.4);
  }
  c.restore();

  // Near side in sheared local coordinates. The same upper profile is swept
  // toward the far side to keep the root radius and tip silhouette continuous.
  c.save();c.transform(1,.2,0,1,109,229);
  const face=new Path2D();
  face.moveTo(0,-93);face.bezierCurveTo(0,-46,33,-37,82,-36);
  face.lineTo(430,-30);face.bezierCurveTo(463,-30,463,-52,502,-52);
  face.arc(502,0,52,-Math.PI/2,Math.PI/2);
  face.bezierCurveTo(463,52,463,30,430,30);face.lineTo(82,36);
  face.bezierCurveTo(33,37,0,46,0,93);face.closePath();
  face.addPath(disc(502,0,29));
  const dx=36,dy=-26;
  for(let i=100;i>=1;i--){
    c.save();c.translate(i*dx/100,i*dy/100);
    fill(face,gradient(0,-90,0,66,"#b1c2d9","#f2f8ff","#d7e8fb","#a1b4ca","#7288a5","#43536b"));
    if(i===100)stroke(face);c.restore();
  }
  // Sweep mesh along the visible upper edge, including the circular boss.
  const pts=[];
  function cubic(a,b,d,e){
    for(let k=0;k<8;k++){
      const t=k/8,s=1-t;
      pts.push([0,1].map(j=>s*s*s*a[j]+3*s*s*t*b[j]+3*s*t*t*d[j]+t*t*t*e[j]));
    }
  }
  cubic([0,-93],[0,-46],[33,-37],[82,-36]);
  for(let i=0;i<29;i++)pts.push([82+12*i,-36+6*i/29]);
  cubic([430,-30],[463,-30],[463,-52],[502,-52]);
  for(let i=0;i<=13;i++){
    const a=-Math.PI/2+i*(Math.PI/2+Math.atan2(dx,-dy))/13;
    pts.push([502+52*Math.cos(a),52*Math.sin(a)]);
  }
  const surface=new Path2D();
  pts.forEach(([x,y])=>surface.lineTo(x,y));
  pts.slice().reverse().forEach(([x,y])=>surface.lineTo(x+dx,y+dy));surface.closePath();
  fill(surface,gradient(0,-86,0,-13,"#aac5e8","#eff6ff","#adc8ec","#7795b8"));
  c.save();c.clip(surface);
  c.globalAlpha=.87*f;
  fill(surface,gradient(0,0,460,0,"#0059e9","#2586f4","#3482ec00"));
  c.globalAlpha=1;
  c.save();c.translate(47,-69);c.scale(1.19,.78);stress(0,0,62+64*f);c.restore();
  for(let k=0;k<=6;k++){
    const p=new Path2D();
    for(const [x,y] of pts)p.lineTo(x+dx*k/6,y+dy*k/6);
    stroke(p,mesh,.58);
  }
  for(const [x,y] of pts)line(x,y,x+dx,y+dy,mesh,.6);
  c.restore();stroke(surface,edge,.8);
  fill(face,gradient(0,-45,0,62,"#e2eefb","#9fb8d8","#c9d9ec","#809cbb"));
  c.save();c.clip(face,"evenodd");c.globalAlpha=Math.min(1,1.65*f);
  fill(face,gradient(0,0,490,0,"#064ccf","#1678ec","#5da3ed77","#c0daff00"));
  c.globalAlpha=1;
  fill(face,gradient(0,-38,0,39,"#ffffff66","#ffffff00","#00236634"));
  grid(0,-96,564,192,12);c.restore();
  stroke(face);stroke(disc(502,0,32),"#eff6ff",1.5);
  c.save();c.clip(disc(502,0,29));
  fill(disc(502,0,29),gradient(488,-25,513,29,"#1f334d","#566c8a","#bbcde1"));
  fill(disc(502+dx,dy,29),dark?"#0e1118":"white");c.restore();
  stroke(disc(502,0,29),edge,1.1);
  c.restore();

  // Leader anchors on the inner radius. Hide the load arrow at zero.
  const point=new Path2D("M146 175 L274 62 H318");
  stroke(point,ink,1.35);fill(disc(146,175,3),ink);
  c.fillStyle=ink;c.font='500 21px Arial';c.fillText(f?"Stress concentration":"Root fillet",329,69);
  if(f){
    const y=236-50-80*f;
    line(631,y,631,249,blue,4);
    fill(new Path2D("M621 240 L631 264 L641 240 L631 244 Z"),blue);
    c.fillStyle=blue;c.font='italic bold 31px Georgia';c.fillText("F",621,y-14);
  }
}
document.querySelector("#load").addEventListener("input",drawBracket);
drawBracket();
