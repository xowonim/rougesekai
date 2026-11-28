/* 47차 수정: 플레이어 캐릭터의 스킬 자원(서리 · 속도 상승 단계 · 소모한 HP · 백호의 힘)은
   차원(지역) 변경과 캐릭터 교체 때만 초기화된다. 전투가 바뀌어도 유지된다. */
(function(){
const RES=['frost','eqSpent','tpStk','bkS'];
const bkApply=f=>{const n=f.bkS|0;if(n>0){f.m.atk=Math.max(f.m.atk||0,.1*n);f.mT=99;f.ignT=99;f.ignP=Math.max(f.ignP||0,.1*n);f.spdB=.03*n;f.spdBT=99}};
const _r=resetBattleState;
resetBattleState=function(f){
 const keep=(f&&f.side==='p'&&!f.rstRes)?RES.map(k=>[k,f[k]]):null;
 _r(f);
 if(keep){keep.forEach(([k,v])=>{if(v!==undefined)f[k]=v});bkApply(f)}};
const clear=f=>{if(!f)return;f.rstRes=true;try{resetBattleState(f)}finally{f.rstRes=false}RES.forEach(k=>{f[k]=0})};

/* 차원(지역) 변경 */
const _nb=nextBattle;
nextBattle=function(){
 const prev=run&&run.region;
 const first=run&&(run.wave-1)%CFG.MAP_STAGES===0;
 if(first&&run.party)run.party.forEach(clear);
 _nb();
 if(!first&&run&&prev&&run.region&&run.region!==prev){
  run.party.forEach(clear);
  try{paintInfo(snap(),false);paintMenu()}catch(e){}}};

/* 캐릭터 교체 */
const _dt=doTurn;
doTurn=function(action){
 const old=action&&action.type==='switch'&&run&&run.party?run.party[run.active]:null;
 const k=run&&run.active;
 const r=_dt(action);
 if(old&&run.party[run.active]!==old)clear(old);
 return r};
const _dbt=dblTurn;
dblTurn=function(acts){
 const olds=[dA(),dB()];
 const sw=(acts||[]).some(a=>a&&a.type==='switch');
 const r=_dbt(acts);
 if(sw)olds.forEach(o=>{if(o&&o!==dA()&&o!==dB()&&o.hp>0)clear(o)});
 return r};
})();
