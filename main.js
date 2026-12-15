(()=>{
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const reduced=window.forsageMotion;
const switches=all('.motionToggle');
function syncMotion(){
 for(const button of switches){
  button.setAttribute('aria-checked',String(!reduced.matches));
  button.title=reduced.matches?'Включить анимации':'Выключить анимации';
  button.hidden=false;
 }
}
for(const button of switches)button.addEventListener('click',reduced.toggle);
reduced.addEventListener('change',syncMotion);
syncMotion();
const jobs=[['Компьютерная диагностика',1500],['Ремонт двигателя',0],['Ремонт подвески',0],['Ремонт тормозов',3000],['Замена масла',1700],['Диагностика',1500]];
const price=x=>x?'от '+x.toLocaleString('ru-RU')+' ₽':'По запросу';
// The price list is the default. Set data-calculator="on" in index.html to restore the estimator.
const estimate=document.body.dataset.calculator==='on';
$('#priceGuide').hidden=estimate;
$('#calculator').hidden=!estimate;
$('#bookService').hidden=estimate;
$('#addWork').hidden=!estimate;
if(estimate)$('#jobs').innerHTML=jobs.map(([name,val])=>'<label><input type="checkbox">'+name+'<span>'+price(val)+'</span></label>').join('');
let savedModels={BMW:'',MINI:''};let make='BMW',selected=[],last=0,vehicle='BMW',text='';
const inputs=all('#jobs input');
function update(){
 $('#unitPrice').textContent=price(jobs[last][1]);
 if(!estimate)return;
 selected=jobs.filter((_,i)=>inputs[i].checked);
 let subtotal=selected.reduce((n,j)=>n+j[1],0),quote=selected.some(j=>!j[1]);
 vehicle=make+' '+$('#vehicle').value.trim();
 $('#carText').textContent=vehicle.trim();
 $('#totalItems').textContent='Выбрано · '+String(selected.length).padStart(2,'0');
 $('#receipt').innerHTML=selected.length?selected.map(([n,p])=>'<div class="lineitem"><span>'+n+'</span><span>'+price(p)+'</span></div>').join(''):'Выберите работы или запишитесь на консультацию.';
 $('#cost').hidden=!selected.length;
 $('#cost span').textContent=quote&&subtotal?'По прайсу':'За работы';
 $('#sum').textContent=price(subtotal);
 $('#clear').hidden=!selected.length;
 $('#note').textContent=(quote&&subtotal?'Работы по запросу в сумму не входят. ':'')+'Запчасти и расходники оплачиваются отдельно. Точную цену уточнит мастер.';
 $('#addWork').innerHTML=inputs[last].checked?'К расчёту <b>→</b>':'Добавить в расчёт <b>+</b>';
}
$('#jobs').onchange=update;$('#vehicle').oninput=update;
all('.makes button').forEach(b=>b.onclick=()=>{
 savedModels[make]=$('#vehicle').value;make=b.textContent;$('#vehicle').value=savedModels[make];all('.makes button').forEach(t=>t.setAttribute('aria-pressed',t===b));
 $('#vehicle').placeholder='Модель, например '+(make==='BMW'?'X3 G01':'Cooper F56');update()
});
$('#clear').onclick=()=>{inputs.forEach(i=>i.checked=false);update()};
window.showService=i=>{last=i;update()};
$('#addWork').onclick=()=>{
 inputs[last].checked=true;update();location.hash='prices';$('#prices').scrollIntoView();
};
update();
const menu=$('#menu'),header=$('header');
function toggle(open){header.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!e.target.closest('nav .motionToggle'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const dlg=$('dialog');
all('.book').forEach(b=>b.onclick=event=>{
 if(b.tagName==='A'){
   if(!dlg.showModal||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault()
 }
 let chosen=selected;
 const area=$('#service').getBoundingClientRect();
 if(b.id==='bookService'||(!chosen.length&&area.top<110&&area.bottom>innerHeight/2))chosen=[jobs[last]];
 const work=chosen.map(([name])=>name.toLowerCase().replace(/диагностика$/,'диагностику').replace(/^замена /,'замену '));
 const list=work.length>1?work.slice(0,-1).join(', ')+' и '+work.at(-1):work[0];
 text='Здравствуйте! Хочу записаться в «Форсаж-М»'+(list?' на '+list:'')+'. '+(estimate?'У меня '+vehicle.trim()+'. ':'')+'Когда можно приехать?';
 $('#details').textContent=text;
 $('#tg').href='https://t.me/sto_forsage_m?text='+encodeURIComponent(text);
 $('#copyText').textContent='Скопировать текст заявки';dlg.showModal()
});
$('#copyText').onclick=async()=>{
 try{await navigator.clipboard.writeText(text);$('#copyText').textContent='Текст скопирован'}
 catch{let r=document.createRange();r.selectNodeContents($('#details'));let s=window.getSelection();s.removeAllRanges();s.addRange(r);$('#copyText').textContent='Выделено. Нажмите «Копировать»'}
};
$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{let r=dlg.getBoundingClientRect();if(e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close()};
new IntersectionObserver(([e])=>$('#tail').classList.toggle('lit',e.isIntersecting),{threshold:.24}).observe($('#tail'));
const links=all('nav a');
for(const a of all('a[href^="#"]')){
 a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   const el=$(a.hash);if(!el)return;
   e.preventDefault();
   if(location.hash!==a.hash)history.pushState(null,'',a.hash);
   let close=Math.abs(el.getBoundingClientRect().top)<innerHeight*1.5;
   el.scrollIntoView({behavior:close&&!reduced.matches?'smooth':'instant'})
 })
}
function nav(){
 let y=innerHeight*.43;
 let atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 for(let a of links){let b=$(a.hash).getBoundingClientRect();a.classList.toggle('here',atEnd?a.hash==='#contact':b.top<=y&&b.bottom>y)}
}
addEventListener('scroll',nav,{passive:true});nav();
})();
