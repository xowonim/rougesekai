/* 44차 수정: 자렐 스킬 개편 (풀화살 · 구속넝쿨 · 흡수) */
(function(){
const S44=f=>(run&&run.dbl)?(f.pos||f.side):f.side;
const evx=(ev,t,f,v,o)=>{o=o||{};ev.push({t,s:snap(),raw:true,pop:v!==undefined?{side:S44(f),v,cls:o.cls||'tx'}:undefined,fx:o.fx?{side:S44(f),...o.fx}:undefined,sfx:o.sfx,d:o.d})};
const live=()=>[...new Set([...(run.party||[]),run.enemy,run.enemy2,run.eA].filter(Boolean))];
const fieldList=()=>run.dbl?[...dAllies(),...dFoes()]:[run.party[run.active],run.enemy].filter(Boolean);
const total=()=>fieldList().filter(f=>f&&f.hp>0).reduce((s,f)=>s+(f.dis||0)+(f.disY||0),0);

/* ---------- 스킬 데이터 ---------- */
const J=CHM.jarrel||CHM.jarel;
J.sk=[
 A('풀화살','오덕으로 이루어진 풀과 화살을 쏜다. 2~5회 연속으로 공격한다. 火 · 木에게는 약하고 水에게는 강하다.',25,{acc:95,sc:'범위',multi:[2,5],tm:{'火':.5,'木':.5,'水':2},kn:'범위 공격'}),
 A('구속넝쿨','넝쿨로 상대를 구속한다. 5턴간 지속 피해를 입히고, 5턴간 상대가 마지막으로 쓴 기술을 봉인한다.',35,{acc:80,dotN:[5,5],bind:1,bind5:1,kn:'단일 공격'}),
 A('흡수','필드의 모든 부조화를 흡수한 뒤, 흡수한 부조화 × 3의 위력으로 공격한다. MP 대신 부조화를 소모하며, 필드에 부조화가 없으면 쓸 수 없다.',0,{acc:100,sc:'범위',absorbDis:1,kn:'자기 변화'})];
if(typeof PROF!=='undefined'&&PROF.jarel&&!PROF.jarrel)PROF.jarrel=PROF.jarel;

/* ---------- 상태 ---------- */
const _rbs44=resetBattleState;
resetBattleState=function(f){_rbs44(f);f.sealFix=0;f.absP=0};

/* ---------- 행동 ---------- */
const _perf44=perform;
perform=function(a,d,idx,ev){
 const sk=idx<0?BASIC:a.ch.sk[idx];
 /* 흡수: 필드의 모든 부조화를 모아 그 합 × 3의 위력으로 공격 */
 if(sk&&sk.absorbDis){
  const mp0=a.mp,op=sk.p,n0=ev.length,first=!run.areaSub;
  let t=0;
  if(first){t=total();a.absP=t*3}
  sk.p=a.absP||0;
  try{_perf44(a,d,idx,ev)}finally{sk.p=op;a.mp=mp0}
  if(first&&t>0){
   const mine=ev.slice(n0),ci=mine.findIndex(e=>e.t===`${a.ch.name}의 ${sk.n}`),fail=mine.some(e=>typeof e.t==='string'&&e.t.includes('가로막혀'));
   if(ci>=0&&!fail){
    fieldList().forEach(f=>{f.dis=0;f.disY=0});
    ev.splice(n0+ci+1,0,{t:`${josa(a.ch.name,'은/는')} 필드의 부조화를 모두 흡수했다. (${t}%)`,s:mine[ci].s,raw:true,pop:{side:S44(a),v:'흡수 '+t+'%',cls:'tx'},fx:{side:S44(a),k:'down',c:'#8a6fb8'},sfx:'down',d:700})}}
  return}
 _perf44(a,d,idx,ev);
 /* 구속넝쿨: 봉인이 5턴 동안 유지된다 */
 if(sk&&sk.bind5&&d&&d.hp>0&&d.seal!==null&&d.seal!==undefined&&d.sealAge===0)d.sealFix=5};
const _mc44=mpCost;
mpCost=function(s,i){
 if(s&&s.absorbDis)return total()>0?0:9999;
 return _mc44(s,i)};
const _sf44=skFace;
skFace=function(ch,i,s,lv,tag,mp){
 let h=_sf44(ch,i,s,lv,tag,mp);
 if(s&&s.absorbDis){
  const t=run&&run.party?total():0;
  h=h.replace(/MP \d+/,t>0?'부조화 소모':'부조화 없음').replace(/위력 \d+/,'위력 '+(t*3))}
 return h};

/* 봉인 유지 (5턴 고정) */
const _dbt44=dblTurn;
dblTurn=function(acts){if(run)run.sfDone=false;return _dbt44(acts)};
const _eot44=endOfTurn;
endOfTurn=function(ev){
 const L=live();
 L.forEach(f=>{if(f.sealFix>0){if(f.seal===null||f.seal===undefined)f.sealFix=0;else f.sealAge=0}});
 const keep=L.filter(f=>f.sealFix>0).map(f=>[f,f.seal]);
 _eot44(ev);
 if(run.dbl){if(run.sfDone)return;run.sfDone=true}
 keep.forEach(([f,s])=>{
  if(f.hp<=0||!(f.sealFix>0))return;
  f.seal=s;f.sealAge=0;f.sealFix--;
  if(f.sealFix<=0){const n=f.ch.sk[s]?f.ch.sk[s].n:'기술';f.seal=null;f.sealAge=0;
   evx(ev,`${f.ch.name}의 ${n} 봉인이 풀렸다.`,f,'봉인 해제',{sfx:'up'})}})};
})();
