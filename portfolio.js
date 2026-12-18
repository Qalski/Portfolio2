const root=document.documentElement, toggle=document.querySelector('nav button');
function theme(dark){
  root.classList.toggle('dark',dark);
  toggle.textContent=dark?'☀':'☾';
  toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
}
try{theme(localStorage.getItem('izham2')!=='light')}catch{theme(true)}
toggle.onclick=()=>{
  theme(!root.classList.contains('dark'));
  draw(6);
  try{localStorage.setItem('izham2',root.className||'light')}catch{}
};
const links=[...document.querySelectorAll('nav a')];
function highlight(){
  const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.4).pop();
  const active=scrollY+innerHeight>=root.scrollHeight-3?links.at(-1):current||links[0];
  for(const a of links) if(a===active){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}else a.removeAttribute('aria-current');
}
addEventListener('scroll',highlight,{passive:true});highlight();

// RBP ShaderFlow, using native WebGL for GitHub Pages.
const VS = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;

const FS = `precision highp float;
uniform vec2 uR;
uniform float uT;
uniform vec2 uV;
uniform float uS;
uniform float uTw;
uniform float uDe;
uniform float uMs;
uniform float uB;
uniform int uIt;
uniform vec3 uColorLow;
uniform vec3 uColorHigh;
uniform vec3 uBgColor;
uniform vec4 uFadeShape;

float h(vec2 p){
  return sin(p.x+sin(p.y+uT*uV.x))*sin(p.y*p.x*0.1+uT*uV.y);
}

float fadeAlpha(float d){
  float t=clamp(1.0-d,0.0,1.0);
  return t*t*(3.0-2.0*t);
}

void main(){
  vec2 frag=gl_FragCoord.xy/uR;
  vec2 p=frag-0.5;
  p.x*=uR.x/uR.y;
  p*=uS;

  float ms=uT*uMs*0.1;
  vec2 d=vec2(sin(ms),cos(ms))*0.1;
  float kt=uTw*0.01;
  float kd=1.0/uDe;

  vec2 e=vec2(0.05,0.);
  vec2 r=vec2(0.);
  for(int i=0;i<24;i++){
    if(i>=uIt)break;
    float a=h(p);
    float b=h(p+e.xy);
    float c=h(p+e.yx);
    vec2 q=vec2(b-a,c-a)*20.;
    p+=vec2(-q.y,q.x)*kt+q*kd+d;
    r=q;
  }

  float t=clamp(length(r)*0.5,0.0,1.0);
  vec3 col=mix(uColorLow,uColorHigh,t)*uB;

  vec2 ndc=vec2(frag.x,1.0-frag.y);
  float aspect=uR.x/uR.y;
  float dx=((ndc.x-uFadeShape.x)*aspect)/uFadeShape.z;
  float dy=(ndc.y-uFadeShape.y)/uFadeShape.w;
  float fa=fadeAlpha(sqrt(dx*dx+dy*dy));

  vec3 outColor=mix(uBgColor,col,fa);
  gl_FragColor=vec4(outColor,1.0);
}`;


let draw=()=>{};
function backdrop(){
 const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl',{antialias:false});
 if(!gl){canvas.classList.add('fallback');return;}
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);gl.attachShader(program,shader);
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){canvas.classList.add('fallback');return;}
 gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,'position');
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const u=name=>gl.getUniformLocation(program,name);
 for(const [k,v] of Object.entries({uS:6,uTw:50,uDe:200,uMs:2.5,uB:3}))gl.uniform1f(u(k),v);
 gl.uniform1i(u('uIt'),10);gl.uniform2f(u('uV'),0,.1);gl.uniform4f(u('uFadeShape'),.5,0,1.4,.6);
 gl.uniform3f(u('uColorLow'),.18,.2,.3);gl.uniform3f(u('uColorHigh'),.55,.38,.32);
 draw=t=>{
   const b=root.classList.contains('dark')?.039:1;
   gl.uniform3f(u('uBgColor'),b,b,b);gl.uniform1f(u('uT'),t);gl.drawArrays(gl.TRIANGLES,0,3);
 };
 function resize(){
   canvas.width=Math.min(960,canvas.clientWidth);canvas.height=Math.round(canvas.width*900/canvas.clientWidth);
   gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(u('uR'),canvas.width,canvas.height);draw(6);
 }
 addEventListener('resize',resize);resize();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let last=0;
 function frame(t){
   if(t-last>45&&scrollY<900&&!reduce.matches){draw(6+t/1000);last=t}
   requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
backdrop();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ease='cubic-bezier(.22,1,.36,1)';
const nav=toggle.parentElement;
function pill(a){
 nav.style.setProperty('--left',a.offsetLeft+'px');
 nav.style.setProperty('--pill',a.offsetWidth+'px');
}
const restore=()=>pill(nav.querySelector('[aria-current]'));
restore();
requestAnimationFrame(()=>nav.classList.add('ready'));
new ResizeObserver(restore).observe(nav);
new MutationObserver(restore).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current']});
links.forEach(a=>a.onpointerenter=()=>pill(a));
nav.onpointerleave=restore;
const change=toggle.onclick;
toggle.onclick=()=>{
 if(reduced.matches||!document.startViewTransition)return change();
 const box=toggle.getBoundingClientRect();
 root.style.setProperty('--cx',box.x+box.width/2+'px');
 root.style.setProperty('--cy',box.y+box.height/2+'px');
 document.startViewTransition(change);
};
function enter(el,delay=0,photo=false){
 if(reduced.matches)return;
 el.animate([{opacity:0,transform:photo?'scale(.7)':'translateY(26px)',filter:photo?'blur(20px)':'blur(4px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:photo?1100:850,delay,easing:ease,fill:'backwards'});
}
const portrait=document.querySelector('.hero-aside');
enter(portrait,100,true);
portrait.onpointermove=e=>{
 if(reduced.matches||e.pointerType==='touch')return;
 const b=portrait.getBoundingClientRect();
 portrait.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*11+'deg');
 portrait.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*11+'deg');
};
portrait.onpointerleave=()=>{portrait.style.removeProperty('--rx');portrait.style.removeProperty('--ry')};
[...document.querySelector('.hero-copy').children].forEach((el,i)=>enter(el,i*115));
const watch=new IntersectionObserver(entries=>{
 let i=0;
 for(const entry of entries)if(entry.isIntersecting){
  enter(entry.target,i++*90);watch.unobserve(entry.target);
 }
},{threshold:.08});
document.querySelectorAll('.section-heading,.project,.about-grid>div,dl div,.experience article,.contact').forEach(el=>watch.observe(el));
document.querySelectorAll('.experience article').forEach((article,i)=>{
 const p=article.querySelector('p'),btn=document.createElement('button');
 btn.className='action-toggle';btn.textContent='⌄';btn.setAttribute('aria-label',article.querySelector('h3').textContent+' details');
 p.id='job-'+i;btn.setAttribute('aria-controls',p.id);
 article.querySelector('div').append(btn);
 let open=i===0;
 const sync=()=>{p.hidden=!open;btn.setAttribute('aria-expanded',String(open))};
 sync();
 btn.onclick=()=>{
  const from=article.getBoundingClientRect().height;
  open=!open;sync();
  if(reduced.matches)return;
  const to=article.getBoundingClientRect().height;
  article.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],{duration:440,easing:ease});
  if(open)enter(p);
 };
});
const copy=document.createElement('button');
copy.className='copy-email';copy.textContent='Copy email';
document.querySelector('.contact .actions').append(copy);
copy.onclick=async()=>{
 const a=document.querySelector('a[href^="mailto"]');
 try{await navigator.clipboard.writeText(a.textContent);copy.textContent='✓ Copied';enter(copy)}
 catch{getSelection().selectAllChildren(a);copy.textContent='Email selected'}
 setTimeout(()=>copy.textContent='Copy email',2200);
};

// Gravity, dragging and collision resolution for the skill chips.
function skills(){
 const box=document.querySelector('.about ul');
 const reset=document.createElement('button');
 reset.textContent='↻';reset.setAttribute('aria-label','Replay falling skills');
 box.previousElementSibling.append(reset);
 const colors=['#ae442a','#805b09','#565bab','#2461a0','#126779','#137453','#7a39ac'];
 let bodies=[],frame=0,drag=null,t=0;
 const clamp=(x,max)=>Math.max(0,Math.min(x,max));
 function tick(){
  t++;
  const W=box.clientWidth,H=box.clientHeight;
  for(const b of bodies)if(b!==drag){
   b.v=Math.min(10,b.v+.36);b.y+=b.v;
   if(b.y+b.h>=H)b.v=b.v>2?-b.v*.34:0;
  }
  for(let n=0;n<8;n++){
   for(const a of bodies){
    a.x=clamp(a.x,W-a.w);a.y=Math.min(H-a.h,a.y);
    for(const b of bodies)if(a!==b){
     const dx=a.x+a.w/2-b.x-b.w/2,dy=a.y+a.h/2-b.y-b.h/2;
     const x=(a.w+b.w)/2-Math.abs(dx),y=(a.h+b.h)/2-Math.abs(dy);
     if(x<=0||y<=0||a===drag)continue;
     const k=b===drag?1:.55;
     if(x<y)a.x+=Math.sign(dx||1)*x*k;
     else{a.y+=Math.sign(dy||1)*y*k;if(dy<0)a.v*=.5}
    }
   }
  }
  for(const b of bodies)b.el.style.transform='translate('+clamp(b.x,W-b.w)+'px,'+Math.min(b.y,H-b.h)+'px)';
  if(t<180||drag)frame=requestAnimationFrame(tick);
 }
 function start(){
  cancelAnimationFrame(frame);drag=null;t=0;
  box.classList.add('play');
  bodies=[...box.children].map((el,i)=>{
   el.style.background=colors[i];
   const b={el,w:el.offsetWidth,h:el.offsetHeight,x:(box.clientWidth-el.offsetWidth)*((i*.41+.08)%1),y:-45-i*53,v:0};
   el.onpointerdown=e=>{
    el.setPointerCapture(e.pointerId);drag=b;cancelAnimationFrame(frame);tick();
   };
   el.onpointermove=e=>{
    if(drag!==b)return;
    const rect=box.getBoundingClientRect();
    b.x=e.clientX-rect.left-b.w/2;b.y=Math.max(0,e.clientY-rect.top-b.h/2);b.v=0;
   };
   el.onlostpointercapture=()=>{drag=null;t=0};
   return b;
  });
  tick();
 }
 reset.onclick=start;
 const obs=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){start();obs.disconnect()}});
 obs.observe(box);new ResizeObserver(()=>{if(bodies.length&&!drag){cancelAnimationFrame(frame);t=0;tick()}}).observe(box);
}
if(!reduced.matches)skills();
