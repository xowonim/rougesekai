/* 41차 수정: 지역(맵) 전환 시 이전 장면에서 새 장면으로 디졸브 */
(function(){
const s=document.createElement('style');
s.textContent=`#trn{position:absolute;inset:0;z-index:300;pointer-events:none;overflow:hidden;animation:trnb 1.4s ease-in-out forwards}
#trn *{animation:none!important;transition:none!important}
@keyframes trnb{0%,10%{opacity:1}100%{opacity:0}}`;
document.head.appendChild(s);
/* 이전 맵 장면을 저장해 두었다가, 새 맵 위에 겹쳐 서서히 사라지게 한다 (디졸브) */
let last='';
function dissolve(h){
 const g=document.getElementById('screen');h=h||last;if(!g||!h)return;
 const o=document.getElementById('trn');if(o)o.remove();
 const d=document.createElement('div');d.id='trn';d.innerHTML=h;
 d.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 g.appendChild(d);setTimeout(()=>{if(d.parentNode)d.remove()},1500)}
/* 보상 화면에서 보상을 고른 즉시, 그 장면에서 새 맵으로 디졸브한다 */
const _db41=drawBattle;
drawBattle=function(){
 const h=last;
 _db41.apply(this,arguments);
 try{
  if(run&&run.wave!==run.trnW){
   run.trnW=run.wave;
   if(run.trnR&&run.region&&run.region!==run.trnR)dissolve(h);
   run.trnR=run.region}
 }catch(e){}};
const _pm41=paintMenu;
paintMenu=function(){
 _pm41.apply(this,arguments);
 try{
  if(run&&(run.phase==='menu'||run.phase==='reward')){const g=document.getElementById('screen');if(g&&!document.getElementById('trn'))last=g.innerHTML}
 }catch(e){}};
})();
