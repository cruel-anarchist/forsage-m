// The stage uses the original studio plate. Lamp guides, reflections and
// exposure are timed independently in its 1672 x 941 reference space.
(()=>{
const el=document.querySelector('#film'),g=el.getContext('2d',{alpha:false}),car=new Image(),body=document.body;
const skip=document.querySelector('#skip'),again=document.querySelector('#again'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,x)=>a+(b-a)*x;
let replay=false;
let W,H,scale,anim,started=0,ready=false,playing=!reduced.matches&&!location.hash&&!scrollY,post=0;
function layer(w,h){
 const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')
}
const base=layer(1672,941),light=layer(1672,941),guides=layer(800,245),beam=layer(1000,295);
const lamps=[
 ['M475 493 Q470 497 469 527 L481 531 L491 525 M498 505 L496 535 L512 538 L523 531',490,518,.67],
 ['M875 530 L890 538 L929 535 Q934 534 936 530 L953 507 L942 499 M955 524 L971 531 L1015 526 Q1022 526 1025 520 L1041 495 L1030 488',971,512,1]
];
function pool(c,x,y,w,h,rgb,alpha,rot=0){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(w,h);
 const f=c.createRadialGradient(0,0,0,0,0,1);
 for(const [stop,gain] of [[0,1],[.28,.57],[.62,.14],[1,0]])f.addColorStop(stop,'rgba('+rgb+','+(alpha*gain)+')');
 c.fillStyle=f;c.fillRect(-1,-1,2,2);c.restore()
}
function optics(){
 guides.translate(-345,-390);beam.translate(-265,-360);
 guides.lineJoin=guides.lineCap='round';
 for(const [d,x,y,k] of lamps){
   const p=new Path2D(d);
   for(const [blur,width,col] of [[27,14,'#3177e5'],[13,10,'#62a9ff'],[5,7,'#b6e0ff'],[1,4.5,'#fff']]){
     guides.shadowColor=col;guides.shadowBlur=blur;guides.strokeStyle=col;guides.lineWidth=width*k;guides.stroke(p)
   }
   guides.shadowBlur=0;
   pool(guides,x,y,185*k,61*k,'90,162,255',.27,-.054);
   pool(beam,x,y,304*k,134*k,'105,172,255',.38);
   pool(beam,x,y,368*k,2.2,'134,196,255',.78);
   pool(beam,x,y,302*k,8,'121,178,255',.28);
 }
 for(const [x,y,k] of [[482,510,.56],[510,518,.41],[921,512,.7],[1002,501,1]]){
   pool(beam,x,y,87*k,49*k,'168,216,255',.89);
   pool(beam,x,y,32*k,14*k,'237,250,255',1);
   pool(beam,x,y,12*k,5*k,'255,255,255',1)
 }
}
function prepare(){
 optics();
 base.drawImage(car,0,0);base.globalCompositeOperation='destination-in';
 for(const [grad,a,b] of [[base.createLinearGradient(0,0,0,941),.225,.83],[base.createLinearGradient(0,0,1672,0),.275,.982]]){
   grad.addColorStop(0,'transparent');grad.addColorStop(a,'black');grad.addColorStop(b,'black');grad.addColorStop(1,'transparent');
   base.fillStyle=grad;base.fillRect(0,0,1672,941)
 }
 ready=true;
 if(playing&&!body.classList.contains('starting'))playing=false;
 resize();if(playing)play()
}
function paint(t){
 const mobile=W<=760,pan=smooth((t-.78)/3.08),first=smooth((t-.12)/.24);
 const dipped=smooth((t-.65)/.135),flash=Math.exp(-(((t-.835)/.143)**2));
 const flood=smooth((t-1.12)/2.2),settle=smooth((t-1.48)/2.05);
 const end=mobile?Math.min(W*1.297,H*.806):Math.min(W*.801,H*1.99);
 // Keep first-visit lights clear of the immediately usable heading and booking links.
 const closeUp=replay?Math.min(W*(mobile?2.21:1.79),H*3.25):end*(mobile?1.31:1.34);
 const width=lerp(closeUp,end,pan),k=width/1672;
 const left=lerp(W*((replay||mobile) ? .5 : .71)-740*k,mobile?W*.5-1030*k:W-width,pan);
 const midpoint=mobile?Math.max(H*.704,Math.min(H-87-282*k,H*.726)):H*.541;
 const top=lerp((replay?H*.49:midpoint)-517*k,midpoint-507*k,pan);
 g.setTransform(scale,0,0,scale,0,0);g.fillStyle='#020305';g.fillRect(0,0,W,H);
 g.save();g.translate(left,top);g.scale(k,k);
 g.globalAlpha=.018*first+.045*dipped+.937*flood;g.drawImage(base.canvas,0,0);
 if(t>.36&&t<3.45){
   const c=light,edge=smooth((t-.45)/2.65);
   c.clearRect(0,0,1672,941);
   // Slowly spread the overhead strip across the steel, separate from the running lights.
   pool(c,172+edge*1840,474,132,720,'255,255,255',.88,-.54);
   pool(c,695+edge*463,381,653,85,'255,255,255',.67*smooth((t-.64)/.62),-.165);
   pool(c,1150,251,481,39,'255,255,255',.73*smooth((t-.61)/.64),-.04);
   pool(c,768,515,472,134,'255,255,255',.58*dipped);
   pool(c,1089,832,856,70,'255,255,255',.77*dipped,-.072);
   c.globalCompositeOperation='source-in';c.drawImage(base.canvas,0,0);c.globalCompositeOperation='source-over';
   g.globalAlpha=first*(1-smooth((t-2.1)/1.35));g.drawImage(c.canvas,0,0)
 }
 g.globalCompositeOperation='screen';
 g.globalAlpha=first*(1-.63*settle);g.drawImage(guides.canvas,345,390);
 g.globalAlpha=dipped*(.62-.45*settle)+.36*flash;g.drawImage(beam.canvas,265,360);
 g.globalAlpha=1;
 for(const [,x,y,s] of lamps){
    const reflection=dipped*(1-.79*settle);
    pool(g,x-87,847,314*s,51,'113,177,255',.49*reflection,-.058);
    pool(g,x-46,836,68*s,99,'192,218,255',.32*reflection,-.028);
    if(flash>.005){
     pool(g,x,y,218*s,75,'195,226,255',flash*.9);
     pool(g,x,y,812,6,'129,185,255',flash*.77)
    }
 }
 g.restore();
 if(!mobile){
   const sh=g.createLinearGradient(0,0,W*.57,0);sh.addColorStop(0,'#020305');sh.addColorStop(.55,'#020305d0');sh.addColorStop(1,'#02030500');
   g.fillStyle=sh;g.globalAlpha=replay?pan:1;g.fillRect(0,0,W,H);g.globalAlpha=1
 }
}
function resize(){
 W=el.clientWidth;H=el.clientHeight;if(!W||!H)return;
 scale=Math.min(devicePixelRatio,playing?1.35:2,(playing?1580:2340)/W,Math.sqrt((playing?1.48e6:3.4e6)/(W*H)));
 const w=Math.round(W*scale),h=Math.round(H*scale);
 if(el.width!==w||el.height!==h){el.width=w;el.height=h}
 if(ready&&!playing)paint(4)
}
function finish(){
 playing=false;cancelAnimationFrame(anim);body.classList.remove('starting');
 if(ready)resize()
}
function tick(now){
 // Keep the headlight timing. Move back to the wide shot sooner on first visit.
 const elapsed=(now-started)/1000;
 const t=replay?elapsed:elapsed+1.34*smooth((elapsed-.65)/1.35);
 if((replay?t>2.66:elapsed>1.33)&&body.classList.contains('starting')){
   clearTimeout(window.introLimit);body.classList.remove('starting')
 }
 if(t>=3.87){finish();return}
 if(now-post>14){paint(t);post=now}
 anim=requestAnimationFrame(tick)
}
function play(){
 if(!ready)return;
 cancelAnimationFrame(anim);playing=true;body.classList.remove('fast');body.classList.add('starting');
 resize();started=performance.now();paint(0);anim=requestAnimationFrame(tick)
}
function abort(){if(playing){body.classList.add('fast');finish()}}
again.onclick=()=>{clearTimeout(window.introLimit);replay=true;body.classList.add('replay');window.scrollTo({top:0,behavior:'instant'});play()};skip.onclick=abort;
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')abort()});
addEventListener('scroll',()=>{if(scrollY>8)abort()},{passive:true});
reduced.addEventListener('change',()=>{if(reduced.matches)abort()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)abort()});
new ResizeObserver(resize).observe(el);
if(!playing)finish();
car.onload=prepare;car.onerror=()=>{finish();again.hidden=true};car.src='car.webp?v=10f198e46149';
setTimeout(()=>{if(!ready)abort()},1500)
})();
