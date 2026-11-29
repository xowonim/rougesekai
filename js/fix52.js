/* 52차 수정: 저항 제거. 쓸 수 있는 스킬이 없으면 스킬 카드를 눌러 공격 실패 처리 */
(function(){
BASIC.n='공격';BASIC.acc=0;
const cur=()=>{
 if(run.dbl&&run.dcmd){const c=run.dcmd,s=c.slots[c.k];return s===1?dB():dA()}
 return run.party[run.active]};
const _pm52=paintMenu;
paintMenu=function(){
 _pm52();
 try{
  if(!run||run.phase!=='menu')return;
  const cards=document.getElementById('cards');
  if(!cards||!cards.querySelector('[onclick="act(-1)"]'))return;
  const P=cur();if(!P)return;
  cards.innerHTML=P.ch.sk.map((s,i)=>`<button class="sc" onclick="act(${i})">${skFace(P.ch,i,s,slv(P,i),(P.seal===i)?' · 봉인':'',true)}</button>`).join('')
 }catch(e){}};
const _pev52=playEvents;
playEvents=function(ev,done){
 try{ev.forEach(e=>{
  if(typeof e.t==='string'&&e.fx&&e.fx.k==='down'&&/ (지속 피해|중독|석화 피해|빙결 피해|저주 피해|눈보라|반동) \d+$/.test(e.t))e.fx=null})}catch(x){}
 return _pev52(ev,done)};
const _act52=act;
act=function(i){
 try{
  if(!busy&&run&&run.phase==='menu'&&i>=0){
   const P=cur(),sk=P&&P.ch.sk[i];
   if(sk&&(P.mp<mpCost(sk,i)||P.seal===i))return _act52(-1)}
 }catch(e){}
 return _act52(i)};
})();
