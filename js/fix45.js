/* 45차 수정: 문서 반영 (베르디 · 요르문간드 · 하티·예르모 · 쿠로아카 · 집행당할 자렐 · 질투 · 지역별 등장표) */
(function(){
const S45=f=>(run&&run.dbl)?(f.pos||f.side):f.side;
const evx=(ev,t,f,v,o)=>{o=o||{};ev.push({t,s:snap(),raw:true,pop:v!==undefined?{side:S45(f),v,cls:o.cls||'tx'}:undefined,fx:o.fx?{side:S45(f),...o.fx}:undefined,sfx:o.sfx,d:o.d})};
const live=()=>[...new Set([...(run.party||[]),run.enemy,run.enemy2,run.eA].filter(Boolean))];
const fieldList=()=>run.dbl?[...dAllies(),...dFoes()]:[run.party[run.active],run.enemy].filter(Boolean);
const Y=f=>!!(f&&f.ch&&f.ch.id==='yermohero');
DC.ly='#e8dc8a';

/* ---------- 수치 ---------- */
CHM.hwanhee.sk[0].p=20;
CHM.chaos.sk[1].acc=70;
CHM.hatiyermo.name='하티·예르모';
[['berdi','verdi'],['yormungand','jourmungandr'],['hati','hatiyermo']].forEach(([o,n])=>{if(typeof PROF!=='undefined'&&PROF[o]&&!PROF[n])PROF[n]=PROF[o]});

/* ---------- 스킬 ---------- */
CHM.verdi.sk=[
 A('미미한 검술..','검으로 전투에 임하지만 터무니없는 실력이다.',10,{acc:80,kn:'단일 공격'}),
 B('지휘','모두를 지휘한다. 반드시 가장 먼저 행동하고, 파티 모두가 그 직후에 이어서 행동한다. 1턴간 파티의 공격력이 10% 오른다. 중첩되지 않는다.',0,{acc:100,cmd:1,noTgt:1,mp:9,kn:'상대 변화'}),
 H('지원','지원을 보내어 치유한다.',30,{acc:100,mp:18,kn:'단일 회복'})];
CHM.jourmungandr.sk=[
 A('독창','창에 독을 발라 찌른다. 상대를 중독시킨다.',45,{acc:90,psn:1,kn:'단일 공격'}),
 W('질투','상대에게 질투를 부여한다.',0,{acc:90,jel:1,mp:12,kn:'상대 변화'}),
 A('소멸','검게 변한 손으로 닿은 것을 가루로 만든다. 2회 연속으로 공격하고, 준 피해의 50%를 흡수한다.',100,{acc:60,multi:[2,2],dr:50,mp:20,kn:'단일 연속 공격'})];
CHM.hatiyermo.sk=[
 A('콜로리스','빛의 파동으로 연달아 공격한다. 2~5회 연속으로 공격하고, 공격 횟수당 피격 대상의 부조화가 4%씩 줄어든다.',15,{acc:90,multi:[2,5],disCut:4,kn:'단일 연속 공격'}),
 A('일루미나티','어둠 속의 눈이 연달아 공격한다. 2~5회 연속으로 공격하고, 공격 횟수당 상대에게 부조화 4%씩과 낙인 1개를 새긴다.',15,{acc:90,multi:[2,5],disHit:4,brand:1,mp:8,kn:'단일 연속 공격'}),
 Z('36계 줄행랑!','있는 힘껏 도망친다. 성공하면 보상 없이 곧바로 다음 전투 스테이지로 넘어간다.',{acc:50,flee:1,mp:16,kn:'자기 변화'})];
CHM.kuroaka.sk=[
 A('반짝이는 보석','마법이 부여된 보석을 투척한다. 2~5회 연속으로 공격한다.',30,{acc:95,multi:[2,5],mp:6,kn:'단일 연속 공격'}),
 A('소멸','검게 변한 손으로 닿은 것을 가루로 만든다. MP 대신 HP를 소모하며, 2회 연속으로 공격하고 준 피해의 50%를 흡수한다.',100,{acc:90,multi:[2,2],dr:50,hpPct:14,mp:0,kn:'단일 연속 공격'}),
 Z('둔갑','필드 위의 캐릭터 한 명을 골라 그 모습과 스킬로 3턴간 둔갑한다. 스테이지가 시작되고 7턴 뒤부터 쓸 수 있고, 한 번 쓰면 7턴 뒤에 다시 쓸 수 있다.',{mp:20,morph:1,kn:'자기 변화'})];
CHM.yermohero={id:'yermohero',name:'집행당할 자렐',el:'土',star:6,race:'예르모족?',role:'t',sk:[
 A('뒤틀린 화살','뒤틀린 화살을 쏜다. 2~5회 연속으로 공격하고, 공격 횟수당 부조화 4%씩과 낙인 1개를 새긴다.',35,{acc:90,sc:'범위',multi:[2,5],disHit:4,brand:1,mp:0,kn:'범위 공격'}),
 A('흡수','필드의 모든 부조화를 흡수한 뒤, 흡수한 부조화 × 3의 위력으로 공격한다. MP 대신 부조화를 소모한다.',0,{acc:100,sc:'범위',absorbDis:1,mp:0,kn:'범위 공격'}),
 A('선과 악의 경계','선과 악의 경계에 선 이가 모든 것을 가른다. 모든 상대의 HP를 1만 남기고, 필드의 부조화와 낙인을 모두 없앤다. 낙인이 5개 이상 있고 자신의 부조화가 500% 이상일 때 쓸 수 있다.',0,{acc:100,sc:'범위',edge:1,mp:0,kn:'범위 공격'})]};
DLG.yermohero={nm:'자렐',c:'d',tag:'',jp:'',wp:'과',wc:'y',
 pre:['Η εποχή της τελευταίας γραμμής άμυνας έχει φτάσει⋯.<br>(최후의 보루의 시대가 도래했다⋯.)'],
 mid:['눈빛이 남다르다!'],
 win:'⋯⋯ 내가, 아직 살아있는 건가⋯?',
 lose:'Για έναν καλύτερο κόσμο⋯⋯.<br>(더 나은 세계를 위하여⋯⋯.)',
 full:()=>`${dlgName('자렐','d')}이 당신을 발견했다!`};

/* ---------- 부조화 · 낙인 부여 ---------- */
function addDisG(f,pct,ev){
 if(!f||f.hp<=0||pct<=0)return;
 if(Y(f)){f.disY=Math.min(1000,(f.disY||0)+pct);evx(ev,`${f.ch.name} 부조화 ${f.disY}%`,f,'부조화 '+f.disY+'%',{fx:{k:'down',c:'#8a6fb8'},sfx:'down'});return}
 f.dis=Math.min(100,(f.dis||0)+pct);
 evx(ev,`${f.ch.name} 부조화 ${f.dis}%`,f,'부조화 '+f.dis+'%',{fx:{k:'down',c:'#8a6fb8'},sfx:'down'});
 if(f.dis>=100){f.hp=0;evx(ev,`${josa(f.ch.name,'은/는')} 부조화가 100%에 달해 전투불능이 되었다.`,f,'전투불능',{sfx:'ko'})}}

/* ---------- 전투 상태 ---------- */
const _rbs45=resetBattleState;
resetBattleState=function(f){
 if(f.ch0k){f.ch=f.ch0k;f.ch0k=null}
 _rbs45(f);f.kdCd=0;f.kdT=0;f.jel=0;f.jelC=0;f.jelA=0;f.disY=0;f.cmdN=false};
const _cl45=cleanse;
cleanse=function(f){const had=_cl45(f)||!!f.jel;f.jel=0;f.jelC=0;f.jelA=0;return had};
const _st45=st;
st=function(f,k){let v=_st45(f,k);
 if(k==='atk'&&f.jelA>0)v*=Math.max(.3,1-.1*f.jelA);
 if(f.ch&&f.ch.id==='jarrel'){const n=Math.floor((f.dis||0)/25);if(n>0){if(k==='spd')v/=1-.03*n;if(k==='def')v/=1-.05*n}}
 if(k==='spd'){if(f.cmdN)v+=1e6;if(f.jel)v-=2e6}
 return v};
const _dk45=dKind;
dKind=function(sk,team){if(sk&&(sk.cmd||sk.flee||sk.morph))return 'self';return _dk45(sk,team)};
const _nb45=nextBattle;
nextBattle=function(){if(run){run.stT=0;run.fled=false;run.fleeing=false;run.vDone=false}_nb45()};
const _me45=makeEnemy;
makeEnemy=function(w){
 const e=_me45(w);
 try{if(Y(e)){e.m={atk:.5,def:.5};e.mT=99;e.spdB=.5;e.spdBT=99;e.ignT=99;e.ignP=.7;e.disY=0}}catch(x){}
 return e};

/* ---------- 질투 ---------- */
function applyJel(d,ev){
 if(!d||d.hp<=0||d.jel)return false;
 d.jel=1;d.jelC=0;d.jelA=0;
 evx(ev,`${josa(d.ch.name,'은/는')} 질투에 사로잡혔다.`,d,'질투',{fx:{k:'down',c:'#4f9f77'},sfx:'down'});return true}

/* ---------- 행동 ---------- */
const STAT=['dot','psn','conf','confAge','shock','shockT','stun','seal','sealAge','sealFix','love','loveAge','d','dT','frz','frzAge','ice','petri','petriAge','petriSlow','sloth','slothAge','rage','rageAge','slowStk','slowT','curseT','jel','jelC','jelA'];
const STXT=/중독되었다|감전되었다|혼란에 빠졌다|기절했다|지속 피해를 입는다|빙결|돌로|봉인되었다|싸울 마음을 잃었다|공격력 하락|공방 하락|방어력 하락|나태|분노|질투에 사로잡혔다/;
/* ---------- 연속 공격: 도중에 쓰러진 상대가 부활하면 남은 횟수를 이어서 소모한다 ---------- */
const _perfM=perform;
perform=function(a,d,idx,ev){
 const sk=idx<0?BASIC:a.ch.sk[idx];
 if(!(sk&&sk.t==='a'&&sk.multi&&d&&d!==a&&a.hp>0&&!run.revRun))return _perfM(a,d,idx,ev);
 const om=sk.multi,H=om[0]+Math.floor(Math.random()*(om[1]-om[0]+1));
 const n0=ev.length,rev0=d.sgRev;
 sk.multi=[H,H];
 try{_perfM(a,d,idx,ev)}finally{sk.multi=om}
 const landed=ev.slice(n0).filter(e=>typeof e.t==='string'&&(e.t.startsWith(`${d.ch.name}에게 `)||e.t.includes('싸울 마음이 없다'))).length;
 if(!rev0&&d.sgRev&&d.hp>0&&a.hp>0&&landed>0&&landed<H){
  const rem=H-landed,mp1=a.mp,k=ev.length,oa=sk.acc,had=Object.prototype.hasOwnProperty.call(sk,'acc');
  sk.multi=[rem,rem];sk.acc=100;run.revRun=true;
  try{_perfM(a,d,idx,ev)}finally{
   sk.multi=om;run.revRun=false;
   if(had)sk.acc=oa;else delete sk.acc}
  a.mp=mp1;
  for(let i=ev.length-1;i>=k;i--){const e=ev[i];
   if(e.act||e.t===`${a.ch.name}의 ${sk.n}`)ev.splice(i,1)}}};

/* ---------- 명중에 실패하면 백호의 힘은 쌓이지 않는다 ---------- */
const _perfB=perform;
perform=function(a,d,idx,ev){
 const sk=idx<0?BASIC:a.ch.sk[idx];
 if(!(sk&&sk.bkFree&&sk.t==='a'&&d&&d!==a))return _perfB(a,d,idx,ev);
 const keys=['bkS','mT','ignT','ignP','spdB','spdBT'],sv={};keys.forEach(k=>{sv[k]=a[k]});
 const m0={...a.m},n0=ev.length;
 _perfB(a,d,idx,ev);
 const mine=ev.slice(n0);
 const landed=mine.some(e=>typeof e.t==='string'&&(e.t.startsWith(`${d.ch.name}에게 `)||e.t.includes('싸울 마음이 없다')));
 if(!landed){
  keys.forEach(k=>{a[k]=sv[k]});a.m=m0;
  for(let i=ev.length-1;i>=n0;i--){if(typeof ev[i].t==='string'&&ev[i].t.includes('백호의 힘이 오른다'))ev.splice(i,1)}}};

let MC=null;
const _perf45=perform;
function castOnly(a,d,idx,ev,sk){
 const n0=ev.length,ot=sk.t,op=sk.p;sk.t='h';sk.p=0;
 try{_perf45(a,d,idx,ev)}finally{sk.t=ot;sk.p=op}
 const mine=ev.slice(n0);
 return{cast:mine.some(e=>e.t===`${a.ch.name}의 ${sk.n}`),fail:mine.some(e=>e.t==='효과가 없었다.'),mine}}
const hitsOn=(mine,d)=>mine.filter(e=>typeof e.t==='string'&&(e.t.startsWith(`${d.ch.name}에게 `)||e.t.includes('싸울 마음이 없다'))).length;
const brandsAll=()=>fieldList().reduce((s,f)=>s+(f.brand||0),0);
const edgeOK=F=>Y(F)&&(F.disY||0)>=500&&brandsAll()>=5;
const morphOK=F=>(run.stT||0)>=7&&!(F.kdCd>0);
function body(a,d,idx,ev){
 const sk=idx<0?BASIC:a.ch.sk[idx];
 if(!sk)return _perf45(a,d,idx,ev);
 /* 질투 7: 공격할 수 없다 */
 if(a.jel&&(a.jelC||0)>=7&&sk.t==='a'&&!(a.stun>0)&&!(a.pend!==null&&a.pend!==undefined)&&!(a.rest>0)){
  evx(ev,`${josa(a.ch.name,'은/는')} 은화 7개에 짓눌려 공격할 수 없다.`,a,'공격 불가',{sfx:'miss'});return}
 /* 지휘 */
 if(sk.cmd){
  const r=castOnly(a,d,idx,ev,sk);
  if(r.cast&&!r.fail){
   const mates=(a.side==='p'?run.party:[run.enemy,run.enemy2,run.eA].filter(Boolean)).filter(f=>f&&f.hp>0);
   mates.forEach(f=>{if(!(f.m.atk>=.1)){f.m.atk=.1}if(!(f.mT>=1))f.mT=1});
   evx(ev,'파티의 공격력이 오른다. (1턴)',a,'공격 UP',{fx:{k:'up',c:EC[a.ch.el]},sfx:'up'})}
  return}
 /* 질투 */
 if(sk.jel){
  const r=castOnly(a,d,idx,ev,sk);
  if(r.fail)r.mine.forEach(e=>{if(e.t==='효과가 없었다.'&&e.pop)e.pop={...e.pop,side:S45(d)}});
  if(r.cast&&!r.fail&&d.hp>0&&!applyJel(d,ev))evx(ev,'효과가 없었다.',d,'실패',{sfx:'miss'});
  return}
 /* 36계 줄행랑 */
 if(sk.flee){
  const r=castOnly(a,d,idx,ev,sk);
  if(!r.cast||r.fail)return;
  run.fled=true;run.fleeing=true;run.fleeName=a.ch.name;
  evx(ev,`${josa(a.ch.name,'은/는')} 도망쳤다.`,a,'도주',{fx:{k:'up',c:'#e8dc8a'},sfx:'up'});
  return}
 /* 둔갑 */
 if(sk.morph){
  const r=castOnly(a,d,idx,ev,sk);
  if(r.cast&&!r.fail&&d&&d!==a&&d.ch.id!==a.ch.id){
   a.ch0k=a.ch0k||a.ch;a.ch=Object.assign({},d.ch);a.kdT=3;a.kdCd=7;
   evx(ev,`${josa(a.ch0k.name,'은/는')} ${a.ch.name}의 모습으로 둔갑했다. (3턴)`,a,'둔갑',{fx:{k:'up',c:'#c8b0e8'},sfx:'up',d:900})}
  return}
 /* 선과 악의 경계 */
 if(sk.edge){
  if(run.areaSub)return;
  const r=castOnly(a,d,idx,ev,sk);
  if(!(r.cast&&!r.fail))return;
  fieldList().filter(f=>f.side!==a.side&&f.hp>1).forEach(f=>{f.hp=1;evx(ev,`${f.ch.name}의 HP가 1만 남았다.`,f,'HP 1',{fx:{k:'down',c:'#8a6fb8'},sfx:'hit',d:600})});
  fieldList().forEach(f=>{f.dis=0;f.disY=0;f.brand=0;f.curseDisT=0});
  evx(ev,'필드의 부조화와 낙인이 모두 사라졌다.',a,'부조화 · 낙인 제거',{fx:{k:'up',c:'#c8b0e8'},sfx:'up',d:900});
  return}
 const n0=ev.length;
 _perf45(a,d,idx,ev);
 /* 부조화 부여 · 제거 (연속 공격 횟수당) */
 if(sk.disHit||sk.disCut){
  const mine=ev.slice(n0),n=hitsOn(mine,d);
  if(sk.disHit&&n>0&&d.hp>0)addDisG(d,sk.disHit*n,ev);
  if(sk.disCut&&n>0&&d.hp>0){
   const key=Y(d)?'disY':'dis',b=d[key]||0;
   if(b>0){d[key]=Math.max(0,b-sk.disCut*n);const c=b-d[key];
    evx(ev,`${josa(d.ch.name,'은/는')} 부조화가 ${c}% 줄었다.`,d,'부조화 -'+c+'%',{fx:{k:'up',c:'#8fd0b0'},sfx:'up'})}}}}
perform=function(a,d,idx,ev){
 if(run.fleeing)return;
 const prev=MC;MC=a;
 const sk=idx<0?BASIC:a.ch.sk[idx];
 const ys=[a,d].filter((f,i,arr)=>Y(f)&&arr.indexOf(f)===i);
 const imm=Y(d)&&a!==d&&d.hp>0;
 let sv=null;
 if(imm){sv={};STAT.forEach(k=>{sv[k]=d[k]===undefined?undefined:structuredClone(d[k])})}
 ys.forEach(y=>{y._r=y.disY||0;y.dis=0});
 const n0=ev.length,hp0=d?d.hp:0;
 const yn=a.ch&&a.ch.id==='jarrel'&&sk?Math.floor((a.dis||0)/25):0,oacc=sk?sk.acc:undefined;
 if(yn)sk.acc=(oacc!==undefined?oacc:(sk.t==='a'?95:100))+5*yn;
 try{body(a,d,idx,ev)}finally{MC=prev;if(yn){if(oacc===undefined)delete sk.acc;else sk.acc=oacc}}
 /* 집행당할 자렐: 부조화는 1000%까지 별도로 쌓는다 */
 ys.forEach(y=>{
  const nm=y.ch.name;
  for(let i=n0;i<ev.length;i++){const e=ev[i];
   const m=typeof e.t==='string'&&e.t.startsWith(nm+' 부조화 ')&&e.t.endsWith('%')?parseFloat(e.t.slice(nm.length+5)):NaN;
   if(!isNaN(m)&&y._r+m>=0&&m<100){const v=y._r+m;e.t=`${nm} 부조화 ${v}%`;if(e.pop&&typeof e.pop.v==='string'&&e.pop.v.startsWith('부조화 ')&&!e.pop.v.includes('-'))e.pop={...e.pop,v:'부조화 '+v+'%'}}}
  y.disY=Math.min(1000,(y.disY||0)+(y.dis||0));y.dis=0});
 /* 집행당할 자렐: 상태이상 내성 */
 if(sv&&d.hp>0){
  let changed=false;
  STAT.forEach(k=>{if(JSON.stringify(d[k])!==JSON.stringify(sv[k])){changed=true;d[k]=sv[k]}});
  if(changed){
   let done=false;
   for(let i=ev.length-1;i>=n0;i--){
    const e=ev[i];
    if(typeof e.t==='string'&&e.t.startsWith(d.ch.name)&&!e.t.includes('에게 ')&&STXT.test(e.t)){
     if(done){ev.splice(i,1);continue}
     done=true;e.t=`${d.ch.name}에게는 상태이상이 통하지 않는다.`;e.pop={side:S45(d),v:'면역',cls:'tx'};delete e.fx}}}}
 /* 집행당할 자렐을 공격하면 준 피해의 50%를 흡수한다 */
 if(imm&&a.side==='p'&&a.hp>0&&sk&&sk.t==='a'){
  const dealt=Math.max(0,hp0-d.hp);
  if(dealt>0){const g=Math.round(dealt*.5),b=a.hp;a.hp=Math.min(a.maxhp,a.hp+g);
   if(a.hp>b)evx(ev,`${a.ch.name} HP ${a.hp-b} 흡수`,a,'+'+(a.hp-b),{cls:'heal',fx:{k:'heal'},sfx:'heal'})}}};

const _mc45=mpCost;
mpCost=function(s,i){
 if(s&&s.edge){const F=MC||(run&&run.party&&run.party[run.active]);return(F&&edgeOK(F))?0:9999}
 if(s&&s.morph){const F=MC||(run&&run.party&&run.party[run.active]);return(F&&morphOK(F))?_mc45(s,i):9999}
 return _mc45(s,i)};
const _sf45=skFace;
skFace=function(ch,i,s,lv,tag,mp){
 let h=_sf45(ch,i,s,lv,tag,mp);
 if(s&&s.morph){const F=run&&run.party&&run.party[run.active];
  if(F&&!morphOK(F))h=h.replace(/MP \d+/,`${Math.max(7-(run.stT||0),F.kdCd||0)}턴 후`)}
 return h};
const _ai45=aiPick;
aiPick=function(e,p){
 const prev=MC;MC=e;
 try{return _ai45(e,p)}finally{MC=prev}};

/* ---------- 턴 진행 ---------- */
const _dt45=doTurn;
doTurn=function(action){
 run.fleeing=false;run.fled=false;
 const P=run.party[run.active],L=[];
 try{
  if(!run.dbl&&action.type==='skill'&&action.i>=0&&P&&P.ch.sk[action.i]&&P.ch.sk[action.i].cmd){P.csFirst=true;L.push(P)}
  const r=_dt45(action);
  if(run.fled)r.result='win';
  return r
 }finally{L.forEach(f=>{f.csFirst=false})}};
const _dbt45=dblTurn;
dblTurn=function(acts){
 run.fleeing=false;run.fled=false;run.t45=false;
 const L=[];
 [0,1].forEach(slot=>{const a=acts&&acts[slot],F=slot?dB():dA();
  if(F&&a&&a.type==='skill'&&a.i>=0&&F.ch.sk[a.i]&&F.ch.sk[a.i].cmd){
   F.csFirst=true;L.push(F);
   const o=slot?dA():dB();if(o&&o.hp>0&&o!==F){o.cmdN=true;L.push(o)}}});
 try{
  const r=_dbt45(acts);
  if(run.fled)r.result='win';
  return r
 }finally{L.forEach(f=>{f.csFirst=false;f.cmdN=false})}};
const _eot45=endOfTurn;
endOfTurn=function(ev){
 if(run.fleeing)return;
 const L=live(),ys=L.filter(y=>Y(y)&&y.hp>0);
 ys.forEach(y=>{y._r=y.disY||0;y.dis=0});
 const n0=ev.length;
 _eot45(ev);
 ys.forEach(y=>{
  const nm=y.ch.name;
  for(let i=n0;i<ev.length;i++){const e=ev[i];
   const m=typeof e.t==='string'&&e.t.startsWith(nm+' 부조화 ')&&e.t.endsWith('%')?parseFloat(e.t.slice(nm.length+5)):NaN;
   if(!isNaN(m)&&m<100){const v=y._r+m;e.t=`${nm} 부조화 ${v}%`;if(e.pop&&typeof e.pop.v==='string'&&e.pop.v.startsWith('부조화 '))e.pop={...e.pop,v:'부조화 '+v+'%'}}}
  y.disY=Math.min(1000,(y.disY||0)+(y.dis||0));y.dis=0});
 if(run.dbl){if(run.t45)return;run.t45=true}
 run.stT=(run.stT||0)+1;
 L.forEach(f=>{
  if(f.hp<=0)return;
  if(f.kdCd>0)f.kdCd--;
  if(f.kdT>0&&--f.kdT===0&&f.ch0k){
   const nm=f.ch0k.name;f.ch=f.ch0k;f.ch0k=null;
   evx(ev,`${josa(nm,'은/는')} 본래 모습으로 돌아왔다.`,f,'둔갑 해제',{sfx:'up'})}
  if(f.jel){
   if(Math.random()<.5){f.jel=0;f.jelC=0;f.jelA=0;evx(ev,`${josa(f.ch.name,'은/는')} 질투에서 풀려났다. (은화 앞면)`,f,'질투 해제',{sfx:'up'})}
   else{
    f.jelC=Math.min(7,(f.jelC||0)+1);f.jelA=Math.min(5,(f.jelA||0)+1);
    if(!f.conf){f.conf=1;f.confAge=0}
    evx(ev,`은화는 뒷면이었다. ${josa(f.ch.name,'은/는')} 혼란에 빠지고 공격력이 떨어진다. (은화 ${f.jelC}개)`,f,'질투 x'+f.jelC,{fx:{k:'down',c:'#4f9f77'},sfx:'down'})}}})};

/* ---------- 승리: 줄행랑 · 둔갑 해제 ---------- */
const _wb45=winBattle;
winBattle=function(){
 run.party.forEach(f=>{if(f.ch0k){f.ch=f.ch0k;f.ch0k=null;f.kdT=0}});
 if(run.fled){
  run.fled=false;run.fleeing=false;
  run.phase='fleeing';
  dlgShow([{html:`앗, ${dlgName(run.fleeName||'하티','ly')}가 도망쳤다!`}],()=>{run.wave++;nextBattle()});
  return}
 run.inWin45=true;
 try{return _wb45.apply(this,arguments)}finally{
  run.inWin45=false;
  if(Array.isArray(run.exp))run.exp=run.exp.filter(x=>run.party[x.i]&&run.party[x.i].hp>0)}};
/* 전투불능 캐릭터는 대기열에 있어도 경험치를 받지 못한다 */
const _ax45=addExp;
addExp=function(id,amt){
 if(run&&run.inWin45){const f=(run.party||[]).find(x=>x.ch.id===id);if(f&&f.hp<=0)return}
 return _ax45(id,amt)};

/* ---------- 집행당할 자렐: 2대1 전투 ---------- */
const _db45=drawBattle;
drawBattle=function(){
 const e=run&&run.enemy;
 if(e&&e.ch.id==='verdi'&&!run.vDone&&run.party.some(f=>f.hp>0)){
  run.vDone=true;run.dbl=true;
  if(!run.enemy2||run.enemy2.ch.id!=='jourmungandr'){run.enemy2=mkForced('jourmungandr');run.enemy2.boss=false}
  const b=e.boss;e.boss=false;
  try{_db45()}finally{e.boss=b}
  return}
 if(!(e&&Y(e)&&run.party.filter(f=>f.hp>0).length>=2))return _db45();
 run.dbl=true;const b=e.boss;e.boss=false;
 try{_db45()}finally{e.boss=b}
 if(run.enemy2){
  const t=`${josa(run.enemy2.ch.name,'도/도').replace(/도$/,'')}도 함께 나타났다.`;
  if(typeof run.note==='string'&&run.note.endsWith(t))run.note=run.note.slice(0,-t.length);
  run.enemy2=null;
  try{paintInfo(snap(),false);paintMenu()}catch(x){}}};

/* ---------- 상태 표시 ---------- */
const EYE45='<svg viewBox="0 0 24 14" style="width:1.6em;height:.95em;display:block"><path d="M1 7C5 1 19 1 23 7 19 13 5 13 1 7z" fill="#0b0b0b" stroke="#e6e6e6" stroke-width="1"/><circle cx="12" cy="7" r="3.8" fill="#d41818"/><circle cx="12" cy="7" r="1.4" fill="#000"/></svg>';
const ICE45='<svg viewBox="0 0 24 24" style="width:1.2em;height:1.2em;display:block"><path d="M12 12L12.0 2.0M12 12L3.3 7.0M12 12L3.3 17.0M12 12L12.0 22.0M12 12L20.7 17.0M12 12L20.7 7.0M12.0 5.6L14.6 3.4M12.0 5.6L9.4 3.4M6.5 8.8L5.9 5.5M6.5 8.8L3.3 10.0M6.5 15.2L3.3 14.0M6.5 15.2L5.9 18.5M12.0 18.4L9.4 20.6M12.0 18.4L14.6 20.6M17.5 15.2L18.1 18.5M17.5 15.2L20.7 14.0M17.5 8.8L20.7 10.0M17.5 8.8L18.1 5.5" fill="none" stroke="#9fdcf5" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="1.5" fill="#e8f8ff"/></svg>';
const _st=document.createElement('style');_st.textContent='.cnt{display:none;align-items:center;gap:.5em;flex-wrap:wrap;margin-top:.3em;min-height:1.1em}.cnt .eyes{display:inline-flex;align-items:center;gap:.2em}';document.head.appendChild(_st);
const _snap45=snap;
snap=function(){
 const s=_snap45();
 const add=(o,f)=>{if(!o||!f)return;o.st=o.st||{};o.st.jel=!!f.jel;o.cn={b:Math.min(7,f.brand|0),i:Math.min(3,f.ice|0)};if(Y(f))o.dY=f.disY|0};
 try{
  if(run.dbl){add(s.p,dA());add(s.e,run.eA||run.enemy);add(s.q,dB());add(s.f,run.enemy2)}
  else{add(s.p,run.party[run.active]);add(s.e,run.enemy)}
 }catch(x){}
 return s};
const _pi45=paintInfo;
paintInfo=function(s,fl,popv){
 try{document.querySelectorAll('.cnt').forEach(x=>x.remove())}catch(x){}
 _pi45(s,fl,popv);
 try{
  ['p','e','q','f'].forEach(pos=>{
   const o=s&&s[pos],el=document.getElementById(pos+'St');
   if(!o||!el)return;
   /* 낙인 · 얼음 결정: 상태이상 아래, 공격력 · 방어력 · 속도 위에 아이콘으로 표시 */
   el.querySelectorAll('.eyes').forEach(x=>x.remove());
   el.querySelectorAll('.sp').forEach(x=>{if(x.textContent==='얼음')x.remove()});
   const cn=document.createElement('div');cn.className='cnt';el.insertAdjacentElement('afterend',cn);
   const cc=o.cn||{b:0,i:0};
   cn.innerHTML=(cc.b>0?`<span class="eyes">${EYE45.repeat(cc.b)}</span>`:'')+(cc.i>0?`<span class="eyes">${ICE45.repeat(cc.i)}</span>`:'');
   cn.style.display=cc.b>0||cc.i>0?'flex':'none';
   if(o.st&&o.st.jel&&!el.querySelector('.jl'))el.insertAdjacentHTML('beforeend','<span class="sp jl" style="--c:#4f9f77">질투</span>');
   if(o.dY!==undefined){
    const hn=document.getElementById(pos+'Hn'),c=hn&&hn.parentElement;
    if(c){let d=c.querySelector('.dsy');
     if(!d){d=document.createElement('div');d.className='dsy';d.style.cssText='font-size:.62em;text-align:right;margin-top:.25em;color:#8fd0cc;font-variant-numeric:tabular-nums';
      const m=c.querySelector('.brow.mr')||c.querySelector('.mpl');if(m)m.insertAdjacentElement('afterend',d)}
     d.textContent=`부조화 ${o.dY}%`}}})
 }catch(x){}};

/* ---------- 베르디: 항상 요르문간드와 더블 배틀 (CPU) ---------- */
const _pe45=pickEnemy;
pickEnemy=function(R){if(run&&run.forceCh&&CHM[run.forceCh])return CHM[run.forceCh];return _pe45(R)};
const mkForced=id=>{run.forceCh=id;try{return makeEnemy(run.wave)}finally{run.forceCh=null}};
const _mf45=dMakeFoe2;
dMakeFoe2=function(){let e=_mf45();for(let n=0;n<20&&e&&e.ch.id==='verdi';n++)e=_mf45();return e};

/* ---------- 둔갑: 더블 배틀에서 필드 위 캐릭터 선택 ---------- */
const _dc45=dblCmd;
dblCmd=function(a){
 if(!busy&&run&&run.dbl&&run.dcmd&&a&&a.type==='skill'&&a.i>=0){
  const c=run.dcmd,slot=c.slots[c.k],F=slot===1?dB():dA();
  const sk=F&&F.ch.sk[a.i];
  if(sk&&sk.morph&&!(F.pend!==null&&F.pend!==undefined)){
   const cand=[...dAllies(),...dFoes()].filter(f=>f.hp>0&&f!==F);
   if(cand.length>1){run.dtgt={kind:'any1',a};paintMenu();return}
   F.mpos=cand[0]?cand[0].pos:null;return dRec({type:'skill',i:a.i,tgt:null})}}
 return _dc45(a)};
const _dtg45=dblTarget;
dblTarget=function(pos){
 const t=run&&run.dtgt;
 if(t&&t.kind==='any1'&&!busy){
  const c=run.dcmd,slot=c.slots[c.k],F=slot===1?dB():dA();
  F.mpos=pos;run.dtgt=null;return dRec({type:'skill',i:t.a.i,tgt:null})}
 return _dtg45(pos)};
const _pm45=paintMenu;
paintMenu=function(){
 _pm45();
 try{
  if(run&&run.dbl&&run.phase==='menu'&&run.dcmd&&run.dtgt&&run.dtgt.kind==='any1'){
   const c=run.dcmd,slot=c.slots[c.k],F=slot===1?dB():dA();
   ['p','q','e','f'].forEach(pos=>{const el=document.getElementById(pos+'C');if(el){el.classList.remove('tg');el.onclick=null}});
   [...dAllies(),...dFoes()].filter(f=>f.hp>0&&f!==F).forEach(f=>{const el=document.getElementById(f.pos+'C');if(el){el.classList.add('tg');el.onclick=ev=>{ev.stopPropagation();dblTarget(f.pos)}}})}
 }catch(x){}};
const _do45=dOne;
dOne=function(a,d,idx,ev){
 const sk=idx<0?BASIC:a.ch.sk[idx];
 if(sk&&sk.morph&&a.mpos){const t=[...dAllies(),...dFoes()].find(f=>f.pos===a.mpos&&f.hp>0&&f!==a);a.mpos=null;if(t)d=t}
 return _do45(a,d,idx,ev)};

/* ---------- 공격에 실패하면 MISS 표시 대신 대사로 ---------- */
const _pev45=playEvents;
playEvents=function(ev,done){
 try{ev.forEach(e=>{if(e.pop&&e.pop.v==='MISS'&&e.disp===undefined){e.disp='공격에 실패했다!';e.pop=null}})}catch(x){}
 return _pev45(ev,done)};

/* ---------- 회복은 아군에게: CPU도 더블 배틀에서는 가장 위급한 아군을 치유한다 ---------- */
(function(){const w=CHM.wolfmen,b=CHM.wolfboss;if(w&&w.sk[1])w.sk[1].selfOnly=1;if(b&&b.sk[1])b.sk[1].selfOnly=1})();
const _dk45b=dKind;
dKind=function(sk,team){
 if(team==='e'&&sk&&sk.t==='h'&&sk.p>0&&!sk.selfOnly&&!sk.selfConf&&!sk.weather&&!sk.partyHeal&&!sk.dive&&!sk.rnd&&!sk.cmd&&!sk.flee&&!sk.morph)return 'ally1';
 return _dk45b(sk,team)};
const _dca45=dCast;
dCast=function(C,T,foe,idx,ev){
 const sk=idx<0?BASIC:C.ch.sk[idx];
 if(C.side==='e'&&sk&&sk.t==='h'&&sk.p>0&&!sk.selfOnly&&!sk.selfConf){
  const mates=dFoes().filter(f=>f.hp>0).sort((x,y)=>x.hp/x.maxhp-y.hp/y.maxhp);
  const tgt=mates[0]||C;
  if(tgt===C||C.rest>0||C.stun>0||(idx>=0&&C.seal===idx)||(C.pend!==null&&C.pend!==undefined))return dOne(C,foe,idx,ev);
  const keys=['enemy','enemy2','eA'],sv={stun:tgt.stun,stunImm:tgt.stunImm,seal:tgt.seal,sealAge:tgt.sealAge};
  const Hc={...tgt};CASTER.forEach(k=>{Hc[k]=C[k]});Hc.stun=0;Hc.stunImm=0;
  const was=keys.map(k=>run[k]);
  keys.forEach(k=>{if(run[k]===tgt)run[k]=Hc});
  try{dOne(Hc,foe,idx,ev)}finally{keys.forEach((k,i)=>{run[k]=was[i]})}
  Object.keys(Hc).forEach(k=>{if(!CASTER.includes(k))tgt[k]=Hc[k]});
  Object.assign(tgt,sv);
  C.mp=Hc.mp;C.last=Hc.last;return}
 return _dca45(C,T,foe,idx,ev)};

/* ---------- 지역별 등장표 (☆ 스킬트리 ☆ 의 등장 지역 기준 · 같은 ★ 안에서는 모두 같은 확률) ---------- */
const world=g=>[[45,{ids:g[4]}],[50,{ids:g[5]}],[5,{ids:g[6]}]];
REG.tamaki.spawn=world({4:['cheonryong','baekdo'],5:['hyun','seunga'],6:['otori']});
REG.iwonhyang.spawn=world({4:['cheonryong','baekdo'],5:['hwanhee','hyun','seunga','chaos'],6:['jin']});
REG.sephirot.spawn=world({4:['cheonryong','baekdo','anemone'],5:['hwanhee','seunga'],6:['marchen']});
REG.glisha.spawn=world({4:['taotie'],5:['hyun','seunga','chaos'],6:['samael']});
const nrm=(npc,f)=>[[50,{ids:[npc]}],[20,{ids:f[4]}],[30,{ids:f[5]}]];
const bl=l=>l.map(([id,w])=>[w,{ids:[id]}]);
REG.nornir.spawn=nrm('thebeast',{4:['hatiyermo','oscar'],5:['jourmungandr','jarrel']});
REG.yggdr.spawn=nrm('wolfmen',{4:['verdi','hatiyermo'],5:['jourmungandr','kuroaka','icingbaekdo']});
REG.disir.spawn=nrm('thebeast',{4:['hatiyermo','oscar'],5:['jourmungandr','jarrel','kuroaka','icingbaekdo']});
REG.valk.spawn=nrm('bestbeast',{4:['hatiyermo','oscar'],5:['jourmungandr','jarrel','kuroaka','icingbaekdo']});
REG.glisha.bossSp=bl([['taotie',33],['chaos',33],['jourmungandr',33],['samael',1]]);
REG.nornir.bossSp=bl([['bestbeast',50],['jourmungandr',50]]);
REG.yggdr.bossSp=bl([['wolfboss',24],['verdi',15],['jourmungandr',20],['hannah',20],['icingbaekdo',20],['kuroaka',1]]);
REG.disir.bossSp=bl([['bestbeast',30],['jourmungandr',15],['hannah',25],['icingbaekdo',29],['kuroaka',1]]);
REG.valk.bossSp=bl([['yermohero',33],['jourmungandr',33],['icingbaekdo',33],['kuroaka',1]]);
})();
