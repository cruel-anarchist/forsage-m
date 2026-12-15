// Use the normal weekly schedule in Moscow, even for visitors in another time zone.
function moscowHours(date) {
 const parts=new Intl.DateTimeFormat('en-GB',{weekday:'short',hour:'2-digit',hourCycle:'h23',timeZone:'Europe/Moscow'}).formatToParts(date);
 const pick=kind=>parts.find(field=>field.type===kind).value;
 const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(pick('weekday')),hour=Number(pick('hour'));
 const open=day>=2&&hour>=10&&hour<20;
 if(open)return {open,label:'Открыто до 20:00'};
 if(day>=2&&hour<10)return {open,label:'Откроемся сегодня в 10:00'};
 return {open,label:day===6||day===0?'Откроемся во вторник в 10:00':'Откроемся завтра в 10:00'};
}

(()=>{
 const status=document.getElementById('openStatus');
 function refresh(){
   if(document.hidden)return;
   try{
    const {label,open}=moscowHours(new Date());
    status.textContent=label;
    status.classList.toggle('open',open);
    status.hidden=false
   }catch{status.hidden=true}
 }
 refresh();
 setInterval(refresh,30000);
 document.addEventListener('visibilitychange',refresh);
 addEventListener('pageshow',refresh);
})();

(()=>{
 const $=s=>document.querySelector(s);
 const wall=$('#garageStage'),full=$('#photoViewer'),viewer=$('#fullPhoto img');
 const cards=[...document.querySelectorAll('#garagePictures img')];
 const previews=[...document.querySelectorAll('#filmstrip button')];
 const heading=$('#garageHeading'),caption=$('#garageText');
 const copy=[
   [heading.textContent,caption.textContent],
   ['Инструмент','Подбираем инструмент для конкретного узла и выполняем работы по регламенту производителя.'],
   ['Двигатель и коробка','Перед разборкой согласуем с вами объём работ. После осмотра объясним, какие детали требуют замены.'],
   ['Пост диагностики','Считываем ошибки блоков управления и проверяем параметры автомобиля, чтобы найти причину неисправности.']
 ];
 let active=0;
 function view(){
   const img=cards[active];
   viewer.src=img.src;viewer.alt=img.alt;
   $('#photoTitle').textContent=previews[active].getAttribute('aria-label');
   $('#photoCount').textContent=(active+1)+' из '+cards.length
 }
 function select(i){
   wall.dispatchEvent(new Event('revealphoto'));
   active=(i+cards.length)%cards.length;
   previews.forEach((button,j)=>{
      button.setAttribute('aria-pressed',active===j);
      cards[j].classList.toggle('current',active===j);
      cards[j].setAttribute('aria-hidden',active!==j)
   });
   wall.classList.toggle('vertical',active>1);
   [heading.textContent,caption.textContent]=copy[active];
   if(full.open)view()
 }
 previews.forEach((button,j)=>button.onclick=()=>select(j));
 $('#prevPhoto').onclick=()=>select(active-1);
 $('#nextPhoto').onclick=()=>select(active+1);
 $('#openPhoto').onclick=()=>{
   wall.dispatchEvent(new Event('revealphoto'));
   view();full.showModal()
 };
 $('#closePhoto').onclick=()=>full.close();
 for(const area of [wall,full]){
   area.addEventListener('keydown',e=>{
     if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
     e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1));
     if(!full.open&&e.target.closest('#filmstrip'))previews[active].focus({preventScroll:true})
   });
   let origin=null;
   area.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0){origin=null;return}
     origin=[e.clientX,e.clientY]
   });
   area.addEventListener('pointercancel',()=>origin=null);
   area.addEventListener('pointerup',e=>{
     if(!origin||!e.isPrimary)return;
     const dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null;
     if(Math.abs(dx)<45||Math.abs(dx)<1.45*Math.abs(dy))return;
     select(active+(dx<0?1:-1));
     const swallow=event=>{event.preventDefault();event.stopImmediatePropagation()};
     area.addEventListener('click',swallow,{once:true,capture:true});
     setTimeout(()=>area.removeEventListener('click',swallow,true),250)
   })
 }
})();

// The transition is pre-rendered from the G80 mesh. Load it only at the end
// of the tour. A direct visit to the gallery always opens the real photos.
(()=>{
 const wall=document.getElementById('garageStage'),video=document.getElementById('handover');
 const reduced=window.forsageMotion;
 if(navigator.connection?.saveData||location.hash==='#garage'||!video.canPlayType('video/mp4'))return;
 let active=false,done=false;
 const near=new IntersectionObserver(([entry])=>{
   if(!done&&!reduced.matches&&entry.isIntersecting&&entry.boundingClientRect.top>0){
     near.disconnect();video.src=video.dataset.clip;video.load()
   }
 },{rootMargin:'0px 0px 135% 0px'});
 function finish(){
   if(done)return;
   done=true;near.disconnect();screen.disconnect();video.pause();video.hidden=true;
   video.removeAttribute('src');video.load();
   wall.removeEventListener('revealphoto',finish);
   document.removeEventListener('visibilitychange',finish);
   reduced.removeEventListener('change',observe)
 }
 const screen=new IntersectionObserver(([entry])=>{
   if(done||reduced.matches)return;
   if(!entry.isIntersecting){if(active)finish();return}
   if(active||entry.intersectionRatio<.22)return;
   if(location.hash==='#garage'||entry.boundingClientRect.top<0||video.readyState<2||document.hidden)return finish();
   active=true;video.hidden=false;video.muted=true;
   video.play().catch(finish);
   setTimeout(finish,3600)
 },{threshold:[0,.22]});
 video.addEventListener('ended',finish);
 video.addEventListener('error',finish);
 video.addEventListener('playing',()=>{if(!done)video.classList.add('running')},{once:true});
 wall.addEventListener('revealphoto',finish);
 document.addEventListener('visibilitychange',finish);
 function observe(){
   if(reduced.matches){
     near.disconnect();screen.disconnect();
     if(active)finish();
   }else if(!done){
     if(!video.hasAttribute('src'))near.observe(wall);
     screen.observe(wall);
   }
 }
 reduced.addEventListener('change',observe);
 observe()
})();
