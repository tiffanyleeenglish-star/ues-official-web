'use strict';
const Writing=(()=>{

 const W=EnglishReview,exampleText='yesterday i go to the park with my freind. We was very happy. I saw a elephant';
 let model,report,requestKey='',ticket=0,worker,busy=null;
 const ck=(title,cmd,cls='outline small',sym='')=>B(title,'writer:'+cmd,cls,sym);
 const value=k=>state.notes[k]||'';
 const genres=[['free','자유 글쓰기'],['experience','나의 경험'],['opinion','의견과 이유'],['story','이야기'],['short','독해 서술형']];
 const guidance={
  free:['먼저 한 문장으로 생각을 써 보세요.','어디에서 무슨 일이 있었나요?','느낀 점이나 이유를 한 문장 더 써 보세요.'],
  experience:['언제, 어디에 있었나요?','가장 기억에 남는 순간을 골라 보세요.','그때 어떤 기분이었나요?'],
  opinion:['내 생각을 먼저 말해 보세요.','because 뒤에 이유를 써 보세요.','생각을 뒷받침하는 예가 있나요?'],
  story:['누가 어떤 일을 겪었나요?','처음과 달라진 점은 무엇인가요?','마지막에 어떻게 해결했나요?'],
  short:['질문이 무엇을 묻는지 확인하세요.','먼저 답을 한 문장으로 써 보세요.','글에서 근거를 찾아 내 말로 덧붙이세요.']
 };
 const count=t=>(t.match(/[a-z]+(?:['’][a-z]+)*/ig)||[]);
 const title=()=>model.n?unitNo(model.n)+' · '+TITLES[model.n-1]:'자유 글쓰기';
 const kind=()=>model.short?'short':genres.find(([k])=>k===value(model.genre))?.[0]||'free';
 function leave(){ticket++;pending=null;model=null;report=null;busy=null}
 function open(k){requestKey=value(k).trim()?k:'';go('writing/'+k)}
 function route(arg){
  const match=/^([1-9]|1[0-8])-(writing|shade|short-([01]))$/.exec(arg||'');
  const n=match?+match[1]:0,short=match?.[3]!==undefined,shade=match?.[2]==='shade';
  if(short&&!READINGS[n-1].writes[+match[3]])return route('');
  const key=n?arg:'free-writing';
  const prompt=short?READINGS[n-1].writes[+match[3]][0]:shade?ENRICH[n-1][0]+' 중 하나를 골라 새 문장을 써 보세요.':n?'단원 단어 3개 이상을 사용해 영어로 짧은 글을 써 보세요.':'';
  return {key,n,short,shade,prompt,revision:key+'-rewrite',memo:key+'-feedback',genre:key+'-genre',back:n?'unit/'+n+'/'+(short?'reading':shade?'study':'writing'):'home'}
 }
 function menu(){
  const {n,key}=model;
  const list=[['free-writing','자유 글쓰기'],...range(1,18).map(u=>[u+'-writing',unitNo(u)+' · 단원 글쓰기'+(value(u+'-writing').trim()?' ✓':'')])];
  if(n)list.splice(n+1,0,[n+'-shade',unitNo(n)+' · Word Study'],...READINGS[n-1].writes.map((_,i)=>[n+'-short-'+i,unitNo(n)+' · 서술형 '+(i+1)]));
  return `<div class="spread desk-nav">${A((n?'단원으로 돌아가기':'학습 홈'),model.back,'low',n?'book':'home')}<select id="essay-unit" aria-label="글 선택">${n?opts(list,key):'<option disabled selected>단원별 쓰기로 이동</option>'+opts(list.slice(1),'')}</select></div>`
 }
 function guide(){
  return `<div class="tag">WRITING GUIDE</div><h2>${model.short?'답을 쓰기 전에':'생각을 펼쳐 봐요'}</h2><ol>${guidance[kind()].map(t=>`<li>${t}</li>`).join('')}</ol><div class="paper-note">${icon('write',22)}<div>바로 검사는 이 기기에서 해요. ChatGPT 첨삭은 선생님과 함께 해 보세요. 이름과 연락처는 빼고 써 주세요.</div></div>${model.n?'':ck('예문으로 연습하기','example','outline small')}`
 }
 function page(arg){
  model=route(arg);
  const {n,key,short,revision,memo,prompt}=model;
  return `<div class="writing-desk">${menu()}${fullpage('라이팅 첨삭','문법과 어순을 바로 검사하거나 선생님과 ChatGPT로 글 전체의 흐름을 살펴보세요.','UES WRITING STUDIO')}
   ${n?`<section class="panel inset essay-topic"><div class="tag">${esc(title())}</div><h2 ${short?'lang="en"':''}>${esc(prompt)}</h2><div class="wordtokens">${byUnit(n).map(w=>B(esc(w.word),'say:'+w.id,'token','','data-head="'+esc(w.word)+'"')).join('')}</div></section>`:''}
   <div class="essay-grid">
    <section class="panel inset compose"><div class="spread"><h2><label for="essay-original">처음 쓴 글</label></h2>${short?badge('독해 서술형'):`<select aria-label="글의 종류" id="essay-genre">${opts(genres,kind())}</select>`}</div>
     <div class="note-field"><textarea lang="en" spellcheck="false" rows="7" id="essay-original" data-note="${key}" placeholder="여기에 영어로 글을 쓰거나 붙여 넣으세요.">${esc(value(key))}</textarea>
     <div class="spread"><small id="essay-count"></small><small id="autosave">${memoryOnly||restoreError?'저장할 수 없음':'이 브라우저에 자동 저장'}</small></div></div>
     <div class="spread"><div class="row">${ck('바로 검사','check','green','write')}${ck('ChatGPT 첨삭','mentor','outline mentor-trigger')}${ck('내 글 듣기','listen','low','sound')}</div>${n?'':ck('새 글','new','low')}</div>
     <div id="mentor-stored-first" class="stored-mentor" hidden></div>
    </section><aside id="essay-guide" class="panel inset guide-card">${guide()}</aside>
   </div>
   <section id="mentor-panel" class="panel inset" aria-labelledby="mentor-heading" hidden></section>
   <div id="writing-response" aria-live="polite"></div>
   <section id="rewrite-section" class="panel inset" ${value(revision)?'':'hidden'}><div class="tag">REWRITE</div><div class="spread"><h2><label for="essay-draft">다시 쓴 글</label></h2><small id="draft-count"></small></div>
    <div class="note-field"><textarea id="essay-draft" rows="6" lang="en" spellcheck="false" placeholder="처음 쓴 글은 그대로 남아요. 여기에서 다시 써 보세요." data-note="${revision}">${esc(value(revision))}</textarea></div>
    <div class="row">${ck('다시 검사','recheck','green small','write')}${ck('ChatGPT 첨삭','mentorDraft','outline small mentor-trigger')}${ck('다시 쓴 글 듣기','listenDraft','outline small','sound')}${ck('복사','copyDraft')}</div><div id="mentor-stored-draft" class="stored-mentor" hidden></div>
   </section>
   <details class="panel inset writer-memo"${value(memo)?' open':''}><summary>선생님 피드백 메모 ${icon('down',17)}</summary><div class="note-field"><label for="writing-memo">잘한 점과 다음에 연습할 부분</label><textarea id="writing-memo" rows="4" data-note="${memo}" placeholder="선생님과 함께 읽고 메모를 남겨 보세요.">${esc(value(memo))}</textarea><small>이 기기에만 저장되며 첨삭지에 함께 인쇄됩니다.</small></div></details>
   <div class="spread essay-end"><small>수정안을 원문과 비교해 보세요. 서술형의 정답 여부는 선생님과 확인해요.</small>${ck('첨삭지 인쇄','print','outline small','print')}</div>
  </div>`
 }
 const original=()=>$('#essay-original'),draft=()=>$('#essay-draft'),output=()=>$('#writing-response');

 // A review is tied to one of the two editors. Never attach an answer to changed text.
 let pending=null;
 const slot=rev=>rev?model.revision:model.key;
 const form=rev=>rev?draft():original();
 const context=rev=>Mentor.prepare(model,rev,form(rev).value,genres.find(([id])=>id===kind())[1]);
 const cached=rev=>state.notes[slot(rev)+'-mentor']?Mentor.read(context(rev)):null;
 function savedLinks(){
  for(const rev of [false,true]){
   const el=$(rev?'#mentor-stored-draft':'#mentor-stored-first');
   const on=!!cached(rev);
   el.hidden=!on;
   el.innerHTML=on?ck('가져온 첨삭 다시 보기',rev?'storedDraft':'stored','low'):''
  }
 }
 function hideMentor(){
  pending=null;
  const panel=$('#mentor-panel');
  if(panel){panel.hidden=true;panel.innerHTML=''}
 }
 function startMentor(rev){
  const field=form(rev),c=context(rev);
  if(!/[A-Za-z]/.test(c.text)||!c.lines.length){field.focus();toast('첨삭할 영어 문장을 먼저 써 주세요.');return}
  if(c.text.length>14000){field.focus();toast('긴 글은 14,000자 이내로 나눠 주세요.');return}
  const panel=$('#mentor-panel');
  if(pending?.id===c.id&&!panel.hidden){view(panel);return}
  pending=c;
  panel.hidden=false;
  panel.innerHTML=`
   <div class="spread"><div class="tag">선생님용 · ${c.revision?'다시 쓴 글':'처음 쓴 글'}</div>${ck('닫기','closeMentor','low')}</div>
   <h2 tabindex="-1" id="mentor-heading">ChatGPT로 문맥 첨삭</h2>
   <p class="mentor-intro">선생님이 직접 요청문을 복사해 ChatGPT에 붙여 넣어 주세요. 글은 자동으로 전송되지 않아요.</p>
   <div class="mentor-steps">
    <section>
     <h3><span>1</span> 요청문 복사하기</h3>
     <p>이름, 학교, 연락처가 있으면 먼저 ${ck('원문 수정','editSource','low')}에서 지워 주세요.</p>
     <div class="mentor-preview" lang="en">${esc(c.text)}</div>
     <div class="note-field"><label for="mentor-intent">아이가 말하려던 뜻 <small>선택</small></label>
     <input id="mentor-intent" type="text" maxlength="300" placeholder="예) 어제 바닷가에 갔던 이야기예요." autocomplete="off"></div>
     <details id="mentor-more"><summary>요청문 전체 보기 ${icon('down',16)}</summary>
     <textarea id="mentor-request" rows="7" readonly aria-label="ChatGPT에 붙여 넣을 요청문"></textarea></details>
     <div id="mentor-tools" class="row">${ck('요청문 복사','copyRequest','green small')}<a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" class="button small outline">ChatGPT 열기</a></div>
     <p id="mentor-help" role="status"></p>
    </section>
    <section>
     <h3><span>2</span> 답변 가져오기</h3>
     <p>ChatGPT 답변에서 <b>${c.id}</b>로 시작하는 블록을 복사해 아래에 붙여 넣으세요.</p>
     <textarea id="mentor-answer" spellcheck="false" rows="6" maxlength="90000" autocomplete="off" aria-label="ChatGPT 첨삭 답변" placeholder="답변 전체를 붙여 넣어도 괜찮아요."></textarea>
     <div class="row">${ck('첨삭 결과 보기','importReview','green small')}<small>원문은 그대로 남아요.</small></div>
     <p id="mentor-error" role="alert"></p>
     <details class="mentor-help"><summary>답변에 블록이 없나요? ${icon('down',16)}</summary>
     <p>같은 ChatGPT 대화에 아래 문장을 보내 보세요.</p><p class="mentor-retry">처음 요청한 형식대로 ${c.id}로 시작해서 정답 줄로 끝나는 첨삭 블록만 다시 써 주세요. 각 줄의 칸을 | 로 나눠 주세요.</p>
     ${ck('다시 요청할 문장 복사','retryRequest','low')}</details>
    </section>
   </div>`;
  updateRequest();view(panel);$('#mentor-heading').focus({preventScroll:true})
 }
 function updateRequest(){
  if(!pending)return;
  const hint=$('#mentor-intent').value;
  const contact=Mentor.hasContact(pending.text+'\n'+hint);
  $('#mentor-request').value=contact?'':Mentor.request(pending,hint);
  $('#mentor-more').hidden=contact;
  $('[data-do="writer:copyRequest"]').disabled=contact;
  $('#mentor-help').textContent=contact?'연락처나 인터넷 주소로 보이는 부분을 지운 뒤 복사해 주세요.':''
 }
 async function copyRequest(){
  if(!pending||context(pending.revision).id!==pending.id)return;
  const field=$('#mentor-request'),btn=$('#mentor-help');
  if(!field.value)return;
  const copied=await copy(field.value,'요청문을 복사했어요.');
  if(!field.isConnected)return;
  btn.textContent=copied?'ChatGPT를 열고 대화창에 붙여 넣어 보내세요.':'요청문을 길게 눌러 전체를 선택하고 복사해 주세요.';
  if(!copied){$('#mentor-more').open=true;field.focus();field.select()}
 }
 function showReview(next,scroll=true){
  if(!next)return;
  ++ticket;busy=null;lock(false);hideMentor();report=next;draw();
  if(scroll)view(output())
 }
 function importReview(){
  if(!pending)return;
  const c=context(pending.revision),answer=$('#mentor-answer');
  let next;
  try{next=Mentor.decode(answer.value,c)}
  catch(err){
   $('#mentor-error').textContent=err.message;
   answer.setAttribute('aria-invalid','true');answer.focus();return
  }
  const apply=()=>{
   if(!answer.isConnected||context(c.revision).id!==c.id)return;
   Mentor.remember(c.key,next);savedLinks();showReview(next);
   if(!memoryOnly&&!restoreError)toast('가져온 첨삭을 이 브라우저에 저장했어요.')
  };
  if(cached(c.revision))confirmBox('이 글의 첨삭을 바꿀까요?','기존에 가져온 첨삭과 선택한 항목이 새 결과로 바뀝니다. 원문과 선생님 메모는 그대로 남아요.','새 결과로 바꾸기',apply);
  else apply()
 }
 function forgetReview(){
  if(!report?.meta)return;
  const ref=report;
  confirmBox('가져온 첨삭을 지울까요?','이 글의 첨삭 결과만 지워요. 처음 쓴 글과 다시 쓴 글, 선생님 메모는 그대로 남아요.','첨삭만 지우기',()=>{
   if(report!==ref)return;
   delete state.notes[slot(ref.revision)+'-mentor'];save();report=null;output().innerHTML='';savedLinks();view(form(ref.revision))
  })
 }
 function advice(print=false){
  return report.meta?Mentor.summary(report.meta,print):coach(report.text)
 }
 function keepChoices(){
  if(report?.meta)Mentor.remember(slot(report.revision),report)
 }

 function stats(text){
  const words=count(text),heads=model.n?byUnit(model.n).filter(w=>words.some(t=>t.toLowerCase()===w.word.toLowerCase())):[];
  return {words,heads,summary:`${words.length}단어 · ${W.segment(text).length}문장${model.n?' · 핵심 단어 '+heads.length+' / 10':''}`}
 }
 function updateCounts(){
  const {summary,heads}=stats(original().value);
  $('#essay-count').textContent=summary;$('#draft-count').textContent=stats(draft().value).summary;
  $$('[data-head]').forEach(el=>el.classList.toggle('used',heads.some(w=>w.word===el.dataset.head)));
  const ex=$('[data-do="writer:example"]');if(ex)ex.hidden=!!original().value.trim()
 }
 function enter(){
  updateCounts();savedLinks();const run=requestKey===model.key;requestKey='';
  const next=cached(false)||(!run&&cached(true));
  if(next)showReview(next,run);else if(run)analyze(false)
 }
 function typing(el){
  if(el.id==='mentor-intent'){updateRequest();return}
  if(el.id==='mentor-answer'){el.removeAttribute('aria-invalid');$('#mentor-error').textContent='';return}
  if(![original(),draft()].includes(el))return;
  if(pending&&pending.revision===(el===draft()))hideMentor();
  updateCounts();savedLinks();
  if((report||busy)&&(report||busy).revision===(el===draft())){
   ticket++;report=null;busy=null;output().innerHTML='<p class="recheck-note">글이 바뀌었어요. 첨삭을 다시 받으면 새로운 제안을 확인할 수 있어요.</p>';lock(false)
  }
 }
 function choose(el){
  if(el.id==='essay-unit'){go(el.value==='free-writing'?'writing':'writing/'+el.value);return}
  if(el.id==='essay-genre'){
   state.notes[model.genre]=el.value;save();$('#essay-guide').innerHTML=guide();updateCounts();
   if(pending){pending=context(pending.revision);updateRequest()}
   if(report)$('#coach').innerHTML=advice();return
  }
  if(!report)return;
  if(el.dataset.use!==undefined){report.items[+el.dataset.use].enabled=el.checked;preview();keepChoices()}
  if(el.dataset.alt!==undefined){
   const i=+el.dataset.alt,p=report.items[i];
   p.after=p.choices[+el.value];p.enabled=true;
   $('[data-use="'+i+'"]').checked=true;
   const roles=el.closest('.suggestion').querySelector('.syntax-roles');
   if(roles)roles.outerHTML=orderCard(p);
   preview()
  }
 }


 function runWorker(id,text){
  return new Promise(resolve=>{
   let w,timer;
   function complete(items){
    clearTimeout(timer);
    if(w){w.removeEventListener('message',message);w.removeEventListener('error',fail)}
    resolve(items)
   }
   function message(e){if(e.data.id===id)complete(e.data.error?null:e.data.items)}
   function fail(){if(w&&w===worker){w.terminate();worker=null}complete(null)}
   try{
    w=worker??=new Worker('./proof-worker.js?v=4',{type:'module'});
    w.addEventListener('message',message);w.addEventListener('error',fail);
    timer=setTimeout(fail,25000);w.postMessage({id,text})
   }catch{fail()}
  })
 }
 function lock(on){
  for(const el of $$('[data-do="writer:check"],[data-do="writer:recheck"]'))el.disabled=on
 }
 const view=el=>el.scrollIntoView({block:'start',behavior:'instant'});
 async function analyze(revision){
  const field=revision?draft():original(),text=field.value;
  if(!/[A-Za-z]/.test(text)){field.focus();toast('검사할 영어 문장을 먼저 써 주세요.');return}
  if(text.length>14000){field.focus();toast('긴 글은 14,000자 이내로 나눠서 검사해 주세요.');return}
  hideMentor();const id=++ticket;
  report=null;busy={revision};lock(true);
  output().innerHTML=`<div class="panel inset essay-wait" role="status"><b>영어 문장을 살펴보고 있어요.</b><small>처음에는 검사 도구를 불러오는 데 잠시 걸려요.</small></div>`;
  let preliminary;
  try{
   preliminary=W.review(text);
   if(preliminary.length){
    report={text,items:preliminary,revision,full:false,loading:true};
    draw()
   }
  }catch{}
  view(output());
  const result=await runWorker(id,text);
  if(id!==ticket||field.value!==text||!model)return;
  try{
   const items=W.review(text,result||[]);
   const existing=new Map((preliminary||[]).map(p=>[p.s+'-'+p.e,p]));
   for(const p of items){
    const before=existing.get(p.s+'-'+p.e);
    if(before&&p.choices.includes(before.after)){p.enabled=before.enabled;p.after=before.after}
   }
   const first=!report;
   report={text,items,revision,full:!!result};
   if(!first&&result&&items.length===existing.size&&items.every(p=>existing.has(p.s+'-'+p.e))){
    $('#inspection-status').textContent='영어 문장 검사 완료'
   }else draw();
   if(first)view(output())
  }catch{
   if(preliminary?.length){
    report={text,items:preliminary,revision,full:false};draw();return
   }
   report=null;
   output().innerHTML='<p class="recheck-note">검사를 마치지 못했어요. 원래 글은 그대로 있어요. 잠시 후 다시 시도해 주세요.</p>'
  }finally{busy=null;lock(false)}
 }
 function coach(text){
  const {heads,words}=stats(text),ss=W.segment(text);
  const g=kind(),tips=[],because=/\b(because|since|so that|the reason)\b/i.test(text),time=/\b(yesterday|today|last|morning|night|ago|weekend|saturday|once|when)\b/i.test(text);
  const link=/\b(then|after|finally|first|next|later|before|in the end|at last)\b/i.test(text);
  if(model.n&&!model.short&&!model.shade){
   if(heads.length>=3)tips.push(`단원 단어 ${heads.map(w=>w.word).join(', ')}을 사용했어요. 각각의 뜻이 문장에 어울리는지 읽어 보세요.`);
   else tips.push(`단원 단어 ${heads.length}개를 찾았어요. ${byUnit(model.n).filter(w=>!heads.includes(w)).slice(0,3-heads.length).map(w=>w.word).join(', ')} 중 글에 어울리는 단어를 골라 보세요.`)
  }
  if(g==='short')tips.push(/\b(according to|for example|the (?:text|story|passage|author)|shows|says)\b/i.test(text)?'근거를 소개하는 표현이 있어요. 인용한 부분과 내 답이 어떻게 이어지는지 설명해 보세요.':'답을 뒷받침하는 단서를 본문에서 찾아 보세요. “The passage says …”로 연결할 수 있어요.');
  else if(g==='opinion'||because||/\bI (?:think|believe|prefer|feel that)\b/i.test(text))tips.push(because?'이유를 잇는 표현을 사용했어요. 그 이유를 보여 주는 구체적인 예를 “For example, …”으로 덧붙여 보세요.':'왜 그렇게 생각했나요? “I think … because …”로 생각과 이유를 이어 보세요.');
  else if(g==='story'||g==='experience'||time)tips.push(link?'사건의 순서를 나타내는 표현을 사용했어요. 마지막에 어떤 변화가 있었는지도 적어 보세요.':time?'언제 일어났는지 알려 주는 표현을 썼어요. “Then, …”으로 이어진 사건을 더 써 보세요.':'첫 장면이 잘 떠오르도록 시간과 장소를 알려 주세요. “One morning, …”으로 시작할 수 있어요.');
  else if(model.shade)tips.push('내가 고른 낱말을 다른 낱말로 바꿔 읽어 보세요. 문장의 느낌이 어떻게 달라지나요?');
  else tips.push(words.length<9?'어디에서, 누구와 함께했는지 덧붙여 장면을 더 자세히 보여 주세요.':'가장 중요한 문장에 밑줄을 긋고, 그 장면을 더 잘 보여 주는 구체적인 낱말을 하나 골라 보세요.');
  const long=ss.find(t=>t.tokens.length>23),same=ss.find((t,i)=>i>1&&t.tokens[0].v===ss[i-1].tokens[0].v&&t.tokens[0].v===ss[i-2].tokens[0].v);
  if(long)tips.push(`${long.i}번째 문장에 낱말이 ${long.tokens.length}개 있어요. 서로 다른 이야기가 섞였다면 두 문장으로 나눠 읽어 보세요.`);
  else if(same)tips.push(`${same.i-2}번째부터 세 문장이 ‘${same.tokens[0].w}’로 시작해요. 한 문장을 시간이나 장소 표현으로 시작해 보세요.`);
  return `<h3>글을 한 걸음 더 다듬기</h3>${tips.map(t=>`<p>${esc(t)}</p>`).join('')}`
 }
 const display=s=>!s?'삭제':s.trim()?s:'띄어쓰기';
 function orderCard(p){
  if(!p.parts)return '';
  const parts=p.parts.map(pair=>[...pair]);
  if(p.choices.length>1&&parts.length===3){
   const prefix=parts[0][1]+' ',suffix=' '+parts[2][1];
   if(p.after.endsWith(suffix))parts[1][1]=p.after.slice(p.after.startsWith(prefix)?prefix.length:0,-suffix.length)
  }
  return '<div class="syntax-roles">'+parts.map(([role,part])=>'<div><small>'+esc(role)+'</small><b lang="en">'+esc(part)+'</b></div>').join('')+'</div>'
 }
 function suggestion(p,i){
  const change=p.choices.length>1?`<select lang="en" data-alt="${i}" aria-label="제안 ${i+1} 표현 선택">${opts(p.choices.map((w,j)=>[j,display(w)]),p.choices.indexOf(p.after))}</select>`:`<ins>${esc(display(p.after))}</ins>`;
  return `<article class="suggestion${p.type&&p.type!=='필수'?' choice-suggestion':''}">
   <div class="spread"><strong>문장 ${p.line} · ${esc(p.kind)}</strong><label><input type="checkbox" data-use="${i}"${p.enabled?' checked':''} aria-label="제안 ${i+1} 반영">반영</label></div>
   ${p.changes?`<div class="mentor-change"><div><small>원문</small><div lang="en">${p.changes.original}</div></div><div><small>수정</small><div lang="en">${p.changes.corrected}</div></div></div>`:`<div class="change-line" lang="en">${p.before?`<del>${esc(display(p.before))}</del><span>→</span>`:'<small>추가</small>'}${change}</div>`}
   ${orderCard(p)}<p>${esc(p.why)}</p>${p.detail?`<details><summary>영어 설명</summary><p lang="en">${esc(p.detail)}</p></details>`:''}
  </article>`
 }
 function marked(){
  let from=0,out='';
  for(const p of report.items)if(p.enabled){
   out+=esc(report.text.slice(from,p.s))+(p.changes?p.changes.preview:p.after?'<mark>'+esc(p.after)+'</mark>':'');from=p.e
  }
  return out+esc(report.text.slice(from))
 }
 function preview(){
  const k=report.items.filter(p=>p.enabled).length;
  $('#preview-text').innerHTML=marked();
  $('#used-total').textContent=`제안 ${report.items.length}개 중 ${k}개 반영`;
  const all=$('[data-do="writer:toggle"]');
  if(all)all.textContent=k===report.items.length?'전체 해제':'전체 선택'
 }
 function draw(){
  const {items,revision,text,full}=report;
  output().innerHTML=`<div class="spread result-heading"><div><div class="tag" id="inspection-status">${report.meta?'ChatGPT에서 가져온 첨삭':report.loading?'문장 구조 확인 · 추가 검사 중':full?'영어 문장 검사 완료':'기본 규칙 검사 결과'}</div><h2>${revision?'다시 쓴 글':'처음 쓴 글'} 첨삭</h2></div>${ck('첨삭지 인쇄','print','outline small','print')}</div>
   ${full||report.loading?'':'<p class="recheck-note">추가 검사 도구를 불러오지 못했어요. 이 기기에서 확인한 어순과 문법, 기본 철자 결과만 표시해요.</p>'}
   <div class="feedback-grid">
    <div class="result-pane">
     <section class="panel inset">
      <div class="spread"><h3>수정안</h3><small id="used-total"></small></div>
      <div id="preview-text" class="essay-text" lang="en"></div>
      <details class="compare"><summary>검사한 글과 비교하기 ${icon('down',16)}</summary><div class="essay-text" lang="en">${esc(text)}</div></details>
      <div class="row">${ck('수정안 듣기','listenResult','outline small','sound')}${ck('수정안 복사','copy')}</div>
      <div id="coach">${advice()}</div>
      <div class="row">${ck(revision?'다시 쓴 글에 반영':'수정안으로 시작','apply','green small','write')}${ck(revision?'계속 고쳐 쓰기':'직접 다시 쓰기','rewrite')}</div>
     </section>
    </div>
    <section class="panel inset suggestion-list"><div class="spread"><h3>고쳐 볼 표현 ${items.length}곳</h3>${items.length?ck('전체 해제','toggle','low'):''}</div>
     <p class="hint">${report.meta&&items.length?'필수 수정은 먼저 표시했어요. 선택과 확인은 내 생각에 맞을 때 체크하세요.':items.length?'내 생각에 맞는 제안만 선택하세요. 처음 쓴 글은 바뀌지 않아요.':'이번 검사에서 고칠 표현을 찾지 못했어요. 뜻이 잘 전달되는지 소리 내어 읽어 보세요.'}</p>
     ${items.map(suggestion).join('')}
     <div class="review-action">${report.meta?ck('가져온 첨삭 지우기','forgetReview','low'):ck('선생님과 ChatGPT로 문맥 첨삭',revision?'mentorDraft':'mentor','low')}</div>
    </section>
   </div>`;
  preview()
 }


 function setText(el,text){el.value=text;el.dispatchEvent(new Event('input',{bubbles:true}))}
 function rewrite(text){
  const el=draft();
  const fill=()=>{if(!el.isConnected)return;$('#rewrite-section').hidden=false;if(text!==undefined)setText(el,text);el.focus({preventScroll:true});view($('#rewrite-section'))};
  if(text!==undefined&&el.value.trim()&&el.value!==text)confirmBox('다시 쓴 글을 바꿀까요?','기존에 다시 쓴 글이 지금 선택한 수정안으로 바뀝니다. 처음 쓴 글은 그대로 남아요.','수정안 반영',fill);
  else fill()
 }
 async function copy(t,message='글을 복사했어요.'){
  if(!t.trim())return toast('먼저 복사할 글을 써 주세요.');
  try{await navigator.clipboard.writeText(t);toast(message);return true}
  catch{
   const temp=document.createElement('textarea');temp.value=t;temp.style.cssText='position:fixed;inset:0;opacity:0';document.body.append(temp);temp.select();
   let copied=false;try{copied=document.execCommand('copy')}catch{}temp.remove();toast(copied?message:'글을 선택해서 직접 복사해 주세요.');return copied
  }
 }
 function printReview(){
  const paper=document.createElement('article');
  const block=(t,v)=>`<section><h2>${t}</h2><div class="essay-text">${v||'<div class="blank-lines"></div>'}</div></section>`;
  const {prompt}=model;
  paper.id='writing-paper';
  paper.innerHTML=`<header><strong>UES · WRITING STUDIO</strong><span>${esc(today())}　 이름 __________________</span></header><h1>${esc(title())} · 라이팅 첨삭</h1>
   ${prompt?`<p>${esc(prompt)}</p>`:''}
   ${block('처음 쓴 글',esc(original().value))}
   ${report?.revision?block('다시 쓴 글',esc(draft().value)):''}
   ${report?`${block((report.revision?'다시 쓴 글':'처음 쓴 글')+' 수정안',marked())}
    ${report.items.length?`<h2>고쳐 볼 표현</h2>${report.items.map(p=>`<div class="paper-item"><b>${p.enabled?'☑':'☐'} 문장 ${p.line} · ${esc(p.kind)}</b>　${p.changes?`<div>${p.changes.original}</div><div>${p.changes.corrected}</div>`:`${esc(p.before?display(p.before)+' → ':'+ ')}<strong>${esc(display(p.after))}</strong>`}${orderCard(p)}<p>${esc(p.why)}</p></div>`).join('')}`:''}
    <div class="paper-coach">${advice(true)}</div>`:''}
   ${report?.revision?'':block('다시 쓴 글',esc(draft().value))}
   ${block('선생님 피드백 메모',esc($('#writing-memo').value))}
   <small>자동 첨삭은 글의 의도나 정답 여부를 판단하지 않아요. 선생님과 함께 확인하세요.</small>`;
  $('#writing-paper')?.remove();document.body.append(paper);document.body.classList.add('printing-review');
  const remove=()=>{paper.remove();document.body.classList.remove('printing-review');window.removeEventListener('afterprint',remove)};
  window.addEventListener('afterprint',remove,{once:true});
  try{window.print()}catch{remove();toast('이 기기의 브라우저에서 인쇄를 열 수 없어요.')}
 }
 function act(cmd){
  if(!model)return;
  const read=t=>t.trim()?speak(t):toast('먼저 영어 문장을 써 주세요.');
  switch(cmd){
   case 'new':{
    if(model.n)return;
    const {key,revision,memo,genre}=model;
    const saved=[key,revision,memo,key+'-mentor',revision+'-mentor'];
    const clear=()=>{for(const k of [...saved,genre])delete state.notes[k];save();go('writing')};
    if(saved.some(k=>value(k).trim()))confirmBox('새 글을 쓸까요?','이 자유 글쓰기의 원문과 다시 쓴 글, 가져온 첨삭, 선생님 메모가 지워집니다. 필요한 글은 먼저 복사하거나 백업해 주세요.','지우고 새로 쓰기',clear);
    else clear();break
   }
   case 'example':if(!original().value.trim()){setText(original(),exampleText);original().focus()}break;
   case 'mentor':startMentor(false);break;
   case 'mentorDraft':startMentor(true);break;
   case 'closeMentor':hideMentor();break;
   case 'editSource':if(pending){const el=form(pending.revision);hideMentor();el.focus();view(el)}break;
   case 'stored':showReview(cached(false));break;
   case 'storedDraft':showReview(cached(true));break;
   case 'copyRequest':copyRequest();break;
   case 'retryRequest':copy($('.mentor-retry').textContent);break;
   case 'importReview':importReview();break;
   case 'forgetReview':forgetReview();break;
   case 'check':analyze(false);break;
   case 'recheck':analyze(true);break;
   case 'listen':read(original().value);break;
   case 'listenDraft':read(draft().value);break;
   case 'copyDraft':copy(draft().value);break;
   case 'rewrite':rewrite();break;
   case 'print':printReview();break;
   default:{
    if(!report)return;
    const t=W.revise(report.text,report.items);
    if(cmd==='toggle'){
     const enable=report.items.some(p=>!p.enabled);
     report.items.forEach(p=>p.enabled=enable);$$('[data-use]').forEach(el=>el.checked=enable);preview();keepChoices()
    }else if(cmd==='listenResult')read(t);
    else if(cmd==='copy')copy(t);
    else if(cmd==='apply')rewrite(t)
   }
  }
 }
 return {page,open,leave,enter,typing,choose,act}
})();
