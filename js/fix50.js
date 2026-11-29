/* 50차 수정: 전투 화면 레이아웃 겹침 방지 (스킬 카드 이름 줄바꿈 금지, 상태 영역 압축) */
(function(){
const s=document.createElement('style');
s.textContent=`.sc .sf{grid-template-columns:auto max-content minmax(0,1fr);gap:.1em .4em}
.sc .sf .c,.sc .sf .c small,.sc .sf .c i{white-space:nowrap}
.sc .sf .r{font-size:.5em;min-width:0}
.cnt{margin-top:.15em!important;min-height:0!important;gap:.35em!important}
.cnt .eyes svg{width:1.05em!important;height:1.05em!important}
.cnt .eyes svg[viewBox="0 0 24 14"]{width:1.05em!important;height:.62em!important;transform:rotate(-45deg);margin:0 .2em}
.cnt .eyes svg[viewBox="0 0 24 14"] path{stroke:#d41818!important}
.cb .stm{line-height:1.3;margin-top:.1em}`;
document.head.appendChild(s);
})();
