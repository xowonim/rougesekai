/* 41차 수정: 지역(맵) 전환 시 보상 장면에서 새 장면으로 디졸브 */
(function(){
const s=document.createElement('style');
s.textContent=`#trn{position:absolute;inset:0;z-index:300;pointer-events:none;overflow:hidden;animation:trnb 1.2s ease-in-out forwards}
#trn *{animation:none!important;transition:none!important}
@keyframes trnb{from{opacity:1}to{opacity:0}}`;
document.head.appendChild(s);
/* 보상을 고른 순간의 화면을 저장해 두었다가, 새 맵 위에 겹쳐 서서히 사라지게 한다 (디졸브) */
let last='';
function shot(){
 const g=document.getElementById('screen');if(!g)return'';
 const c=g.cloneNode(true);
 c.querySelectorAll('#dlg,#trn').forEach(e=>e.remove());
 return c.innerHTML}
function dissolve(h){
 const g=document.getElementById('screen');if(!g||!h)return;
 const o=document.getElementById('trn');if(o)o.remove();
 const d=document.createElement('div');d.id='trn';d.innerHTML=h;
 g.appendChild(d);setTimeout(()=>{if(d.parentNode)d.remove()},1400)}
const _pr41=pickReward;
pickReward=function(){
 try{if(run&&run.phase==='reward')last=shot()}catch(e){}
 return _pr41.apply(this,arguments)};
const _db41=drawBattle;
drawBattle=function(){
 const h=last;last='';
 _db41.apply(this,arguments);
 try{
  if(run&&run.wave!==run.trnW){
   run.trnW=run.wave;
   if(run.trnR&&run.region&&run.region!==run.trnR&&h)dissolve(h);
   run.trnR=run.region}
 }catch(e){}};
})();
