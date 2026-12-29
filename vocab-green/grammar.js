'use strict';
const GrammarDesk=(()=>{
 const set=s=>new Set(s.split(' ')),cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 const verbs=new Map(),lemmas=new Map(),nouns=new Map(),plural=new Set(),adjs=set(GrammarData.adjectives),mass=set(GrammarData.mass);
 const avoid=set('went ate lived walked looked got wrote saw seen chosen gave runned made took drove goes did drew chose were am was being said founds gone likes walks does will may could quiet right be feelable their these before again little much since very near here there soon now well those so every first ago all new never late usually happy sad tall kind often good beautiful been single');
 for(const entry of GrammarData.verbs.split(' ')){
  const [base,third,past,pp,ing]=entry.split(':');
  if(avoid.has(base)||!ing||!past)continue;
  verbs.set(base,{base,third,past,pp,ing});
 }
 for(const o of verbs.values())for(const s of [o.third,o.past,o.pp,o.ing])lemmas.set(s,o);
 for(const o of verbs.values())lemmas.set(o.base,o);
 for(const k of 'go do see be eat fly have make come take swim run wear sleep drive give think choose know get find leave sing bring write speak buy keep feel throw send win hurt ride read draw build tell teach drink fall understand put break meet catch pay hide hear'.split(' ')){
  const o=verbs.get(k);if(o)for(const x of [o.third,o.past,o.pp])lemmas.set(x,o)
 }
 for(const e of GrammarData.nouns.split(' ')){const [s,p]=e.split(':');nouns.set(s,p);if(p!==s)plural.add(p)}
 const list=(s,f)=>s.split(' ').forEach(f);
 list('people children men women adults friends students parents kids grapes flowers feet teeth mice clothes shoes leaves glasses scissors geese fishers books classes girls boys animals birds dogs cats corals monkeys cities stories players tigers whales trees babies',x=>plural.add(x));
 list('milk coffee homework rice snow bread money hair water fun work furniture advice information music math science soccer air weather traffic electricity ice pollution sand fruit news food space equipment',x=>mass.add(x));
 list('ocean galaxy beach lake ocean zoo lion sandwich cookie piano guitar carrot snack violin ball ship bike hat airplane dolphin potato picture bike mom notebook toy cup cat fox student mom park ice tiger',x=>{if(!nouns.has(x))nouns.set(x,x+'s')});
 const subjects=set('i we you he she it they someone anyone everyone somebody everybody nobody everything something nothing each neither something'),
 pluralSub=set('we you they both'),objects=set('him her me us them it'), be=set('am is are was were'),
 modal=set("can will may must shall should would could might cannot can't won't shouldn't couldn't wouldn't mustn't don't doesn't didn't did does do"),
 article=set('the a an her his your my their our its this that these those some every each any one no both many several two three four five six seven eight nine ten'),
 adverb=set('really always often sometimes usually still rarely already never seldom just also even quickly slowly carefully happily suddenly finally quietly almost'),
 start=set('and but that when if or because while after before as so though although then yesterday today tomorrow later once now since'),
 times=set('today yesterday tomorrow now here there sometimes often usually suddenly then later soon tonight recently last every next finally also'),
 special=set('english korean chinese french spanish japanese soccer baseball basketball football tennis volleyball badminton chess hockey golf music math science art history geography swimming dancing reading homework water food bread pizza milk rice lunch dinner breakfast tv school home chocolate ice tea coffee fish candy sand air work money time fruit grammar recess snow advice information furniture equipment'),
 definite=set('ocean sea moon sun sky earth world park zoo beach sea library hospital aquarium museum playground guitar piano violin ocean river forest ocean internet floor beach garden kitchen store pool lake bus train restaurant cinema airport mall room ground environment reef sea'),
 countable=set('apple orange pear sandwich banana cookie carrot grape egg donut potato cake student teacher dentist doctor nurse pilot artist scientist singer writer person friend book notebook umbrella gift toy letter story dog cat fox dog lion bird tiger turtle animal whale fish whale dolphin monkey elephant bicycle bike car bus ship question picture photo painting picture bag box present chair pen pencil eraser ball dress hat shirt house brother sister cousin flower tree idea example hamburger robot pet game class building animal creator child airplane bird mat rabbit schoolbag movie phone computer test sentence lesson trip plane bicycle superhero poem hero insect butterfly sandwich hat'),
 places=set('school work class church bed college kindergarten university town america seoul korea china japan park zoo library museum beach pool aquarium cinema home there here abroad store airport busan paris'),
 fixedLoc=set('home there here abroad downtown upstairs downstairs outside inside somewhere anywhere away back'),
 enAdj=set('happy late excited sad tall short tired thirsty hungry afraid angry nervous glad upset sick busy bored scared proud shy lazy tired interested cute smart friendly kind nice beautiful handsome honest easy hard difficult funny dirty important young old great sure careful ready good wrong strong fine lucky lonely amazing quiet famous healthy interesting cold hot expensive red blue green big small right cool sorry sleepy delicious worried fun safe different calm confused fast slow alone glad ready afraid lost'),
 noAdj=set('well very much first next this last here too every just fast late like home early other hard right down happy near further last after way'),
 joins=set('and but or then so because when if while after before though although who that which since where until'),
 rel=set('in of on from near at with under by beside behind for around inside outside above'),
 articlesV=set('eat buy see observe read write draw get find need borrow bring choose watch lose visit carry hold own ride give make receive take paint wear catch keep meet hear adopt open close pick touch notice use want build plant drive save feed have bring finish enjoy like love show help look'),
 strict=set('read write eat like love want go visit play take watch buy see hear have enjoy speak feel help do need make open get study run jump find learn grow know put say tell wash try think fly call keep bring give forget talk clean draw wear live sing drink listen cook spend leave start collect look want hope'),
 subjectSkip=set('off along before within on towards onto near often very because while where please write describe tell read compare use solve explain give say draw list find put identify give suggest make discuss name choose define circle finish help remember share think add mention provide decide look listen ask look help beside near during outside after instead the a an my this that their our its his her each every which what where why when how who whose can could will won would do does did have has had are is was were am there once yesterday today tomorrow then and or but if for as in on to at of before after by about with because although when while so only both no please hello hi well first next finally later during from thank yes no also often many sometimes never not how now last more'),
 stative=set('agree love want like know need think have remember believe understand own mean prefer hate hope seem wish feel belong'),
 ask=set('where who what how why which when whose'),
 titleWords=set('monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december english korean china korea japan seoul christmas halloween'),
 gerundAfter=set('enjoy avoid finish keep mind practice suggest stop consider miss dislike give'),
 pronounForm={me:'I',him:'he',her:'she',them:'they',us:'we'},
 objectForm={i:'me',he:'him',she:'her',they:'them',we:'us'};
 const has=(d,k)=>Object.prototype.hasOwnProperty.call(d,k);
 const getBe=(p,time)=>time?(p===2?'were':'was'):p===1?'am':p===2?'are':'is';
 const present=(v,p)=>p===3?v.third:v.base;
 const named=w=>titleWords.has(w)||w==='tv'?(w==='tv'?'TV':cap(w)):w;
 const aAn=w=>/^(hour|honest|honor|heir|[aeiou])/i.test(w)&&!/^(uni(?:vers|form|que|t|corn)|user|euro|one)/.test(w)?'an':'a';
 const missingArticle=(w,verb)=>{
  if(special.has(w)||plural.has(w)||mass.has(w)&&!definite.has(w))return '';
  if(definite.has(w))return 'the';
  if(w==='game'&&verb==='play')return 'a';
  return countable.has(w)?aAn(w):''
 };
 const genuineNoun=x=>nouns.has(x)||mass.has(x)||plural.has(x)||special.has(x)||definite.has(x)||countable.has(x)||places.has(x);
 function inspect(text,ss,put){
  const covered=new Set();
  // A dated event can give context to a few more actions in the same paragraph.
  // A present-tense action on its own can be intentional, so offer a choice.
  let narrative=null;
  const events=set('go walk see play eat drink swim ride drive visit find watch observe collect hear meet take look catch buy start finish run jump arrive pick bring come make cook write sit get draw build dance sing laugh stop open fall explore talk climb travel return leave win lose sleep help give learn try');
  const protect=t=>{if(t)covered.add(t.s)};
  for(const sent of ss){
   const {tokens:t,chunk}=sent,v=t.map(w=>w.v),n=t.length;
   if(!n)continue;
   const span=(a,b)=>a>=0&&b>=a&&b<n&&/^[A-Za-z0-9'’ \t-]+$/.test(text.slice(t[a].s,t[b].e));
   const original=(a,b)=>text.slice(t[a].s,t[b].e);
   const add=(a,b,after,label,why,weight=120,ready=true,alts=[],parts=null)=>{
    if(!span(a,b))return;
    const normal=s=>a===0||t[a].w==='I'&&s.toLowerCase().startsWith('i ')?cap(s):s;
    if(original(a,b)===normal(after))return;
    put(t[a].s,t[b].e,normal(after),label,why,weight,ready,alts.map(normal),'',parts)
   };
   const suggest=(j,after,label,why,weight=118,ready=true,alts=[])=>add(j,j,after,label,why,weight,ready,alts);
   const timeBack=/\b(yesterday|yesturday|yestarday|last (?:night|year|week|month|weekend|summer|winter|spring|fall|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(?:days?|weeks?|months?|years?) ago|when i was (?:little|young|a child))\b/i.test(chunk);
   const routine=/\b(every (?:day|morning|week|night|afternoon)|usually|always|everyday|often|sometimes)\b/i.test(chunk);
   const pastTime=timeBack&&!routine&&!/\b(now|today|tomorrow|since|if|still)\b/i.test(chunk);
   const currentTime=/\b(now|at the moment|right now|currently)\b/i.test(chunk);
   const pastCue=chunk.match(/\b(?:yesterday|last \w+|\w+\s+(?:day|week|month|year)s? ago|when I was (?:little|young|a child))\b/i);
   const reset=routine||currentTime||/\b(today|tomorrow|tonight|still|if|since|every|each|always|usually|sometimes|never|normally|generally|often|will|would|can|could|should|might|must|next (?:week|summer|month|year|time)|whenever|nowadays|these days)\b|[?"“”]/i.test(chunk);
   if(reset||narrative&&(sent.i-narrative.line>3||/\n\s*\n/.test(text.slice(ss[sent.i-2].end,t[0].s))))narrative=null;
   const follow=!pastTime&&narrative&&/^\s*(?:(?:Then|Next|Finally|Later|After that|Suddenly|There|At first|Soon|And|But|So)[, ]+\s*)?(I|we|he|she|they|my|the)\b/i.test(chunk)?narrative:null;
   if(pastTime&&pastCue&&!reset)narrative={line:sent.i,cue:pastCue[0]};
   const sameEvent=(h,f)=>follow&&h.from<=2&&events.has(f.base)&&!v.slice(0,h.from).some(w=>subjects.has(w)||be.has(w)||modal.has(w));
   const nounPhrase=(i,object=false,withPrep=true)=>{
    if(!t[i])return;
    const from=i;
    if(!object&&subjects.has(v[i])&&v[i]!=='each')return {from,end:i,p:v[i]==='i'?1:pluralSub.has(v[i])?2:3};
    if(object&&objects.has(v[i])&&!(v[i]==='her'&&genuineNoun(v[i+1])))return {from,end:i,p:3};
    let single=/^(each|every|one|neither|either)$/.test(v[i]),pl=/^(both|these|those|many|few|several|two|three|four|five|six|seven|eight|nine|ten|\d+)$/.test(v[i])&&v[i]!=='1';
    if((v[i]==='a'&&v[i+1]==='lot'||v[i]==='the'&&v[i+1]==='rest')&&v[i+2]==='of')i+=3;
    else if(['one','each','neither','either','both','some','many','all'].includes(v[i])&&v[i+1]==='of')i+=2;
    let hasDet=false;
    if(article.has(v[i])||/^\d+$/.test(v[i])){hasDet=true;i++}
    if(/^(two|three|four|five|six|seven|eight|nine|ten|many|several|few|\d+)$/.test(v[i])&&v[i]!=='1'){pl=true;i++}
    const k=i;
    while(i<n-1&&i<k+4&&(adjs.has(v[i])||enAdj.has(v[i])||['best','younger','older','little','favorite','new','old','big','good','great','other','very'].includes(v[i]))&&(!genuineNoun(v[i])||genuineNoun(v[i+1]))&&!be.has(v[i+1]))i++;
    const w=v[i];
    if(!w||(!hasDet&&subjectSkip.has(w))||be.has(w)||modal.has(w)||adverb.has(w)||joins.has(w)||objects.has(w)||subjects.has(w))return;
    const name=/^[A-Z][a-z]+$/.test(t[i].w)&&(!lemmas.has(w)||titleWords.has(w))&&!times.has(w);
    if(!(genuineNoun(w)||name||hasDet&&/^[a-z]{3,}$/.test(w)&&!lemmas.has(w)||!object&&/s$/.test(w)&&!lemmas.has(w)))return;
    if(!span(from,i))return;
    let p=single?3:pl||plural.has(w)||!mass.has(w)&&!/^(glass|bus|grass|class|news|status|gas|james|chris|tess|address|maths|us|analysis|campus|bias|dress|boss|actress|octopus|walrus|tennis|physics|this)$/.test(w)&&/[^s]s$/.test(w)&&!['news','physics','maths','united states'].includes(w)?2:3;
    if(!object&&withPrep&&rel.has(v[i+1])){
     const inner=nounPhrase(i+2,true,false);
     if(inner&&span(i,inner.end)&&(be.has(v[inner.end+1])||lemmas.has(v[inner.end+1])||modal.has(v[inner.end+1])))i=inner.end
    }
    return {from,end:i,p,head:w,det:hasDet}
   };
   function subjectAt(i){
    let head=nounPhrase(i);if(!head)return;
    if(v[head.end+1]==='and'){
     const other=nounPhrase(head.end+2);
     if(other&&span(i,other.end)&&other.end+1<n)head={from:i,end:other.end,p:2}
    }
    return head
   }
   function pretty(i,j){
    let out=original(i,j);
    if(i===j&&named(v[i])!==v[i])return named(v[i]);
    return out
   }
   const pastOf=(m,w)=>m.past===w&&m.past!==m.base||m.pp===w&&m.pp!==m.base&&m.pp!==m.third;
   const show=(j,f,p,when)=>when||pastOf(f,v[j])?f.past:present(f,p);

   const handled=new Set();
   const hIsPerson=h=>['boy','girl','bird','student','dog','cat','fox','teacher','mother','friend','father','brother','sister','man','woman','family','students','children','monkey','friends','boy','tiger','mom','dad','singer','bears','animals','birds','kid','child','kids','team','author','driver'].includes(h.head)||h.end===h.from&&/^[A-Z]/.test(t[h.from].w)&&!genuineNoun(h.head)&&!lemmas.has(h.head);
   function order(head,j,when){
    const i=head.from,sub=original(i,head.end),p=head.p;
    const firstHelper=modal.has(v[j])||be.has(v[j])?v[j]:'';
    if(firstHelper){j++;if(lemmas.has(v[j])&&(be.has(firstHelper)&&lemmas.get(v[j]).ing===v[j]||!be.has(firstHelper)&&lemmas.get(v[j]).base===v[j]&&!['school','book'].includes(v[j])))return false}
    let placePrep=['to','at','in','on','from','with'].includes(v[j])?v[j]:'',startObj=j+(placePrep?1:0);
    if(!t[startObj]||j>=n-1||!span(head.end,startObj)||adverb.has(v[j])||times.has(v[j])||modal.has(v[j])||be.has(v[j]))return false;
    const obj=nounPhrase(startObj,true,false);
    if(!obj)return false;
    const last=obj.end,ow=v[last];
    if(!subjects.has(v[i])&&(!obj.det&&!placePrep&&(!hIsPerson(head)||objects.has(ow))||hIsPerson(head)&&!obj.det&&genuineNoun(v[last+1])&&v[last+1]!=='read'))return false;
    if(!t[last+1]||!span(head.end,last+1))return false;
    if(!obj.det&&!placePrep&&lemmas.has(v[startObj])&&lemmas.get(v[startObj]).ing===v[startObj]&&v[startObj]!=='swimming')return false;
    if(!obj.det&&!placePrep&&strict.has(v[startObj])&&!['book','water','homework','school','watch'].includes(v[startObj]))return false;
    if(!obj.det&&!placePrep&&lemmas.has(v[startObj])&&!special.has(ow)&&!definite.has(ow)&&!countable.has(ow)&&!plural.has(ow))return false;
    let q=last+1,helper=firstHelper;
    if((modal.has(v[q])||be.has(v[q]))&&lemmas.has(v[q+1])){helper=v[q];q++}
    const action=lemmas.get(v[q]);if(!action||!span(i,q))return false;
    const f=action.base,tail=v[q+1],ing=action.ing===v[q];
    if(ing&&!helper&&!definite.has(ow)&&!countable.has(ow)&&!plural.has(ow)&&!obj.det||['say','seem','become'].includes(f))return false;
    if(tail&&span(q,q+1)&&!times.has(tail)&&!adverb.has(tail)&&!joins.has(tail)&&!rel.has(tail)&&!(tail==='right'&&v[q+2]==='now')&&!['every','last','now','well','very','again','together','today','tomorrow','yesterday','outside','too'].includes(tail))return false;
    if(!obj.det&&!placePrep&&(/ing$/.test(ow)&&!special.has(ow)||['here','there','today','yesterday','tomorrow','sometimes','always','often','well','now','just','fun'].includes(ow)))return false;
    if((plural.has(v[j])||v[j]==='watch'||v[j]==='book'||v[j]==='water')&&genuineNoun(v[q])&&v[q]!==action.past&&!['read','eat','buy','drink','observe','see','bring','wear','want','find','write','like','love','visit','watch','collect','build','draw','give','speak','study','play'].includes(f))return false;
    if(lemmas.has(v[j])&&['read','watch','like','play','wear','help','work','make','study','walk','use','eat','need','ride','write','feel','drink','fly','visit','love','watch','open','find','take','go','meet','have','see','get','cook','want','paint','buy','draw','do','clean','enjoy','keep','hear','drive','think','show'].includes(v[j])&&!obj.det&&!placePrep&&!['book','books','water'].includes(ow))return false;
    if(lemmas.has(v[j])&&['watch','book','water','school','home'].includes(v[j])&&['fly','run','jump','sing','play','dance','grow','swim','walk','work','fall','go','sit','sleep','study'].includes(f)&&v[j]!=='school')return false;
    const moving=['go','walk','come','run','drive','travel','fly','return','ride'].includes(f);
    let prep=placePrep||(moving&&!fixedLoc.has(ow)?'to':['live','swim'].includes(f)?'in':f==='listen'?'to':'');
    if(moving&&fixedLoc.has(ow))prep='';
    const det=obj.det||objects.has(ow)||plural.has(ow)?'':missingArticle(ow,f);
    const art=det==='a'||det==='an'?aAn(v[startObj]):det;
    let tgt=pretty(startObj,last);
    if(last===startObj&&definite.has(ow)&&ow!=='earth')tgt=ow;
    if(art)tgt=art+' '+tgt;
    if(prep)tgt=prep+' '+tgt;
    const continued=!helper&&!ing&&sameEvent(head,action)&&!pastOf(action,v[q]);
    const ongoing=!helper&&!ing&&currentTime&&!routine&&!when&&events.has(f)&&!['see','hear','find','arrive','win','lose'].includes(f)&&!pastOf(action,v[q]);
    const verb=ongoing?getBe(p,false)+' '+action.ing:continued?action.past:helper?(be.has(helper)?getBe(p,when||['was','were'].includes(helper))+' '+action.ing:helper+' '+f):ing?getBe(p,when)+' '+action.ing:show(q,action,p,when);
    const subject=i===0?cap(sub):sub==='i'?'I':sub;
    const role=prep==='to'&&moving?'어디로':prep==='in'?'어디에서':objects.has(ow)?'누구를':'무엇을';
    const objectWhy=art==='the'?' 여기서는 '+(ow==='ocean'?'바다를 가리키므로 ocean 앞에 the를 붙여요.':'대상이 정해져 있다고 보고 '+ow+' 앞에 the를 붙였어요.'):art?' 하나를 뜻하는 '+ow+' 앞에 '+art+'을 붙여요.':'';
    const why='주어 ‘'+subject+'’ 다음에 행동을 나타내는 ‘'+verb+'’를 놓아요. '+(f==='observe'?'무엇을 관찰하는지는':moving?'어디로 가는지는':'행동의 대상은')+' 동사 뒤에 ‘'+tgt+'’처럼 써요.'+objectWhy;
    const terms=[['누가',subject],['어떤 행동',verb],[role,tgt]];
    let s=j-(firstHelper?1:0),repl=verb+' '+tgt;
    if(s===head.end+1){s=i;repl=subject+' '+repl}
    const alternative=continued||ongoing?present(action,p):!helper&&!ing&&!when&&!routine&&!pastOf(action,v[q])&&['observe','watch','study','play','read','eat','draw','write','listen'].includes(f)?getBe(p,false)+' '+action.ing:'';
    const timeNote=continued?' 앞 문장의 ‘'+follow.cue+'’에 이어 그때 한 일이라면 ‘'+verb+'’, 평소 하는 일이라면 ‘'+alternative+'’를 골라요.':ongoing?' 지금 하고 있는 행동은 ‘'+verb+'’로 나타내요.':alternative?' 평소 하는 일은 ‘'+verb+'’, 지금 하는 중이라면 ‘'+alternative+'’를 골라요.':'';
    const options=alternative&&alternative!==verb?[(s===i?subject+' ':'')+alternative+' '+tgt]:[];
    add(s,q,repl,art?'어순과 관사':'영어 어순',why+timeNote,225,true,options,terms);
    for(let l=s;l<=q;l++){handled.add(l);protect(t[l])}
    return true
   }


   const predAt=(h,j,prior=false)=>{
    const x=v[j],a=v[j+1],b=v[j+2],p=h.p,sub=original(h.from,h.end);
    if(!x||!span(h.end,j))return;
    if(h.from>1&&v[h.from-1]==='and'&&!subjects.has(v[h.from])&&(h.end>h.from+1||ask.has(v[0])||!v.slice(0,h.from-1).some(y=>lemmas.has(y)&&!nouns.has(y)||be.has(y))))return;
    if(h.det&&/^[A-Z]/.test(t[h.end].w)&&genuineNoun(x)&&lemmas.has(a))return;
    if(h.from>0&&modal.has(v[h.from-1]))return;
    if(!subjects.has(v[h.from])&&!hIsPerson(h)&&!h.det&&h.end===h.from&&lemmas.has(v[h.from])&&!plural.has(v[h.from]))return;
    if(!subjects.has(v[h.from])&&!hIsPerson(h)&&h.p===3&&h.head==='fish'&&!h.det)return;
    if(h.end>h.from&&/er$/.test(h.head||'')&&genuineNoun(x)&&a==='for')return;
    if(['body','school','bus','tennis','art','video','ice','sea','book','class','animal','sports','soccer'].includes(h.head)&&genuineNoun(x)&&(modal.has(a)||be.has(a)||lemmas.has(a)))return;
    if(!subjects.has(v[h.from])&&h.from>0&&v[h.from-1]==='and'&&modal.has(v[0]))return;
    if(h.end>h.from&&v[h.from]==='one'&&v[h.from+1]==='of')protect(t[j]);
    if(timeBack&&['like','love','remember','know','think','believe'].includes(x)&&v.slice(j+1).some(o=>subjects.has(o)))protect(t[j]);
    const past=pastTime&&!prior&&!['think','remember','know','say','hope','want','believe','wonder'].includes(x)||timeBack&&/^when i was (little|young|a child)/i.test(chunk)&&j>=4;
    const beForm=getBe(p,past);
    if(order(h,j,past))return;
    if(be.has(x)){
     const then=past||['was','were'].includes(x),right=getBe(p,then),target=lemmas.get(a);
     if(a&&span(j,j+1)&&(a==='very'||a==='really')&&['like','love','want','hate','need','know'].includes(b)&&span(j,j+2)){
      add(j,j+2,'really '+(then?verbs.get(b).past:present(verbs.get(b),p)),'동사와 강조 표현',`‘정말’이라는 뜻으로 ${b}을 강조할 때는 really를 앞에 놓아요. ${b} 자체가 동사이기 때문에 ${x}는 빼요.`,158);return
     }
     if(target&&span(j,j+1)&&[target.base,target.third].includes(a)&&a!==target.pp&&!['like','love','fun','open','clean','right','back','kind','ready','live','close','home','long','clear','fast','red','free','cool','dry','warm','light','fine','late','hard','near','quiet','right','pretty','blue','well','fall','up','down','spring','bright','round','correct','wrong','complete','perfect','safe','fit','calm','slow','empty','full','short','smart','time','best','cold','good','left','strong','sweet','hot','nice','little','old','green','yellow','new','tall','better','right','tired','excited','sick','young','easy','brown','clean','loud','hurt','lost'].includes(a)&&!enAdj.has(a)&&(!adjs.has(a)||strict.has(a))&&(!genuineNoun(a)||strict.has(a)||['dance','talk','cook','sing','listen','walk','wait','read','observe','travel','practice','run','sleep'].includes(a))&&!(b==='of'||b==='for'&&countable.has(a))){
      if(/^(hobby|dream|goal|job|plan|sport|thing|activity|wish|way|part|problem)$/.test(h.head||''))return;
      const simple=then?target.past:present(target,p),continuous=right+' '+target.ing;
      const chooseSimple=stative.has(target.base)||routine||then&&!currentTime;
      const out=chooseSimple?simple:continuous;
      const why=stative.has(target.base)?`‘${target.base}’에 이미 뜻이 담겨 있어요. ${x}를 빼고 주어에 맞게 ‘${simple}’로 써요.`:`하고 있는 중이라면 ‘${continuous}’, ${then?'지난 일을 말한다면':'평소 하는 일이라면'} ‘${simple}’로 써요. ‘${x} ${a}’처럼 두 동사를 그대로 나란히 쓰지 않아요.`;
      add(j,j+1,out,'동사 두 개가 이어질 때',why,151,true,stative.has(target.base)?[]:[chooseSimple?continuous:simple]);return
     }
     if(x===right&&x!==a)protect(t[j]);
     if(x!==right&&!(x==='were'&&/\b(if|wish)\b/i.test(chunk))&&!prior){
      suggest(j,right,'주어와 동사',`주어는 ‘${sub}’예요. ${p===2?'여럿을 가리키거나 you가 주어일 때':p===1?'I와 함께':'한 사람이나 한 가지를 나타낼 때'} ‘${right}’를 써요.`,134)
     }
     if(['boring','exciting','confusing','interesting','surprising','tiring','scaring','amazing','embarrassing'].includes(a)&&['i','he','she','we','they','you'].includes(v[h.from])&&span(j,j+1)&&(!b||joins.has(b)||['about','in','today','now','at'].includes(b))){
      const feeling=({boring:'bored',exciting:'excited',confusing:'confused',interesting:'interested',surprising:'surprised',tiring:'tired',scaring:'scared',amazing:'amazed',embarrassing:'embarrassed'})[a];
      suggest(j+1,feeling,'느낌을 나타내는 말',`내가 어떻게 느끼는지 말하려면 ‘${feeling}’, 다른 사람에게 그런 느낌을 준다는 뜻이면 ‘${a}’라고 해요. 뜻에 맞을 때만 바꿔요.`,113,false)
     }
     return
    }
    if(x==='not'&&lemmas.has(a)&&span(j,j+1)&&!['might','may','should','would','will','can','do','does','did'].includes(v[j-1])){
     const aux=past?"didn't":p===3?"doesn't":"don't";
     if(lemmas.get(a).ing!==a)add(j,j+1,aux+' '+lemmas.get(a).base,'하지 않는 일 말하기',`행동을 나타내는 말 앞에 not만 쓰지 않고 ‘${aux}’와 동사의 기본형을 함께 써요.`,145)
    }
    const d=lemmas.get(x);
    if(d&&x===d.ing&&(subjects.has(v[h.from])||hIsPerson(h)&&!v.slice(j+1).some(o=>lemmas.has(o)&&!genuineNoun(o))||h.det&&h.end-h.from<2&&!v.slice(j+1).some(o=>lemmas.has(o)&&!genuineNoun(o)))&&!['morning','evening','thing','something','nothing','everything','during','ring','building','ceiling'].includes(x)&&!['is','was','were','are','am'].includes(v[j-1])&&!(d.base==='read'&&v[h.end]==='book')){
     suggest(j,beForm+' '+x,'진행 중인 동작',`‘${x}’ 앞에 주어와 시제에 맞는 ‘${beForm}’가 필요해요. ‘${sub} ${beForm} ${x}’로 읽어 보세요.`,139,true,past?[d.past]:[]);return
    }
    const intensifier=['very','so','too','really','quite','not','a','an'].includes(x),z=intensifier?j+1:j,adj=v[z],next=v[z+1];
    const simpleAdj=enAdj.has(adj)||adjs.has(adj)&&!noAdj.has(adj)&&!lemmas.has(adj)&&!genuineNoun(adj);
    const meansNoun=(x==='a'||x==='an')&&(countable.has(a)||nouns.has(a))||!intensifier&&['teacher','student','doctor','scientist','nurse','girl','boy','artist','singer','pilot','child','player','friend'].includes(x);
    if(!['something','anything','nothing','someone','somebody','everything'].includes(v[h.from])&&(meansNoun||simpleAdj&&!['fast','hard','right','good'].includes(adj)||['in','at','from'].includes(x)&&t[j+1]&&subjects.has(v[h.from]))&&span(h.end,z)&&(!next||!span(z,z+1)||joins.has(next)||rel.has(next)||times.has(next)||['to','about','very','too','today','now','ago','enough','every','yesterday','all','then'].includes(next)||meansNoun)&&!['there','one','that'].includes(v[h.from])&&!(v[h.end]==='it'&&d&&d.base===x&&x!=='fun')){
     const insert=beForm+' '+(!intensifier&&meansNoun?aAn(x)+' ':'')+t[j].w;
     suggest(j,insert,'빠진 be동사',`‘${sub}’가 ${meansNoun?'누구인지':'어떤 상태인지'} 설명할 때는 주어와 설명 사이에 ‘${beForm}’를 넣어요.`,136);return
    }
    if(!d||modal.has(x)&&!['does','do'].includes(x)||v[j-1]==='to'||h.from>0&&modal.has(v[h.from-1]))return;
    if(h.from!==0&&modal.has(v[h.from-1]))return;
    const isBase=d.base===x||d.third===x;
    const simpleNow=present(d,p);
    if(isBase&&sameEvent(h,d)&&x!==d.past&&!past&&!prior){
     const ok=x===simpleNow;
     suggest(j,d.past,'앞 문장과 시제 맞추기',`앞에서 ‘${follow.cue}’라고 했어요. 그때 이어서 한 일이라면 ‘${sub} ${d.past}’를 써요. 평소 하는 일로 바꿔 말한 거라면 ‘${sub} ${simpleNow}’가 맞아요.`,137,!ok,ok?[]:[simpleNow])
    }
    if(!isBase&&x===d.pp&&x!==d.past&&!['come','run','read','become'].includes(x)){
     suggest(j,d.past,'과거형',`이미 한 일을 말할 때는 ‘${d.past}’를 써요. ‘${d.pp}’는 보통 have 또는 has와 함께 써요.`,139,true,[(p===3?'has':'have')+' '+d.pp]);return
    }
    if(isBase&&!(d.past===x&&!routine)&&(!['like','know','hope','think','want','remember','believe'].includes(x)||/^when i was (little|young|a child)/i.test(chunk))&&past&&!(d.base==='have'&&lemmas.get(a)?.pp===a)&&!(a==='not'&&d.base==='do')){
     if(d.past!==x)suggest(j,d.past,'지난 일 말하기',`‘${chunk.match(/yesterday|last \w+|\w+ ago/i)?.[0]||'지난 일'}’처럼 이미 지난 때를 말하고 있어요. ‘${d.base}’의 과거형 ‘${d.past}’로 바꿔요.`,132)
    }else if(isBase&&x!==simpleNow&&!(d.base==='do'&&a==='not'&&past)&&(!past||d.base!=='have')&&(d.past!==x||routine)&&!['if','wish','let','made','help','make','helped','should'].includes(v[h.from-1])&&!['did','does','do'].includes(v[h.from-1])&&!prior){
     suggest(j,simpleNow,'주어와 동사',`‘${sub}’에 맞는 현재형은 ‘${simpleNow}’예요. ${p===3?'한 사람이나 한 가지의 행동은 보통 동사 끝에 -s나 -es를 붙여요.':'I, you 또는 여러 명이 주어라면 동사에 -s를 붙이지 않아요.'}`,129)
    }
    if((past||d.past===x&&d.base!==x)&&!['have','want','try','hope','think','know','need','ask','tell','decide','plan','like'].includes(d.base)){
     for(let l=j+1;l<Math.min(j+12,n-1);l++){
      if((v[l]==='to'&&lemmas.has(v[l+1])&&!places.has(v[l+1])||['that','because','if','when','while','but','as','who','which'].includes(v[l]))||modal.has(v[l])||be.has(v[l])||!span(j,l))break;
      if(v[l]==='and'||v[l]==='then'){
       const k=v[l+1]==='then'?l+2:l+1,f=lemmas.get(v[k]);if(!f||!span(l,k))break;
       if((f.base===v[k]||f.third===v[k])&&(!genuineNoun(v[k])||['eat','drink','meet','buy','see','watch','draw','read','take','visit','write','go','play'].includes(f.base)&&v[k+1]&&!['and','or','at','of','in','on','before','after'].includes(v[k+1]))&&f.past!==v[k])suggest(k,f.past,'이어지는 동작의 시제',`‘${d.past}’와 같은 때 일어난 행동이라면 두 번째 동작도 과거형 ‘${f.past}’로 맞춰요.`,123);
       break
      }
     }
    }
   };
   const asked=new Set();
   for(let i=0;i<n;i++){
    const x=v[i],a=v[i+1],b=v[i+2];
    if((i===0||i===1&&ask.has(v[0])||i===2&&v[0]==='how')&&(['do','does','did'].includes(x)||modal.has(x)||be.has(x))&&t[i+1]){
     const h=subjectAt(i+1);if(!h||!span(i,h.end))continue;
     asked.add(i+1);
     const j=h.end+1,f=lemmas.get(v[j]);
     if(be.has(x)){
      const out=getBe(h.p,x==='was'||x==='were'||pastTime);
      if(x!==out)suggest(i,out,'질문 속 주어와 동사',`질문에서도 ‘${original(h.from,h.end)}’에 맞는 be동사 ‘${out}’를 써요.`)
     }else if(f&&span(i,j)){
      const aux=['do','does','did'].includes(x)?x==='did'||pastTime?'did':h.p===3?'does':'do':x;
      if(x!==aux)suggest(i,aux,'질문을 시작하는 말',`주어와 시제에 맞게 ‘${aux}’로 물어보세요.`,142);
      if(f.base!==v[j]&&f.ing!==v[j])suggest(j,f.base,'질문 속 동사',`앞에서 ‘${aux}’를 썼으니 행동을 나타내는 말은 기본형 ‘${f.base}’로 써요.`,142)
     }
    }
   }
   if(['where','when','what','why','how'].includes(v[0])&&subjects.has(v[1])&&n>2&&span(0,2)&&(!v.some(x=>x==='that')&&chunk.trim().endsWith('?')||n<7&&!v.some(x=>be.has(x)&&x!==v[2]))){
    const f=lemmas.get(v[2]);
    if(f||be.has(v[2])){
     const h=subjectAt(1),past=pastTime||f&&pastOf(f,v[2]),auxWord=be.has(v[2])?getBe(h.p,pastTime||['was','were'].includes(v[2])):past?'did':h.p===3?'does':'do';
     add(0,2,cap(v[0])+' '+auxWord+' '+(v[1]==='i'?'I':v[1])+(be.has(v[2])?'':' '+f.base),'질문의 어순',`‘${cap(v[0])}’ 다음에 ‘${auxWord}’를 놓고 주어를 이어서 써요.${f?' 행동은 기본형으로 써요.':''}`,203);
     asked.add(1)
    }
   }
   for(let i=0;i<n;i++){
    if(asked.has(i)||handled.has(i))continue;
    const x=v[i],prev=v[i-1];
    const lead=!i||!span(i-1,i)||joins.has(prev)||times.has(prev)||['think','thought','believe','hope','know','knew','said','says','say','sure','feel','guess'].includes(prev);
    if(!lead&&!subjects.has(x))continue;
    if(i&&!lead&&['it','you'].includes(x))continue;
    if(!lead&&(['to','by','with','of','for','in','on','at','help','helped','let','made','make','saw','heard','do','did','does','can','could','would','should','will','when','where'].includes(prev)||be.has(prev)))continue;
    const h=subjectAt(i);if(!h||!t[h.end+1])continue;
    let j=h.end+1;
    while(j<n-1&&adverb.has(v[j])&&span(h.end,j+1)&&j-h.end<4)j++;
    predAt(h,j,false);i=h.end
   }


   for(let i=0;i<n;i++){
    if(handled.has(i)||!span(i,i+1))continue;
    const x=v[i],a=v[i+1],b=v[i+2],c=v[i+3],prev=v[i-1],f=lemmas.get(x),g=lemmas.get(a),l=lemmas.get(b);
    if(x==='if'&&i===0&&subjects.has(a)&&b==='will'&&verbs.has(c)&&v.slice(i+4).includes('will')&&span(i,i+3)){
     const out=['she','he','it'].includes(a)?verbs.get(c).third:c;
     add(i+2,i+3,out,'조건을 나타내는 if','미래의 일을 조건으로 말할 때 if가 이끄는 부분은 보통 현재형을 써요. 뒤에 오는 결과에 will을 남겨요.',141)
    }
    if(x==='be'&&prev==='to'&&countable.has(a)&&(!b||joins.has(b)||rel.has(b)||times.has(b)))suggest(i+1,aAn(a)+' '+a,'직업을 소개할 때','한 사람의 직업을 말할 때 ‘'+aAn(a)+' '+a+'’처럼 직업 앞에 a 또는 an을 써요.',139);
    if(i===0&&x==='me'&&a==='and'){
     const another=nounPhrase(i+2,true);
     if(another&&span(0,another.end)&&t[another.end+1])add(i,another.end,original(i+2,another.end)+' and I','주어로 쓰는 I','누가 행동했는지 말할 때는 me 대신 I를 써요. 함께한 사람을 먼저 소개하면 자연스러워요.',168)
    }
    if(i===0&&has(pronounForm,x)&&a!=='own'&&g&&!genuineNoun(a)&&!enAdj.has(a)&&!['and','or'].includes(a)){
     const p=x==='him'||x==='her'?3:x==='me'?1:2;
     add(i,i+1,pronounForm[x]+' '+show(i+1,g,p,pastTime),'누가 했나요?','행동하는 주인공을 나타낼 때는 ‘'+pronounForm[x]+'’로 시작해요.',155)
    }
    if(f&&(articlesV.has(f.base)||f.base==='play'&&a==='game')&&(!b||!span(i+1,i+2)||joins.has(b)||rel.has(b)||times.has(b)||['to','every','last','ago','today','now','very','too','everyday','there','here','yesterday'].includes(b))&&!article.has(prev)){
     const art=missingArticle(a,f.base);
     if(art&&t[i+1].w===a&&!['time','class','question','watch','drink','run','light','help','sleep','walk','rest','work'].includes(a)&&!(f.base==='play'&&special.has(a))){
      suggest(i+1,art+' '+a,art==='the'?'대상을 나타내는 the':'하나를 나타내는 말',art==='the'?(a==='ocean'?'바다를 가리킬 때는 ‘the ocean’이라고 해요.':'어느 대상을 말하는지 서로 알고 있다면 ‘the '+a+'’처럼 써요.'):'‘'+a+'’는 하나씩 셀 수 있어요. 한 개를 처음 말할 때 ‘'+art+' '+a+'’처럼 써요.',117)
     }
    }
    if(g&&g.base!==a&&(x==='to'&&['want','wants','wanted','hope','hopes','hoped','decide','decided','need','needs','like','likes','love','try','tried','plan','going','how','able','have','has','had','learn','learned','willing','wish','prefer'].includes(prev)||modal.has(x)&&g.ing===a)){
     suggest(i+1,g.base,'동사의 기본형','여기서는 ‘'+x+'’ 다음에 동사의 기본형이 와요. ‘'+x+' '+g.base+'’로 이어서 읽어 보세요.',150)
    }
    if(modal.has(x)&&be.has(a))suggest(i+1,'be','동사의 기본형','‘'+x+'’ 뒤에는 be동사도 기본형 be로 써요.',136);
    if(f&&gerundAfter.has(f.base)&&f.base!=='give'&&f.base!=='stop'&&a==='to'&&l&&span(i,i+2))add(i+1,i+2,l.ing,'동사 연결','‘'+x+'’ 뒤에 활동을 이어 쓸 때는 ‘'+l.ing+'’처럼 -ing 형태로 바꿔요.',143);
    if(f&&['enjoy','finish','keep','avoid','mind','practice','love','like'].includes(f.base)&&g&&g.base===a&&['play','go','swim','read','eat','write','run','draw','dance','sing','skate','learn','study','make','observe','ride','visit','take','do','cook','collect','listen'].includes(a)&&!['a','an','the','my','in','at','with','to','would','feel','look','looks','seem'].includes(prev)){
     suggest(i+1,g.ing,'활동 표현','어떤 활동인지 말하는 자리라서 ‘'+x+' '+g.ing+'’처럼 이어 써요.',126,true,['love','like'].includes(f.base)?['to '+a]:[])
    }
    if(f&&['go','come','travel','return'].includes(f.base)&&['the','my','our','his','her','their','your'].includes(a)&&(places.has(b)||definite.has(b))&&span(i,i+2)&&!fixedLoc.has(b)&&!['way','road','route','distance','direction'].includes(c)){
     if(!c||!span(i+2,i+3)||rel.has(c)||joins.has(c)||times.has(c)||['every','last','to','again'].includes(c))
      suggest(i+1,'to '+a,'목적지 앞의 to',`‘${x}’ 다음에 어디로 가는지 알려 줄 때 ‘to ${a} ${b}’처럼 목적지 앞에 to를 넣어요.`,148)
    }
    if(f&&f.base==='go'&&a==='to'&&['shopping','swimming','fishing','skating','hiking','camping','skiing','surfing','running'].includes(b)&&span(i+1,i+2)&&(!c||!span(i+2,i+3)||rel.has(c)||joins.has(c)||times.has(c)||['every','last','together'].includes(c)))
     add(i+1,i+2,b,'활동을 하러 가기',`무언가를 하러 간다는 뜻일 때는 ‘${x} ${b}’처럼 go와 -ing를 바로 이어 써요.`,152);
    if(f&&f.base==='do'&&a==='a'&&b==='picnic'&&span(i,i+2)&&!['table','basket','blanket'].includes(c)){
     const form=x==='did'||pastTime?'had':x==='does'?'has':x==='doing'?'having':x==='done'?'had':'have';
     suggest(i,form,'함께 쓰는 표현',`소풍을 즐겼다는 뜻은 ‘have a picnic’으로 나타내요. 이 문장에서는 ‘${form} a picnic’이라고 써 보세요.`,154)
    }
    if(f&&['go','come','walk','drive','fly','travel','run'].includes(f.base)&&places.has(a)&&!fixedLoc.has(a)&&!['school','summer','class','work'].includes(prev)&&!['school','class','work'].includes(b)){
     const place=(definite.has(a)?'the ':'')+named(a);
     suggest(i+1,'to '+place,'장소로 이동하기','어디로 가는지 말할 때 목적지 앞에 to를 넣어요. ‘'+x+' to '+place+'’로 이어서 말해 보세요.',126)
    }
    if((f&&['go','come','walk','return','get','arrive','travel','drive','fly','move'].includes(f.base)||x==='been')&&a==='to'&&fixedLoc.has(b)&&span(i,i+2)&&!['school','town','base','country','work'].includes(c))add(i+1,i+2,b,'장소 표현','‘'+b+'’에 방향이나 위치의 뜻이 들어 있으므로 앞에 to를 따로 붙이지 않아요.',141);
    if(x==='by'&&a==='walk'&&(!b||!span(i+1,i+2)||['and','every','with','to','because','from','today'].includes(b)))add(i,i+1,'on foot','이동 방법','‘걸어서’는 on foot이라고 해요. by bus, by car와 비교해 보세요.',147);
    if(x==='good'&&a==='in'&&b&&(/ing$/.test(b)||['math','english','soccer','science','sports'].includes(b)))suggest(i+1,'at','잘하는 일','어떤 일을 잘한다고 할 때는 good at 뒤에 활동이나 과목을 써요.',123,false);
    if(x==='interested'&&['on','at','about'].includes(a))suggest(i+1,'in','관심 있는 일','관심이 있는 대상을 말할 때 interested in으로 이어 써요.',123);
    if(x==='discuss'&&a==='about'&&b&&!/^\d+$/.test(b))add(i,i+1,'discuss','단어 연결','discuss가 이미 ‘~에 대해 이야기하다’라는 뜻이라 about을 덧붙이지 않아요.',121);
    if(x==='then'&&prev&&(/er$/.test(prev)||['more','less','better','worse','different'].includes(prev)||v[i-2]==='more'))suggest(i,'than','비교 표현','순서를 나타내는 then과 달리, 두 대상을 비교할 때는 than을 써요.',149);
    if(x==='more'&&['bigger','better','taller','smaller','smarter','faster','shorter','stronger','longer','worse','easier','happier','younger','older','healthier','quicker','prettier'].includes(a)||x==='most'&&['best','tallest','biggest','greatest','worst','fastest','smallest'].includes(a))add(i,i+1,a,'비교 표현','‘'+a+'’에 이미 비교하는 뜻이 있어요. 앞의 ‘'+x+'’는 빼요.',156);


    if(x==='there'&&be.has(a)&&span(i,i+2)){
     let k=i+2;
     if(b==='a'&&c==='lot'&&v[k+2]==='of')k+=3;
     else if(['lots','some','many','all','plenty'].includes(b)&&c==='of')k+=2;
     const h=nounPhrase(k,true,false);
     if(h&&span(i,h.end)){
      const wanted=getBe(h.p,pastTime||a==='was'||a==='were');
      if(wanted!==a)suggest(i+1,wanted,'There 뒤의 동사','‘'+original(k,h.end)+'’'+(h.p===2?'처럼 여럿이면':'처럼 하나이거나 셀 수 없는 말이면')+' ‘there '+wanted+'’로 써요.',166);
      else protect(t[i+1])
     }
    }
    if((['many','two','three','four','five','six','seven','eight','nine','ten','several','these','those'].includes(x)||+x>1)&&nouns.has(a)&&!plural.has(a)&&(!b||!span(i+1,i+2)||joins.has(b)||rel.has(b)||be.has(b)||times.has(b)||['old','ago','to','every','last','each'].includes(b)||lemmas.has(b)&&!nouns.has(b))&&nouns.get(a)!==a&&!mass.has(a)&&!['school','hundred','thousand','million','year','years','first','last','other'].includes(a))suggest(i+1,nouns.get(a),'여러 개 말하기','‘'+x+'’ 다음에는 여러 개를 가리키는 ‘'+nouns.get(a)+'’가 필요해요.',128);
    if(x==='much'&&plural.has(a))suggest(i,'many','수량 표현','‘'+a+'’는 하나씩 셀 수 있으므로 many로 수를 나타내요.',139);
    if(['a','an'].includes(x)&&plural.has(a)&&!nouns.has(a)&&a!=='series'&&(!b||!span(i+1,i+2)||be.has(b)||rel.has(b)||joins.has(b))){
     let pair=Array.from(nouns).find(r=>r[1]===a);
     if(pair)add(i,i+1,aAn(pair[0])+' '+pair[0],'하나와 여러 개','‘'+x+'’는 하나를 뜻해요. 하나라면 ‘'+pair[0]+'’, 여럿이라면 ‘'+a+'’만 써요.',131,true,[a])
    }
    if(['year','years'].includes(a)&&b==='old'&&(/^\d+$/.test(x)||['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'].includes(x))&&span(i,i+2))suggest(i+1,x==='one'||x==='1'?'year':'years','나이 말하기','한 살이면 one year old, 두 살부터는 years old로 말해요.',136);
    if(i>0&&has(objectForm,a)&&f&&['help','ask','invite','call','tell','see','meet','like','watch','give','love','teach'].includes(f.base)&&(!b||!span(i+1,i+2)||rel.has(b)||joins.has(b)||['to','again','today','yesterday'].includes(b)))suggest(i+1,objectForm[a],'행동을 받는 사람','‘'+x+'’ 뒤에서 행동의 대상이 되는 말은 ‘'+objectForm[a]+'’로 써요.',139);
    if((x==='because'||x==='although'||x==='though')&&i===0){
     const extra=x==='because'?'so':'but',k=v.indexOf(extra);
     if(k>2&&t[k+1]&&/,/.test(text.slice(t[k-1].e,t[k].s))&&span(k,k+1)&&subjects.has(v[k+1]))add(k,k+1,t[k+1].w,'두 문장 연결하기','이미 ‘'+t[0].w+'’로 앞 문장을 시작했으므로 뒤에 다시 ‘'+extra+'’를 붙이지 않아도 돼요.',165)
    }
    if(i>=2&&['i','he','she','it','they','we','you'].includes(a)&&b&&span(i,i+2)&&(be.has(b)||lemmas.has(b))&&['there','yesterday','home','today','ago','happy','park','school','zoo','fun','together'].includes(x)&&!['that','when','where','if','because'].includes(v[i-1])&&!['when','if','after','before','because','although','since','while','as','until'].includes(v[0])&&v.slice(0,i).some(w=>lemmas.has(w)||be.has(w))){
     add(i,i+1,t[i].w+'. '+cap(a),'문장 나누기','앞의 이야기가 끝나고 다른 문장이 시작되는지 확인해요. 그렇다면 마침표를 쓰고 새 문장을 대문자로 시작해요.',133,false)
    }
   }
  }
  return {covered}
 }
 return {inspect}
})();
