const LEXICON = {
 "allow": {
  "pos": "verb",
  "ko": "허락하다, ~하게 두다; 인정하다",
  "en": "to let someone do something or let something happen; to admit that something is true",
  "syn": "permit (허락하다), admit (인정하다), agree (동의하다)",
  "opp": "forbid (금지하다), prevent (막다)",
  "contrast": false,
  "tr": "부모님은 내가 밖에서 노는 것을 허락하신다."
 },
 "bitter": {
  "pos": "adjective",
  "ko": "맛이 쓴; 불쾌한; 화가 나거나 상처받은",
  "en": "(adj.) sharp and unpleasant; angry or hurt",
  "syn": "harsh (거친, 가혹한), unpleasant (불쾌한)",
  "opp": "sweet (단, 달콤한), mild (온화한)",
  "contrast": false,
  "tr": "그 약은 쓴맛이 난다."
 },
 "common": {
  "pos": "adjective",
  "ko": "흔한, 일반적인; 보통의",
  "en": "(adj.) found often; average",
  "syn": "familiar (익숙한), ordinary (평범한)",
  "opp": "unusual (특이한), odd (이상한)",
  "contrast": false,
  "tr": "봄에는 비가 자주 온다."
 },
 "faint": {
  "pos": "verb / adjective",
  "ko": "기절하다; 희미한, 분명하지 않은; 약한",
  "en": "(v.) to pass out (adj.) not clear; weak",
  "syn": "(adj.) unclear (불분명한), slight (희미한), faded (바랜)",
  "opp": "(adj.) clear (분명한), strong (강한)",
  "contrast": false,
  "tr": "우리는 밖에서 희미한 소리를 들었다."
 },
 "firm": {
  "pos": "adjective / noun",
  "ko": "단단한, 확고한; 회사, 업체",
  "en": "(adj.) solid; steady or strong (n.) a business or small company",
  "syn": "(adj.) hard (단단한)",
  "opp": "(adj.) soft (부드러운), weak (약한)",
  "contrast": false,
  "tr": "침대가 단단하게 느껴졌다."
 },
 "force": {
  "pos": "noun / verb",
  "ko": "힘, 힘의 작용; 힘으로 ~하게 하다, 강요하다",
  "en": "(n.) strength; power (v.) to cause to do something by using strength or power",
  "syn": "(n.) might (힘), power (힘); (v.) compel (강요하다), make (~하게 하다)",
  "opp": "(n.) weakness (약함)",
  "contrast": false,
  "tr": "바람의 힘에 나뭇가지 하나가 부러졌다."
 },
 "goal": {
  "pos": "noun",
  "ko": "목표; 경기에서의 골문 또는 득점",
  "en": "something you want to achieve; the area a ball or puck must enter to score, or the point scored",
  "syn": "target (목표), aim (목표), plan (계획)",
  "opp": "starting point (출발점)",
  "contrast": true,
  "tr": "내 목표는 책 열 권을 읽는 것이다."
 },
 "patient": {
  "pos": "noun / adjective",
  "ko": "환자; 참을성 있는, 차분히 기다릴 수 있는",
  "en": "(n.) a person getting medical care (adj.) able to stay calm when faced with pain, trouble, or a long wait",
  "syn": "(adj.) calm (차분한), tolerant (너그러운), understanding (이해심 있는)",
  "opp": "(adj.) impatient (참을성 없는), anxious (초조한)",
  "contrast": false,
  "tr": "기다리는 동안 조금만 참아 줘."
 },
 "prefer": {
  "pos": "verb",
  "ko": "더 좋아하다, 선호하다; ~을 선택하는 편이다",
  "en": "(v.) to like better than others; to tend to choose",
  "syn": "favor (선호하다), like better (더 좋아하다)",
  "opp": "like less (덜 좋아하다), reject (선택하지 않고 거절하다)",
  "contrast": true,
  "tr": "나는 배보다 사과를 더 좋아한다."
 },
 "trace": {
  "pos": "noun / verb",
  "ko": "흔적, 자취; 선을 따라 베껴 그리다",
  "en": "(n.) a small amount left behind showing that something was there (v.) to copy by following over the lines of something as seen through a sheet of paper",
  "syn": "(n.) mark (흔적), sign (표시), track (자취); (v.) outline (윤곽을 따라 그리다)",
  "opp": "absence of any sign (아무런 흔적이 없음)",
  "contrast": true,
  "tr": "우리는 바닥에서 진흙 자국을 발견했다."
 },
 "aim": {
  "pos": "verb / noun",
  "ko": "조준하다, 겨냥하다; 목적, 목표",
  "en": "(v.) to point or direct at a target (n.) a purpose or goal",
  "syn": "(v.) point (겨누다), direct (향하게 하다); (n.) purpose (목적), target (목표)",
  "opp": "aimlessness (목적이 없음)",
  "contrast": true,
  "tr": "목표물을 신중하게 겨냥해."
 },
 "aware": {
  "pos": "adjective",
  "ko": "알고 있는, 인식하고 있는, 알아차린",
  "en": "knowing about something or noticing it",
  "syn": "conscious (의식하는), mindful (유의하는), informed (잘 알고 있는)",
  "opp": "unaware (모르는), oblivious (알아차리지 못하는)",
  "contrast": false,
  "tr": "새 규칙을 알고 있니?"
 },
 "defeat": {
  "pos": "verb / noun",
  "ko": "이기다, 물리치다; 패배, 실패",
  "en": "(v.) to beat in a game or battle (n.) loss; failure",
  "syn": "(v.) conquer (정복하다), overcome (이기다); (n.) downfall (몰락)",
  "opp": "(n.) win (승리)",
  "contrast": false,
  "tr": "우리 팀은 우승 팀을 이기고 싶어 한다."
 },
 "drift": {
  "pos": "verb",
  "ko": "물이나 바람에 떠밀려 이동하다; 떠다니다, 헤매다",
  "en": "(v.) to be carried away by water or air",
  "syn": "float (떠다니다); wander (헤매다), stray (길을 벗어나다)",
  "opp": "stay anchored (닻을 내리고 고정돼 있다)",
  "contrast": true,
  "tr": "구름이 하늘을 가로질러 흘러간다."
 },
 "mild": {
  "pos": "adjective",
  "ko": "온화한, 부드러운; 심하지 않은",
  "en": "(adj.) gentle, not harsh",
  "syn": "calm (차분한); warm (따뜻한)",
  "opp": "strong (강한)",
  "contrast": false,
  "tr": "우리는 온화한 날씨를 즐겼다."
 },
 "pause": {
  "pos": "verb / noun",
  "ko": "잠시 멈추다; 짧은 멈춤, 일시 정지",
  "en": "(v.) to stop for a short time (n.) a short stop",
  "syn": "(v.) halt (멈추다); (n.) break (중단, 휴식)",
  "opp": "(v.) continue (계속하다), proceed (계속 진행하다)",
  "contrast": false,
  "tr": "영상을 잠깐 멈춰 주세요."
 },
 "refuse": {
  "pos": "verb",
  "ko": "거절하다, 거부하다; 받아들이지 않다",
  "en": "(v.) to not accept or agree to something",
  "syn": "deny (거부하다), reject (거절하다)",
  "opp": "accept (받아들이다), agree (동의하다)",
  "contrast": false,
  "tr": "나는 절대 포기하지 않을 거야."
 },
 "route": {
  "pos": "noun",
  "ko": "길, 경로, 노선",
  "en": "(n.) a road or way of travel between two places",
  "syn": "path (길), course (경로)",
  "opp": "dead end (막다른 길)",
  "contrast": true,
  "tr": "이 길은 공원으로 이어진다."
 },
 "ruin": {
  "pos": "verb",
  "ko": "망치다, 파괴하다, 훼손하다",
  "en": "(v.) to destroy or damage something",
  "syn": "break (망가뜨리다), wreck (파괴하다), spoil (망치다)",
  "opp": "save (구하다/보존하다), fix (고치다), restore (복구하다)",
  "contrast": false,
  "tr": "비가 많이 오면 소풍을 망칠 수 있다."
 },
 "solid": {
  "pos": "adjective",
  "ko": "고체의, 단단한; 튼튼한, 믿을 만한",
  "en": "having a fixed shape; firm, strong, or reliable",
  "syn": "hard (단단한), firm (견고한)",
  "opp": "weak (약한), flimsy (허술한)",
  "contrast": false,
  "tr": "얼음은 고체 상태의 물이다."
 },
 "active": {
  "pos": "adjective",
  "ko": "활동적인, 적극적인; 움직임이 많은",
  "en": "(adj.) taking action; full of movement",
  "syn": "lively (활기찬), busy (바쁜), energetic (에너지 넘치는)",
  "opp": "slow (느린), lazy (게으른), passive (수동적인)",
  "contrast": false,
  "tr": "우리 강아지는 아주 활동적이다."
 },
 "bargain": {
  "pos": "noun / verb",
  "ko": "합의, 거래; 싸게 산 물건, 좋은 거래; 흥정하다",
  "en": "(n.) an agreement between two people or groups; something sold cheaply; a good deal (v.) to ask for a lower price; to agree to sell something for less",
  "syn": "(n.) steal (아주 싸게 산 물건); (v.) haggle (흥정하다)",
  "opp": "rip-off (바가지 거래), bad deal (불리한 거래)",
  "contrast": true,
  "tr": "이 외투는 아주 싸게 잘 샀다."
 },
 "gasp": {
  "pos": "verb / noun",
  "ko": "숨을 급히 들이쉬다, 숨이 턱 막히다; 헐떡임",
  "en": "(v.) to breathe in quickly or have trouble breathing because of fear or shock; to catch one’s breath (n.) the act of gasping or panting",
  "syn": "(v.) pant (헐떡이다)",
  "opp": "breathe steadily (고르게 숨 쉬다)",
  "contrast": true,
  "tr": "차가운 물에 나는 숨이 턱 막혔다."
 },
 "loyal": {
  "pos": "adjective",
  "ko": "충성스러운, 충실한",
  "en": "(adj.) faithful to one’s country, a person, or an idea",
  "syn": "faithful (충실한), devoted (헌신적인), true (변함없는)",
  "opp": "unfaithful (불충실한), treacherous (배신하는)",
  "contrast": false,
  "tr": "의리 있는 친구는 약속을 지킨다."
 },
 "resource": {
  "pos": "noun",
  "ko": "자원; 유용한 물자, 자료, 정보의 원천",
  "en": "(n.) a source of useful supplies, materials, or information",
  "syn": "supply (공급, 자원)",
  "opp": "shortage (부족), lack of supplies (물자 부족)",
  "contrast": true,
  "tr": "물은 중요한 자원이다."
 },
 "sensitive": {
  "pos": "adjective",
  "ko": "민감한, 예민한; 쉽게 상처받거나 영향을 받는",
  "en": "(adj.) reacting to something quickly; easily hurt or bothered",
  "syn": "touchy (예민한), delicate (민감한, 섬세한)",
  "opp": "insensitive (무감각한), uncaring (무관심한)",
  "contrast": false,
  "tr": "내 피부는 햇빛에 민감하다."
 },
 "struggle": {
  "pos": "noun / verb",
  "ko": "큰 노력, 분투, 싸움; 애쓰다, 힘껏 노력하다, 싸우다",
  "en": "(n.) an enormous effort or attempt; a battle (v.) to try hard; to make a great effort; to fight",
  "syn": "(v.) strive (애쓰다), wrestle (씨름하다)",
  "opp": "give up (포기하다), succeed easily (쉽게 해내다)",
  "contrast": true,
  "tr": "어린 새들은 처음에는 날려고 애쓴다."
 },
 "value": {
  "pos": "noun / verb",
  "ko": "중요성, 가치, 값; 가치를 매기다, 높이 평가하다",
  "en": "(n.) something important; the worth of something; an amount (v.) to estimate the worth of; to think highly of",
  "syn": "(n.) importance (중요성); (v.) assess (평가하다), price (값을 매기다), treasure (소중히 여기다)",
  "opp": "(v.) scorn (경멸하다), reject (거부하다)",
  "contrast": false,
  "tr": "나는 너와의 우정을 소중히 여긴다."
 },
 "vary": {
  "pos": "verb",
  "ko": "다르게 하다, 변화시키다; 달라지다",
  "en": "(v.) to do in a new way; to make different; to change",
  "syn": "alter (바꾸다)",
  "opp": "stay the same (같은 상태로 유지되다), remain constant (일정하게 유지되다)",
  "contrast": false,
  "tr": "가격은 가게마다 다르다."
 },
 "wander": {
  "pos": "verb",
  "ko": "정처 없이 돌아다니다, 헤매다; 길을 잃다",
  "en": "(v.) to move around without a plan or goal; to get lost",
  "syn": "roam (돌아다니다), ramble (정처 없이 걷다), stray (헤매다)",
  "opp": "stay (머무르다), remain (남아 있다)",
  "contrast": false,
  "tr": "우리는 정원을 이리저리 거닌다."
 },
 "capture": {
  "pos": "noun / verb",
  "ko": "포획, 붙잡음, 점령 / 붙잡다, 관심을 사로잡다",
  "en": "(n.) the act of catching or gaining control by force or skill (v.) to grab and hold onto; to hold the attention of",
  "syn": "(v.) catch (잡다), seize (붙잡다), clutch (움켜잡다), grasp (꽉 잡다)",
  "opp": "(v.) lose (잃다), release (풀어주다)",
  "contrast": false,
  "tr": "그 카메라는 움직이는 새를 포착할 수 있다."
 },
 "coward": {
  "pos": "noun",
  "ko": "겁쟁이, 비겁한 사람",
  "en": "(n.) one who has no courage or gets scared easily",
  "syn": "weakling (약한 사람), wimp (겁쟁이)",
  "opp": "hero (영웅)",
  "contrast": false,
  "tr": "이야기에서는 겁 많은 기사를 겁쟁이라고 부른다."
 },
 "exclaim": {
  "pos": "verb",
  "ko": "외치다, 감정을 담아 큰 소리로 말하다",
  "en": "(v.) to speak with strong feelings or emotions; to cry out",
  "syn": "yell (소리치다), shout (외치다)",
  "opp": "whisper (속삭이다), murmur (중얼거리다)",
  "contrast": false,
  "tr": "그녀는 깜짝 놀라 기뻐하며 소리쳤다."
 },
 "gloomy": {
  "pos": "adjective",
  "ko": "어두운, 음침한; 우울한, 침울한",
  "en": "dark or dim; sad or without hope",
  "syn": "dim (어두운), bleak (암울한), unhappy (우울한), miserable (비참한)",
  "opp": "bright (밝은); happy (행복한), cheerful (명랑한)",
  "contrast": false,
  "tr": "폭풍이 오기 전 하늘이 어두워 보였다."
 },
 "insist": {
  "pos": "verb",
  "ko": "주장하다, 우기다; 단호하게 요구하다",
  "en": "(v.) to state something or make a demand firmly",
  "syn": "declare (선언하다/주장하다), maintain (주장하다), stress (강조하다), require (요구하다)",
  "opp": "yield (양보하다), give in (뜻을 굽히다)",
  "contrast": false,
  "tr": "나는 꼭 진실을 말하겠다고 고집한다."
 },
 "passage": {
  "pos": "noun",
  "ko": "통행, 이동, 여행; 통로; 글이나 음악의 한 부분, 구절",
  "en": "(n.) the act of moving from one place to another; a trip by sea or by air; a way in or out; a part of a written work or piece of music",
  "syn": "tunnel (터널), entrance (입구), exit (출구), opening (통로/입구); paragraph (문단), section (부분)",
  "opp": "blockage (막힘), barrier (장벽)",
  "contrast": true,
  "tr": "좁은 통로가 두 방을 연결한다."
 },
 "restless": {
  "pos": "adjective",
  "ko": "안절부절못하는, 쉬지 못하는; 잠을 이루지 못하는",
  "en": "(adj.) unable to rest, relax, or be still; without rest or sleep",
  "syn": "nervous (긴장한), uneasy (불안한), impatient (조급한)",
  "opp": "relaxed (편안한), peaceful (평온한), patient (참을성 있는)",
  "contrast": false,
  "tr": "가만히 있지 못하는 강아지가 이리저리 뛰었다."
 },
 "shallow": {
  "pos": "adjective",
  "ko": "얕은; 깊이가 없는, 피상적인",
  "en": "(adj.) not deep; not showing much thought",
  "syn": "not deep (깊지 않은), superficial (피상적인)",
  "opp": "deep (깊은)",
  "contrast": false,
  "tr": "우리는 얕은 물에서 놀았다."
 },
 "shatter": {
  "pos": "verb",
  "ko": "산산이 부수다; 큰 피해를 주다",
  "en": "(v.) to break into many pieces; to cause much damage",
  "syn": "smash (박살 내다), ruin (망치다)",
  "opp": "mend (고치다), put back together (다시 맞추다)",
  "contrast": true,
  "tr": "유리는 세게 떨어지면 산산조각이 날 수 있다."
 },
 "talent": {
  "pos": "noun",
  "ko": "재능, 재주, 소질",
  "en": "(n.) an ability to do something well; a skill or gift",
  "syn": "knack (재주, 소질)",
  "opp": "lack of skill (기량 부족), inability (능력 부족)",
  "contrast": false,
  "tr": "그녀는 음악에 재능이 있다."
 },
 "atmosphere": {
  "pos": "noun",
  "ko": "지구를 둘러싼 대기; 장소의 느낌이나 분위기",
  "en": "(n.) the air that surrounds Earth; the feeling or mood in a room or place",
  "syn": "air (공기), mood (분위기), environment (주변 환경)",
  "opp": "vacuum (공기가 없는 진공 상태)",
  "contrast": true,
  "tr": "지구에는 산소가 들어 있는 대기가 있다."
 },
 "brilliant": {
  "pos": "adjective",
  "ko": "빛나는, 눈부신; 매우 영리한",
  "en": "(adj.) sparkling or full of light; striking and shiny; very smart",
  "syn": "bright (밝은), shining (빛나는), vivid (선명한); clever (영리한)",
  "opp": "dull (흐릿한/둔한), lifeless (생기 없는)",
  "contrast": false,
  "tr": "눈부신 빛이 방 안을 가득 채웠다."
 },
 "convince": {
  "pos": "verb",
  "ko": "믿게 하다, 설득하다; 마음을 돌리다",
  "en": "(v.) to get someone to believe something or to do something; to win over",
  "syn": "persuade (설득하다), urge (권하다/재촉하다), coax (달래어 설득하다)",
  "opp": "dissuade (만류하다)",
  "contrast": false,
  "tr": "사실을 알면 너도 납득할 거야."
 },
 "endure": {
  "pos": "verb",
  "ko": "견디다, 참다; 오랫동안 같은 상태로 지속되다",
  "en": "(v.) to put up with; to continue in the same way for a long time",
  "syn": "suffer (견디다), bear (참다); withstand (견디다), last (지속되다)",
  "opp": "give up (포기하다), give out (힘이 다하다), fade (사라져 가다)",
  "contrast": false,
  "tr": "이 식물들은 추운 겨울을 견딘다."
 },
 "glance": {
  "pos": "verb / noun",
  "ko": "흘끗 보다, 비껴 맞고 튕겨 나가다; 흘끗 봄",
  "en": "(v.) to look quickly; to bounce off a surface and fly off to one side (n.) a quick look",
  "syn": "(v. & n.) glimpse (흘끗 봄), peek (엿봄)",
  "opp": "(v. & n.) stare (빤히 봄)",
  "contrast": false,
  "tr": "시계를 한번 흘끗 봐."
 },
 "harsh": {
  "pos": "adjective",
  "ko": "거칠고 불쾌한; 말투나 행동이 가혹하고 매정한",
  "en": "(adj.) rough or unpleasant to the senses; unkind in voice or behavior",
  "syn": "crude (거친); cruel (잔인한), severe (가혹한), demanding (힘든/까다로운)",
  "opp": "smooth (부드러운); pleasant (쾌적한), kind (친절한)",
  "contrast": false,
  "tr": "거센 바람에 얼굴이 따끔거렸다."
 },
 "plunge": {
  "pos": "verb / noun",
  "ko": "급히 떨어지다, 뛰어들다; 뛰어드는 일",
  "en": "(v.) to fall suddenly or dive into something (n.) a sudden fall or dive",
  "syn": "(v.) dive (뛰어들다), drop (떨어지다); (n.) dive (다이빙), sudden fall (급락)",
  "opp": "rise (오르다), soar (솟아오르다)",
  "contrast": false,
  "tr": "수영 선수들이 수영장으로 뛰어든다."
 },
 "precious": {
  "pos": "adjective",
  "ko": "매우 값비싼; 귀중한, 사랑받는, 소중한",
  "en": "(adj.) very high-priced; loved and adored",
  "syn": "valuable (귀중한), special (특별한)",
  "opp": "worthless (가치 없는), valueless (무가치한), ordinary (평범한)",
  "contrast": false,
  "tr": "이 가족사진은 내게 소중하다."
 },
 "swift": {
  "pos": "adjective",
  "ko": "빠른, 신속한; 반응이 재빠른",
  "en": "(adj.) able to move at a quick speed; quick to respond",
  "syn": "fast (빠른), rapid (신속한), speedy (재빠른), prompt (즉각적인)",
  "opp": "slow (느린), gradual (점진적인)",
  "contrast": false,
  "tr": "빠른 새 한 마리가 우리 옆을 날아갔다."
 },
 "unite": {
  "pos": "verb",
  "ko": "둘 이상의 부분을 하나로 합치다, 결합하다",
  "en": "(v.) to bring two or more parts together to make a whole",
  "syn": "join (합치다), combine (결합하다)",
  "opp": "break (분리하다/깨뜨리다), split (나누다), undo (풀다), divide (나누다)",
  "contrast": false,
  "tr": "팀은 문제를 해결하기 위해 힘을 합칠 것이다."
 },
 "border": {
  "pos": "noun / verb",
  "ko": "경계, 가장자리, 국경; ~와 접하다",
  "en": "the edge of an area or the line between two places; to be next to",
  "syn": "boundary (경계), edge (가장자리), adjoin (인접하다)",
  "opp": "interior (내부), center (중심)",
  "contrast": true,
  "tr": "마당 가장자리를 따라 꽃이 자란다."
 },
 "certain": {
  "pos": "adjective",
  "ko": "확실한, 틀림없는",
  "en": "sure about something; known to be true",
  "syn": "positive (확신하는), confident (자신 있는), definite (분명한), fixed (확정된), settled (정해진), agreed (합의된)",
  "opp": "uncertain (불확실한), unsure (확신이 없는), indefinite (분명하지 않은)",
  "contrast": false,
  "tr": "나는 문을 잠갔다고 확신한다."
 },
 "clasp": {
  "pos": "noun / verb",
  "ko": "걸쇠, 꽉 잡음; 잠그다, 단단히 붙잡다",
  "en": "a fastener or a tight hold; to fasten or hold tightly",
  "syn": "buckle (버클), grasp (꽉 잡음, 붙잡다), fasten (잠그다), seize (붙잡다)",
  "opp": "undo (풀다), loosen (느슨하게 하다), unfasten (잠금을 풀다)",
  "contrast": false,
  "tr": "두 손을 꼭 모아 주세요."
 },
 "depart": {
  "pos": "verb",
  "ko": "떠나다, 출발하다",
  "en": "to leave a place, often to begin a trip",
  "syn": "leave (떠나다), set out (출발하다)",
  "opp": "arrive (도착하다), stay (머무르다), remain (남아 있다)",
  "contrast": false,
  "tr": "기차는 정오에 출발할 것이다."
 },
 "fierce": {
  "pos": "adjective",
  "ko": "사나운, 거친, 맹렬한",
  "en": "very wild, violent, or strong",
  "syn": "cruel (잔인한), ferocious (흉포한)",
  "opp": "mild (온화한), gentle (순한), easygoing (느긋한)",
  "contrast": false,
  "tr": "거센 폭풍이 나무들을 뒤흔들었다."
 },
 "journey": {
  "pos": "noun / verb",
  "ko": "여행, 여정; 여행하다",
  "en": "a trip from one place to another; to travel",
  "syn": "expedition (탐험), tour (여행, 여행하다), voyage (항해), outing (나들이), trek (걸어서 여행하다), go (가다)",
  "opp": "stay put (한곳에 머무르다)",
  "contrast": true,
  "tr": "우리의 여행은 사흘이 걸렸다."
 },
 "observe": {
  "pos": "verb",
  "ko": "관찰하다, 주의 깊게 보다; 지키다",
  "en": "to watch closely or notice something; to follow a rule",
  "syn": "watch (지켜보다), notice (알아차리다), abide by (준수하다)",
  "opp": "overlook (못 보고 지나치다), ignore (무시하다), break (규칙을 어기다)",
  "contrast": false,
  "tr": "우리는 창문 너머로 새들을 관찰한다."
 },
 "superb": {
  "pos": "adjective",
  "ko": "훌륭한, 최고의, 매우 뛰어난",
  "en": "extremely good or impressive",
  "syn": "excellent (훌륭한), splendid (멋진), wonderful (훌륭한), marvelous (놀라운), magnificent (장대한, 훌륭한)",
  "opp": "inferior (열등한), ordinary (평범한), poor (형편없는)",
  "contrast": false,
  "tr": "요리사가 훌륭한 음식을 만들었다."
 },
 "treasure": {
  "pos": "noun / verb",
  "ko": "보물, 귀중품; 소중히 여기다, 아끼다",
  "en": "something of great value; to care about something very much",
  "syn": "wealth (부), riches (재산), cherish (소중히 여기다), prize (귀하게 여기다), appreciate (가치를 인정하다)",
  "opp": "neglect (소홀히 하다), disregard (무시하다)",
  "contrast": false,
  "tr": "상자 안에는 숨겨진 보물이 있었다."
 },
 "wisdom": {
  "pos": "noun",
  "ko": "지혜, 현명함",
  "en": "the ability to use knowledge and experience to make good choices",
  "syn": "judgment (판단력), understanding (이해), intelligence (지능)",
  "opp": "foolishness (어리석음), ignorance (무지)",
  "contrast": false,
  "tr": "할머니는 우리에게 지혜를 나눠 주신다."
 },
 "accuse": {
  "pos": "verb",
  "ko": "비난하다, 고발하다, 잘못을 지적하다",
  "en": "to say that someone has done something wrong",
  "syn": "blame (탓하다), charge (혐의를 제기하다), tattle on (이르다)",
  "opp": "clear (혐의를 벗겨 주다), absolve (책임을 면해 주다)",
  "contrast": false,
  "tr": "증거 없이 누군가를 탓하지 마세요."
 },
 "clever": {
  "pos": "adjective",
  "ko": "영리한, 똑똑한, 재치 있는",
  "en": "quick to understand or solve problems",
  "syn": "skillful (능숙한), cunning (영리한), sharp (눈치 빠른), intelligent (똑똑한)",
  "opp": "dull (둔한), unintelligent (지적이지 못한), foolish (어리석은), slow (이해가 느린)",
  "contrast": false,
  "tr": "영리한 아이가 퍼즐을 풀었다."
 },
 "coast": {
  "pos": "noun / verb",
  "ko": "해안; 힘을 들이지 않고 나아가다",
  "en": "the land beside the sea; to move along without using power or effort",
  "syn": "seashore (해변), seaside (바닷가), waterfront (물가), beach (해변), glide (미끄러지듯 움직이다)",
  "opp": "inland area (내륙 지역), pedal hard (페달을 힘껏 밟다)",
  "contrast": true,
  "tr": "우리는 해안을 따라 걸었다."
 },
 "delicate": {
  "pos": "adjective",
  "ko": "깨지기 쉬운, 섬세한, 조심해야 하는",
  "en": "easily damaged; needing care or skill",
  "syn": "dainty (섬세한), fragile (깨지기 쉬운), weak (약한), frail (연약한)",
  "opp": "sturdy (튼튼한), hard (단단한), coarse (거친), tough (질긴)",
  "contrast": false,
  "tr": "깨지기 쉬운 꽃병을 조심히 다루세요."
 },
 "explore": {
  "pos": "verb",
  "ko": "탐험하다, 조사하다, 자세히 살펴보다",
  "en": "to travel through a place to learn about it; to study something closely",
  "syn": "examine (살펴보다), investigate (조사하다), analyze (분석하다), search (찾다), research (연구하다)",
  "opp": "ignore (무시하다), leave unexplored (살펴보지 않고 두다)",
  "contrast": true,
  "tr": "우리는 숲을 탐험할 것이다."
 },
 "imitate": {
  "pos": "verb",
  "ko": "흉내 내다, 모방하다, 닮다",
  "en": "to copy what someone does or says; to look like something else",
  "syn": "mimic (흉내 내다), resemble (닮다), repeat (반복하다), reproduce (재현하다)",
  "opp": "invent (새로 만들어 내다), create an original (독창적인 것을 만들다)",
  "contrast": true,
  "tr": "앵무새는 내 목소리를 흉내 낼 수 있다."
 },
 "pierce": {
  "pos": "verb",
  "ko": "찌르다, 꿰뚫다, 구멍을 내다",
  "en": "to make a hole in something or go through it with a sharp point",
  "syn": "stab (찌르다), perforate (구멍을 뚫다), enter (들어가다), penetrate (관통하다)",
  "opp": "seal (막다), plug a hole (구멍을 메우다)",
  "contrast": true,
  "tr": "바늘은 천을 뚫을 수 있다."
 },
 "rare": {
  "pos": "adjective",
  "ko": "드문, 희귀한, 귀한; 덜 익힌",
  "en": "not often seen or found; unusually valuable; lightly cooked",
  "syn": "infrequent (드문), unusual (특이한), uncommon (흔하지 않은)",
  "opp": "frequent (빈번한), ordinary (평범한), usual (보통의), common (흔한), normal (일반적인), well-done (완전히 익힌)",
  "contrast": false,
  "tr": "이 희귀한 꽃은 이곳에서만 자란다."
 },
 "symbol": {
  "pos": "noun",
  "ko": "상징, 기호",
  "en": "something that stands for an idea or object; a written sign used in math",
  "syn": "mark (표시), sign (기호), token (상징), emblem (상징물)",
  "opp": "the thing itself (기호가 가리키는 실제 대상)",
  "contrast": true,
  "tr": "비둘기는 평화의 상징이다."
 },
 "triumph": {
  "pos": "noun / verb",
  "ko": "승리, 큰 성공; 승리하다, 성공하다",
  "en": "a great victory or the joy it brings; to win or succeed",
  "syn": "victory (승리), achievement (업적), overcome (극복하다), conquer (정복하다)",
  "opp": "loss (패배), defeat (패배), lose (지다)",
  "contrast": false,
  "tr": "팀은 승리를 축하했다."
 },
 "ancient": {
  "pos": "adjective",
  "ko": "아주 오래된, 고대의; 역사 초기에 속한",
  "en": "very old; belonging to a time long ago",
  "syn": "antique (아주 오래된, 고풍스러운), old-fashioned (구식의)",
  "opp": "new (새로운), recent (최근의)",
  "contrast": false,
  "tr": "우리는 고대 사원을 방문했다."
 },
 "climate": {
  "pos": "noun",
  "ko": "기후; 한 지역의 일반적인 날씨 상태",
  "en": "the usual weather of a place over many years",
  "syn": "long-term weather pattern (장기간의 날씨 양상), climatic conditions (기후 조건)",
  "opp": "daily weather (날마다 달라지는 날씨)",
  "contrast": true,
  "tr": "그 섬은 기후가 따뜻하다."
 },
 "cling": {
  "pos": "verb",
  "ko": "꼭 붙잡다, 매달리다; 애착을 갖다",
  "en": "to hold on tightly; to stay very close to someone or something",
  "syn": "stick (달라붙다), attach (붙이다, 달라붙다), grasp (꽉 잡다)",
  "opp": "release (놓다, 놓아주다)",
  "contrast": false,
  "tr": "젖은 나뭇잎이 신발에 달라붙는다."
 },
 "custom": {
  "pos": "noun",
  "ko": "관습, 풍습; 오랫동안 이어져 온 생활 방식",
  "en": "a way of doing things that a group of people has followed for a long time",
  "syn": "tradition (전통), habit (습관)",
  "opp": "break with tradition (전통에서 벗어나는 일)",
  "contrast": true,
  "tr": "선물을 주는 것은 명절 풍습이다."
 },
 "decay": {
  "pos": "verb / noun",
  "ko": "썩다, 부패하다, 쇠퇴하다; 부패, 쇠퇴",
  "en": "to rot or slowly fall apart; the process of breaking down",
  "syn": "(v.) rot (썩다), spoil (상하다), decompose (부패하다, 분해되다), disintegrate (분해되다, 붕괴하다); (n.) weakening (약화)",
  "opp": "(v.) flourish (번성하다), bloom (꽃피다), thrive (번성하다, 잘 자라다)",
  "contrast": false,
  "tr": "오래된 나뭇잎이 땅에서 썩는다."
 },
 "disturb": {
  "pos": "verb",
  "ko": "방해하다; 속상하게 하거나 불안하게 만들다",
  "en": "to interrupt someone or something; to make someone upset or worried",
  "syn": "interrupt (방해하다), stop (멈추게 하다), disrupt (혼란에 빠뜨리다), alarm (놀라게 하다)",
  "opp": "calm (진정시키다), soothe (달래다)",
  "contrast": false,
  "tr": "잠든 아기를 방해하지 말아 주세요."
 },
 "expose": {
  "pos": "verb",
  "ko": "드러내다, 노출시키다; 알리다, 폭로하다",
  "en": "to uncover something or make a secret known",
  "syn": "show (보여 주다), reveal (드러내다), disclose (공개하다), display (전시하다)",
  "opp": "cover (덮다), hide (숨기다), disguise (위장하다), mask (감추다)",
  "contrast": false,
  "tr": "강풍에 나무뿌리가 드러난다."
 },
 "perform": {
  "pos": "verb",
  "ko": "과업을 수행하다; 공연하다, 연기하다",
  "en": "to carry out a task; to act, sing, or play music for an audience",
  "syn": "carry out (수행하다), fulfill (완수하다), do (하다), act (연기하다), put on a show (공연하다)",
  "opp": "neglect a duty (의무를 소홀히 하다), fail to act (행동하지 않다)",
  "contrast": true,
  "tr": "아이들이 짧은 연극을 공연한다."
 },
 "remote": {
  "pos": "adjective",
  "ko": "거리나 시간상 멀리 떨어진, 외딴 / 가능성이 희박한",
  "en": "far away in place or time; very unlikely or slight",
  "syn": "faraway (멀리 떨어진), distant (먼), secluded (외딴, 고립된)",
  "opp": "near (가까운), nearby (인근의), likely (가능성이 큰)",
  "contrast": false,
  "tr": "그들은 외딴 마을에 산다."
 },
 "timid": {
  "pos": "adjective",
  "ko": "소심한, 겁이 많은; 용기나 자신감이 없는",
  "en": "shy or easily frightened; lacking courage or confidence",
  "syn": "cautious (조심스러운), shy (수줍은), meek (온순하고 소심한)",
  "opp": "bold (대담한), brash (거침없고 뻔뻔한), daring (용감한), determined (단호한), confident (자신감 있는)",
  "contrast": false,
  "tr": "겁이 많은 새끼 고양이는 의자 밑에 숨었다."
 },
 "ability": {
  "pos": "noun",
  "ko": "능력, 재능; 어떤 일을 해낼 수 있는 힘이나 기술",
  "en": "the power or skill to do something",
  "syn": "talent (재능), capacity (능력), capability (능력, 역량)",
  "opp": "inability (무능력), powerlessness (무력함)",
  "contrast": false,
  "tr": "연습하면 수영 실력이 좋아진다."
 },
 "avoid": {
  "pos": "verb",
  "ko": "피하다, 가까이하지 않다",
  "en": "to keep away from someone or something",
  "syn": "evade (피하다), escape (벗어나다, 피하다), elude (피하다)",
  "opp": "seek (찾다, 구하다)",
  "contrast": false,
  "tr": "우리는 차가 막히는 것을 피하려고 다른 길로 갔다."
 },
 "bashful": {
  "pos": "adjective",
  "ko": "수줍어하는, 사람들 앞에서 부끄러워하는",
  "en": "shy or uncomfortable around other people",
  "syn": "timid (소심한), reserved (말수가 적고 내성적인), awkward (어색한), uneasy (불편한, 불안한)",
  "opp": "bold (대담한), brash (거침없고 뻔뻔한), aggressive (공격적인), outgoing (외향적인)",
  "contrast": false,
  "tr": "수줍은 아이가 작은 목소리로 말했다."
 },
 "brief": {
  "pos": "adjective",
  "ko": "시간이나 길이가 짧은, 간단한; 양이 적은",
  "en": "lasting a short time; using only a few words",
  "syn": "quick (짧은, 신속한), fleeting (잠깐의), concise (간결한)",
  "opp": "long (긴), lengthy (장황한, 긴), extended (길어진, 연장된)",
  "contrast": false,
  "tr": "우리는 잠시 쉬었다."
 },
 "compete": {
  "pos": "verb",
  "ko": "경쟁하다, 겨루다; 경기나 대회에 참가하다",
  "en": "to try to win against others in a game or contest",
  "syn": "strive (노력하다), rival (경쟁하다), contend (겨루다), challenge (도전하다)",
  "opp": "cooperate (협력하다), work together (함께 일하다)",
  "contrast": true,
  "tr": "여덟 팀이 경주에서 겨룰 것이다."
 },
 "consider": {
  "pos": "verb",
  "ko": "생각해 보다, 고려하다; 주의를 기울이다",
  "en": "to think carefully about something or pay attention to it",
  "syn": "weigh (따져 보다), analyze (분석하다), evaluate (평가하다), ponder (숙고하다), study (검토하다)",
  "opp": "ignore (무시하다), disregard (고려하지 않다), overlook (간과하다)",
  "contrast": false,
  "tr": "두 가지 선택지를 모두 고려해 주세요."
 },
 "delightful": {
  "pos": "adjective",
  "ko": "매우 즐거운, 기분 좋은, 멋진",
  "en": "giving great pleasure or joy",
  "syn": "lovely (사랑스러운, 멋진), appealing (매력적인), enjoyable (즐거운), agreeable (기분 좋은), pleasant (쾌적한, 즐거운), joyful (기쁨에 찬)",
  "opp": "disagreeable (불쾌한), displeasing (마음에 들지 않는), unpleasant (불쾌한), joyless (즐거움이 없는)",
  "contrast": false,
  "tr": "우리는 아주 즐거운 오후를 보냈다."
 },
 "honor": {
  "pos": "noun / verb",
  "ko": "존경, 경의의 표시; 도덕심; 존경하다, 소중히 여기다",
  "en": "great respect or a strong sense of right and wrong; to show respect",
  "syn": "(n. & v.) praise (칭찬 / 칭찬하다), credit (공로 인정 / 공로를 인정하다), esteem (존경 / 존경하다); (n.) glory (영광), recognition (인정), privilege (특권, 영광스러운 기회)",
  "opp": "(n. & v.) disgrace (불명예 / 망신시키다), dishonor (불명예 / 명예를 더럽히다); (v.) humiliate (굴욕감을 주다)",
  "contrast": false,
  "tr": "우리는 다른 사람을 돕는 이들을 존경한다."
 },
 "reflex": {
  "pos": "noun",
  "ko": "반사 작용; 대개 매우 빠르게 일어나는 자동적인 반응",
  "en": "a quick, automatic response that happens without thought",
  "syn": "automatic response (자동 반응), involuntary reaction (무의식적인 반응)",
  "opp": "deliberate action (의식적으로 선택한 행동)",
  "contrast": true,
  "tr": "눈을 깜박이는 것은 반사 작용일 수 있다."
 },
 "remark": {
  "pos": "noun / verb",
  "ko": "짧은 말, 발언; 언급하다, 의견을 말하다",
  "en": "a short comment; to say something about a subject",
  "syn": "(n. & v.) comment (논평 / 의견을 말하다); (n.) observation (의견, 논평); (v.) observe (의견을 말하다), speak (말하다), state (진술하다), mention (언급하다)",
  "opp": "silence (침묵), say nothing (아무 말도 하지 않다)",
  "contrast": true,
  "tr": "그녀의 다정한 말에 나는 미소를 지었다."
 },
 "actual": {
  "pos": "adjective",
  "ko": "실제의, 사실의; 현실에 존재하는",
  "en": "real or true; existing in fact",
  "syn": "real (실제의), true (사실인), factual (사실에 근거한), genuine (진짜의), authentic (진품의), existing (존재하는)",
  "opp": "false (거짓의), untrue (사실이 아닌), unreal (비현실적인), nonexistent (존재하지 않는)",
  "contrast": false,
  "tr": "실제 비용은 예상보다 낮았다."
 },
 "brink": {
  "pos": "noun",
  "ko": "가장자리, 특히 높고 가파른 곳의 끝",
  "en": "the very edge of something, especially a high, steep place",
  "syn": "edge (가장자리), rim (테두리), verge (끝, 직전)",
  "opp": "center (중심), middle (가운데)",
  "contrast": true,
  "tr": "우리는 협곡 가장자리 근처에 섰다."
 },
 "chill": {
  "pos": "noun / verb",
  "ko": "한기, 오한; 서늘함; 차갑게 하다, 식히다; 차가워지다",
  "en": "a feeling of cold; to make or become cold",
  "syn": "(n.) nip (한기); (v.) cool (식히다), refrigerate (냉장하다)",
  "opp": "(n. & v.) heat (열, 가열하다); (n.) warmth (따뜻함); (v.) defrost (해동하다), warm (따뜻하게 하다)",
  "contrast": false,
  "tr": "저녁 공기에 한기가 감돌았다."
 },
 "conquer": {
  "pos": "verb",
  "ko": "정복하다, 이기다; 극복하다, 완전히 익히다",
  "en": "to defeat or take control of; to overcome a difficulty or master a skill",
  "syn": "win (이기다), beat (이기다), overpower (제압하다), overthrow (무너뜨리다)",
  "opp": "surrender (항복하다), yield (굴복하다), submit (복종하다), relinquish (포기하다)",
  "contrast": false,
  "tr": "연습은 두려움을 이겨 내는 데 도움이 된다."
 },
 "fortunate": {
  "pos": "adjective",
  "ko": "운이 좋은, 행운의; 유리한",
  "en": "having good luck; bringing a good result",
  "syn": "blessed (복을 받은), happy (운이 좋은), successful (성공적인), favorable (유리한)",
  "opp": "unfortunate (불운한), unlucky (운이 나쁜), unfavorable (불리한)",
  "contrast": false,
  "tr": "우리는 운 좋게 잃어버린 강아지를 찾았다."
 },
 "fury": {
  "pos": "noun",
  "ko": "격분, 격노, 맹렬한 분노",
  "en": "very strong anger",
  "syn": "wrath (격노), fierceness (사나움), violence (격렬함), force (힘), power (강한 힘)",
  "opp": "calm (평온), composure (침착함)",
  "contrast": false,
  "tr": "폭풍이 무서운 기세로 몰아쳤다."
 },
 "intend": {
  "pos": "verb",
  "ko": "의도하다, ~할 작정이다; 계획하다",
  "en": "to plan or mean to do something",
  "syn": "plan (계획하다), mean (의도하다), aim (목표로 하다), expect (예상하다), propose (계획하다, 제안하다)",
  "opp": "act without meaning to (우연히 행동하다), do something unintentionally (뜻하지 않게 하다)",
  "contrast": true,
  "tr": "나는 오늘 숙제를 끝낼 생각이다."
 },
 "pattern": {
  "pos": "noun / verb",
  "ko": "무늬, 반복되는 형식, 본보기; 본뜨다",
  "en": "a repeated design or a model to follow; to make something by following a model",
  "syn": "(n. & v.) style (양식), form (형태); (n.) system (체계), order (순서), arrangement (배열), sequence (연속), standard (표준); (v.) imitate (모방하다), match (맞추다)",
  "opp": "randomness (무작위성), disorder (무질서)",
  "contrast": true,
  "tr": "목도리에 줄무늬가 있다."
 },
 "vibrant": {
  "pos": "adjective",
  "ko": "활기찬, 생기 넘치는; 선명하고 강렬한",
  "en": "full of life and energy; bright and strong in color",
  "syn": "lively (활기찬), energetic (활력이 넘치는), spirited (생기 있는), dynamic (활발한), vivid (선명한), bright (밝은), striking (눈에 띄는)",
  "opp": "lifeless (생기 없는), dull (활기 없는, 흐릿한), ordinary (평범한), unremarkable (눈에 띄지 않는)",
  "contrast": false,
  "tr": "그녀는 벽을 선명한 노란색으로 칠했다."
 },
 "wit": {
  "pos": "noun",
  "ko": "재치, 기지; 명석함; 재치 있고 재미있는 사람",
  "en": "the ability to say clever, funny things; a person with this ability",
  "syn": "humor (유머), intelligence (지능, 지적 능력), cleverness (영리함, 재치)",
  "opp": "dullness (둔함), humorlessness (유머 감각이 없음)",
  "contrast": false,
  "tr": "그의 재치 있는 말에 모두가 웃었다."
 },
 "approach": {
  "pos": "verb / noun",
  "ko": "접근하다, 다루다, 요청하다; 접근, 방법, 진입로",
  "en": "(v.) to come close to; to begin to deal with; to make a request (n.) the act of coming close to; a way to deal with something or someone; a way of reaching a place",
  "syn": "(v. & n.) access (접근하다/접근), (v.) near (가까이 가다), undertake (착수하다); (n.) manner (방식), method (방법), technique (기법), attitude (태도), style (방식), entrance (입구), avenue (접근로)",
  "opp": "(v.) leave (떠나다), avoid (피하다), retreat (물러나다)",
  "contrast": false,
  "tr": "동물에게 천천히 다가가 주세요."
 },
 "approve": {
  "pos": "verb",
  "ko": "좋게 여기다, 찬성하다; 승인하다, 허가하다",
  "en": "to have a high opinion of; to give permission",
  "syn": "accept (받아들이다), admire (높이 평가하다); agree to (동의하다), endorse (지지하다/승인하다), authorize (허가하다)",
  "opp": "reject (거절하다), condemn (비난하다), disapprove (반대하다/못마땅해하다)",
  "contrast": false,
  "tr": "부모님은 그 계획에 찬성하신다."
 },
 "glory": {
  "pos": "noun",
  "ko": "영광, 명예; 찬사; 장엄한 아름다움",
  "en": "great honor or praise given by others; great beauty",
  "syn": "fame (명성), splendor (화려함/장관), magnificence (장엄함/웅장함)",
  "opp": "shame (수치), disgrace (불명예), dishonor (치욕/불명예), ugliness (추함)",
  "contrast": false,
  "tr": "선수는 팀과 영광을 나눴다."
 },
 "magnificent": {
  "pos": "adjective",
  "ko": "장엄한, 웅장한; 매우 아름다운; 훌륭한",
  "en": "very grand and fine; remarkably beautiful or outstanding",
  "syn": "superb (훌륭한), majestic (장엄한), striking (인상적인), splendid (화려한/훌륭한), glorious (찬란한), impressive (인상적인)",
  "opp": "ordinary (평범한), plain (수수한), simple (단순한), modest (소박한), poor (형편없는)",
  "contrast": false,
  "tr": "궁전은 웅장해 보였다."
 },
 "meek": {
  "pos": "adjective",
  "ko": "온순한, 유순한; 기가 약한, 소심한",
  "en": "gentle and quiet; unwilling to argue or stand up for oneself",
  "syn": "mild (온화한), gentle (부드러운/온순한), quiet (조용한), weak (약한), timid (소심한)",
  "opp": "strong (강한), courageous (용기 있는), brave (용감한), bold (대담한), outgoing (외향적인), outspoken (거리낌 없이 말하는), aggressive (공격적인/적극적인)",
  "contrast": false,
  "tr": "온순한 어린 양이 어미를 따라갔다."
 },
 "prompt": {
  "pos": "adjective / verb",
  "ko": "시간을 지키는, 신속한; 재촉하다, 떠올리게 하다",
  "en": "(adj.) on time; done quickly and without delay (v.) to move someone to action; to remind someone what to do or what to say",
  "syn": "(adj.) early (이른), punctual (시간을 지키는), timely (시기적절한), fast (빠른), quick (신속한); (v.) cause (하게 하다), make (시키다), urge (촉구하다), encourage (격려하다), motivate (동기를 주다), cue (신호를 주다)",
  "opp": "(adj.) slow (느린), late (늦은), tardy (지각한/늦은), delayed (지연된); (v.) discourage (의욕을 꺾다), deter (단념시키다)",
  "contrast": false,
  "tr": "신속한 답장 감사합니다."
 },
 "revive": {
  "pos": "verb",
  "ko": "되살리다, 소생시키다; 되살아나다, 활기를 되찾다",
  "en": "to bring or come back to life",
  "syn": "resuscitate (소생시키다), renew (새롭게 하다/갱신하다), restore (복구하다/회복시키다)",
  "opp": "deaden (약화시키다/무디게 하다), impair (손상시키다), kill (죽이다)",
  "contrast": false,
  "tr": "물을 주면 목마른 식물이 다시 살아날 수 있다."
 },
 "tradition": {
  "pos": "noun",
  "ko": "전통, 관습; 오랫동안 전해 내려온 신념이나 생각",
  "en": "a custom, belief, or idea that has been passed down over time",
  "syn": "custom (관습), practice (관행), established way (오랫동안 이어진 방식)",
  "opp": "innovation (새로운 방식의 도입), new practice (새로운 관행)",
  "contrast": true,
  "tr": "떡을 만드는 것은 우리 가족의 전통이다."
 },
 "watchful": {
  "pos": "adjective",
  "ko": "주의 깊은, 경계하는, 방심하지 않는",
  "en": "always noticing what is happening, aware",
  "syn": "alert (기민한/경계하는), observant (관찰력이 좋은), vigilant (경계하는)",
  "opp": "sleepy (졸린), unaware (알아차리지 못하는), oblivious (전혀 의식하지 못하는)",
  "contrast": false,
  "tr": "주의 깊은 안전 요원이 수영장 옆에 서 있었다."
 },
 "wreckage": {
  "pos": "noun",
  "ko": "파괴된 것의 잔해, 파편",
  "en": "what is left of something that has been destroyed",
  "syn": "ruins (폐허), remains (잔해), remnants (남은 조각), debris (파편)",
  "opp": "intact structure (파괴되지 않은 온전한 구조물)",
  "contrast": true,
  "tr": "작업자들은 폭풍이 지나간 뒤 잔해를 치웠다."
 },
 "audible": {
  "pos": "adjective",
  "ko": "들을 수 있는, 들리는",
  "en": "able to be heard",
  "syn": "perceptible to the ear (귀로 감지할 수 있는), clear (또렷한), distinct (뚜렷한)",
  "opp": "inaudible (들리지 않는), faint (희미한), indistinct (불분명한)",
  "contrast": false,
  "tr": "그녀의 목소리는 가까스로 들렸다."
 },
 "consume": {
  "pos": "verb",
  "ko": "먹거나 마시다; 소모하다, 다 써 버리다; 파괴하다",
  "en": "to eat or drink; to use up or destroy completely",
  "syn": "devour (게걸스럽게 먹다); deplete (고갈시키다), waste (낭비하다/소모하다)",
  "opp": "conserve (아껴 쓰다), save (남겨 두다), preserve (보존하다)",
  "contrast": false,
  "tr": "큰 차는 연료를 많이 소비한다."
 },
 "glide": {
  "pos": "verb",
  "ko": "미끄러지듯 부드럽고 쉽게 움직이다",
  "en": "to move smoothly and easily",
  "syn": "slide (미끄러지다), coast (힘들이지 않고 나아가다), cruise (여유롭게 이동하다), sail (항해하다/미끄러지듯 나아가다)",
  "opp": "jerk (갑자기 움직이다), lurch (휘청거리며 움직이다)",
  "contrast": true,
  "tr": "백조들이 호수 위를 미끄러지듯 나아간다."
 },
 "origin": {
  "pos": "noun",
  "ko": "기원, 근원; 시작",
  "en": "the place or point where something begins",
  "syn": "start (시작), source (근원/출처), root (뿌리/근원), ancestry (혈통/조상)",
  "opp": "end (끝), finish (종료), conclusion (결말)",
  "contrast": false,
  "tr": "우리는 그 경기의 기원에 대해 배웠다."
 },
 "prevent": {
  "pos": "verb",
  "ko": "막다, 예방하다, 방지하다",
  "en": "to stop something from happening",
  "syn": "bar (막다/금지하다), block (막다), prohibit (금지하다), restrain (제지하다/억제하다), obstruct (방해하다/막다)",
  "opp": "allow (허락하다), permit (허용하다), encourage (장려하다)",
  "contrast": false,
  "tr": "헬멧은 부상을 예방하는 데 도움이 된다."
 },
 "punctuate": {
  "pos": "verb",
  "ko": "구두점을 찍다; 강조하다",
  "en": "to add punctuation marks to writing; to emphasize something",
  "syn": "emphasize (강조하다), accentuate (강조하다/두드러지게 하다)",
  "opp": "downplay (덜 중요하게 보이도록 하다), play down (강조하지 않다)",
  "contrast": false,
  "tr": "각 문장에 문장부호를 꼭 넣으세요."
 },
 "representative": {
  "pos": "noun / adjective",
  "ko": "대표자, 대리인, 전형적인 예; 대표적인, 대의제의",
  "en": "a person who acts for others or a typical example; typical of a group or based on elected leaders",
  "syn": "(n.) type (유형/전형), agent (대리인), spokesperson (대변인), delegate (대표/대리인); (adj.) elected (선출된), chosen (선택된), typical (전형적인)",
  "opp": "(adj.) atypical (비전형적인), unrepresentative (대표성이 없는/전형적이지 않은)",
  "contrast": false,
  "tr": "우리 반은 대표 한 명을 뽑았다."
 },
 "scorn": {
  "pos": "noun / verb",
  "ko": "경멸, 멸시; 경멸하다, 비웃다",
  "en": "a feeling or expression of disrespect; to look down on or mock someone",
  "syn": "(n. & v.) ridicule (조롱/조롱하다); (n.) disrespect (무시/경시), mockery (조롱); (v.) mock (조롱하다), sneer (비웃다), dismiss (무시하다/일축하다)",
  "opp": "(n.) admiration (감탄/존경), praise (칭찬); (v.) approve (좋게 여기다/찬성하다), embrace (받아들이다/수용하다)",
  "contrast": false,
  "tr": "무례한 등장인물이 남을 깔보는 말투로 말했다."
 },
 "stout": {
  "pos": "adjective",
  "ko": "체격이 크고 살집 있는; 튼튼한; 용감하고 굳센",
  "en": "having a large, heavy build; strong, sturdy, or brave",
  "syn": "fat (뚱뚱한/살찐); brave (용감한), bold (대담한), courageous (용기 있는)",
  "opp": "cowardly (겁 많은/비겁한), timid (소심한); weak (약한), thin (마른)",
  "contrast": false,
  "tr": "튼튼한 밧줄이 배를 붙잡고 있었다."
 },
 "woe": {
  "pos": "noun",
  "ko": "큰 슬픔, 고통; 불행, 곤경",
  "en": "great sadness or trouble",
  "syn": "sadness (슬픔), unhappiness (불행/슬픔), misery (비참함/고통), grief (깊은 슬픔); misfortune (불운/불행), suffering (고통)",
  "opp": "happiness (행복), joy (기쁨); luck (행운)",
  "contrast": false,
  "tr": "그 시는 깊은 슬픔에 관한 이야기를 들려준다."
 },
 "arch": {
  "pos": "noun / adjective",
  "ko": "아치, 아치형 구조물; 주요한, 짓궂은",
  "en": "(n.) a curved structure that serves as an opening and as a support (adj.) main; playful, mischievous",
  "syn": "(n.) archway (아치형 통로), curvature (굽음), semicircle (반원); (adj.) chief (주요한), principal (주된), sly (교활한)",
  "opp": "(adj.) minor (덜 중요한), secondary (부차적인), serious (진지한)",
  "contrast": false,
  "tr": "우리는 돌로 만든 아치 아래를 걸었다."
 },
 "authentic": {
  "pos": "adjective",
  "ko": "진짜의, 진품의, 진정한",
  "en": "being the real thing; worthy of belief, true",
  "syn": "actual (실제의), genuine (진짜의), sincere (진실된)",
  "opp": "fake (가짜의), false (거짓된), counterfeit (위조의), inauthentic (진짜가 아닌)",
  "contrast": false,
  "tr": "박물관에 진짜 고대 동전이 전시되어 있다."
 },
 "clarify": {
  "pos": "verb",
  "ko": "명확히 하다, 분명하게 설명하다",
  "en": "to say clearly or make easier to understand",
  "syn": "explain (설명하다), simplify (단순화하다)",
  "opp": "bewilder (혼란스럽게 하다), complicate (복잡하게 하다), obscure (모호하게 하다)",
  "contrast": false,
  "tr": "지시 사항을 더 분명하게 설명해 주시겠어요?"
 },
 "declare": {
  "pos": "verb",
  "ko": "선언하다, 공식적으로 발표하다",
  "en": "to state strongly; to make a formal or an official statement",
  "syn": "announce (발표하다), assert (단언하다), proclaim (선포하다)",
  "opp": "deny (부인하다)",
  "contrast": false,
  "tr": "심사위원들이 곧 우승자를 발표할 것이다."
 },
 "grant": {
  "pos": "verb / noun",
  "ko": "허락하다, 인정하다; 보조금, 지원금",
  "en": "(v.) to allow something or admit that it is true (n.) money given for a particular purpose",
  "syn": "(v. & n.) award (수여하다 / 상); (v.) give (주다), allow (허락하다), concede (인정하다); (n.) gift (선물), present (선물), subsidy (보조금)",
  "opp": "(v.) refuse (거절하다), disallow (허용하지 않다)",
  "contrast": false,
  "tr": "학교에서 우리에게 허가를 내줄 것이다."
 },
 "grave": {
  "pos": "noun / adjective",
  "ko": "무덤, 묘; 중대한, 심각한",
  "en": "(n.) a hole in the ground where something is buried (adj.) very important and requiring much attention; serious",
  "syn": "(n.) tomb (무덤); (adj.) critical (중대한), significant (중요한), solemn (엄숙한), somber (침울한)",
  "opp": "(adj.) insignificant (중요하지 않은), unimportant (중요하지 않은); cheerful (명랑한), joking (농담하는), lighthearted (쾌활한), merry (즐거운)",
  "contrast": false,
  "tr": "의사는 심각한 표정을 짓고 있었다."
 },
 "modest": {
  "pos": "adjective",
  "ko": "겸손한; 단정한; 지나치지 않은, 적당한",
  "en": "not thinking too highly of oneself, not boastful; proper in speech, dress, or behavior; not extreme or large",
  "syn": "reserved (신중한), humble (겸손한); simple (소박한), moderate (적당한)",
  "opp": "bold (대담한), conceited (자만하는), proud (오만한), self-assured (자신감 있는), vain (허영심 많은); excessive (과도한), grand (거창한)",
  "contrast": false,
  "tr": "우승자는 자신의 성공을 자랑하지 않고 겸손하게 행동했다."
 },
 "opponent": {
  "pos": "noun",
  "ko": "상대, 상대편; 반대자, 적수",
  "en": "someone who is set against another, as in a contest, game, argument, or fight",
  "syn": "foe (적), rival (경쟁자), enemy (적), competitor (경쟁자), challenger (도전자)",
  "opp": "ally (동맹), partner (동료), helper (돕는 사람), friend (친구), teammate (팀 동료)",
  "contrast": false,
  "tr": "내 상대는 체스를 아주 잘 두었다."
 },
 "valid": {
  "pos": "adjective",
  "ko": "타당한, 근거가 있는; 유효한",
  "en": "based on facts or sound reasoning; still officially accepted or in effect",
  "syn": "convincing (설득력 있는), persuasive (설득력 있는), sound (타당한)",
  "opp": "false (거짓된), invalid (무효한), unconvincing (설득력 없는)",
  "contrast": false,
  "tr": "이 표는 하루 동안 유효하다."
 },
 "yearn": {
  "pos": "verb",
  "ko": "갈망하다, 간절히 바라다",
  "en": "to want something very much, especially something hard to get",
  "syn": "desire (원하다), wish (바라다), want (원하다), crave (갈망하다), need (필요로 하다), pine (애타게 그리워하다), hunger (갈망하다), thirst (갈구하다)",
  "opp": "feel content (만족하다), be indifferent (관심이 없다)",
  "contrast": true,
  "tr": "아이들은 바다를 보기를 간절히 바란다."
 },
 "admirable": {
  "pos": "adjective",
  "ko": "칭찬할 만한, 훌륭한",
  "en": "deserving praise",
  "syn": "excellent (훌륭한), superior (우수한), wonderful (멋진), praiseworthy (칭찬할 만한), first-rate (일류의)",
  "opp": "inferior (열등한), mediocre (보통 수준의), second-rate (이류의)",
  "contrast": false,
  "tr": "그녀의 정직함은 칭찬할 만하다."
 },
 "automatic": {
  "pos": "adjective",
  "ko": "자동적인, 무의식적인",
  "en": "done without thought or will; done by a machine, not by a human",
  "syn": "involuntary (자신의 의지와 무관한), instinctive (본능적인), unconscious (무의식적인), mechanical (기계적인)",
  "opp": "deliberate (의도적인), conscious (의식적인), voluntary (자발적인)",
  "contrast": false,
  "tr": "자동문이 우리 앞에서 열렸다."
 },
 "devotion": {
  "pos": "noun",
  "ko": "헌신, 충성심, 애정",
  "en": "loyalty and affection",
  "syn": "attachment (애착), commitment (헌신), dedication (전념), faith (믿음), allegiance (충성)",
  "opp": "disloyalty (불충), faithlessness (불충실)",
  "contrast": false,
  "tr": "그는 정성을 다해 반려동물을 돌본다."
 },
 "distant": {
  "pos": "adjective",
  "ko": "먼, 멀리 떨어진; 냉담한",
  "en": "far away; not friendly",
  "syn": "remote (외딴), apart (떨어져), removed (떨어져 있는), separated (분리된), reserved (내성적인), unapproachable (다가가기 어려운), unfriendly (불친절한), cold (냉담한)",
  "opp": "near (가까운), close (가까운), adjacent (인접한), neighboring (이웃한), accessible (접근하기 쉬운), warm (다정한)",
  "contrast": false,
  "tr": "멀리 있는 산들이 보였다."
 },
 "dreary": {
  "pos": "adjective",
  "ko": "음울한, 쓸쓸한",
  "en": "gloomy or dismal; without cheer, comfort, or enthusiasm",
  "syn": "depressing (우울하게 하는), bleak (황량한)",
  "opp": "cheery (명랑한), exciting (신나는), vibrant (활기찬), lively (생기 있는), merry (즐거운)",
  "contrast": false,
  "tr": "비가 오는 쓸쓸한 아침이었다."
 },
 "exhaust": {
  "pos": "verb / noun",
  "ko": "소진시키다, 지치게 하다; 배기가스",
  "en": "(v.) to use up or make very tired (n.) waste gases from an engine",
  "syn": "tire (지치게 하다), fatigue (피로하게 하다), weaken (약화시키다), consume (소모하다), deplete (고갈시키다), drain (소진시키다), empty (비우다)",
  "opp": "refresh (기운을 북돋다), enliven (활기를 주다), fill (채우다), quicken (활기를 불어넣다)",
  "contrast": false,
  "tr": "긴 등산은 우리를 지치게 할 수 있다."
 },
 "kindle": {
  "pos": "verb",
  "ko": "불을 붙이다; (감정을) 불러일으키다",
  "en": "to get a fire going; to stir up or to start something",
  "syn": "ignite (점화하다), burn (태우다), light (불을 붙이다), awaken (일깨우다), excite (흥분시키다)",
  "opp": "extinguish (불을 끄다), discourage (의욕을 꺾다), dampen (약화시키다), smother (덮어서 불을 끄다), deaden (무디게 하다)",
  "contrast": false,
  "tr": "그 이야기는 과학에 대한 흥미를 불러일으킬 수 있다."
 },
 "predict": {
  "pos": "verb",
  "ko": "예측하다, 예상하다",
  "en": "to guess what is going to happen",
  "syn": "forecast (예측하다), foretell (예언하다), foresee (미리 내다보다), anticipate (예상하다), expect (기대하다)",
  "opp": "look back (과거를 돌아보다), recall (회상하다)",
  "contrast": true,
  "tr": "먹구름을 보면 비가 올 것을 예측하는 데 도움이 된다."
 },
 "separation": {
  "pos": "noun",
  "ko": "분리, 이별, 떨어져 있음",
  "en": "the act or condition of being apart",
  "syn": "disconnection (단절), detachment (분리), rift (불화), break (단절), division (분할)",
  "opp": "connection (연결), attachment (결합), unification (통합)",
  "contrast": false,
  "tr": "종이와 플라스틱을 분리하면 재활용에 도움이 된다."
 },
 "stunt": {
  "pos": "verb / noun",
  "ko": "성장을 방해하다; 묘기, 눈길을 끄는 행동",
  "en": "(v.) to slow or stop growth (n.) a difficult trick or an act meant to attract attention",
  "syn": "(v.) block (막다), hamper (방해하다), suppress (억제하다), restrain (제한하다); (n.) feat (위업), performance (묘기), achievement (성취)",
  "opp": "encourage (촉진하다), promote (증진하다)",
  "contrast": false,
  "tr": "배우가 어려운 묘기를 선보였다."
 },
 "abundant": {
  "pos": "adjective",
  "ko": "풍부한, 아주 많은; 넉넉한",
  "en": "large or more than enough; plentiful",
  "syn": "bountiful (풍부한), generous (넉넉한)",
  "opp": "limited (제한된), meager (빈약한), sparse (드문, 듬성듬성한), scarce (부족한)",
  "contrast": false,
  "tr": "여름에는 신선한 과일이 풍부하다."
 },
 "barrier": {
  "pos": "noun",
  "ko": "장벽, 장애물; 통행을 막는 것",
  "en": "something that blocks or bars movement or passage",
  "syn": "wall (벽), obstacle (장애물), barricade (바리케이드), roadblock (도로 차단물), obstruction (방해물), restraint (제한)",
  "opp": "entrance (입구), passageway (통로)",
  "contrast": true,
  "tr": "울타리가 들판 둘레에 장벽을 이룬다."
 },
 "conceive": {
  "pos": "verb",
  "ko": "생각해 내다, 구상하다; 이해하기 시작하다",
  "en": "to start something; to think up or begin to understand",
  "syn": "form (형성하다), formulate (구상하다), develop (발전시키다), devise (고안하다), imagine (상상하다), think (생각하다)",
  "opp": "fail to grasp (이해하지 못하다), be unable to imagine (상상할 수 없다)",
  "contrast": true,
  "tr": "더 좋은 계획을 생각해 낼 수 있니?"
 },
 "formal": {
  "pos": "adjective",
  "ko": "격식을 차린, 공식적인; 정식의",
  "en": "following strict rules or customs; requiring fancy clothes and fine manners",
  "syn": "official (공식적인), conventional (관습적인), standard (표준의), proper (격식에 맞는), fancy (화려한)",
  "opp": "informal (비공식적인), unofficial (공식적이지 않은), casual (편안한, 격식 없는)",
  "contrast": false,
  "tr": "그는 격식을 차린 저녁 식사 자리에 정장을 입었다."
 },
 "inquire": {
  "pos": "verb",
  "ko": "묻다, 문의하다; 조사하다",
  "en": "to ask for information or look into a matter",
  "syn": "investigate (조사하다), question (질문하다), examine (살펴보다), explore (탐구하다), interrogate (심문하다)",
  "opp": "answer (대답하다), respond (응답하다)",
  "contrast": true,
  "tr": "우리는 일정을 문의하려고 전화했다."
 },
 "penalize": {
  "pos": "verb",
  "ko": "벌을 주다, 처벌하다; 불이익을 주다",
  "en": "to punish",
  "syn": "discipline (징계하다), chasten (꾸짖어 바로잡다)",
  "opp": "reward (보상하다)",
  "contrast": false,
  "tr": "심판은 규칙을 어긴 선수에게 벌칙을 줄 수 있다."
 },
 "picturesque": {
  "pos": "adjective",
  "ko": "그림 같은, 경치가 아름다운; 매력적인",
  "en": "charming, quaint",
  "syn": "beautiful (아름다운), pretty (예쁜), lovely (사랑스러운), striking (눈에 띄는), vivid (생생한), scenic (경치가 좋은), delightful (기분 좋은)",
  "opp": "ugly (못생긴), drab (칙칙한), dull (따분한), grim (음산한), unpleasant (불쾌한), distasteful (불쾌한)",
  "contrast": false,
  "tr": "우리는 그림처럼 아름다운 마을을 방문했다."
 },
 "predator": {
  "pos": "noun",
  "ko": "포식자; 다른 사람을 해치거나 이용하는 사람",
  "en": "an animal that hunts other animals for food; a person who takes advantage of others",
  "syn": "hunter (사냥하는 동물), beast of prey (맹수)",
  "opp": "prey (먹잇감, 피식자), victim (피해자)",
  "contrast": true,
  "tr": "상어는 포식자다."
 },
 "privilege": {
  "pos": "noun",
  "ko": "특권, 특별한 권리; 혜택, 허가",
  "en": "a special right, benefit, or permission",
  "syn": "advantage (이점, 유리함), honor (영예)",
  "opp": "disadvantage (불리한 점), restriction (제한)",
  "contrast": true,
  "tr": "이 특별한 장소를 방문할 수 있는 것은 큰 영광이다."
 },
 "slumber": {
  "pos": "verb / noun",
  "ko": "잠자다; 잠, 수면",
  "en": "(v.) to sleep (n.) sleep, especially peaceful sleep",
  "syn": "(v. & n.) nap (낮잠을 자다/낮잠), doze (꾸벅꾸벅 졸다/선잠), rest (쉬다/휴식), snooze (잠깐 자다/선잠)",
  "opp": "wake up (잠에서 깨다), wakefulness (깨어 있는 상태)",
  "contrast": false,
  "tr": "강아지가 잠에서 깨어났다."
 },
 "advantage": {
  "pos": "noun",
  "ko": "이점, 장점, 유리한 점",
  "en": "something that puts someone in a better position",
  "syn": "benefit (이익), gain (이득), edge (우위), asset (강점, 자산)",
  "opp": "disadvantage (불리한 점), drawback (단점)",
  "contrast": false,
  "tr": "여행할 때 지도가 있으면 우리에게 유리하다."
 },
 "ambition": {
  "pos": "noun",
  "ko": "야망, 포부, 성공에 대한 열망",
  "en": "a strong desire for importance or success",
  "syn": "aim (목표), aspiration (열망), goal (목표)",
  "opp": "apathy (무관심, 의욕 없음), lack of drive (추진력 부족)",
  "contrast": false,
  "tr": "그녀의 꿈은 조종사가 되는 것이다."
 },
 "defiant": {
  "pos": "adjective",
  "ko": "반항적인, 저항하는, 도전적인",
  "en": "showing strong resistance; willing to challenge or confront",
  "syn": "rebellious (반항적인), disobedient (말을 듣지 않는), uncooperative (비협조적인)",
  "opp": "submissive (순종적인), cooperative (협조적인), obedient (말을 잘 듣는)",
  "contrast": false,
  "tr": "반항적인 아이는 움직이지 않겠다고 버텼다."
 },
 "fearsome": {
  "pos": "adjective",
  "ko": "무서운, 두려움을 일으키는",
  "en": "frightening or alarming",
  "syn": "scary (무서운), terrifying (몹시 무서운), horrifying (끔찍한)",
  "opp": "reassuring (안심시키는), comforting (위로가 되는), encouraging (격려하는)",
  "contrast": false,
  "tr": "이야기에는 무시무시한 용이 묘사되어 있었다."
 },
 "imply": {
  "pos": "verb",
  "ko": "암시하다, 넌지시 나타내다",
  "en": "to suggest something without saying it directly",
  "syn": "hint (암시하다), indicate (나타내다)",
  "opp": "state directly (직접 말하다), spell out (분명하게 설명하다)",
  "contrast": true,
  "tr": "먹구름은 비가 오고 있음을 암시할 수 있다."
 },
 "merit": {
  "pos": "noun / verb",
  "ko": "장점, 가치; 공로; ~할 만하다, ~을 받을 자격이 있다",
  "en": "(n.) a quality that deserves praise (v.) to be worthy of, deserve",
  "syn": "(n.) value (가치), virtue (미덕), worth (가치), excellence (탁월함), achievement (성취); (v.) earn (얻을 자격이 있다), warrant (~할 만하다)",
  "opp": "(n.) inferiority (열등함), fault (결점)",
  "contrast": false,
  "tr": "어떤 생각이든 저마다 장점이 있다."
 },
 "negotiate": {
  "pos": "verb",
  "ko": "협상하다, 합의를 위해 논의하다",
  "en": "to discuss in order to arrive at an agreement",
  "syn": "bargain (협상하다), discuss terms (조건을 논의하다), work out a deal (합의를 이끌어 내다)",
  "opp": "refuse to discuss (논의를 거부하다), break off talks (협상을 중단하다)",
  "contrast": true,
  "tr": "두 팀은 공정한 합의를 위해 협상할 것이다."
 },
 "purify": {
  "pos": "verb",
  "ko": "정화하다, 깨끗하게 하다",
  "en": "to make clean and free of dirt or pollutants",
  "syn": "cleanse (깨끗이 하다), filter (걸러 내다), freshen (상쾌하게 하다), refine (정제하다), sanitize (위생적으로 만들다)",
  "opp": "pollute (오염시키다), contaminate (오염시키다), cloud (흐리게 하다), dirty (더럽히다), muddy (흙탕물로 만들다), soil (더럽히다)",
  "contrast": false,
  "tr": "이 필터는 물을 깨끗하게 하는 데 도움이 된다."
 },
 "revoke": {
  "pos": "verb",
  "ko": "취소하다, 철회하다, 박탈하다",
  "en": "to cancel by withdrawing or reversing",
  "syn": "remove (제거하다), repeal (폐지하다), rescind (철회하다)",
  "opp": "grant (허가하다), restore (권리를 회복시키다), reinstate (효력을 되살리다)",
  "contrast": false,
  "tr": "동아리는 회원에게 내준 허가를 철회할 수 있다."
 },
 "wretched": {
  "pos": "adjective",
  "ko": "비참한, 불행한; 형편없는",
  "en": "very unhappy or unfortunate, miserable; very poor in quality",
  "syn": "depressed (우울한), dejected (낙담한), inferior (열등한), dreadful (끔찍한)",
  "opp": "happy (행복한), pleased (기쁜), elated (매우 기쁜), great (훌륭한), superior (우수한)",
  "contrast": false,
  "tr": "여행객들은 찬비를 맞아 몹시 괴로웠다."
 },
 "absorb": {
  "ko": "흡수하다, 빨아들이다",
  "pos": "verb",
  "en": "to take in a liquid or information",
  "syn": "soak up (빨아들이다), take in (흡수하다)",
  "opp": "release (내보내다)",
  "contrast": false,
  "tr": "스펀지는 물을 흡수할 수 있다."
 },
 "amateur": {
  "ko": "취미로 하는 사람, 아마추어의",
  "pos": "noun / adjective",
  "en": "someone who does an activity for enjoyment rather than as a job",
  "syn": "hobbyist (취미로 하는 사람)",
  "opp": "professional (전문가)",
  "contrast": false,
  "tr": "아마추어 사진가가 이 사진을 찍었다."
 },
 "channel": {
  "ko": "수로, 해협, 통로",
  "pos": "noun",
  "en": "a path through which water or information can travel",
  "syn": "waterway (수로), passage (통로)",
  "opp": "barrier (장벽)",
  "contrast": true,
  "tr": "좁은 수로로 물이 흐른다."
 },
 "elegant": {
  "ko": "우아한, 세련된",
  "pos": "adjective",
  "en": "beautiful in a simple, graceful way",
  "syn": "stylish (멋진), refined (세련된)",
  "opp": "clumsy (어색한), awkward (서투른)",
  "contrast": false,
  "tr": "그녀는 우아한 드레스를 입었다."
 },
 "grace": {
  "ko": "우아함, 품위",
  "pos": "noun",
  "en": "the ability to move smoothly and beautifully",
  "syn": "elegance (우아함), poise (침착하고 우아한 태도)",
  "opp": "awkwardness (어색함)",
  "contrast": false,
  "tr": "무용수는 우아하게 움직였다."
 },
 "inspect": {
  "ko": "자세히 살피다, 점검하다",
  "pos": "verb",
  "en": "to look at something closely to check its condition",
  "syn": "examine (살피다), check (점검하다)",
  "opp": "overlook (지나치다)",
  "contrast": true,
  "tr": "우리는 자전거를 타기 전에 점검한다."
 },
 "lame": {
  "ko": "다리를 저는, 설득력이 약한",
  "pos": "adjective",
  "en": "unable to walk normally because of an injury, or weak as an excuse",
  "syn": "limping (절뚝이는), unconvincing (설득력이 없는)",
  "opp": "convincing (설득력 있는)",
  "contrast": true,
  "tr": "다리를 저는 말이 천천히 걸었다."
 },
 "suspend": {
  "ko": "일시 중단하다, 매달다",
  "pos": "verb",
  "en": "to stop something for a time or hang it from above",
  "syn": "pause (잠시 멈추다), hang (매달다)",
  "opp": "resume (재개하다)",
  "contrast": false,
  "tr": "폭풍이 부는 동안 경기를 잠시 중단할 것이다."
 },
 "tiresome": {
  "ko": "지루한, 성가신",
  "pos": "adjective",
  "en": "making you feel bored or annoyed",
  "syn": "tedious (지루한), annoying (성가신)",
  "opp": "interesting (흥미로운)",
  "contrast": false,
  "tr": "오래 기다리는 일이 지루했다."
 },
 "tranquil": {
  "ko": "고요한, 평온한",
  "pos": "adjective",
  "en": "calm, quiet, and peaceful",
  "syn": "peaceful (평화로운), calm (잔잔한)",
  "opp": "noisy (시끄러운), troubled (불안한)",
  "contrast": false,
  "tr": "해가 뜰 무렵 호수는 평온했다."
 },
 "boast": {
  "ko": "자랑하다, 뽐내는 말",
  "pos": "verb / noun",
  "en": "to speak too proudly about something you have or have done",
  "syn": "brag (뽐내다), show off (자랑하다)",
  "opp": "be modest (겸손하게 행동하다)",
  "contrast": true,
  "tr": "그는 자신의 수집품을 자랑하기 좋아한다."
 },
 "eloquent": {
  "ko": "말이나 글이 유창하고 설득력 있는",
  "pos": "adjective",
  "en": "able to express thoughts and feelings clearly and powerfully",
  "syn": "expressive (표현력이 뛰어난), persuasive (설득력 있는)",
  "opp": "inarticulate (생각을 말로 잘 표현하지 못하는)",
  "contrast": false,
  "tr": "연설자는 설득력 있는 연설을 했다."
 },
 "glisten": {
  "ko": "반짝이다, 윤이 나다",
  "pos": "verb",
  "en": "to shine as light reflects from a wet or smooth surface",
  "syn": "gleam (빛나다), sparkle (반짝이다)",
  "opp": "look dull (윤기가 없어 보이다)",
  "contrast": true,
  "tr": "물방울들이 햇빛에 반짝인다."
 },
 "ideal": {
  "ko": "아주 알맞은, 이상적인, 이상",
  "pos": "adjective / noun",
  "en": "perfectly suited to a purpose, or a model of perfection",
  "syn": "perfect (완벽한), just right (꼭 맞는)",
  "opp": "unsuitable (알맞지 않은)",
  "contrast": false,
  "tr": "이렇게 화창한 날은 소풍 가기에 아주 좋다."
 },
 "infectious": {
  "ko": "전염되는, 남에게 쉽게 퍼지는",
  "pos": "adjective",
  "en": "able to spread from one person to another, like a cold or a laugh",
  "syn": "contagious (전염되는), catching (옮기 쉬운)",
  "opp": "noninfectious (전염되지 않는)",
  "contrast": false,
  "tr": "그녀의 웃음이 우리에게도 옮아 모두 웃었다."
 },
 "invest": {
  "ko": "돈이나 시간, 노력을 투자하다",
  "pos": "verb",
  "en": "to put time, effort, or money into something in the hope of a future benefit",
  "syn": "put into (쏟다), devote (바치다)",
  "opp": "withdraw (투자를 거두다)",
  "contrast": true,
  "tr": "우리는 새로운 기술을 배우는 데 시간을 투자한다."
 },
 "locate": {
  "ko": "위치를 찾다, 자리를 정하다",
  "pos": "verb",
  "en": "to find the exact place where something is",
  "syn": "find (찾다), pinpoint (정확히 짚다)",
  "opp": "lose track of (어디 있는지 놓치다)",
  "contrast": true,
  "tr": "지도에서 우리 도시의 위치를 찾을 수 있니?"
 },
 "ripple": {
  "ko": "잔물결, 잔물결이 일다",
  "pos": "noun / verb",
  "en": "a small wave on water, or to move in small waves",
  "syn": "small wave (작은 물결), undulate (물결치다)",
  "opp": "stillness (고요함)",
  "contrast": true,
  "tr": "떨어진 잎사귀 하나가 연못에 잔물결을 일으켰다."
 },
 "sufficient": {
  "ko": "필요한 만큼 충분한",
  "pos": "adjective",
  "en": "as much or as many as you need",
  "syn": "enough (충분한), adequate (적절한)",
  "opp": "insufficient (부족한)",
  "contrast": false,
  "tr": "모두에게 돌아갈 음식이 충분하다."
 },
 "uproar": {
  "ko": "소동, 큰 소란",
  "pos": "noun",
  "en": "a loud, confused noise made by many people",
  "syn": "commotion (소동), outcry (거센 항의)",
  "opp": "silence (정적), calm (평온)",
  "contrast": false,
  "tr": "깜짝 발표로 큰 소동이 일어났다."
 }
};
