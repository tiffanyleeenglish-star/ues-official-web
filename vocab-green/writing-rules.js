
'use strict';
const EnglishReview=(()=>{
 const set=s=>new Set(s.split(' ')),cap=s=>s.slice(0,1).toUpperCase()+s.slice(1),has=(m,k)=>Object.prototype.hasOwnProperty.call(m,k);
 const dict=s=>Object.fromEntries(s.split(' ').map(w=>w.split(':')));
 const forms=new Map(),past=new Map(),done=new Map(),miss=new Map(),back=new Map();
 const third=v=>v==='have'?'has':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':/(?:sh|ch|x|ss|zz|go|do)$/.test(v)?v+'es':v+'s';
 const ing=v=>({run:'running',swim:'swimming',get:'getting',sit:'sitting',put:'putting',win:'winning',stop:'stopping',plan:'planning',shop:'shopping',begin:'beginning',hit:'hitting',prefer:'preferring',cut:'cutting'})[v]||((/[^e]e$/.test(v)?v.slice(0,-1):v)+'ing');
 const source=`go:went:gone eat:ate:eaten see:saw:seen do:did:done have:had write:wrote:written take:took:taken give:gave:given get:got:gotten buy:bought bring:brought teach:taught catch:caught think:thought know:knew:known drink:drank:drunk swim:swam:swum run:ran:run come:came:come make:made find:found say:said tell:told feel:felt begin:began:begun break:broke:broken build:built choose:chose:chosen draw:drew:drawn drive:drove:driven fall:fell:fallen fly:flew:flown forget:forgot:forgotten grow:grew:grown hear:heard keep:kept leave:left meet:met pay:paid put:put read:read ride:rode:ridden sing:sang:sung sleep:slept speak:spoke:spoken spend:spent stand:stood sit:sat win:won wear:wore:worn understand:understood lose:lost cut:cut send:sent throw:threw:thrown hurt:hurt hold:held sell:sold wake:woke:woken become:became:become hide:hid:hidden hit:hit stop:stopped plan:planned shop:shopped prefer:preferred show:showed:shown play study try enjoy use like love want need hope wish decide help visit stay live work walk look watch dance listen talk ask answer wash clean open close bake cook wait start finish smile move jump rain snow exercise skate travel kick climb save arrive follow learn invite call collect protect share return happen seem sound explain change remember hate believe notice turn cheer carry push pull shout laugh join miss practice brush fix worry cry allow hunt agree reach pass promise refuse paint pick plant dream prepare create explore`;
 for(const el of source.split(' ')){
  const [v,irreg,pp]=el.split(':'),ed=v+(v.endsWith('e')?'d':'ed'),p=irreg||(/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':ed);
  past.set(v,p);done.set(v,pp||p);back.set(p,v);
  for(const f of [v,third(v),p,pp||p])forms.set(f,v);
  if(ed!==p&&ed!==pp)miss.set(ed,v)
 }
 for(const [e,w] of Object.entries(dict('runned:run swimmed:swim sitted:sit getted:get cutted:cut')))miss.set(e,w);
 const nouns='apple animal banana bird book brother building cake car cat chair child:children class:classes classmate computer cookie country:countries cousin day dog egg example family:families flower friend game gift girl grape idea kid lesson minute monkey month orange page parent pen pencil person:people picture place question reason sandwich:sandwiches school sentence sister student story:stories teacher thing time toy tree turtle week word year boy city:cities fox:foxes bus:buses box:boxes baby:babies beach:beaches foot:feet mouse:mice tooth:teeth woman:women man:men'.split(' ');
 const plurals=Object.fromEntries(nouns.map(k=>{const [w,p]=k.split(':');return [w,p||w+'s']}));
 const correct=dict("freind:friend freinds:friends frend:friend becuse:because becaus:because becuase:because beacuse:because beacause:because becouse:because beutiful:beautiful beautifull:beautiful beatiful:beautiful yesturday:yesterday yestarday:yesterday yestoday:yesterday tommorow:tomorrow tomorow:tomorrow teh:the hte:the realy:really realyy:really peaple:people pepole:people hapy:happy littel:little intresting:interesting recieve:receive seperate:separate diffent:different diferent:different enviroment:environment definately:definitely grammer:grammar writting:writing studing:studying shoping:shopping swiming:swimming runing:running makeing:making playd:played studeid:studied stoped:stopped happend:happened favrite:favorite favorit:favorite answear:answer beter:better wich:which shcool:school schoool:school scool:school allways:always anwer:answer liek:like thier:their tounge:tongue enought:enough dont:don't doesnt:doesn't didnt:didn't isnt:isn't arent:aren't wasnt:wasn't werent:weren't havent:haven't hasnt:hasn't couldnt:couldn't shouldnt:shouldn't wouldnt:wouldn't im:I'm ive:I've youre:you're theyre:they're thats:that's gose:goes childs:children childrens:children mens:men womens:women foots:feet tooths:teeth homeworks:homework informations:information advices:advice");
 const names=set("english korean korea seoul japan china canada australia american french sunday monday tuesday wednesday thursday friday saturday january february april june july august september october november december christmas halloween");
 const one=set('he she it everyone everybody someone somebody nobody something everything nothing anyone anybody');
 const multi=set('we you they people children men women feet teeth mice'),subjects=set('i he she it we you they');
 const named=set('friend brother sister father mother mom dad grandma grandpa family teacher fox monkey dog cat bird boy girl student animal cousin rabbit elephant lion tiger turtle whale author writer character man woman child baby water weather class team story book school city plant tree person reef sun earth');
 const many=new Set([...Object.values(plurals),'corals','predators','monkeys','kids']);
 const det=set('the a an my his her our their your this that each every its'),adv=set('always usually sometimes never often really also still just already finally seldom rarely'),be=set('is are am was were');
 const aux=set("can could will would must may might shall should can't couldn't won't wouldn't shouldn't didn't doesn't don't did does cannot mustn't");
 const qty=set('two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty many several both these those');
 const activity=set('go study play eat write run swim make listen watch walk ride dance sing cook read draw paint bake learn');
 const location=set('park zoo library museum beach playground mall cinema supermarket airport store aquarium hospital pool mountains restroom bathroom');
 const job=set('teacher student doctor nurse writer scientist singer friend boy girl child farmer pilot player artist engineer brother sister chef firefighter dancer policeman person monkey fox animal lion tiger');
 function segment(text){
  const ss=[];let start=0;
  function take(end){
   const chunk=text.slice(start,end),tokens=[];
   for(const m of chunk.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*|\d+/g)){
    const w=m[0],s=start+m.index;tokens.push({s,e:s+w.length,w,v:w.toLowerCase().replace(/’/g,"'")})
   }
   if(tokens.length)ss.push({from:start,end,chunk,tokens,i:ss.length+1});start=end
  }
  for(let i=0;i<text.length;i++){
   if(text[i]==='\n'){take(i);start=i+1;continue}
   if(!/[.?!]/.test(text[i]))continue;
   if(text[i]==='.'&&(/\d/.test(text[i-1]||'')&&/\d/.test(text[i+1]||'')||/\b(?:mr|ms|mrs|dr|prof|jr|st|vs|e\.g|i\.e)$/i.test(text.slice(Math.max(0,i-6),i))||/[a-z]/.test(text[i+1]||'')))continue;
   while(i+1<text.length&&/[.?!'"”’)]/.test(text[i+1]))i++;
   take(i+1)
  }
  take(text.length);return ss
 }
 const wording={
  Spelling:['철자','빠지거나 순서가 바뀐 글자가 있는지 확인해요. 여러 단어 중 내가 쓰려던 뜻과 맞는 것을 골라요.'],
  Agreement:['주어와 동사','문장에서 누가 행동하는지 먼저 찾고, 한 명인지 여러 명인지에 맞춰 동사의 형태를 골라요.'],
  Repetition:['단어 반복','같은 말을 강조하려고 쓴 것인지 확인하고, 실수로 반복했다면 하나만 남겨요.'],
  Capitalization:['대문자','문장의 첫 글자와 사람, 나라, 언어의 이름은 대문자로 시작해요.'],
  Punctuation:['문장부호','어디서 문장을 끊거나 이어 읽는지 소리 내어 확인해 보세요.'],
  Grammar:['문장 구조','주어와 동사, 앞뒤에 이어지는 표현이 잘 맞는지 확인해요.'],
  WordChoice:['단어 선택','앞뒤 문장을 읽고 뜻에 맞는 낱말이나 표현을 골라요.'],
  Formatting:['띄어쓰기','단어와 문장부호 사이의 간격을 살펴보세요.'],
  Redundancy:['겹치는 말','같은 뜻이 겹치면 한 번만 써도 의미가 잘 전달돼요.'],
  Enhancement:['표현 다듬기','나타내려는 느낌과 어울릴 때만 이 표현을 골라요.']
 };
 function review(text,external=[]){
  const ss=segment(text),pool=[];
  function put(s,e,after,kind,why,weight=50,enabled=true,extra=[],detail='',parts=null){
   const before=text.slice(s,e);if(!Number.isInteger(s)||s<0||e<s||e>text.length||typeof after!=='string'||before===after)return;
   pool.push({s,e,before,after,kind,why,parts,weight,enabled,choices:[...new Set([after,...extra])].filter(x=>x!==before),detail})
  }
  const syntax=typeof GrammarDesk==='undefined'?{covered:new Set()}:GrammarDesk.inspect(text,ss,put);
  for(const {tokens:t,chunk} of ss){
   const v=t.map(o=>o.v),n=t.length,span=(a,b)=>t[a]&&t[b]&&/^[a-zA-Z'’0-9 \t]+$/.test(text.slice(t[a].s,t[b].e));
   const fix=(i,out,label,why,w=80,last=i,ready=true)=>{
    if(!span(i,last))return;
    if(!i||/^[A-Z]/.test(t[i].w))out=cap(out);
    put(t[i].s,t[last].e,out,label,why,w,ready)
   };
   const pastTime=/\b(yesterday|yesturday|yestarday|last (?:night|weekend|year|week|month|summer|winter|spring|fall|sunday|monday|tuesday|wednesday|thursday|friday|saturday)|(?:days?|weeks?|months?|years?) ago)\b/i.test(chunk)&&!/\b(?:now|today|every|usually|tomorrow|always|since|if|still)\b/i.test(chunk);
   let firstVerb=true;
   for(let i=0;i<n;i++){
    const x=v[i],a=v[i+1],b=v[i+2],p=v[i-1],word=t[i].w;
    if(!i&&/^[a-z]/.test(word)&&/^[\s“"'([{]*[a-zA-Z]/.test(chunk))fix(i,cap(word),'대문자','문장을 시작하는 낱말의 첫 글자는 대문자로 써요.',40);
    if(/^i(?:['’](?:m|ll|d|ve))?$/.test(word))fix(i,cap(word),'대문자','나를 뜻하는 I는 문장 중간에서도 대문자로 써요.',55);
    if(names.has(x))fix(i,cap(x),'대문자','언어, 나라, 도시, 요일과 달의 이름은 대문자로 시작해요.',70);
    if(miss.has(x)){
     const base=miss.get(x),pp=['have','has','had',"i've","they've","we've"].includes(p),target=pp?done.get(base):past.get(base);
     fix(i,target,pp?'have 뒤의 동사':'지난 일 말하기',`${base}는 단순히 -ed를 붙이는 대신 ${pp?'have나 has 뒤에서':'과거의 일에'} ${target} 형태를 써요.`,87)
    }else if(has(correct,x)&&(!i||!/^[A-Z]/.test(word))){
     const out=correct[x],short=out.includes("'");
     fix(i,out,short?'줄임말':'철자',short?'두 말을 줄일 때 빠진 글자 자리에 작은따옴표를 써요.':`‘${out}’의 철자와 원래 쓴 단어를 한 글자씩 비교해 보세요.`,68)
    }
    if(x==='alot')fix(i,'a lot','띄어쓰기','a와 lot은 두 단어이므로 띄어 써요.');
    if(x==='everyday'&&i>0&&!span(i,i+1)&&!['an','is','the'].includes(p))fix(i,'every day','띄어쓰기','‘매일’은 every day로 띄어 쓰고, everyday는 everyday life처럼 ‘일상적인’이라는 뜻으로 써요.');
    if(!span(i,i+1))continue;
    if(x===a&&!['had','that','very','really','so','no','bye','go','yes','do','can','more'].includes(x)&&/^[a-z]+$/.test(x))fix(i,word,...wording.Repetition,58,i+1);
    if((x==='a'||x==='an')&&a.length>1&&/^[a-z]+$/.test(t[i+1].w)&&!/^(historic|herb)/.test(a)){
     const vowel=/^(honest|honor|hour|heir)/.test(a)||/^[aeiou]/.test(a)&&!/^(one\b|once\b|uni(corn|form|ver|que|t|on)|euro|ewe|user|usual|use|utensil|united|ufo)/.test(a);
     const article=vowel?'an':'a';
     if(article!==x)fix(i,article,'a와 an',`‘${a}’의 첫소리는 ${vowel?'모음':'자음'} 소리예요. 첫 글자보다 소리를 듣고 ${article}을 써요.`)
    }
    if((qty.has(x)||/^\d+$/.test(x)&&+x>1)&&has(plurals,a)&&(!span(i+1,i+2)||/^(and|or|in|on|at|with|to|for|is|are|were|was|from|of|but|who|ago|old|because|today|yesterday|every|last|here|there|near|by|that|under|when|during|playing|running|outside|inside)$/.test(b)))fix(i+1,plurals[a],'여러 개 말하기',`‘${x}’ 뒤에서는 여러 개를 가리키므로 ${a} 대신 ${plurals[a]} 형태를 써요.`);
    if((x==='many'||x==='much'&&a.endsWith('s'))&&['homework','homeworks','advice','advices','informations','information','water','money','furniture'].includes(a)){
     const noun=a.replace(/s$/,'');fix(i,`a lot of ${noun}`,'양을 나타내는 말',`${noun}는 보통 하나씩 세지 않아요. 양이 많다는 뜻으로 a lot of ${noun}라고 할 수 있어요.`,89,i+1)
    }
    if(['very','so'].includes(x)&&['like','love','want','enjoy'].includes(a)&&subjects.has(p))fix(i,'really','자연스러운 표현',`‘정말’이라는 뜻으로 ${a} 앞에 really를 써요.`);
    if(['go','went','goes','come','came','comes','going','coming','walk','walked','walks','returned'].includes(p)&&x==='to'&&a==='home'&&(!span(i+1,i+2)||['and','to','from','after','yesterday','now','every','with','last','early','late','at','today','because','by'].includes(b)))fix(i,'home','장소 표현','집으로 간다는 뜻의 go home, come home에서는 home 앞에 to를 쓰지 않아요.',86,i+1);
    if(['go','went','goes','going','come','came','walk','walked','drive','drove'].includes(p)&&x==='to'&&location.has(a)&&(!span(i+1,i+2)||['and','with','by','because','today','yesterday','every','on','at','in','to','after','last','this','for'].includes(b)))fix(i+1,'the '+a,'장소 표현',`어느 곳인지 서로 알고 있다면 the ${a}라고 표현해요.`);
    if(['listen','listens','listened','listening'].includes(x)&&['music','songs','him','her','me','them','us'].includes(a))fix(i,word+' to','자연스러운 표현','누군가의 말이나 음악을 듣는다는 뜻은 listen 뒤에 to를 넣어서 표현해요.');
    if(['want','wants','wanted','need','needs','needed','hope','hopes','hoped','plan','plans','planned','decide','decided','try','tries','tried'].includes(x)&&past.has(a)&&!['help','work','practice','love','sleep','exercise','drink','change','hope','travel','clean','open','warm','fresh','cool','light','sound','practice','change','watch','rest','support','care','water','rain','snow'].includes(a)&&(a!=='play'||b))fix(i+1,'to '+a,'동사 연결',`‘${x}’ 다음에 행동을 이을 때 to와 동사를 함께 써요.`);
    if((['enjoy','enjoys','enjoyed','finish','finished','keep','keeps','kept','like','likes','love','loves'].includes(x)||p==='hobby'&&x==='is')&&activity.has(a)&&!['study','make','go'].includes(a))fix(i+1,ing(a),'활동 표현',`활동의 이름을 말할 때 ${ing(a)}처럼 -ing를 붙여요.`);
    if(['enjoy','enjoys','enjoyed'].includes(x)&&a==='to'&&past.has(b))fix(i+1,ing(b),'동사 연결',`즐기는 활동은 enjoy 뒤에 ${ing(b)}처럼 -ing 형태로 써요.`,91,i+2);
    if(['is','am','was'].includes(x)&&job.has(a)&&p&&!['there','what','we','they'].includes(p)&&(!span(i+1,i+2)||['and','but','who','in','at','of','from','with','when','because','like'].includes(b)))fix(i+1,(/^[aeiou]/.test(a)?'an ':'a ')+a,'하나를 나타내는 말',`한 명이나 한 마리를 말할 때 ${a} 앞에 a 또는 an을 붙여요.`);
    const base=forms.get(a)||miss.get(a);
    if((aux.has(x)||x==='to'&&['want','wanted','wants','need','needs','like','likes','love','try','tried','had','going','hope','how'].includes(p))&&base&&base!==a&&!['left','thought','found','works','last'].includes(a))fix(i+1,base,'동사의 기본형',`${x} 뒤의 행동은 ${base}처럼 기본형으로 써요.`,95);
    if(['have','has','had'].includes(x)&&back.has(a)&&done.get(back.get(a))!==a&&subjects.has(p))fix(i+1,done.get(back.get(a)),'have 뒤의 동사',`${x}와 함께 쓰면 ${a} 대신 ${done.get(back.get(a))} 형태를 써요.`,91);
    if(x==='there'&&['is','was','are','were'].includes(a)&&(qty.has(b)||many.has(b)||['a','an','one'].includes(b))){
     const several=qty.has(b)||many.has(b),target=['is','are'].includes(a)?several?'are':'is':several?'were':'was';
     if(a!==target)fix(i+1,target,'주어와 동사',`뒤에 나오는 것이 ${several?'여러 개이므로':'하나이므로'} there ${target}로 시작해요.`,90)
    }

   (()=>{
    let person=one.has(x)?3:x==='i'?1:multi.has(x)?2:0;
    if(!person&&named.has(x)&&['best','older','younger','little','big','favorite','new','good','old'].includes(p)&&det.has(v[i-2])&&i===2)person=3;
    if(!person&&named.has(x)&&det.has(p)&&(!v[i-2]||!['with','of','at','for','to','in','by','and','or','let','saw','watch','make','help','from','on','about'].includes(v[i-2])))person=3;
    if(!person&&many.has(x)&&(!i||i===1&&det.has(p)))person=2;
    if(!person)return;
    if(p==='and'&&x==='i')person=2;
    const j=i+(adv.has(a)&&span(i,i+2)?2:1),verb=v[j],obj=v[j+1],inf=forms.get(verb);
    if(!span(i,j))return;
    const blocked=aux.has(p)||(det.has(p)&&(aux.has(v[i-2])||v[i-2]==='do'))||['to','was','were','am','is','are','let','made','help'].includes(p);
    const last=pastTime&&firstVerb&&j<8&&!blocked&&!['think','know','hope','remember','wonder'].includes(inf);
    if(inf||be.has(verb)||miss.has(verb))firstVerb=false;
    if(be.has(verb)){
     const then=last||['was','were'].includes(verb),target=then?(person===2?'were':'was'):person===1?'am':person===3?'is':'are';
     if(span(j,j+1)&&['go','goes','live','want','wants','agree','agrees','plays','eat','eats','know','knows','have','has','loves','went','ate','saw'].includes(obj)){
      const action=forms.get(obj),out=then||back.has(obj)?past.get(action):person===3?third(action):action;
      fix(j,out,'동사 고르기',`여기서 ${action} 자체가 행동을 나타내므로 ${verb}를 빼고 ${out}로 쓸 수 있어요.`,92,j+1,!['live','has'].includes(obj))
     }else if(verb!==target&&!(verb==='were'&&/\b(if|wish)\b/i.test(chunk)))fix(j,target,last?'지난 일 말하기':'주어와 동사',`주어 ‘${word}’에 맞춰 ‘${word} ${target}’로 써요. ${then?'지난 일을 말할 때 I, he, she, it에는 was를, we, you, they에는 were를 써요.':'I에는 am을, he, she, it에는 is를, we, you, they에는 are를 써요.'}`,88);
     return
    }
    if(["don't","doesn't","dont","doesnt"].includes(verb)){
     const target=last?"didn't":person===3?"doesn't":"don't";
     if(verb!==target)fix(j,target,'부정문',last?`지난 일에서 ‘하지 않았다’는 뜻은 didn't로 표현해요.`:`${word}에 맞춰 ${target}를 쓰고 뒤에는 동사의 기본형을 써요.`,87);
     const root=forms.get(obj);
     if(root&&root!==obj&&span(j,j+1))fix(j+1,root,'동사의 기본형',`${target} 뒤에서는 ${root}처럼 기본형을 써요.`,96);
     return
    }
    if(blocked||!inf||!(verb===inf||verb===third(inf)))return;
    if(!last&&back.has(verb)&&!['every','usually','often'].some(z=>v.includes(z)))return;
    if(inf==='have'&&last&&done.has(forms.get(obj))&&done.get(forms.get(obj))===obj)return;
    const wanted=last?past.get(inf):person===3?third(inf):inf;
    if(wanted!==verb)fix(j,wanted,last?'지난 일 말하기':'주어와 동사',last?`이미 지나간 때를 알려 주는 표현이 있어요. 동사를 과거형으로 바꿔 ‘${wanted}’처럼 써요.`:person===3?`${word}처럼 나와 상대방이 아닌 한 명이나 한 가지의 평소 행동은 ${wanted} 형태로 써요.`:`주어가 ${word}일 때 현재형 동사는 ${inf}처럼 끝에 -s를 붙이지 않아요.`,last?87:85);
   })()
   }

   const z=t[n-1];
   if(n>1&&/[A-Za-z0-9]$/.test(chunk.trim())&&text.slice(z.e).split('\n')[0].trim()===''){
    const question=/^(who|why|where|when|whose|what|how|which)$/.test(v[0])&&v.some(y=>be.has(y)||aux.has(y))||(be.has(v[0])||aux.has(v[0])||v[0]==='do')&&(subjects.has(v[1])||det.has(v[1]));
    put(z.e,z.e,question?'?':'.','문장부호',question?'묻는 말의 끝에는 물음표를 붙여요.':'어떤 일을 알려 주는 문장이 끝나면 마침표를 붙여요.',64);
   }

  }

  for(const m of text.matchAll(/[a-zA-Z] +(?=[.,?!])/g))put(m.index+1,m.index+m[0].length,'','띄어쓰기','앞 단어와 문장부호 사이는 띄지 않아요.',45);
  const offsets=[0];for(const ch of text)offsets.push(offsets[offsets.length-1]+ch.length);
  for(const z of external){
   if(!z.choices?.length||/Style|Readability|Regionalism|Enhancement|Nonstandard/.test(z.kind))continue;
   let s=offsets[z.start],e=offsets[z.end];
   if(text.slice(s,e)!==z.problem){s=z.start;e=z.end}
   if(text.slice(s,e)!==z.problem||!z.problem)continue;
   const spell=z.kind==='Spelling',opts=z.choices.filter(x=>x!==z.problem&&typeof x==='string');
   if(!opts.length||syntax.covered.has(s)||z.kind==='Capitalization'&&/^[A-Z][a-z]+$/.test(z.problem)&&/^[A-Z]+$/.test(opts[0])||spell&&(/^[A-Z]/.test(z.problem)||/\b(?:name is|named|called)\s*$/i.test(text.slice(0,s))))continue;
   let [kind,why]=has(wording,z.kind)?wording[z.kind]:['영어 표현','문맥에 맞는 표현인지 앞뒤 내용을 함께 읽어 보세요.'];
   if(/indefinite article/i.test(z.message))why='다음 낱말의 첫소리가 모음이면 an을, 자음이면 a를 써요.';
   if(/infinitive/i.test(z.message))why='앞에 있는 동사에 따라 뒤에 올 동사의 모양이 달라져요. to와 동사의 기본형이 필요한지 확인해요.';
   const ready=opts.length===1&&!/WordChoice|Redundancy|Miscellaneous|Typo|Malapropism/.test(z.kind)&&(!spell||opts[0].length>1);
   put(s,e,opts[0],kind,why,31,ready,opts.slice(1),z.message)
  }
  const accepted=[];
  for(const p of pool.sort((a,b)=>b.weight-a.weight)){
   if((p.weight<100&&syntax.covered.has(p.s))||accepted.some(q=>p.s===q.s||p.s<q.e&&q.s<p.e))continue;
   p.line=ss.find(o=>p.s>=o.from&&p.s<o.end)?.i||ss.find(o=>p.s===o.end)?.i||1;
   accepted.push(p)
  }
  return accepted.sort((a,b)=>a.s-b.s)

 }

 function revise(text,issues){
  let from=0,out='';
  for(const p of issues)if(p.enabled){out+=text.slice(from,p.s)+p.after;from=p.e}
  return out+text.slice(from)
 }
 return {review,segment,revise}
})();
