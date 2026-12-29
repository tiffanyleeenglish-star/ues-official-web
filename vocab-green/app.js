'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const pad=n=>String(n).padStart(2,'0'), range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
function shuffle(list){let out=list.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
const byUnit=n=>WORDS.slice((n-1)*10,n*10),knownCount=n=>byUnit(n).filter(w=>state.known.includes(w.id)).length;
const key='ues-green-study-v2',sessionKey=key+'-current';
const empty=()=>({known:[],stars:[],wrong:[],seen:[],notes:{},history:[],days:{},dates:{},records:{},readingWrong:[],marks:{},lastUnit:1,rate:0.9});
let state=empty(),memoryOnly=false,restoreError=false,session=null;
const isId=i=>Number.isInteger(i)&&i>=0&&i<WORDS.length;
const asUnit=n=>Number.isInteger(+n)&&+n>0&&+n<=18?+n:1;
function verify(data){
 if(!data||typeof data!=='object'||!['known','stars','wrong','seen'].every(k=>Array.isArray(data[k])&&data[k].every(isId))||!data.notes||typeof data.notes!=='object'||Array.isArray(data.notes)||!Object.values(data.notes).every(v=>typeof v==='string')||!Array.isArray(data.history))throw Error('format');
 const s=empty();for(const k of ['known','stars','wrong','seen'])s[k]=[...new Set(data[k])];
 for(const [k,v] of Object.entries(data.notes))if(/^[\w-]{1,52}$/.test(k)&&k!=='__proto__')s.notes[k]=v;
 for(const h of data.history){
  if(!h||typeof h.date!=='string'||!Number.isInteger(h.score)||!Number.isInteger(h.total)||h.total<1||h.total>180||h.score<0||h.score>h.total)throw Error('history');
  s.history.push({date:h.date.slice(0,60),score:h.score,total:h.total,title:String(h.title||'단어 퀴즈').slice(0,80),kind:h.kind==='reading'?'reading':'vocab',missed:Array.isArray(h.missed)?h.missed.filter(isId):[]});
 }
 s.lastUnit=asUnit(data.lastUnit);s.rate=[0.7,0.9,1,1.1].includes(data.rate)?data.rate:0.9;
 for(const [k,v] of Object.entries(data.days||{}))if(/^[0-9/.-]{6,12}$/.test(k)&&Number.isFinite(v))s.days[k]=v;
 for(const [k,v] of Object.entries(data.dates||{}))if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&Array.isArray(v))s.dates[k]=[...new Set(v.filter(isId))];
 for(const [k,v] of Object.entries(data.records||{}))if(isId(+k)&&v&&['right','miss','run'].every(p=>Number.isInteger(v[p])&&v[p]>=0))s.records[+k]={right:v.right,miss:v.miss,run:v.run};
 if(Array.isArray(data.readingWrong))s.readingWrong=[...new Set(data.readingWrong.filter(k=>typeof k==='string'&&/^\d{1,2}-\d{1,2}$/.test(k)&&READINGS[Number(k.split('-')[0])-1]?.qs[Number(k.split('-')[1])]))];
 for(const [k,v] of Object.entries(data.marks||{}))if(/^\d{1,2}-(read|skill|write|quiz|card)-?\d*$/.test(k)&&typeof v==='boolean')s.marks[k]=v;
 return s
}
try{const raw=localStorage.getItem(key);if(raw)state=verify(JSON.parse(raw))}catch{restoreError=true}
function save(){
 if(restoreError)return;
 try{localStorage.setItem(key,JSON.stringify(state))}catch{memoryOnly=true;toast('기록을 저장하지 못했어요. 자료 안내에서 백업을 내려받으세요.')}
}
function today(d=new Date()){return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
function add(list,x){if(!list.includes(x))list.push(x)}
function change(list,x,on){const i=list.indexOf(x);if(on)add(list,x);else if(i>=0)list.splice(i,1)}
function seen(id){add(state.seen,id);const d=today();add(state.dates[d]??=[],id);state.days[d]=(state.days[d]||0)+1;save()}
function activity(){state.days[today()]=(state.days[today()]||0)+1;save()}
function speak(t,rate=state.rate){
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return toast('이 기기에서 음성을 사용할 수 없어요. 단어 뜻과 예문으로 연습해 보세요.');
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate;
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('음성을 재생하지 못했어요. 브라우저의 음성 설정을 확인해 주세요.')};
 speechSynthesis.speak(u)
}
let toastId;
function toast(t){const node=$('#notice');node.textContent=t;node.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>node.classList.remove('show'),2600)}
function B(title,act,cls='',symbol='',more=''){return '<button type="button" class="'+cls+'" data-do="'+esc(act)+'" '+more+'>'+(symbol?icon(symbol):'')+title+'</button>'}
function I(name,act,label,on=false){return '<button type="button" class="iconbtn '+(on?'on':'')+'" data-do="'+esc(act)+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+icon(name,20,on&&(name==='star'||name==='bookmark'))+'</button>'}
function A(title,route,cls='',ic=''){return '<a href="#'+route+'" class="'+cls+'">'+(ic?icon(ic):'')+title+'</a>'}
const line=(k,n)=>'<div class="track" aria-hidden="true"><i style="width:'+Math.min(100,100*k/(n||1))+'%"></i></div>';
const opts=(a,v)=>a.map(([val,t])=>'<option value="'+esc(val)+'" '+(String(v)===String(val)?'selected':'')+'>'+esc(t)+'</option>').join('');
const badge=t=>'<span class="badge">'+t+'</span>';
const btnLink=(t,p,ic='')=>A(t,p,'button green',ic);
const fullpage=(t,info,tag='')=>'<div class="page-title"><div>'+(tag?'<div class="eyebrow">'+tag+'</div>':'')+'<h1>'+t+'</h1>'+(info?'<p>'+info+'</p>':'')+'</div></div>';
const unitNo=n=>'Unit '+pad(n), checked=(k,x)=>state[k].includes(x);
function entryView(){
 const p=(/[?&]view=(writing|progress|sources|home)(?:&|$)/.exec(location.search||'')||[])[1];
 return p||'home'
}
const path=()=>location.hash.slice(1)||entryView();
let current='home',unit=1,section='words',shelf=1,unitFilter='all',filters={q:'',u:0,status:'all'},face='both';
const appMain=$('#main');
function go(p){if(path()===p)render();else location.hash=p}
function shell(){
 const nav=[['home','홈','home'],['units','단원별 학습','book'],['words','단어장','layers'],['practice','퀴즈','quiz'],['notebook','오답 노트','note'],['progress','학습 기록','chart']];
 const active=current==='unit'?'units':current==='run'||current==='cards'?'practice':current;
 $('#header').innerHTML='<div class="wrap head"><a href="#home" class="brand" aria-label="UES Green 학습 홈"><strong>UES</strong><i></i><span>Vocabulary Workshop <b>Green</b></span></a><nav aria-label="학습 메뉴">'+nav.map(([r,t,ic])=>'<a href="#'+r+'" '+(r===active?'aria-current="page"':'')+'>'+icon(ic,21)+'<span>'+t+'</span></a>').join('')+'</nav><div class="headtools">'+I('search','search','단어 검색')+A(icon('settings',20)+'<span class="sr">설정과 자료 안내</span>','sources','iconbtn')+'</div></div>';
 $('#footer').innerHTML='<div class="wrap foot"><span>Universal English Studio</span><a href="?v=5&amp;view='+(current==='progress'||current==='writing'?current:'home')+'&amp;refresh='+Date.now()+'" class="reload-green">최신 화면 열기</a>'+A('학습 자료 안내 · 설정 · 기록 백업','sources')+'</div>'
}
function weekHtml(){
 const d=new Date(),start=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+6)%7);
 return '<div class="week">'+range(0,6).map((_,i)=>{const day=new Date(start);day.setDate(start.getDate()+i);const k=today(day),count=state.days[k]||0,isToday=k===today();return '<div class="day '+(isToday?'today ':'')+(count?'done':'')+'" aria-label="'+k+(count?' 학습함':' 학습 전')+'"><small>'+'월화수목금토일'[i]+'</small><span>'+(count?icon('check',16):day.getDate())+'</span></div>'}).join('')+'</div>';
}
function ring(k,n){const p=Math.round(100*k/n);return '<div class="ring" style="--percent:'+p+'%"><div><b>'+p+'<small>%</small></b></div></div>'}
function tile(n){
 const ws=byUnit(n),k=knownCount(n),done=state.marks[n+'-read'];return '<a href="#unit/'+n+'" class="unit-card u'+n+'"><div class="tile-head"><div class="illus">'+unitArt(n)+'</div><div class="card-copy"><div class="tag">UNIT '+pad(n)+'</div><h3>'+TITLES[n-1]+'</h3></div></div><div class="preview-words">'+ws.slice(0,3).map(w=>w.word).join(' <b>·</b> ')+' <span>+7</span></div><div class="row trackrow">'+line(k,10)+'<span>'+k+' / 10</span></div>'+(done?'<span class="readflag">'+icon('check',14)+'독해</span>':'')+'</a>'
}
function shelves(){return '<div class="shelf-head"><h2>단원별 리뷰</h2><div class="ranges">'+[1,7,13].map(n=>B('Unit '+n+'–'+(n+5),'shelf:'+n,shelf===n?'sel':'','','aria-pressed="'+(n===shelf)+'"')).join('')+'</div></div><div class="tiles">'+range(shelf,shelf+5).map(tile).join('')+'</div>'}
function home(){
 let n=state.lastUnit;if(knownCount(n)===10)n=range(1,18).find(k=>knownCount(k)<10)||n;
 const k=state.known.length,u=unitNo(n),did=state.seen.some(i=>WORDS[i].unit===n)||state.marks[n+'-read'];
 return '<div class="lead"><section class="hero"><div class="covercopy"><div class="row hero-kicker"><span>'+u+'</span><b>'+(did?'이어서 공부하기':'오늘의 단원')+'</b></div><h1>'+TITLES[n-1]+'</h1><p>핵심 단어 10개 <i></i> '+READINGS[n-1].genre+'</p><div class="row">'+btnLink(did?'학습 이어하기':'학습 시작하기','unit/'+n,'book')+'</div></div></section>'+
 '<section class="summary panel"><div class="spread"><h2>나의 학습 현황</h2>'+A('자세히 보기','progress','under')+'</div><div class="summaryBody">'+ring(k,180)+'<div class="summaryNames"><span>외운 단어</span><div><strong>'+k+'</strong> / 180</div><p>오늘 학습한 단어 <b>'+(state.dates[today()]||[]).length+'개</b></p></div></div>'+weekHtml()+'</section></div>'+
 '<div class="shortcuts">'+[['cards','플래시카드','단어를 보고 뜻 떠올리기','flash:'+n,'violet'],['target','Unit 6–10 집중 복습','시험 대비 50단어','focus','orange'],['write','라이팅 첨삭','영어 글 고치고 다시 쓰기','writing','rose'],['note','오답 다시 풀기',state.wrong.length+'단어 · 독해 '+state.readingWrong.length+'문항','redo','blue']].map(([ic,t,info,act,c])=>B('<span class="shortcut-icon '+c+'">'+icon(ic,25)+'</span><span><b>'+t+'</b><small>'+info+'</small></span>',act,'shortcut')).join('')+'</div>'+
 '<section id="shelves">'+shelves()+'</section><div class="center bottom-link">'+A('18개 단원 모두 보기','units','button outline','grid')+'</div>'
}
function unitsPage(){const all=range(1,18).filter(n=>unitFilter==='all'||(unitFilter==='learn'?knownCount(n)<10:unitFilter==='done'?knownCount(n)===10:n>=6&&n<=10));return fullpage('단원별 학습','각 단원에서 단어 10개를 익히고, 짧은 글을 읽으며 문장 속 쓰임을 확인해요.','VOCABULARY WORKSHOP GREEN')+'<div class="spread unithead"><div class="row chips">'+[['all','전체 18단원'],['learn','학습 중'],['done','암기 완료'],['focus','Unit 6–10']].map(([k,t])=>B(t,'unitsFilter:'+k,'chip '+(unitFilter===k?'sel':''))).join('')+'</div>'+B('인쇄','print','low','print')+'</div><div class="tiles">'+(all.map(tile).join('')||'<p class="empty">아직 완료한 단원이 없어요. 단어 10개를 모두 외우면 여기에 표시돼요.</p>')+'</div>'}
function wordBlock(w){
 const x=LEXICON[w.word],fav=checked('stars',w.id),know=checked('known',w.id);
 return '<article class="word-card panel" id="word-'+w.id+'"><div class="spread"><div class="row word-heading"><h3 lang="en">'+w.word+'</h3>'+I('sound','say:'+w.id,w.word+' 발음 듣기')+'</div><div class="row">'+(!['unit'].includes(current)?A(unitNo(w.unit),'unit/'+w.unit,'unit-ref'):'')+I('bookmark','star:'+w.id,fav?'저장 해제':'단어 저장',fav)+'</div></div>'+
 '<div class="pos">'+x.pos+'</div><div class="word-meaning">'+(face!=='en'?'<b>'+x.ko+'</b>':'')+(face!=='ko'?'<p lang="en">'+x.en+'</p>':'')+'</div><div class="eg"><div><p lang="en">'+example(w)+'</p>'+(face!=='en'?'<small>'+x.tr+'</small>':'')+'</div>'+I('sound','example:'+w.id,'예문 듣기')+'</div>'+
 '<details class="related"><summary>유의어 · '+(x.contrast?'대조 표현':'반의어')+icon('down',17)+'</summary><div><b>유의어</b><p>'+x.syn+'</p><b>'+(x.contrast?'문맥상 대조':'반의어')+'</b><p>'+x.opp+'</p></div></details><div class="spread word-foot"><span>'+(state.records[w.id]?.miss?'누적 오답 '+state.records[w.id].miss+'회':w.unit>16?'UES 보충 풀이':'UES 단어장')+'</span>'+B(know?'외웠어요':'외운 단어로 표시','know:'+w.id,'small '+(know?'on':''),'check','aria-pressed="'+know+'"')+'</div></article>'
}
function example(w){return w.example.replace(new RegExp('\\b'+w.word+'\\b','i'),m=>'<strong>'+m+'</strong>')}
function cardsHTML(words){return '<div class="wordgrid">'+words.map(wordBlock).join('')+'</div>'}
function filtered(){
 const q=filters.q.toLowerCase().trim();
 return WORDS.filter(w=>{const x=LEXICON[w.word];return(!filters.u||(filters.u===-1?w.unit>=6&&w.unit<=10:filters.u===w.unit))&&(filters.status==='all'||(filters.status==='unknown'?!checked('known',w.id):checked(filters.status,w.id)))&&(!q||[w.word,w.meaning,x.ko,x.en,x.syn,x.opp].some(a=>a.toLowerCase().includes(q)))})
}
function faceSelect(){return '<label class="select-face"><span class="sr">뜻 표시 방법</span><select id="face">'+opts([['both','영어 + 한국어'],['en','영어만'],['ko','한국어 뜻만']],face)+'</select></label>'}
function updateWords(){
 const ws=filtered(),n=ws.length,exact=filters.q.trim().toLowerCase();if(exact)ws.sort((a,b)=>Number(b.word===exact)-Number(a.word===exact));$('#num').textContent=n+'개 단어';$('#words-list').innerHTML=n?cardsHTML(ws):emptyBox(filters.status==='wrong'?'남아 있는 단어 오답이 없어요.':filters.status==='stars'?'단어 옆의 책갈피를 누르면 여기에 모여요.':'검색 조건에 맞는 단어가 없어요.',filters.status==='wrong'?'퀴즈 풀기':'전체 단어 보기',filters.status==='wrong'?'practice':'words','empty-clear');
 $$('#wordtools button[data-do^="flash"],#wordtools button[data-do^="test"]').forEach(b=>b.disabled=!n);
}
function emptyBox(txt,title,route,doIt=''){return '<div class="panel empty">'+icon('book',32)+'<p>'+txt+'</p>'+(doIt&&route==='words'?B(title,doIt,'outline'):A(title,route,'button outline'))+'</div>'}
function wordPage(note){
 const readTab=note&&section==='reading';
 const tabs=note?'<div class="tabs">'+[['wrong','단어 오답 '+state.wrong.length],['reading','독해 오답 '+state.readingWrong.length],['stars','저장한 단어 '+state.stars.length]].map(([k,t])=>A(t,'notebook/'+k,(readTab?k==='reading':filters.status===k)?'sel':'')).join('')+'</div>':'';
 const header=fullpage(note?'오답 노트':'전체 단어장',note?'단어 오답은 두 번 연속 맞히면 복습 목록에서 빠져요. 독해 오답은 해당 문제를 다시 맞히면 지워져요.':'180개 단어를 영어, 한국어 뜻, 유의어로 검색할 수 있어요.',note?'MY REVIEW':'WORD BANK')+tabs;
 if(readTab)return header+readingNotebook();
 return header+'<div class="searchbar"><label class="input-search">'+icon('search')+'<input type="search" aria-label="단어 검색" id="q" placeholder="단어 또는 뜻을 검색하세요" value="'+esc(filters.q)+'" autocomplete="off"></label><select id="fu" aria-label="단원">'+opts([[0,'전체 단원'],[-1,'Unit 6–10'],...range(1,18).map(n=>[n,unitNo(n)])],filters.u)+'</select>'+(note?'':'<select id="fs" aria-label="상태">'+opts([['all','전체 상태'],['unknown','아직 학습 중'],['known','외운 단어'],['wrong','오답'],['stars','저장한 단어']],filters.status)+'</select>')+'</div><div class="spread tools" id="wordtools"><b id="num"></b><div class="row">'+faceSelect()+B('플래시카드','flash:selection','outline small','cards')+B('선택 단어 퀴즈','test:selection','green small','quiz')+I('print','print','단어장 인쇄')+'</div></div><div id="words-list"></div>'
}
function updateWord(w){
 const node=$('#word-'+w.id);if(!node)return;
 if(current==='notebook'&&filters.status==='stars'){const stars=$('a[href="#notebook/stars"]');if(stars)stars.textContent='저장한 단어 '+state.stars.length}
 if($('#words-list')&&!filtered().some(x=>x.id===w.id)){updateWords();return}
 const open=node.querySelector('details')?.open;node.outerHTML=wordBlock(w);
 if(open)$('#word-'+w.id+' details').open=true;
 if(current==='unit')updateUnitSummary()
}
function updateUnitSummary(){if($('#unit-meter'))$('#unit-meter').innerHTML=knownCount(unit)+' / 10개 암기'+line(knownCount(unit),10)}
const bookInfo='Vocabulary Workshop Green 18개 단원에 맞춰 티파니 원장님이 만든 UES 복습 자료입니다. 단원 옆 쪽수는 교재에서 함께 읽을 부분을 안내합니다. (판본에 따라서 조금 다를 수 있습니다.)';
function progressPage(){
 const hist=state.history,tot=hist.reduce((a,b)=>a+b.total,0),right=hist.reduce((a,b)=>a+b.score,0);
 const topMiss=Object.entries(state.records).filter(([,r])=>r.miss).sort((a,b)=>b[1].miss-a[1].miss).slice(0,8);
 return fullpage('학습 기록',bookInfo,'MY PROGRESS').replace('</p></div></div>','</p></div>'+A('라이팅 첨삭','writing','button outline small progress-write','write')+'</div>')+
 '<div class="metricrow">'+[['외운 단어',state.known.length+' / 180'],['학습한 단어',state.seen.length+' / 180'],['완료한 퀴즈',hist.length+'회'],['정답률',tot?Math.round(100*right/tot)+'%':'–']].map(([t,v])=>'<div class="panel"><span>'+t+'</span><strong>'+v+'</strong></div>').join('')+'</div>'+
 '<div class="columns"><div><section class="panel inset"><h2>단원별 진도</h2><div class="progressrow tablehead"><span>단원</span><span>단어 암기</span><span>독해</span><span>어휘</span></div>'+range(1,18).map(n=>'<a href="#unit/'+n+'" class="progressrow"><b>'+unitNo(n)+'</b><div class="row">'+line(knownCount(n),10)+'<small>'+knownCount(n)+'/10</small></div>'+['read','skill'].map(k=>'<span class="tick">'+(state.marks[n+'-'+k]?icon('check',18):'–')+'</span>').join('')+'</a>').join('')+'</section></div><div class="stack"><section class="panel inset"><h2>이번 주 학습</h2>'+weekHtml()+'</section><section class="panel inset"><h2>자주 틀린 단어</h2>'+(topMiss.length?topMiss.map(([id,r])=>'<div class="spread history">'+B(WORDS[id].word,'lookup:'+id,'low')+'<span>누적 '+r.miss+'회 · '+(checked('wrong',+id)?'복습 중':'복습 완료')+'</span></div>').join(''):'<p class="muted">누적된 오답이 없어요.</p>')+'</section><section class="panel inset"><h2>최근 퀴즈</h2><p class="muted smalltext">이 브라우저에서 처음 푼 답을 기준으로 기록해요.</p>'+(hist.length?hist.slice(0,15).map(h=>'<div class="history spread"><div><b>'+esc(h.title)+'</b><small>'+esc(h.date)+'</small></div><b>'+h.score+' / '+h.total+'</b></div>').join(''):'<p class="muted">첫 퀴즈를 끝내면 점수가 기록돼요.</p>')+'</section></div></div>'
}
const sourceUrls=[['Sadlier · Green 단원과 활동 구성','https://www.sadlier.com/hubfs/Correlations/VW_CCSS_Correlations/03_VWLvlGreen_CCSS_correlation.pdf'],['Sadlier · Green 본문 쪽수','https://www.sadlier.com/hubfs/docs/Gr3_VWEE-GA_correlation.pdf'],['Green 표제어 목록','https://www.scribd.com/document/885312907/Vocabulary-Workshop-Green-List'],['Unit 2 · 미국 국립공원관리청','https://home.nps.gov/articles/000/route66.htm'],['Unit 5 · NASA','https://www.nasa.gov/international-space-station/space-station-research-and-technology/'],['Unit 6 · 메트로폴리탄 미술관','https://www.metmuseum.org/met-publications/tutankhamuns-tomb-the-thrill-of-discovery'],['Unit 7 · 미국 국립공원관리청','https://www.nps.gov/inde/learn/historyculture/stories-libertybell.htm'],['Unit 8 · UNESCO','https://whc.unesco.org/en/list/441'],['Unit 11 · Smithsonian','https://www.smithsonianmag.com/smart-news/shipwreck-yields-clues-historic-ivory-trade-destruction-elephant-populations-180976589/'],['Unit 14 · Smithsonian','https://womenshistory.si.edu/blog/amelia-earharts-trailblazing-life-aviation'],['Unit 17 · 샌디에이고 동물원','https://animals.sandiegozoo.org/animals/crocodilian'],['Unit 18 · 미국 국립공원관리청','https://www.nps.gov/yuch/learn/historyculture/placer-mining.htm']];
function sourcesPage(){return fullpage('학습 자료와 설정','','GREEN STUDY ROOM')+'<div class="settings stack"><section class="panel inset"><h2>학습 범위</h2><p>'+bookInfo+'</p><p>Unit 1–16의 품사, 영영 풀이와 관련 표현은 UES 통합 단어장(Classic)에 맞췄어요. Unit 17–18의 풀이와 180개 단어의 예문·해석은 보충 학습용으로 작성했어요. ‘문맥상 대조’는 상황을 비교하기 위한 표현이에요.</p><p>18개 복습 지문은 단원 주제에 맞춰 새로 쓴 글이에요. Unit 13·15·16에는 기존 UES 독해 학습지와 해설을 반영했고, 근거 위치도 해당 학습지 기준으로 표시했어요. 나머지 독해 문제와 어휘 퀴즈는 UES 연습 문제예요. 서술형은 예시 답안으로 스스로 점검해요.</p><p>교재 지문 전문과 출판사 공식 정답지는 포함하지 않았어요.</p><details class="related"><summary>참고 자료 보기'+icon('down',18)+'</summary><div class="sourceLinks">'+sourceUrls.map(([t,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+t+'</a>').join('')+'</div></details></section>'+
 '<section class="panel inset"><h2>라이팅 첨삭</h2><p>UES 문장 구조 규칙과 영어 어휘 자료, 영문 교정 도구 Harper로 이 브라우저 안에서 어순과 문법, 철자를 검사해요. 처음 쓴 글과 다시 쓴 글은 이 기기의 브라우저에 저장돼요. 글을 복사하거나 백업할 때는 이름 등 개인정보가 들어 있는지 확인해 주세요.</p><p>ChatGPT 첨삭을 이용할 때는 선생님이 개인정보를 지운 후 요청문을 직접 복사해 ChatGPT에 붙여 넣어요. 사이트에서 학생 글을 자동 전송하지 않아요. 가져온 첨삭은 이 브라우저와 학습 기록 백업에 저장돼요.</p><p>문맥이나 글의 의도에 따라 제안이 맞지 않을 수 있어요. 원래 쓴 글과 비교하고 내 생각이 잘 전달되는지 확인해 보세요.</p><a class="low" href="writing-licenses.txt" target="_blank" rel="noopener">영문 교정 도구 라이선스</a></section><section class="panel inset"><h2>영어 발음</h2><p>브라우저의 영어 음성으로 단어와 지문을 읽어요. 사용할 수 있는 음성은 기기마다 달라요.</p><div class="row"><label for="rate">재생 속도</label><select id="rate">'+opts([[0.7,'천천히 · 0.7배'],[0.9,'또박또박 · 0.9배'],[1,'보통 · 1배'],[1.1,'빠르게 · 1.1배']],state.rate)+'</select>'+B('미리 듣기','sample','outline','sound')+'</div></section>'+
 '<section class="panel inset"><h2>학습 기록 관리</h2><p>진도, 오답과 노트는 현재 브라우저에 저장돼요. 다른 기기에서 이어서 공부하려면 백업 파일을 내려받은 뒤 새 기기에서 불러오세요.</p><div class="row">'+B('백업 내려받기','export','green')+B('백업 불러오기','import','outline')+'<input type="file" id="restore" accept=".json,application/json" hidden>'+B('기록 초기화','reset','low danger')+'</div></section></div>'}
function download(){const raw=restoreError?localStorage.getItem(key):JSON.stringify({format:'ues-green-v2',state},null,2);const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='UES-Green-'+today()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
let decision=null;
function confirmBox(title,desc,ok,fn){decision=fn;$('#dialog').innerHTML='<h2>'+title+'</h2><p>'+desc+'</p><div class="row">'+B('취소','cancel','outline')+B(ok,'confirm','green')+'</div>';$('#dialog').showModal()}
function replaceStudy(s){state=s;restoreError=false;session=null;storeSession();save();render()}
async function restore(file){if(!file)return;try{const data=JSON.parse(await file.text());if(data.format!=='ues-green-v2')throw Error('bad file');const s=verify(data.state);confirmBox('백업을 불러올까요?','현재 기록을 백업 속 기록으로 바꿔요. 외운 단어 '+s.known.length+'개, 퀴즈 '+s.history.length+'회가 들어 있어요.','불러오기',()=>{replaceStudy(s);toast('백업을 불러왔어요.')})}catch{toast('올바른 UES Green 백업 파일을 선택해 주세요.')}finally{if($('#restore'))$('#restore').value=''}}


let restoreFilter=null;
function render(keep=false){
 const prevY=window.scrollY;
 try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch{}
 const [p,arg,sub]=path().split('/');
 current=['home','words','notebook','unit','units','practice','progress','sources','writing','run','cards'].includes(p)?p:'home';
 if(current==='unit'){
  unit=asUnit(arg);section=['words','reading','study','writing','quiz','flash','answers'].includes(sub)?sub:'words';
  state.lastUnit=unit;shelf=Math.floor((unit-1)/6)*6+1;save()
 }else if(current==='notebook'){
  section=['stars','reading'].includes(arg)?arg:'wrong';
  filters={u:0,status:section,q:''}
 }else if(current==='words'){
  filters={u:arg==='focus'?-1:0,status:arg==='stars'?'stars':'all',q:arg==='one'&&isId(+sub)?WORDS[+sub].word:''}
 }
 if(restoreFilter&&['words','notebook'].includes(current))filters=restoreFilter;
 restoreFilter=null;
 if(!['cards','run'].includes(current)&&session?.finished){session=null;storeSession()}
 shell();
 document.body.classList.toggle('working',current==='run'||current==='cards');
 Writing.leave();
 let body=({home,writing:()=>Writing.page(arg),units:unitsPage,unit:unitPage,words:()=>wordPage(false),notebook:()=>wordPage(true),practice:()=>practicePage(arg),progress:progressPage,sources:sourcesPage,cards:sessionView,run:sessionView}[current]||home)();
 if(!['cards','run'].includes(current)&&session&&!session.finished){
 const n=session.items.length,ix=Math.min(n,session.i+1);
 body='<div class="resume"><b>'+esc(session.title)+' · '+ix+' / '+n+'</b>'+A(session.type==='card'?'카드 이어보기':'이어서 풀기',session.type==='card'?'cards':'run','button small green')+'</div>'+body
 }
 appMain.innerHTML=(restoreError?'<div class="note warn">저장된 이전 기록을 읽을 수 없어요. 기존 기록을 보호하기 위해 자동 저장을 멈췄어요. 설정에서 원본을 내려받거나 백업을 불러오세요.</div>':'')+body;
 if($('#words-list')){ $('#fu').value=String(filters.u);if($('#fs'))$('#fs').value=filters.status;$('#q').value=filters.q;updateWords() }
 if($('#writing'))writingStatus();
 if(current==='writing')Writing.enter();
 if($('#practice-count'))practiceCount();
 if(current==='words'&&arg==='search')$('#q').focus({preventScroll:true});
 document.title=(current==='unit'?unitNo(unit)+' · '+TITLES[unit-1]:current==='home'?'Vocabulary Workshop Green':appMain.querySelector('h1')?.textContent||'Green')+' | UES';
 if(!keep){if(!$('input:focus'))appMain.focus({preventScroll:true});window.scrollTo(0,0)}else window.scrollTo(0,prevY);
}
function setStatus(k,id){
 const on=!checked(k,id);change(state[k],id,on);
 if(k==='known')seen(id);else save();
 updateWord(WORDS[id]);toast(k==='stars'?(on?'저장한 단어에 추가했어요.':'저장을 해제했어요.'):(on?'외운 단어로 표시했어요.':'학습 중인 단어로 바꿨어요.'))
}
document.addEventListener('click',e=>{
 if(e.target.closest('#jump')){e.preventDefault();appMain.focus();return}
 const node=e.target.closest('[data-do]');if(!node){
  const anchor=e.target.closest('a[href^="#"]');if(anchor&&anchor.getAttribute('href')==='#'+path()){e.preventDefault();render()}
  return
 }
 if(node.disabled)return;
 const [a,v,t,z]=node.dataset.do.split(':');
 switch(a){
 case 'unitsFilter':unitFilter=v;render(true);break;
 case 'shelf':shelf=+v;$('#shelves').innerHTML=shelves();break;
 case 'say':speak(WORDS[+v].word);break;
 case 'example':speak(WORDS[+v].example);break;
 case 'sample':speak('A bright light filled the room.');break;
 case 'star':setStatus('stars',+v);break;
 case 'know':setStatus('known',+v);break;
 case 'search':go('words/search');break;
 case 'lookup':go('words/one/'+v);break;
 case 'writing':go('writing');break;
 case 'proof':Writing.open(v);break;
 case 'writer':Writing.act(v);break;
 case 'focus':go('practice/focus');break;
 case 'redo':if(state.wrong.length)startVocab('wrong','mix',state.wrong.length);else if(state.readingWrong.length)startReading(0,true);else go('notebook');break;
 case 'empty-clear':go('words');break;
 case 'print':window.print();break;
 case 'export':download();break;
 case 'import':$('#restore').click();break;
 case 'cancel':$('#dialog').close();decision=null;break;
 case 'confirm':$('#dialog').close();if(decision)decision();decision=null;break;
 case 'reset':confirmBox('학습 기록을 지울까요?','이 브라우저에 저장한 단어 진도, 오답, 퀴즈 기록과 글이 모두 삭제돼요.','초기화',()=>{replaceStudy(empty());toast('학습 기록을 초기화했어요.')});break;
 default:if(!lessonAction(a,v,t,z,node))practiceAction(a,v,t,z,node);
 }
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='q'){filters.q=el.value;updateWords()}
 if(current==='writing')Writing.typing(el);
 if(el.dataset.note){state.notes[el.dataset.note]=el.value;activity();if($('#autosave'))$('#autosave').textContent=memoryOnly||restoreError?'저장할 수 없음':'이 브라우저에 저장됨';if(el.id==='writing')writingStatus()}
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(current==='writing')Writing.choose(el);
 if(el.id==='fu'){filters.u=+el.value;updateWords()}
 if(el.id==='fs'){filters.status=el.value;updateWords()}
 if(el.id==='face'){face=el.value;if($('#words-list'))updateWords();else $('#unitwords').innerHTML=cardsHTML(byUnit(unit))}
 if(el.id==='rate'){state.rate=+el.value;save()}
 if(el.id==='restore')restore(el.files[0]);
 if(el.matches('#scope,#mode,#amount'))practiceCount();
 if(el.id==='choose-unit')go('unit/'+el.value+'/'+section);
 if(el.dataset.mark){state.marks[el.dataset.mark]=el.checked;activity()}
});
document.addEventListener('submit',e=>{if(e.target.id==='spellform'){e.preventDefault();const s=$('#spell').value.trim();if(s)submitAnswer(s)}});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')||$('#dialog').open)return;
 if(current==='run'&&session&&!session.finished){
  if(/^[1-5]$/.test(e.key)&&!session.feedback){const b=$$('.option')[+e.key-1];if(b)b.click()}
  if(e.key==='Enter'&&session.feedback&&e.target.tagName!=='BUTTON'){e.preventDefault();nextQuestion()}
 }
 if(current==='cards'&&session&&!session.finished&&!e.repeat){
  if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();cardMove('flip')}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();cardMove(e.key==='ArrowLeft'?'prev':'next')}
 }
});
window.addEventListener('hashchange',()=>render());
try{let s=JSON.parse(sessionStorage.getItem(sessionKey)||'null');if(s&&['card','vocab','reading'].includes(s.type)&&s.items?.length)session=s}catch{}
shelf=Math.floor((state.lastUnit-1)/6)*6+1;
render();
