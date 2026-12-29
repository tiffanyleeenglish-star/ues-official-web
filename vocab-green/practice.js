const MODES=[['mix','혼합 연습'],['meaning','한국어 뜻'],['english','영영 풀이'],['context','문장 빈칸'],['synonym','유의어'],['opposite','반의어와 대조 표현'],['spelling','철자 쓰기'],['audio','듣고 쓰기']];
const modeDesc={
 mix:'뜻, 영영 풀이, 빈칸, 유의어, 대조 표현과 철자 문제를 번갈아 풀어요.',
 meaning:'영어 단어에 어울리는 한국어 뜻을 골라요.',
 english:'영어로 된 설명을 읽고 그 뜻에 맞는 단어를 찾아요.',
 context:'문장을 읽고 빈칸에 가장 알맞은 단어를 골라요.',
 synonym:'주어진 단어와 뜻이 가까운 표현을 찾아요.',
 opposite:'반의어를 찾거나 문맥상 대조되는 표현을 비교해요.',
 spelling:'한국어 뜻과 예문을 보고 단어의 기본형을 써요.',
 audio:'발음 듣기를 누르고 들리는 단어를 영어로 직접 써요.'
};
function getPool(s){
 if(s==='selection')return filtered();
 if(s==='all')return WORDS;
 if(s==='unknown')return WORDS.filter(w=>!checked('known',w.id));
 if(['stars','wrong'].includes(s))return WORDS.filter(w=>checked(s,w.id));
 if(s==='focus')return WORDS.filter(w=>w.unit>=6&&w.unit<=10);
 if(s.startsWith('set')){const n=+s.slice(3);return WORDS.filter(w=>w.unit>=n&&w.unit<n+3)}
 return byUnit(asUnit(s))
}
function scopeName(s){
 if(s.startsWith('set'))return `Unit ${+s.slice(3)}–${+s.slice(3)+2}`;
 return {selection:'선택한 단어',all:'전 단원',focus:'Unit 6–10',wrong:'단어 오답',stars:'저장한 단어',unknown:'아직 학습 중'}[s]||unitNo(asUnit(s))
}
function configPanel(scope,fixed=false){
 const choices=[['all','전 단원 · 180개'],['focus','Unit 6–10 · 시험 대비 50개'],['wrong','오답 단어 · '+state.wrong.length+'개'],['stars','저장한 단어 · '+state.stars.length+'개'],['unknown','아직 학습 중 · '+(180-state.known.length)+'개'],...[1,4,7,10,13,16].map(n=>['set'+n,`Unit ${n}–${n+2} · 30개`]),...range(1,18).map(n=>[n,unitNo(n)+' · '+TITLES[n-1]])];
 return `<section class="panel inset config"><div class="tag">QUIZ BUILDER</div><h2>${fixed?'단원 퀴즈':'내 퀴즈 만들기'}</h2><div class="config-grid">
 ${fixed?`<input type="hidden" id="scope" value="${scope}">`:`<label class="wide">학습 범위<select id="scope">${opts(choices,scope)}</select></label>`}
 <label>문제 유형<select id="mode">${opts(MODES,'mix')}</select></label>
 <label>문항 수<select id="amount">${opts(fixed?[[5,'5문항'],[10,'10문항']]:[[5,'5문항'],[10,'10문항'],[20,'20문항'],[30,'30문항'],[50,'50문항'],[180,'선택 범위 전체']],10)}</select></label></div>
 <p id="practice-count" aria-live="polite"></p><div class="row">${B('퀴즈 시작','configStart','green','quiz')}${B('플래시카드','configFlash','outline','cards')}</div><p class="help-line">틀린 단어는 끝에 한 번 더 나와요. 점수는 처음 푼 답으로 계산해요.</p></section>`
}
function practicePage(s){return fullpage('퀴즈','단원과 문제 유형을 골라 나에게 필요한 부분을 연습해요.','PRACTICE')+`<div class="columns practicebuild">${configPanel(s==='focus'?'focus':'all')}<div class="stack"><section class="panel inset pale"><div class="tag">FOCUS REVIEW</div><h2>Unit 6–10 집중 복습</h2><p>다섯 단원의 50단어를 한 번씩 풀어 보세요. 먼저 10개씩 나누어 연습해도 좋아요.</p><div class="row">${B('50단어 모두 풀기','focusAll','green','target')}${A('단어 보기','words/focus','button outline')}</div></section>
 <section class="panel inset"><h2>오답 다시 풀기</h2><p>한 번 틀린 단어는 두 번 연속 맞힐 때까지 오답 노트에 남아요.</p><div class="row">${B('단어 '+state.wrong.length+'개','test:wrong','outline','note',!state.wrong.length?'disabled':'')}${B('독해 '+state.readingWrong.length+'문항','reading:0','outline','book',!state.readingWrong.length?'disabled':'')}</div></section></div></div>`}
function practiceCount(){
 let scope=$('#scope').value,n=getPool(scope).length,num=Math.min(n,+$('#amount').value);
 const b=$('[data-do="configStart"]'),flash=$('[data-do="configFlash"]');
 b.disabled=flash.disabled=!n;
 $('#practice-count').textContent=n?`총 ${n}단어 중 ${num}문항 · `+modeDesc[$('#mode').value]:'이 범위에 학습할 단어가 없어요. 다른 범위를 선택해 주세요.';
 b.innerHTML=icon('quiz')+(n?num+'문항 시작':'퀴즈 시작')
}
function storeSession(){try{if(session)sessionStorage.setItem(sessionKey,JSON.stringify(session));else sessionStorage.removeItem(sessionKey)}catch{}}
function begin(s,route){
 const start=()=>{session={i:0,items:[],answers:[],retry:[],phase:0,from:path(),search:['words','notebook'].includes(current)?{...filters}:null,feedback:null,finished:false,...s};storeSession();go(route)};
 if(session&&!session.finished&&session.from&&(session.answers?.length||session.i||session.flipped)&&current!=='run'&&current!=='cards')confirmBox('새 연습을 시작할까요?','이전 연습의 남은 문제는 닫혀요. 이미 기록한 오답과 학습 진도는 유지돼요.','새로 시작',start);else start()
}
function startVocab(scope,mode='mix',count=10){
 const ws=shuffle(getPool(scope)).slice(0,count);
 if(!ws.length)return toast('선택한 범위에 단어가 없어요.');
 if(mode==='audio'&&!('speechSynthesis'in window))return toast('이 기기에서는 듣고 쓰기를 지원하지 않아요. 철자 쓰기를 선택해 주세요.');
 const modes=mode==='mix'?['meaning','english','context','synonym','opposite','spelling']:[mode];
 const label=scopeName(scope)+' · '+MODES.find(x=>x[0]===mode)[1];
 begin({type:'vocab',scope,title:label,items:ws.map((w,i)=>({id:w.id,mode:modes[i%modes.length]}))},'run')
}
function startReading(n,onlyWrong=false,key=''){
 const items=key?[readKeyToItem(key)]:onlyWrong?state.readingWrong.map(readKeyToItem):READINGS[n-1].qs.map((_,i)=>({n,i}));
 if(!items.length)return toast('다시 풀 독해 문제가 없어요.');
 begin({type:'reading',scope:String(n),title:n?'Unit '+n+' · 독해 리뷰':'독해 오답',items,onlyWrong},'run')
}
function startCards(scope){
 const words=getPool(scope);if(!words.length)return toast('선택 범위에 단어가 없어요.');
 begin({type:'card',title:scopeName(scope)+' · 플래시카드',scope,items:words.map(w=>w.id),again:[],learned:[],flipped:false},'cards')
}
function runHeader(s){
 const total=s.items.length;return `<div class="run-head spread"><div class="row"><b>${esc(s.title)}</b>${s.phase?badge('한 번 더'):''}</div>${B(s.finished?'학습으로 돌아가기':'나가기','leave','small outline','close')}</div><div class="row run-meter">${line(s.finished?total:s.i+(s.feedback?1:0),total)}<b>${Math.min(s.i+1,total)} / ${total}</b></div>`
}
function cardsView(s){
 if(s.finished)return `<div class="narrow">${runHeader(s)}<div class="panel inset centered"><span class="tag">FLASHCARDS</span><h1>카드 한 바퀴 완료</h1><p>외웠어요 ${s.learned.length}개 · 한 번 더 ${s.again.length}개 · 넘긴 단어 ${s.items.length-s.learned.length-s.again.length}개</p><div class="row center">${s.again.length?B('한 번 더 볼 카드만 학습','repeatCards','green','cards'):''}${B('이 단어로 퀴즈','cardQuiz','outline','quiz')}${B('돌아가기','leave','low')}</div></div></div>`;
 const id=s.items[s.i],w=WORDS[id],x=LEXICON[w.word];
 return `<div class="narrow">${runHeader(s)}<section class="panel flash-shell"><div class="spread">${badge(unitNo(w.unit))}<div class="row">${I('sound','say:'+id,'단어 듣기')}${I('bookmark','cardStar','단어 저장',checked('stars',id))}</div></div><button type="button" data-do="card:flip" class="flash" aria-label="카드 뒤집기"><strong lang="en">${w.word}</strong>${s.flipped?`<span class="pos">${x.pos}</span><b>${x.ko}</b><span lang="en">${x.en}</span><span class="flash-example" lang="en">${example(w)}</span><small>${x.tr}</small>`:`<span>뜻을 떠올린 다음 카드를 눌러 보세요.</span>`}</button>
 <div class="row center"><span class="help-line">${s.flipped?'누르면 앞면으로 돌아가요.':'카드 뒤집기'}</span>${s.flipped?B('예문 듣기','example:'+id,'low small','sound'):''}</div></section>
 <div class="spread card-nav">${B('이전','card:prev','outline small','',s.i===0?'disabled':'')}<div class="row">${B('한 번 더','card:again','outline')}${B('외웠어요','card:yes','green','check')}</div>${B(s.i+1===s.items.length?'마침':'다음','card:next','small outline')}</div>
 <div class="center">${B('순서 섞기','card:shuffle','low small','layers')}</div></div>`
}
function cardMove(act){
 const s=session;if(s.type!=='card'||s.finished)return;
 const id=s.items[s.i];
 if(act==='flip'){s.flipped=!s.flipped;seen(id)}
 else if(act==='shuffle'){s.items=shuffle(s.items);s.i=0;s.flipped=false}
 else {
  if(act==='yes'||act==='again'){change(state.known,id,act==='yes');change(s.learned,id,act==='yes');change(s.again,id,act==='again');seen(id)}
  s.flipped=false;s.i=Math.max(0,s.i+(act==='prev'?-1:1));if(s.i>=s.items.length)s.finished=true
 }
 storeSession();appMain.innerHTML=cardsView(s);if(act!=='flip')window.scrollTo(0,0);if(!s.finished)$('.flash').focus({preventScroll:true})
}
function cleanRelated(txt){
 return txt.replace(/\([^)]*\)/g,'').trim().split(/[;,]/).map(x=>x.trim()).find(Boolean)||txt
}
const synonymFix={bargain:'good deal',aim:'point at a target',mild:'gentle or not extreme',coward:'person without courage',harsh:'severe or unkind',endure:'bear or put up with',ancient:'very old',authentic:'genuine',clarify:'make clear',bashful:'shy',aware:'conscious of',gasp:'take a quick breath',clasp:'grip',fierce:'ferocious',delicate:'fragile',clever:'smart',sensitive:'easily affected',scorn:'contempt',defeat:'beat',punctuate:'add punctuation marks to',stout:'strong and thick',representative:'delegate',prompt:'quick',timid:'shy',valuable:'precious',approach:'come near',grave:'serious',valid:'sound or acceptable',modest:'humble',brink:'edge',suspend:'pause for a time',chill:'a feeling of cold',shatter:'break into pieces',arch:'curved opening',glory:'great honor',perform:'carry out',talent:'natural skill',consume:'use up',conceive:'think up',conquer:'overcome',insist:'demand firmly',pattern:'repeating design',compete:'try to win',struggle:'try hard',honor:'show respect for',resource:'useful supply',ripple:'small wave',exhaust:'wear out',gloomy:'dark or sad',exclaim:'cry out',bitter:'sharp in taste',rare:'uncommon',advantage:'benefit',merit:'worth',stunt:'hold back growth',patient:'able to wait calmly',faint:'barely noticeable',common:'ordinary',refuse:'say no to',wit:'quick humor',ruin:'spoil',drift:'float along',active:'energetic',glisten:'shine softly',formal:'official',watchful:'alert'};
const oppositeFix={abundant:'scarce',unite:'separate',cling:'let go',stunt:'promote growth',wreckage:'undamaged object',defeat:'victory',mild:'severe',firm:'soft',pause:'continue',force:'weakness',sensitive:'insensitive',active:'inactive',struggle:'give up',coward:'brave person',capture:'release',gloomy:'cheerful',harsh:'gentle',endure:'give up',fierce:'gentle',rare:'common',remote:'nearby',meek:'assertive',prompt:'delayed',honor:'disrespect',glide:'move jerkily',stout:'frail',arch:'minor',modest:'boastful',valid:'invalid',lame:'convincing',faint:'clear',solid:'hollow',brilliant:'dull',superb:'terrible',aware:'unaware',triumph:'defeat',authentic:'fake',conquer:'surrender',uproar:'silence',privilege:'disadvantage',elegant:'clumsy',tranquil:'noisy',grim:'cheerful',vibrant:'dull',refuse:'accept',delicate:'sturdy',suspend:'resume'};
function wordQuestion(item){
 const w=WORDS[item.id],x=LEXICON[w.word],m=item.mode;
 const relation=m==='synonym'||m==='opposite',isOpp=m==='opposite';
 const speech=m==='audio',type=m==='spelling'||speech;
 const blank=w.example.replace(new RegExp('\\b'+w.word+'\\b','ig'),'________');
 let title={meaning:'알맞은 한국어 뜻을 골라요.',english:'영영 풀이에 맞는 단어를 골라요.',context:'빈칸에 가장 알맞은 단어를 골라요.',synonym:'뜻이 가장 가까운 표현을 골라요.',opposite:x.contrast?'이 단어와 문맥상 대조되는 표현을 골라요.':'반대되는 뜻을 골라요.',spelling:'빈칸에 들어갈 영어 단어를 써요.',audio:'발음을 듣고 영어 단어를 써요.'}[m];
 const prompt=speech?'':m==='english'?x.en.replace(/\((n|v|adj|adv)\.\)\s*/g,'').replace(new RegExp('\\b'+w.word+'\\b','ig'),'_____'):m==='context'||m==='spelling'?blank:w.word;
 const relationOf=y=>{const z=LEXICON[y.word];return isOpp?(oppositeFix[y.word]||cleanRelated(z.opp)):(synonymFix[y.word]||cleanRelated(z.syn))};
 const nameOf=y=>relation?relationOf(y):m==='meaning'?LEXICON[y.word].ko:y.word;
 const answer=type?w.word:nameOf(w);
 const candidates=shuffle(byUnit(w.unit).filter(y=>y.id!==w.id));
 const list=[answer],other=relation?`${x.syn} ${x.opp}`.toLowerCase():'';
 for(const y of candidates){
  let val=nameOf(y);
  if(list.includes(val)||relation&&(other.includes(val.toLowerCase())||val===w.word))continue;
  list.push(val);if(list.length===5)break
 }
 const hint={treasure:'treasure a memory',value:'value a friend’s advice',punctuate:'punctuate a point with a gesture',representative:'a representative sample',aim:'a clear aim in life',bargain:'a bargain at this price',journey:'journey across a desert',harsh:'harsh words',force:'the force of a wave',lame:'a lame excuse',stunt:'stunt a plant’s growth',grave:'a grave problem',arch:'an arch enemy',defeat:'a painful defeat',prompt:'a prompt reply',suspend:'suspend a game',faint:'a faint sound',mild:'mild weather',stout:'a stout rope',solid:'a solid block',rare:'a rare bird',modest:'a modest winner',vibrant:'a vibrant color',patient:'a patient teacher',common:'a common sight'}[w.word];
 const focus=relation&&(isOpp||!['lame','arch','defeat','aim','journey','treasure','value','punctuate','representative'].includes(w.word))?hint:'';
 return {answer,options:shuffle(list),prompt,title,hint:focus||'',type,speech}
}
function readingQuestion(item){
 const read=READINGS[item.n-1],q=read.qs[item.i];return {title:(read.source?'UES 학습지 ':'복습 지문 ')+(item.i+1)+'번 · 가장 알맞은 답을 골라요.',prompt:q[1],answer:q[2][q[3]],options:read.source?q[2]:shuffle(q[2]),ref:q[5]||'',why:q[4],line:q[0]}
}
function getQuestion(s){
 if(s.question)return s.question;
 const item=s.items[s.i];s.question=s.type==='reading'?readingQuestion(item):wordQuestion(item);storeSession();return s.question
}
function sessionView(){
 const s=session;if(!s||!s.items.length||(current==='cards')!==(s.type==='card'))return emptyBox('진행 중인 연습이 없어요.','퀴즈 선택하기','practice');
 if(s.type==='card')return cardsView(s);
 if(s.finished)return resultsView(s);
 const it=s.items[s.i],read=s.type==='reading',q=getQuestion(s),f=s.feedback,w=read?null:WORDS[it.id],d=read?null:LEXICON[w.word];
 const prompt=q.speech?`<div class="row audio-btn">${B('발음 듣기','say:'+w.id,'green','sound')}${B('천천히 듣기','slow:'+w.id,'outline','headphones')}</div>`:`<h2 class="qtitle ${read||q.prompt.length>25?'long':''}" lang="en">${esc(q.prompt)}</h2>`;
 const answerBlock=q.type?`<form id="spellform"><div class="row"><label for="spell">영어 단어</label>${q.speech?B('뜻 힌트','hint','low small'):''}</div><div id="hint">${q.speech?'':esc(d.ko)}</div><div class="row spellrow"><input id="spell" type="text" inputmode="text" lang="en" placeholder="Type your answer" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="60" value="${esc(f?.answer||'')}" ${f?'disabled':''} required><button class="green" type="submit" ${f?'disabled':''}>정답 확인</button></div></form>`:`<div class="choices">${q.options.map((o,i)=>{
  const right=f&&o===q.answer,bad=f&&!f.ok&&f.answer===o;return `<button class="option ${right?'good':bad?'bad':''}" type="button" data-do="answer:${i}" ${f?'disabled':''}><span>${'ABCDE'[i]}</span><span>${esc(o)}</span>${right||bad?icon(right?'check':'close',18):''}</button>`
 }).join('')}</div>`;
 const explain=read?`<p>${q.why}</p><div class="sourceNote">근거 · 복습 지문 ${q.line}번${q.ref?' &nbsp; | &nbsp; 교재 '+q.ref:''}</div><p class="evquote" lang="en">${READINGS[it.n-1].lines[q.line-1][0]}</p>`:
 `<div class="row"><b>${w.word}</b>${I('sound','say:'+w.id,'단어 듣기')}<span>${d.ko}</span></div><p>${d.en}</p><p lang="en">${example(w)}</p><small>${d.tr}</small>`+
 (['opposite','synonym'].includes(it.mode)?`<p>${it.mode==='synonym'?'유의어':d.contrast?'문맥상 대조':'반의어'} · ${w.word} / ${q.answer}</p>`:'')+(checked('wrong',it.id)?`<p class="sourceNote">다시 맞힌 횟수 ${Math.min(2,state.records[it.id]?.run||0)} / 2 · 두 번 연속 맞히면 오답 노트에서 빠져요.</p>`:'');
 const feedback=f?`<div class="feedback ${f.ok?'correct':'incorrect'}" id="feedback" role="status"><strong>${f.ok?'정답이에요.':`정답은 ${esc(q.answer)}${q.type?'입니다.':''}`}</strong>${explain}</div><div class="row end">${B(s.i+1===s.items.length?(s.retry.length&&!s.phase?'오답 한 번 더 풀기':'결과 보기'):'다음 문제','next','green')}</div>`:`<div class="row end">${B('잘 모르겠어요','skip','low small')}</div>`;
 const box=`<article class="panel inset question"><div class="question-label">${q.title}</div>${prompt}${q.hint?`<p class="clue">${esc(q.hint)}</p>`:''}${answerBlock}${feedback}</article>`;
 const withText=read?`<div class="reading-layout running"><div class="sticky-read">${passage(it.n,f?q.line:0,s.ko)}</div>${box}</div>`:box;
 return `<div class="${read?'run-reading':'narrow'}">${runHeader(s)}${withText}</div>`
}
function submitAnswer(choice,skipped=false){
 const s=session;if(!s||s.finished||s.feedback||s.type==='card')return;
 const q=getQuestion(s),item=s.items[s.i],w=item.id,ok=!skipped&&(q.type?choice.toLowerCase().trim()===q.answer:choice===q.answer);
 s.feedback={answer:skipped?'':choice,ok};const entry={...item,ok,answer:skipped?'모르겠어요':choice,correct:q.answer,phase:s.phase};s.answers.push(entry);
 if(s.type==='vocab'){
  const rec=state.records[w]??={right:0,miss:0,run:0};
  if(ok){rec.right++;rec.run++;if(rec.run>=2){add(state.known,w);change(state.wrong,w,false)}}
  else{rec.run=0;rec.miss++;change(state.known,w,false);add(state.wrong,w);if(!s.phase)s.retry.push({...item,mode:item.mode==='audio'?'spelling':item.mode==='spelling'?'context':item.mode==='meaning'?'english':'meaning'})}
  seen(w);
 }else{
  const k=item.n+'-'+item.i;change(state.readingWrong,k,!ok);activity()
 }
 if(s.i+1===s.items.length&&!s.phase){
  const fresh=s.answers.filter(x=>!x.phase);
  state.history.unshift({title:s.title,kind:s.type,date:new Date().toLocaleString('ko-KR',{dateStyle:'short',timeStyle:'short'}),total:fresh.length,score:fresh.filter(x=>x.ok).length,missed:fresh.filter(x=>!x.ok&&isId(x.id)).map(x=>x.id)});
  if(s.type==='reading'&&!s.onlyWrong&&+s.scope>0&&fresh.length===READINGS[+s.scope-1].qs.length)state.marks[s.scope+'-read']=true;
  state.history=state.history.slice(0,300);save()
 }
 storeSession();appMain.innerHTML=sessionView();
 const fb=$('#feedback');if(fb&&(fb.getBoundingClientRect().bottom>window.innerHeight-80||fb.getBoundingClientRect().top<0))fb.scrollIntoView({block:'center',behavior:'instant'});
}
function nextQuestion(){
 const s=session;if(!s?.feedback||s.finished)return;s.i++;s.question=null;s.feedback=null;
 if(s.i>=s.items.length){
  if(s.retry.length&&!s.phase){s.phase=1;s.items=shuffle(s.retry);s.i=0;toast('처음 틀린 단어를 다른 유형으로 다시 풀어요.')}
  else s.finished=true
 }
 storeSession();appMain.innerHTML=sessionView();window.scrollTo(0,0);
 if(!s.finished){if(s.type==='reading'&&window.innerWidth<850)$('.question').scrollIntoView({block:'start'});else appMain.focus({preventScroll:true})}
}
function resultsView(s){
 const list=s.answers.filter(item=>!item.phase),score=list.filter(a=>a.ok).length,read=s.type==='reading',retry=s.answers.filter(a=>a.phase&&a.ok).length;
 return `<div class="narrow"><div class="panel centered result"><span class="tag">${esc(s.title)}</span><h1>퀴즈를 마쳤어요.</h1>${ring(score,list.length)}<h2>${list.length}문제 중 ${score}문제 정답</h2><p>${s.retry.length?`처음 틀린 단어 ${s.retry.length}개 중 ${retry}개를 다시 맞혔어요. `:''}${read?'서술형은 독해 리뷰에서 예시 답안과 비교할 수 있어요.':'단어 오답은 두 번 연속 맞히면 복습을 마쳐요.'}</p><div class="row center">${B('학습으로 돌아가기','leave','green')}${read&&+s.scope>0?A('정답과 해설','unit/'+s.scope+'/answers','button outline'):''}${A('오답 노트',read?'notebook/reading':'notebook','button outline')}${A('학습 기록','progress','button low')}</div></div>
 <div class="result-list"><h2>문제별 결과</h2>${list.map(x=>{
 const q=read?READINGS[x.n-1].qs[x.i]:null;
 return `<details class="panel"><summary><span class="result-mark ${x.ok?'success':'danger'}">${icon(x.ok?'check':'close',18)}${x.ok?'정답':'오답'}</span><b>${read?esc(q[1]):WORDS[x.id].word}</b>${icon('down')}</summary><div><p>내 답 · ${esc(x.answer)}</p><p>정답 · ${esc(x.correct)}</p>${read?`<p>${q[4]}</p><small>근거 · ${q[5]||'복습 지문 '+q[0]+'번'}</small>`:`<p>${LEXICON[WORDS[x.id].word].ko}</p><p>${example(WORDS[x.id])}</p><small>${LEXICON[WORDS[x.id].word].tr}</small>`}</div></details>`
 }).join('')}</div></div>`
}
function practiceAction(a,v,t,z,node){
 const s=session;
 switch(a){
 case 'flash':startCards(v);break;
 case 'card':cardMove(v);break;
 case 'cardStar':toggleCardStar();break;
 case 'test':startVocab(v,'mix',v==='wrong'?state.wrong.length:v==='selection'?filtered().length:10);break;
 case 'configStart':startVocab($('#scope').value,$('#mode').value,+$('#amount').value);break;
 case 'configFlash':startCards($('#scope').value);break;
 case 'focusAll': startVocab('focus','mix',50);break;
 case 'reading':startReading(+v,+v===0);break;
 case 'oneReading':startReading(0,true,v);break;
 case 'slow':speak(WORDS[+v].word,.65);break;
 case 'hint':$('#hint').textContent=LEXICON[WORDS[s.items[s.i].id].word].ko;break;
 case 'answer':submitAnswer(getQuestion(s).options[+v]);break;
 case 'skip':submitAnswer('',true);break;
 case 'next':nextQuestion();break;
 case 'leave':{const back=()=>{const from=s.from;restoreFilter=s.search||null;session=null;storeSession();go(from||'home')};if(!s.finished&&s.type!=='card'&&s.answers.length&&(s.i+1<s.items.length||!s.feedback)&&!s.phase)confirmBox('퀴즈를 나갈까요?','이미 푼 단어와 오답은 저장돼요. 끝까지 풀지 않은 퀴즈는 점수로 기록되지 않아요.','나가기',back);else back();break}
 case 'repeatCards':session={...s,items:shuffle(s.again),again:[],learned:[],i:0,finished:false,flipped:false};storeSession();render();break;
 case 'cardQuiz':begin({from:s.from,search:s.search,type:'vocab',title:'카드 복습 · 혼합 연습',scope:s.scope,items:shuffle(s.items).map((id,i)=>({id,mode:['meaning','english','context','synonym','opposite','spelling'][i%6]}))},'run');break
 }
}
function toggleCardStar(){const id=session.items[session.i];change(state.stars,id,!checked('stars',id));save();appMain.innerHTML=sessionView()}
