const unitTabs=[['words','단어 학습'],['flash','플래시카드'],['quiz','단원 퀴즈'],['study','Word Study'],['reading','독해 리뷰'],['writing','쓰기·첨삭']];
function unitPage(){
 const item=READINGS[unit-1],p=PAGES[unit-1],words=byUnit(unit);
 const content={
  words:()=>`<div class="spread tools"><h2>핵심 단어 <small>10개</small></h2><div class="row">${faceSelect()}${B('플래시카드','flash:'+unit,'outline small','cards')}${B('단원 퀴즈','test:'+unit,'green small','quiz')}${I('print','print','단어장 인쇄')}</div></div><div id="unitwords">${cardsHTML(words)}</div>`,
  flash:()=>`<div class="panel inset centered"><div class="shortcut-icon violet">${icon('cards',25)}</div><h2>단어를 먼저 보고 뜻을 떠올려요.</h2><p>카드를 뒤집으면 영영 풀이와 예문, 한국어 해석이 보여요. 더 연습할 단어는 마지막에 한 번 더 볼 수 있어요.</p>${B('10개 단어 시작','flash:'+unit,'green','cards')}</div>`,
  study:studyPanel,reading:readPanel,answers:answerSheet,writing:writePanel,quiz:()=>configPanel(String(unit),true)
 };
 return `<div class="spread crumbs">${A('단원별 학습','units','low','grid')}<select aria-label="다른 단원으로 이동" id="choose-unit">${opts(TITLES.map((t,i)=>[i+1,unitNo(i+1)+' · '+t]),unit)}</select></div>
 <div class="unitheader u${unit}"><div class="row"><div class="illus">${unitArt(unit)}</div><div><div class="tag">UNIT ${pad(unit)} <i></i> ${item.genre}</div><h1>${TITLES[unit-1]}</h1><span class="muted">교재 본문 pp. ${p}–${p+1}</span></div></div><div id="unit-meter">${knownCount(unit)} / 10개 암기${line(knownCount(unit),10)}</div></div>
 <nav class="tabs unit-tabs" aria-label="단원 활동">${unitTabs.map(([k,t])=>A(t,'unit/'+unit+'/'+k,(k===section||section==='answers'&&k==='reading')?'sel':'')).join('')}</nav>
 ${content[section]()}<div class="spread unit-footer"><span>${unit>1?A('이전 단원 · '+pad(unit-1),'unit/'+(unit-1)+'/'+section,'button outline'):''}</span>${unit<18?A('다음 단원 · '+pad(unit+1),'unit/'+(unit+1)+'/'+section,'button outline'):A('단원 전체 보기','units','button outline')}</div>`
}
function skillActivity(i,item,q,yes,no,why){
 return `<article class="skill" id="skill-${i}"><h3>${item}</h3><div class="skill-q">${q}</div><div class="row">${shuffle([yes,no]).map(t=>B(esc(t),'skill:'+i+':'+(t===yes?'right':'wrong'),'outline')).join('')}</div><div class="skill-feedback" role="status" data-why="${esc(why)}">${state.marks[unit+'-skill-'+i]?'<span class="success">지난 학습에서 맞힌 문제</span>':''}</div></article>`
}
function studyPanel(){const base=STUDY[unit-1],s=SKILLS[unit-1],detail=ENRICH[unit-1];
 return `<div class="study-block stack">
 <section class="panel inset"><div class="tag">WORD STUDY</div><h2>${base[0]}</h2><p>${base[1]}</p>${skillActivity(0,'개념 확인',base[2],base[3],base[4],base[1])}
 <p lang="en" class="quote">${s[1]}</p>${skillActivity(1,s[0],s[2],s[3],s[4],s[5])}</section>
 <section class="panel inset"><div class="tag">WORD CONNECTIONS</div><h2>${s[6]}</h2><p>${s[7]}</p>${skillActivity(2,'연결해서 풀기',s[8],s[9],s[10],s[7])}</section>
 <section class="panel inset"><div class="tag">SHADES OF MEANING</div><h2>${detail[0]}</h2><p class="quote" lang="en">${detail[1]}</p><p>${detail[2]}</p>${noteField(unit+'-shade','둘 중 하나를 골라 새 문장을 써 보세요.','Write your own sentence.',3)}</section>
 <div class="spread"><span id="skillstate">${skillState()}</span>${btnLink('독해 리뷰 열기','unit/'+unit+'/reading','book')}</div></div>`}
function skillState(){return '개념 확인 '+[0,1,2].filter(i=>state.marks[unit+'-skill-'+i]).length+' / 3 완료'}
function noteField(key,labelText,hint='',rows=4){
 return `<div class="note-field"><label for="${key}">${labelText}</label><textarea id="${key}" data-note="${key}" rows="${rows}" ${/-short-|-shade/.test(key)?'lang="en" spellcheck="false"':''} placeholder="${esc(hint)}">${esc(state.notes[key])}</textarea>${/-short-|-shade/.test(key)?'<div class="row end">'+B('영어 첨삭 받기','proof:'+key,'outline small','write')+'</div>':''}</div>`
}
function passage(n,index=0,showKo=false,withControls=true){
 const read=READINGS[n-1];
 return `<article class="passage panel inset" data-unit="${n}"><div class="spread"><span class="tag">UES READING · UNIT ${pad(n)}</span>${withControls?B('전체 듣기','listen:'+n,'small low','sound'):''}</div><h2 lang="en">${read.title}</h2>
 <div class="spread readtools"><span>단원 주제로 새로 쓴 복습 지문</span>${B(showKo?'해석 숨기기':'해석 보기','trans','outline tinybutton','','aria-pressed="'+showKo+'"')}</div>
 <div class="readlines ${showKo?'bilingual':''}">${read.lines.map(([t,k],i)=>`<div class="sentence ${i+1===index?'evidence':''}"><button class="sentence-n" type="button" title="${i+1}번 문장 듣기" aria-label="${i+1}번 문장 듣기" data-do="hear:${n}:${i}">${i+1}</button><div><p lang="en">${t.replace(new RegExp('\\b('+byUnit(n).map(x=>x.word).join('|')+')\\b','ig'),match=>`<b>${match}</b>`)}</p><p class="translation" lang="ko">${k}</p></div></div>`).join('')}</div>
 <div class="help-line">${icon('sound',17)}문장 번호를 누르면 그 부분만 들을 수 있어요.</div></article>`
}
function readPanel(){const read=READINGS[unit-1],c=read.qs.length;
 return `<div class="reading-layout">${passage(unit)}
 <div class="stack"><section class="panel inset"><span class="tag">${read.source?'UES 학습지 복습':'UES 지문 이해'}</span><h2>읽고 근거 찾기</h2><p>${read.source?'수업용 독해 학습지의 문항과 정답을 바탕으로 구성했어요. 답을 고른 뒤 교재에서 확인할 위치도 살펴보세요.':'지문에서 답을 뒷받침하는 부분을 찾아보세요. 답을 고르면 근거 문장과 한국어 해설을 확인할 수 있어요.'}</p>
 <div class="row">${badge('객관식 '+c+'문항')}${badge('서술형 '+read.writes.length+'문항')}</div><div class="row read-start">${B('독해 문제 풀기','reading:'+unit,'green','quiz')}${A('정답과 해설','unit/'+unit+'/answers','button outline')}${state.marks[unit+'-read']?badge('풀이 완료'):''}</div></section>
 <div class="panel inset"><div class="spread"><h2>서술형 연습</h2>${I('print','print','독해 노트 인쇄')}</div>
 ${read.writes.map(([q,a],i)=>`<div class="short-answer">${noteField(unit+'-short-'+i,(c+1+i)+'. '+q,'Use details from the passage.')}<details class="model"><summary>예시 답안과 비교하기 ${icon('down',17)}</summary><p lang="en">${a}</p><small>같은 뜻을 다른 표현으로 써도 좋아요. 내 의견과 근거가 연결되는지 확인하세요.</small></details></div>`).join('')}</div>
 <details class="panel inset oldnotes" ${['main','evidence','vocab','summary'].some(k=>state.notes[unit+'-'+k])?'open':''}><summary>나의 교재 복습 노트 ${icon('down',18)}</summary>${['이 글의 중심 내용은 무엇인가요?','중심 내용을 뒷받침하는 두 가지 근거는 무엇인가요?','새로 배운 단어가 쓰인 문장과 그 뜻을 적어 보세요.','책을 읽고 자신의 말로 요약해 보세요.'].map((txt,i)=>noteField(unit+'-'+['main','evidence','vocab','summary'][i],txt,'교재에서 찾은 내용을 적어 보세요.',3)).join('')}</details><small class="muted" id="autosave">입력한 답은 이 브라우저에 자동 저장돼요.</small></div></div>`}
function readKeyToItem(key){const [n,i]=key.split('-').map(Number);return {n,i}}
function readingNotebook(){return !state.readingWrong.length?emptyBox('다시 풀 독해 문제가 없어요.','단원 선택하기','units'):`<div class="spread tools"><b>${state.readingWrong.length}문항</b>${B('독해 오답 풀기','reading:0','green','quiz')}</div><div class="stack">${state.readingWrong.map(k=>{const {n,i}=readKeyToItem(k);return `<section class="panel inset"><span class="tag">${unitNo(n)} · ${TITLES[n-1]}</span><h3>${READINGS[n-1].qs[i][1]}</h3><div class="row">${B('이 문제만 풀기','oneReading:'+k,'outline small')}${A('지문 다시 읽기','unit/'+n+'/reading','button low')}</div></section>`}).join('')}</div>`}
function writePanel(){
 const item=READINGS[unit-1],text=state.notes[unit+'-writing']||'';
 return `<div class="columns writing"><section class="panel inset"><div class="tag">SPEAKING &amp; WRITING</div><h2>내 단어로 이야기하기</h2><p>핵심 단어 3개 이상을 골라 소리 내어 말해 보고, 영어로 짧은 글을 써 보세요.</p><div class="wordtokens">${byUnit(unit).map(w=>B(w.word,'say:'+w.id,'token','','data-w="'+w.word+'"')).join('')}</div><div class="note-field"><div class="spread"><label for="writing">My writing</label><small id="wordtot"></small></div><textarea id="writing" lang="en" spellcheck="false" data-note="${unit}-writing" rows="9" placeholder="I noticed …&#10;One detail that stood out was …&#10;This made me think …">${esc(text)}</textarea></div><div class="spread"><span class="muted" id="autosave">이 브라우저에 자동 저장</span><div class="row">${B('첨삭 받기','proof:'+unit+'-writing','green small','write')}${B('내 글 듣기','listen-write','small outline','sound')}${I('print','print','내 글 인쇄')}</div></div></section>
 <div class="stack"><section class="panel inset"><div class="tag">SPEAKING PROMPT</div><h2>말로 먼저 설명해 봐요</h2><p lang="en">${item.writes[0][0]}</p>${B('질문 듣기','prompt','small outline','sound')}<details class="model"><summary>표현 힌트 ${icon('down',16)}</summary><p>I think … because …</p><p>For example, the passage says …</p><p>This detail shows that …</p></details></section><section class="panel inset"><h2>다 쓴 뒤 확인해요</h2>${['단어가 문맥에 잘 어울리나요?','누가 무엇을 했는지 분명한가요?','철자와 대문자, 문장부호를 확인했나요?'].map((t,i)=>`<label class="checkrow"><input type="checkbox" data-mark="${unit}-write-${i}" ${state.marks[unit+'-write-'+i]?'checked':''}>${t}</label>`).join('')}<p class="muted smalltext">초록색으로 표시된 단어는 기본형 그대로 쓴 단어예요. 활용형은 직접 확인해 주세요.</p></section></div></div>`
}
function writingStatus(){const text=$('#writing')?.value;if(text===undefined)return;const words=text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[];let count=0;$$('[data-w]').forEach(b=>{const yes=words.includes(b.dataset.w);b.classList.toggle('used',yes);if(yes)count++});$('#wordtot').textContent=`전체 ${words.length}단어 · 핵심 단어 ${count} / 10`}
function lessonAction(a,v,t,z,node){
 switch(a){
  case 'skill':{
   const box=$('#skill-'+v),out=box.querySelector('.skill-feedback');const ok=t==='right';
   box.querySelectorAll('button').forEach(b=>{b.classList.remove('bad','good');b.disabled=ok});node.classList.add(ok?'good':'bad');
   if(ok){state.marks[unit+'-skill-'+v]=true;state.marks[unit+'-skill']=[0,1,2].every(i=>state.marks[unit+'-skill-'+i]);activity();$('#skillstate').textContent=skillState()}
   out.textContent=(ok?'정답이에요. ':'다시 생각해 보세요. ')+out.dataset.why;break
  }
  case 'listen':speak(READINGS[+v-1].lines.map(x=>x[0]).join(' '));break;
  case 'hear':speak(READINGS[+v-1].lines[+t][0]);break;
  case 'trans':{const on=node.closest('.passage').querySelector('.readlines').classList.toggle('bilingual');node.textContent=on?'해석 숨기기':'해석 보기';node.setAttribute('aria-pressed',String(on));if(current==='run'&&session){session.ko=on;storeSession()}break}
  case 'prompt':speak(READINGS[unit-1].writes[0][0]);break;
  case 'listen-write':{const t=state.notes[unit+'-writing']?.trim();if(t)speak(t);else toast('영어로 글을 먼저 써 보세요.');break}
  default:return false;
 }
 return true
}


function answerSheet(){
 const r=READINGS[unit-1],key=r.source;
 return `<div class="answer-sheet stack">
 <section class="panel inset">
 <div class="spread"><span class="tag">UNIT ${pad(unit)} · UES READING</span>${B('해설 인쇄','print','low','print')}</div>
 <h2>독해 정답과 해설</h2><p class="muted">${key?'기존 UES 수업용 학습지 순서로 정답과 교재 근거를 정리했어요.':'UES 복습 지문의 정답이에요. 연습할 때마다 보기 순서가 바뀌니 정답의 내용을 확인하세요.'} 출판사 공식 답지는 포함하지 않았어요.</p>
 ${key?`<div class="answer-strip">${r.qs.map((q,i)=>`<div><small>${i+1}번</small><b>${'ABCDE'[q[3]]}</b></div>`).join('')}</div>`:''}
 <div class="row read-start">${A('지문 다시 읽기','unit/'+unit+'/reading','button outline','book')}${B('독해 문제 풀기','reading:'+unit,'green','quiz')}</div></section>
 <section class="panel inset"><h2>객관식 ${r.qs.length}문항</h2>${r.qs.map(([line,prompt,options,index,why,where],i)=>{
 const [en,ko]=r.lines[line-1];
 return `<article class="solution"><h3 lang="en">${i+1}. ${esc(prompt)}</h3><div class="ans" lang="en">${key?`<b>${'ABCDE'[index]}</b>`:icon('check',20)}<strong>${esc(options[index])}</strong></div><p>${esc(why)}</p>
 <div class="reftext">근거 · 복습 지문 ${line}번${where?' &nbsp; | &nbsp; 교재 '+esc(where):''}</div>
 <div class="evidence-sample"><p lang="en">${esc(en)}</p><small>${esc(ko)}</small></div></article>`
 }).join('')}</section>
 <section class="panel inset"><h2>서술형 예시 답안</h2>${r.writes.map(([q,a],i)=>`<article class="solution"><h3 lang="en">${i+1+r.qs.length}. ${esc(q)}</h3><p class="model-answer" lang="en">${esc(a)}</p></article>`).join('')}
 <div class="row read-start">${A('내 답안과 비교하기','unit/'+unit+'/reading','button outline','book')}</div></section></div>`
}
