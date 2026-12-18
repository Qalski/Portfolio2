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
  for(const a of links) if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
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
 if(!gl)return;
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);gl.attachShader(program,shader);
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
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