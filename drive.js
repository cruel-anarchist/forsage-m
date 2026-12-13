// An original, procedural sound bed. No external samples or autoplay.
// Six cylinders fire once per two rotations. One cycle here is six pulses.
(()=>{
 const $=s=>document.querySelector(s);
 let ctx,master,idle,noise,carTrack,voice,engine=false,level=-1;
 function indicator(on){
   $('#mute').hidden=!on;$('#audio span').textContent=on?'Звук вкл.':'Звук выкл.';
   $('#audio').setAttribute('aria-pressed',on);
   $('#startSound').textContent=on?'Выключить звук':'Включить звук'
 }
 function off(){
   if(!ctx)return;
   const old=ctx;master.gain.setTargetAtTime(0,old.currentTime,.022);ctx=null;
   level=-1;indicator(false);setTimeout(()=>old.close(),200)
 }
 function texture(){
   let b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),a=b.getChannelData(0);
   let seed=3911;
   for(let i=0;i<a.length;i++){
     seed=(1664525*seed+1013904223)>>>0;
     a[i]=seed/2147483648-1
   }
   return b
 }
 function hiss(delay,duration,freq,Q,gain,target=master){
   const s=ctx.createBufferSource(),v=ctx.createGain(),f=ctx.createBiquadFilter(),t=ctx.currentTime+delay;
   s.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=Q;
   v.gain.setValueAtTime(.00001,t);v.gain.linearRampToValueAtTime(gain,t+Math.min(.02,duration*.16));
   v.gain.exponentialRampToValueAtTime(.00001,t+duration);
   s.connect(f).connect(v).connect(target);s.start(t);s.stop(t+duration)
 }
 function tone(start,end,duration,gain,delay=0){
   const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+delay;
   o.frequency.setValueAtTime(start,t);o.frequency.exponentialRampToValueAtTime(end,t+duration);
   v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(gain,t+.005);v.gain.exponentialRampToValueAtTime(.00001,t+duration);
   o.connect(v).connect(master);o.start(t);o.stop(t+duration)
 }
 function buildMotor(){
   // One irregular repeating pressure pattern through two exhaust resonances.
   const n=6000,b=ctx.createBuffer(1,n,40000),a=b.getChannelData(0),tau=2*Math.PI;
   const weight=[1,.94,1.02,.96,1.04,.98];
   for(let j=0;j<n;j++){
     let x=j*6/n,phase=(x%1),i=Math.floor(x);
     const w=weight[i];
     const boom=Math.sin(tau*(x+.015))* .41+Math.sin(tau*(2*x+.1))*.35+Math.sin(tau*(3*x+.29))*.16;
     const pulse=w*Math.exp(-phase*5.5)*(.66*Math.sin(tau*4*phase)+.21*Math.sin(tau*8*phase)+.11*Math.sin(tau*11*phase));
     a[j]=.85*Math.tanh((.91+.06*Math.sin(tau*x/6))*boom+pulse+ .075*Math.sin(tau*x/2))
   }
   const o=ctx.createBufferSource(),low=ctx.createBiquadFilter(),body=ctx.createBiquadFilter();
   o.buffer=b;o.loop=true;low.type='lowpass';low.frequency.value=740;
   body.type='peaking';body.frequency.value=136;body.gain.value=3;body.Q.value=1.22;
   o.connect(low).connect(body).connect(idle);
   const rumble=ctx.createBufferSource(),air=ctx.createBiquadFilter(),throttle=ctx.createGain();
   rumble.buffer=noise;rumble.loop=true;air.type='bandpass';air.frequency.value=312;air.Q.value=.8;throttle.gain.value=.42;
   rumble.connect(air).connect(throttle).connect(idle);
   for(const [freq,amp] of [[1.18,10],[5.3,3.6],[.72,12]]){
     const osc=ctx.createOscillator(),mod=ctx.createGain();osc.frequency.value=freq;mod.gain.value=amp;
     osc.connect(mod).connect(o.detune);osc.start()
   }
   o.start();rumble.start();carTrack=o;voice=low
 }
 const motorTab=$('[data-go="1"]'),service=$('#service');
 function idleLevel(){
   if(!ctx)return;
   const area=service.getBoundingClientRect();
   const viewing=motorTab.getAttribute('aria-pressed')==='true'&&area.top<innerHeight*.55&&area.bottom>innerHeight*.45;
   const next=engine?.32:viewing?.078:scrollY<innerHeight*.62?.16:0;
   if(next===level)return;
   level=next;idle.gain.setTargetAtTime(next,ctx.currentTime,.15)
 }
 function ignite(){
   if(!ctx)return;
   const t=ctx.currentTime;
   tone(191,65,.115,.138);hiss(0,.10,2700,.66,.16);
   for(let i=0;i<4;i++)tone(94+i*11,66,.12,.108,.065*i+.05);
   hiss(.07,.32,510,1,.24);hiss(.32,1.48,280,.66,.82,idle);hiss(.39,1.85,1260,.91,.18,idle);
   const rate=carTrack.playbackRate;
   rate.cancelScheduledValues(t);rate.setValueAtTime(.21,t);
   for(let [delay,r] of [[.22,.34],[.31,.59],[.49,1.92],[.64,2.02],[.83,1.84],[1.25,1.35],[1.76,1.07],[2.26,.996]])rate.linearRampToValueAtTime(r,t+delay);
   voice.frequency.cancelScheduledValues(t);voice.frequency.setValueAtTime(1090,t);
   voice.frequency.exponentialRampToValueAtTime(501,t+2.24)
 }
 function toggle(){
   if(ctx)return off();
   try{
     ctx=new AudioContext();ctx.resume();master=ctx.createGain();master.gain.value=.69;
     const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-12;limiter.ratio.value=5;
     master.connect(limiter).connect(ctx.destination);
     idle=ctx.createGain();idle.connect(master);idle.gain.value=0;
     noise=texture();buildMotor();indicator(true);idleLevel();ignite()
   }catch{off();$('#audio span').textContent='Звук недоступен'}
 }
 $('#startSound').onclick=toggle;$('#audio').onclick=toggle;$('#mute').onclick=off;
 $('#again').addEventListener('click',ignite);
 addEventListener('scroll',idleLevel,{passive:true});
 new MutationObserver(idleLevel).observe(motorTab,{attributes:true,attributeFilter:['aria-pressed']});
 window.fx=event=>{
   if(event==='engine'||event==='stop')engine=event==='engine';
   if(!ctx)return;
   idleLevel();
   if(event==='engine')ignite();
   if(event==='scan'){tone(642,715,.155,.048);tone(968,984,.22,.035,.098)}
   if(event==='click'){hiss(0,.07,1800,.6,.17);tone(273,92,.104,.09)}
   if(event==='release'||event==='seat'){
     hiss(0,.15,1190,.87,.29);tone(420,190,.16,.049);tone(860,447,.09,.037,.048);
     if(event==='seat')tone(180,75,.18,.15,.085)
   }
   if(event==='spring')hiss(.03,.77,565,.52,.19);
   if(event==='thread'){
     for(let n=0;n<3;n++){
       hiss(.055*n,.046,2400,1.5,.064);
       tone(530-n*43,285,.048,.022,n*.055)
     }
   }
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)off()})
})();
