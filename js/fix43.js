/* 43차 수정: 타마키 오토리 스킬 개편 (불도깨비 · 공간 조작 · 규율의 시선 · 시공간의 균열 · 특수 필드) */
(function(){
const S43=f=>(run&&run.dbl)?(f.pos||f.side):f.side;
const evx=(ev,t,f,v,o)=>{o=o||{};ev.push({t,s:snap(),raw:true,pop:v!==undefined?{side:S43(f),v,cls:o.cls||'tx'}:undefined,fx:o.fx?{side:S43(f),...o.fx}:undefined,sfx:o.sfx,d:o.d})};
const live=()=>[...new Set([...(run.party||[]),run.enemy,run.enemy2,run.eA].filter(Boolean))];

/* ---------- 스킬 데이터 ---------- */
const O=CHM.otori;
/* ③ · ④ 공통 MP 소모량 (일반 스킬 최대치 32보다 높게) */
const SKMP=70;
O.sk[0].p=35;O.sk[0].kn='단일 공격';
O.sk[0].d='주변의 불도깨비를 투척한다. 2~5회 연속으로 공격한다. 火 · 水에게는 약하고 木 · 金에게는 강하다.';
/* ③은 아낙 지역 사용 제한 목록(fix31)이 같은 객체를 가리키므로 객체 자체를 그대로 두고 내용만 바꾼다 */
(function(){
 const o=O.sk[2],n=B('공간 조작','차원 속의 다른 지역으로 즉시 이동한다. 같은 차원 안에서만 이동할 수 있다.',0,{acc:100,space:1,noTgt:1,kn:'필드 변화',aiCond:f=>!f.spaceUsed});
 Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,n);o.mp=SKMP})();
const SK4=A('규율의 시선','‘규율’의 시선이 모든 것을 내려다본다.',150,{acc:100,sc:'범위',mp:SKMP,sg4:1,kn:'범위 공격'});

/* ---------- 특수 필드: 스테인드글라스 ---------- */
const css=document.createElement('style');
css.textContent=`body.sg #screen::after{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;mix-blend-mode:screen;opacity:.42;
background:
 radial-gradient(circle at 50% 44%,rgba(10,8,22,.9) 0 3%,transparent 3.4%),
 repeating-conic-gradient(from 0deg at 50% 44%,rgba(10,8,22,.95) 0 .5deg,transparent .5deg 30deg),
 repeating-linear-gradient(60deg,transparent 0 92px,rgba(10,8,22,.85) 92px 95px),
 repeating-linear-gradient(-60deg,transparent 0 92px,rgba(10,8,22,.85) 92px 95px),
 conic-gradient(from 20deg at 50% 44%,#3b63c4,#b8383c,#e0b43a,#2f9a6e,#7b45b8,#3b63c4);
animation:sgp 6s ease-in-out infinite}
body.sg #screen{box-shadow:inset 0 0 6em rgba(224,180,58,.35)}
@keyframes sgp{0%,100%{opacity:.34}50%{opacity:.5}}`;
document.head.appendChild(css);
const _snap43=snap;
snap=function(){const s=_snap43();try{s.sg=!!(run&&run.sg)}catch(e){}return s};
const _pi43=paintInfo;
paintInfo=function(s,fl,popv){_pi43(s,fl,popv);try{document.body.classList.toggle('sg',!!(s&&s.sg))}catch(e){}};
const _tt43=toTitle;
toTitle=function(){try{document.body.classList.remove('sg')}catch(e){}return _tt43.apply(this,arguments)};

/* ---------- 상태 ---------- */
const _rbs43=resetBattleState;
resetBattleState=function(f){
 if(f.ch0){f.ch=f.ch0;f.ch0=null}
 _rbs43(f);f.sgRev=0;f.sgCd=0;f.sgRes=0;f.spaceUsed=0};
const _nb43=nextBattle;
nextBattle=function(){if(run)run.sg=false;try{document.body.classList.remove('sg')}catch(e){}_nb43()};

/* ---------- 시공간의 균열: 쓰러진 뒤 10% 확률로 특수 필드를 열며 부활 ---------- */
function rift(f,ev){
 f.hp=f.maxhp;
 if(typeof cleanse==='function')cleanse(f);
 f.m={atk:.5,def:.5};f.mT=99;
 f.spdB=Math.max(f.spdB||0,.5);f.spdBT=99;
 f.ignT=99;f.ignP=Math.max(f.ignP||0,.7);
 f.sgRes=1;f.sgCd=5;
 if(!f.ch0)f.ch0=f.ch;
 f.ch=Object.assign({},f.ch0,{sk:[f.ch0.sk[0],f.ch0.sk[1],SK4]});
 run.sg=true;
 /* 시간 조작의 기록은 특수 필드가 열린 시점부터 다시 쌓는다 */
 run.hist=null;
 evx(ev,`${f.ch.name}의 시공간의 균열. 특수 필드가 펼쳐졌다.`,f,'시공간의 균열',{cls:'tx heal',fx:{k:'heal',c:'#e0b43a'},sfx:'up',d:1100})}
function rollRift(list,ev){
 list.forEach(f=>{
  if(f&&f.hp<=0&&f.ch.id==='otori'&&!f.sgRev){f.sgRev=1;if(Math.random()<.1)rift(f,ev)}})}

/* ---------- 특수 필드에서 실패하는 스킬 ---------- */
const FAIL={amir:[1],samael:[2],hyun:[2],seunga:[2],taotie:[1],chaos:[2],jarrel:[2],kerma:[1,2],astel:[2],nephile:[2],sasin_ju:[2]};
const STAT=['dot','psn','conf','confAge','shock','shockT','stun','seal','sealAge','love','loveAge','d','dT','frz','frzAge','ice','petri','petriAge','petriSlow','sloth','slothAge','rage','rageAge','slowStk','slowT','curseT','curseDisT','curseDisP'];
const STXT=/중독되었다|감전되었다|혼란에 빠졌다|기절했다|지속 피해를 입는다|빙결|돌로|봉인되었다|싸울 마음을 잃었다|공격력 하락|공방 하락|나태|분노/;

/* ---------- 행동 ---------- */
let MC=null;
const _perf43=perform;
function castOnly(a,d,idx,ev,sk){
 const n0=ev.length,ot=sk.t,op=sk.p;sk.t='h';sk.p=0;
 try{_perf43(a,d,idx,ev)}finally{sk.t=ot;sk.p=op}
 const mine=ev.slice(n0);
 return{cast:mine.some(e=>e.t===`${a.ch.name}의 ${sk.n}`),fail:mine.some(e=>e.t==='효과가 없었다.')}}
function shiftRegion(a,ev){
 const b=Math.floor((run.wave-1)/CFG.MAP_STAGES);
 const cur=run.region,list=(typeof mapList==='function'?mapList(b):[]).filter(r=>r!==cur&&REG[r]);
 if(!list.length||!REG[cur]||!(typeof mapList==='function'?mapList(b):[]).includes(cur)){evx(ev,'이 곳에서는 이동할 수 없다.',a,'실패',{sfx:'miss'});return}
 const nr=list[Math.floor(Math.random()*list.length)];
 if(!run.regions)run.regions=[];
 run.regions[b]=nr;run.regions.length=b+1;
 run.region=nr;MAPS.length=1;MAPS[0]=REG[nr];
 evx(ev,`${josa(a.ch.name,'은/는')} 공간을 넘어 ${REG[nr].name}(으)로 이동했다.`,a,REG[nr].name,{fx:{k:'up',c:'#9ad0f0'},sfx:'up',d:900})}
function body(a,d,idx,ev){
 const sk=idx<0?BASIC:a.ch.sk[idx];
 if(!sk)return _perf43(a,d,idx,ev);
 /* 특수 필드: 오토리 외의 일부 스킬은 실패 */
 if(run.sg&&a.ch.id!=='otori'&&FAIL[a.ch.id]&&FAIL[a.ch.id].includes(idx)&&!(a.pend!==null&&a.pend!==undefined)&&!(a.stun>0)&&a.seal!==idx&&!(a.rest>0)){
  if(a.ch.id!=='samael'){const c=mpCost(sk,idx);a.mp=Math.max(0,a.mp-(c>=9999?0:c))}
  evx(ev,`${a.ch.name}의 ${sk.n}`,a);
  evx(ev,`특수 필드에 가로막혀 ${josa(sk.n,"은/는")} 통하지 않는다.`,a,'실패',{sfx:'miss'});return}
 /* 특수 필드: 낙인 · 부조화 부여 불가 */
 if(run.sg&&(a.ch.id==='anax'&&sk.brand||a.ch.id==='jin'&&sk.disAll)){
  const ob=sk.brand,od=sk.disAll;delete sk.brand;delete sk.disAll;
  try{return _perf43(a,d,idx,ev)}finally{if(ob!==undefined)sk.brand=ob;if(od!==undefined)sk.disAll=od}}
 if(sk.space){
  const r=castOnly(a,d,idx,ev,sk);
  if(r.cast&&!r.fail){a.spaceUsed=1;shiftRegion(a,ev)}
  return}
 return _perf43(a,d,idx,ev)}
perform=function(a,d,idx,ev){
 const prev=MC;MC=a;
 const n0=ev.length,pa=a.hp>0,pd=d&&d!==a&&d.hp>0;
 const sg=!!(run&&run.sg&&d&&d.sgRes&&d.hp>0&&d!==a);
 let sv=null;
 if(sg){sv={};STAT.forEach(k=>{sv[k]=d[k]===undefined?undefined:structuredClone(d[k])})}
 try{
  body(a,d,idx,ev);
  const sk=idx<0?BASIC:a.ch.sk[idx];
  if(sk&&sk.sg4){a.sgCd=5}
 }finally{MC=prev}
 /* 시공간의 균열의 상태이상 내성 */
 if(sv&&d.hp>0){
  let changed=false;
  STAT.forEach(k=>{if(JSON.stringify(d[k])!==JSON.stringify(sv[k])){changed=true;d[k]=sv[k]}});
  if(changed){
   let done=false;
   for(let i=ev.length-1;i>=n0;i--){
    const e=ev[i];
    if(typeof e.t==='string'&&e.t.startsWith(d.ch.name)&&!e.t.includes('에게 ')&&STXT.test(e.t)){
     if(done){ev.splice(i,1);continue}
     done=true;e.t=`${d.ch.name}에게는 상태이상이 통하지 않는다.`;e.pop={side:S43(d),v:'면역',cls:'tx'};delete e.fx}}}}
 /* 쓰러진 오토리: 10% 확률로 부활 */
 rollRift([a,d],ev)};

const _mc43=mpCost;
mpCost=function(s,i){
 if(s&&s.sg4){const F=MC||(run&&run.party&&run.party[run.active]);if(!F||!(F.sgCd<=0))return 9999;return _mc43(s,i)}
 return _mc43(s,i)};
const _sf43=skFace;
skFace=function(ch,i,s,lv,tag,mp){
 let h=_sf43(ch,i,s,lv,tag,mp);
 if(s&&s.sg4){const F=run&&run.party&&run.party[run.active];
  if(F&&F.sgCd>0)h=h.replace(/MP \d+/,`${F.sgCd}턴 후`)}
 return h};
const _ai43=aiPick;
aiPick=function(e,p){
 const prev=MC;MC=e;
 try{return _ai43(e,p)}finally{MC=prev}};

/* 턴 종료: 지속 피해 등으로 쓰러진 경우의 부활, 재사용 대기 */
const _dbt43=dblTurn;
dblTurn=function(acts){if(run)run.sgTick=false;return _dbt43(acts)};
const _eot43=endOfTurn;
endOfTurn=function(ev){
 const L=live(),alive=L.filter(f=>f.hp>0);
 _eot43(ev);
 rollRift(alive,ev);
 if(run.dbl){if(run.sgTick)return;run.sgTick=true}
 L.forEach(f=>{if(f.sgCd>0&&f.hp>0)f.sgCd--})};
})();
