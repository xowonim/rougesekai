/* 53차 수정: 화살표 이펙트 제거 / 질투 은화 던지기 연출 / 혼란 자해 대사 */
(function(){
const st=document.createElement('style');
st.textContent=`.coin{position:absolute;z-index:350;width:2.4em;height:2.4em;pointer-events:none;perspective:40em;animation:coinfly 1s cubic-bezier(.3,.6,.4,1) forwards}
.coin>div{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f7f8fa,#aab0b8);border:2px solid #dfe3e8;backface-visibility:hidden;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.coin>.cb2{transform:rotateX(180deg)}
.coin svg{width:70%;height:70%}
.coin.h{--end:1800deg}.coin.t{--end:1980deg}
.coin>*{animation:none}
@keyframes coinfly{0%{transform:translateY(0) rotateX(0);opacity:1}45%{transform:translateY(-5em) rotateX(calc(var(--end)*.55));opacity:1}85%{transform:translateY(0) rotateX(var(--end));opacity:1}100%{transform:translateY(0) rotateX(var(--end));opacity:0}}`;
document.head.appendChild(st);
const FRONT='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="#555" stroke-width="1.6"/><circle cx="12" cy="12" r="2.6" fill="#555"/></svg>';
const BACK='<svg viewBox="0 0 24 24"><path d="M5 8h14M5 12h14M5 16h14" stroke="#555" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>';
Object.assign(SFX,{coinflip:()=>{[2400,3100,2700,3300].forEach((f,i)=>tone(f,.18,'sine',.05,f*.9,i*.14));noise(.08,.08,6000,3000,.02,'highpass')}});

const _pf53=playFx;
playFx=function(fx){
 if(!fx)return;
 if(fx.k==='up'||fx.k==='down')return;
 if(fx.k==='coin'){
  try{
   const sc=document.getElementById('screen'),card=document.getElementById(fx.side+'C');
   if(!sc||!card)return;
   const a=sc.getBoundingClientRect(),b=card.getBoundingClientRect();
   const c=document.createElement('div');c.className='coin '+(fx.h?'h':'t');
   c.style.left=(b.left-a.left+b.width/2)+'px';c.style.top=(b.top-a.top+b.height*.45)+'px';c.style.marginLeft='-1.2em';
   c.innerHTML=`<div>${FRONT}</div><div class="cb2">${BACK}</div>`;
   sc.appendChild(c);setTimeout(()=>c.remove(),1100)}catch(e){}
  return}
 return _pf53.apply(this,arguments)};

const _pev53=playEvents;
playEvents=function(ev,done){
 try{
  for(let i=ev.length-1;i>=0;i--){
   const e=ev[i];if(typeof e.t!=='string')continue;
   /* 혼란 자해 */
   if(e.t.includes('혼란에 빠져 자신을 공격했다')&&e.disp===undefined)e.disp='잘못 공격해 버렸다!';
   /* 질투: 은화 던지기 */
   const heads=e.t.includes('(은화 앞면)'),tails=/^은화는 뒷면이었다/.test(e.t);
   if((heads||tails)&&e.pop){
    ev.splice(i,0,{t:'은화를 던진다.',disp:'',s:e.s,fx:{side:e.pop.side,k:'coin',h:heads?1:0},sfx:'coinflip',d:1150})}}
 }catch(x){}
 return _pev53(ev,done)};
})();
