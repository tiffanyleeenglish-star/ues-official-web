# 유니버셜 잉글리시 스튜디오 (UES) 공식 홈페이지 — v3

2026-12-27, 원장님 피드백으로 **수업 장면을 학부모 임팩트 순(01~14)으로 재배치**하고, **모바일(≤768px) 전 섹션 아코디언**, **AI 티 나는 말투 제거 + "대체 불가능한 이유" 중심 카피**, **FAQ '100% 영어 수업인가요?' 추가**까지 반영한 정적 단일 페이지입니다. 이어서 원장님 추가 요청으로 **신규 장면 3개(05 중등부 수행평가 100% 완료 · 07 “보고서 수준” 1:1 수업 리포트 · 09 미국 역사·문화·말투·뉘앙스)**, **03번 홍콩·베트남 확장**, **파닉스·IB를 14·15번으로 분리**해 총 **15개 장면**이 되었습니다(→ 같은 날 최종 지시로 중등부 수행평가 장면을 빼고 **14개·01~14로 재번호** — 아래 표가 현재 기준). 그리고 2026-12-27 원장님 추가 지시로 **02↔11(MAP TEST ↔ Speech Day) · 03↔14(홍콩·베트남 ↔ 파닉스) · 10↔15(Grammar 토론 ↔ IB)** 세 쌍의 자리를 맞바꿨습니다(아래 순서표가 현재 기준).
이어서 2026-12-27 원장님 최종 지시(v5~v8)로 ① **유치·초등 전용 전환** — 홈페이지 전체 `유치·초등·중등`→`유치·초등`·`소수정예 수업`, 중등부 수행평가 장면(구 05) 제거 후 **14개 장면을 01~14로 재번호**, ② **수업 장면 01~14 번호 배지 통일**(닫힘 = 크림 바탕·딥그린 세리프 숫자·얇은 테두리, 열림 `[open]` = 딥그린 바탕·금색 숫자, summary 사진 썸네일 제거·본문 사진은 그대로), ③ `#map` 본문·`#admission` 상담 2문단·`#director` Director’s Message를 원장님 원문으로 한 글자도 바꾸지 않고 교체(+ `#director`는 약력 표 → Ontario 영사 확인 사진 → Director’s Message → Every Child Has a Voice 브랜드 카드 순), ④ `추석 파티`→`Thanksgiving Day Party`, ⑤ `#director`에 Ontario 주정부·주토론토총영사관 영사 확인 사진, FAQ “원어민 선생님이 있나요?” 답변에 BoldVoice 발음 판정 캡처, `#contact`에 네이버 지도 카드, ⑥ 히어로 요약 박스(`.stat`) 3·4번 문구 교체를 반영했습니다.
이어서 2026-12-27 원장님 추가 지시로 **v4**: ① `2027년 3월 신학기 대기 안내` → **`2027년 신입생 대기 안내`**(본문 `3월 신학기를 앞두고…` 문장과 kicker `신학기 안내`는 유지), ② 원장님이 직접 주신 **브랜드 문구 3종**을 추천 배치 그대로 반영 — 히어로(`A World of Ideas. A Voice of Their Own.`), 원장 인사말(`#director` 상단 카드, `Every Child Has a Voice.`), 교육철학(`#philosophy` 상단 카드, `Where Language Meets Thinking.`) — 했습니다. 원장님 원문은 문장·맞춤법까지 그대로 두고 `<!-- DIRECTOR_COPY_START:이름 -->` ~ `<!-- DIRECTOR_COPY_END:이름 -->`로 표시합니다.
이어서 2026-12-27 원장님 지시(v9)로 ① **수업 장면 15번(팀프로젝트 발표)** 추가 — `Visit Korea` 영어 포스터 기획·작성·역할 분담 발표, 사진 `assets/ues-team-project.jpg`(아이들 얼굴만 가우시안 블러, 하트 스티커·포스터 글씨 원본 유지), ② `#classes` 제목·kicker·teaser·lead·`llms.txt`·이 README를 **15개·01~15**로 갱신, ③ `#director` 약력 표 맨 위에 **`Education` — `University of Cambridge`** 항목 추가(기존 `University of Cambridge CELTA` 줄 유지, 중복된 괄호 표기 정리), ④ `#director` 접힘 카드 teaser를 `원어민 선생님이 아니라고 해서…`에서 원장님 문장 두 줄 **`캐나다 온타리오주 정교사 출신. 언어의 결부터 사고의 깊이까지 직접 가르칩니다.`** / **`같은 책 한 권도 누구에게, 어떻게 배우느냐에 따라 아이가 만나는 세상의 크기는 달라집니다.`**로 교체(방어적 표현 제거 — FAQ 답변·JSON-LD·llms.txt도 같은 방향으로 정리), ⑤ Google Search Console 소유권 확인 메타 `google-site-verification`을 `<head>`의 `<meta charset="utf-8">` 바로 아래에 추가했습니다.
이어서 2026-12-27 원장님 지시로 **v11**: ① `#events`에 승인하신 **`May Day Party` 영상** 추가 — 이벤트 칩과 `llms.txt` 이벤트 목록에 `May Day Party`를 더하고, 이벤트 미디어 영역에 `<figure class="event-video-figure">`(9:16 세로, 데스크톱 최대 360px·모바일 최대 300px 중앙 정렬, `controls playsinline preload="metadata"`, `poster="assets/ues-may-day-party-poster.jpg"`, 캡션 `May Day Party`)로 `assets/ues-may-day-party.mp4`(1080×1920 · 41.7초 · H.264 yuv420p · `+faststart` · 7.90MB)를 넣었습니다. ② `#director` 약력 표와 `llms.txt`에서 `Education` — `University of Cambridge` 줄과 겹치던 `University of Cambridge CELTA` 줄을 삭제했습니다(JSON-LD `Person`의 `hasCredential`·`description`은 그대로). ③ `#reviews` 섹션 제목을 `어머님들이 남겨주신 말` → **`UES 학부모님 후기`**로 교체했습니다.
이어서 2026-12-27 원장님 지시로 **v12**: 수업 장면 **14번(Grammar 토론)** 제목을 `“잠깐만, 너 이때 게임을 켠 거야? 끈 거야?”` → **`문법도 외우지 않고, 함께 토론하며 배웁니다`**로 바꾸고, 기존 제목이던 대사를 본문(`.acc-body`)의 인용구(`<p class="pull">“잠깐만, 너 이때 게임을 켠 거야? 끈 거야?”</p>`)로 내렸습니다(본문 문단 안에 있던 같은 대사는 빼서 한 번만). `llms.txt` 14번 설명과 이 표도 새 제목으로 맞췄습니다.
이어서 2026-12-27 원장님 지시로 **v13**: ① `#events`의 **`May Day Party` 영상 카드**와 **`Christmas Party` 사진 카드**를 **같은 폭·같은 9:16 비율**로 통일했습니다 — `figure.event-video-figure`·`figure.event-photo-figure` 모두 `max-width: 360px`(모바일 300px)·`aspect-ratio: 9 / 16`·`object-fit: cover; object-position: 50% 50%`·18px 라운드로 맞춰 데스크톱 **360×640**, 모바일 **300×533.33**으로 정확히 같습니다. ② Christmas Party 사진(`ues-christmas-party-cover.jpg`, 1000×1778)을 `#event-photos` 아코디언에서 꺼내 `class="zoomable"` 사진 카드로 옮겨 클릭하면 라이트박스로 확대됩니다. ③ **FAQ 9~15번 7문항을 원장님 원문 그대로 추가** — `수업은 어떻게 구성되나요?`(7문단) · `영어를 처음 시작하는 아이도 입회할 수 있나요?`(3문단) · `어떤 교재와 커리큘럼을 사용하나요?`(3문단) · `Writing 첨삭은 어떻게 이루어지나요?`(4문단) · `UES의 원서 읽기 교육은 어떻게 이루어지나요?`(3문단) · `UES가 입회 시 가장 중요하게 생각하는 것은 무엇인가요?`(5문단) · `신입생 모집이 자주 이루어지지 않는 이유가 있나요?`(4문단). `work/ues_v3_build.py`의 `FAQ` 단일 데이터에서 화면 HTML · JSON-LD `FAQPage` · `llms.txt` 15/15 일치로 생성됩니다.
이어서 같은 날 **v14**: ① `#events` 미디어를 **`May Day Party` · `Market Day` · `Christmas Party` 세 개의 `details.acc-item` 아코디언 탭**으로 분리했습니다(`#event-mayday` · `#event-photos` · `#event-christmas`). May Day 탭 = 영상 카드(`ues-may-day-party.mp4` + 포스터), Market Day 탭 = 배너 + 사진 3장(데스크톱 한 줄 3열, 모바일 1장 + 2장 나란히), Christmas Party 탭 = 사진 카드(라이트박스). 두 세로 카드는 각 탭 본문 가운데에서 같은 폭·같은 9:16 비율입니다. 아코디언 배타 열기는 **같은 `.acc-list` 묶음 안에서만** 적용하도록 JS를 고쳐(`accGroup`·`closeOthersInGroup`) `#classes` 수업 장면과 `#events` 탭이 서로 독립이고, 탭을 누르면 방금 연 제목이 헤더 바로 아래(헤더+10px)로 자동 스크롤됩니다. ② **FAQ 1~6번을 원장님 원문으로 전면 교체** — `체험 수업이 있나요?`(4문단) · `놀이식 영어인가요?`(4문단) · `수업은 100% 영어로 진행되나요?`(5문단, 질문 변경) · `차량 운행을 하나요?`(2문단) · `수업 시간과 횟수는 어떻게 되나요?`(2문단, 질문 변경) · `대기 등록 및 입회 절차는 어떻게 되나요?`(12문단, 문자로 남길 4항목은 `* ` 줄로 원문 그대로). `교습비는 얼마인가요?`(유치부 월 26만 원)와 BoldVoice 사진이 붙은 `원어민 선생님이 있나요?`는 그대로입니다. ③ FAQ `Writing 첨삭은 어떻게 이루어지나요?` 답변 안에 원장님이 주신 실제 Writing 결과물 사진 `assets/ues-writing-length.jpg`(원본 1320×1630 그대로, `.faq-figure` + `.zoomable` 라이트박스)를 넣었습니다. ④ 원문에 들어 있는 `소수 정예`·`운영합니다`·`한 명 한 명의`·`소중한 경험`·`Into Reading`·`제공합니다`·`을 통해` 등은 기존 원장님 원문과 같은 `<!-- DIRECTOR_COPY_START:faq-… -->` 주석으로 감싸 `ues_v2_check.py` 2항 금지어 검사에서만 제외했습니다(`FAQ_DIRECTOR_COPY`). FAQ는 총 **15문항**입니다.
이어서 같은 날 **v15**: 원장님 요청으로 ① `#events`에 **`Thanksgiving Day Party` 탭(`#event-thanksgiving`)**을 추가했습니다 — 영상 `assets/ues-thanksgiving-party.mp4`(원장님 제공 720×1280 · 30.67초 원본을 H.264 yuv420p·`+faststart`·CRF 19로 7.60MB 최적화, 오디오 원본 AAC 그대로) + 포스터 `assets/ues-thanksgiving-party-poster.jpg`(오프닝 타이틀 카드 프레임, 720×1280), `figure.event-video-figure` 9:16 카드(데스크톱 360×640 · 모바일 300×533.33). 탭 순서는 May Day Party → Thanksgiving Day Party → Market Day → Christmas Party 4개입니다. ② `#event-christmas` 탭의 **사진 카드를 크리스마스 파티 영상 v5(`downloads/ues_christmas_party_full_v5_2026-12-25.mp4`)로 교체**했습니다 — `assets/ues-christmas-party.mp4`(1080×1920 · 47.4초 · H.264 yuv420p · 2-pass 1.2Mbps · AAC 96k · `+faststart` · 7.75MB), 포스터는 기존 `assets/ues-christmas-party-cover.jpg` 그대로, 캡션 `Christmas Party 2026 · 강서구 UES`, 탭 제목·요약도 영상에 맞춰 `Christmas Party 2026, 아이들과 함께 즐긴 날` / `퀴즈쇼와 간식 타임, 생일 축하까지 함께한 크리스마스 파티.`로 정리(사진 라이트박스 문구 제거). ③ May Day 탭 요약 `어린이날 파티 모습을 41초 영상으로 보세요.`를 삭제했습니다. ④ Market Day 탭 제목을 **`영어로 직접 사고팔았던 Market Day`**로만 수정했습니다(`, 사진으로 보기` 제거). `llms.txt` 이벤트 목록과 `work/ues_v2_check.py` 18항(4개 탭·영상 3종 용량/`+faststart`·문구)도 함께 갱신했습니다.
이어서 2026-12-28 **v19**: ① 원장님이 보내 주신 **`Make-up Class Policy (결석 및 보강 수업 안내)` 전문을 FAQ 16번(`결석시, 보강은 어떻게 진행되나요?`)**으로 **원문 그대로** 추가했습니다(`한 명 한 명의`·두 칸 공백·`⭐️`·불릿 들여쓰기까지 그대로, `DIRECTOR_COPY_START/END:faq-makeup`으로 금지어 검사에서만 제외, `01.`/`02.` 소제목·불릿 줄은 `faq-policy-*` 클래스로 가독성만 보정, 화면·JSON-LD `FAQPage`·`llms.txt` **16/16 완전 일치**). ② `#about` 편지 하단과 `#director` `Director’s Message` 서명 블록 바로 위에 **필기체 서명 `assets/ues-signature-tiffany.png`**(투명 RGBA · 진한 획 `#1f3a2e` · 466×150 고해상도 → 데스크톱 50px · 모바일 44px 표시, `alt="Tiffany Lee 서명"`, 클래스 `sign-script`)를 배치했습니다. ③ `#classes` 도입 문단을 원장님 원문(`UES는 Reading, Vocabulary, Grammar, Speaking, Writing을 … 아래는 실제 UES 수업의 모습들입니다.`)으로 교체했습니다.
이어서 2026-12-28 **v20**: ① 원장님이 확정하신 **`Tiffany Lee` 필기체 서명 v2(3번 시안 — 클래식 만년필 사인, `work/tmp/sig_v2/sig_v2_3.png`, 1180×414, 투명 RGBA · 획 `#1f3a2e`)**으로 `assets/ues-signature-tiffany.png`를 교체했습니다(기존 466×150 → 1180×414, `#about`·`#director` `<img width="1180" height="414">`, 표시 크기 데스크톱 56px · 모바일 50px). ② **Speech Day 사진 `assets/ues-speech-day.jpg`를 원장님이 보내 주신 고해상도 포스터 원본(`attachments/2026-12-28/IMG_7097-bb8ad7e8c06f4d6c8a59922358c60095.jpg`, 1320×1752 · 얼굴 블러 완료본)에서 기존과 같은 구도로 잘라 교체**했습니다(645×505 → 1180×924, Display P3 → sRGB 변환 · EXIF/ICC 제거 · q90 progressive, `body_classes.html` `width="1180" height="924"`, 장면 02 캡션·alt 그대로).
이어서 2026-12-28 **v21(SEO v2)**: ① **JSON-LD `sameAs`**에 공식 채널 2개 추가 — `https://universalenglishstudio.blogspot.com/`(구글 블로그) · `https://universalenglishstudio.tistory.com/`(티스토리). 기존 네이버 플레이스·네이버 블로그·인스타그램 유지, 중복 0. ② **연락처 `.link-list`·푸터 `.foot-links`·`llms.txt` 공식 채널**에 구글 블로그·티스토리 링크 추가. ③ **히어로 Direct Answer** `<p class="hero-answer">` — `유니버셜 잉글리시 스튜디오(UES)는 서울특별시 강서구 강서로 330 동아빌딩 2층 202호에서 유치·초등 아이들을 가르치는 티파니 원장 직강 소수정예 영어 스튜디오입니다. 유치부 교습비는 월 26만 원이고, 서울 서남권 최초 공식 MAP TEST 센터로 2027년 3월 신학기 신입생 대기 상담을 문자로 받습니다.` (원장님 원문 `hero-lead`·`hero-statement`·`hero-brand`는 그대로). ④ `meta description`·`og:description`·`twitter:description`·`llms.txt` 머리말을 같은 Direct Answer 문장으로 교체. ⑤ `#about`에 **2열 `<table class="answer-table">` 운영 정보 8행**(2027년 3월 신학기 기준 — 정식 명칭·위치·대상·교습비·정규 수업 시간·공식 시험 센터·체험 수업·입회·2027년 3월 신학기 상담) 추가, `llms.txt`에도 같은 표. ⑥ 이벤트 탭 썸네일 5개·영사 확인 사진 `alt`를 구체적으로 보강(전체 `<img>` 32개 alt 비어 있음·파일명·뭉뚱그린 표기 0). ⑦ `sitemap.xml` `<lastmod>` 2곳 `2026-12-28`로 갱신. ⑧ `work/ues_v2_check.py`에 **21) v20** 검사(34항) 추가. ⑨ 표기 정리 — `대표 원장` 라벨을 `원장`으로(JSON-LD `jobTitle`·`#about` spec 라벨·`llms.txt` 2곳), JSON-LD `areaServed`에서 `내발산동` 제거 → 홈페이지·llms.txt 금지어 0건(원장님 원문 `말하는 영어를 넘어, 생각하는 영어로` 1건과 원장 약력 `Trinity CertTESOL Level 4`만 원문·자격 표기로 유지).
이어서 2026-12-29 **v22(내발산·인근 초등학교·GEO 보강 — 원장님 승인 '다해')**: ① **`내발산` 금지 해제** — `work/ues_v2_check.py` 금지어에서 `내발산동`을 빼고 `유니버설`·`캐임브리지`·`대표 원장`을 금지어에 추가(옛 금지어 6종 계속 0건). ② **3대 타깃 키워드**(`서울 강서구 영어학원`·`내발산 초등 영어학원`·`유치부 영어`)를 `<title>`·meta description·히어로 Direct Answer·`#area`·FAQ 17·JSON-LD·`llms.txt`에 문맥에 맞게 반영. ③ **`#area` 섹션 신설** — H2 `내발산 초등 영어학원, 어디서 오시나요?`, 내발산동 위치, 인근 초등학교 5곳 도보 거리(카카오맵 길찾기 2026-12-29 기준): 서울가곡초등학교 건너편·도보 약 4분(200m) · 서울내발산초등학교 12분(700m) · 서울발산초등학교 19분(1.1km) · 서울수명초등학교 25분(1.6km) · 서울공진초등학교 33분(2.0km). ④ **FAQ 17·18 추가**(16 → 18문항, 화면·JSON-LD·`llms.txt` 일치) — `서울 강서구 영어학원이나 내발산 초등 영어학원, 유치부 영어를 고를 때 어떤 점을 보면 좋을까요?`(재원생 약 90% 3년 이상·서울 서남권 최초 공식 MAP TEST 센터·티파니 원장 직강 소수정예·유치부 월 26만 원) · `유치부 영어는 언제부터 어떻게 시작하는 게 좋을까요?`. ⑤ JSON-LD `areaServed`에 `내발산동` 복원, `organization.description`·`WebPage.description`·`knowsAbout` 보강, `sitemap.xml` `<lastmod>` `2026-12-29`, `llms.txt`에 `## 지역 · 내발산·발산 초등학교 생활권` 섹션 추가. ⑥ `work/ues_v2_check.py` 22항(v22) 추가 → FAIL 0, Playwright 모바일 390·데스크톱 1280 콘솔 에러 0·오버플로 0px(`shots/v22_*.png`).
이어서 2026-12-29 **v23(SEO·Schema·주제별 독립 페이지 10종 — 원장님 #15276 승인)**: ① **메타데이터** — `<title>` `강서구 내발산동 유치·초등 영어교육 | 유니버셜잉글리시스튜디오 UES`, Meta Description(원장님 제안안 그대로)을 description·og:description·twitter:description에 동일 적용, og:image:alt·twitter:image:alt·og:image:type 추가. ② **히어로 LCP** — WebP 소스(`assets/ues-classroom.webp`·`ues-classroom-720.webp`) + JPG fallback `<picture>`, `<link rel="preload" as="image" type="image/webp" imagesrcset=…>` 추가. ③ **JSON-LD** — organization에 `legalName`(유니버셜잉글리시스튜디오영어교습소)·`alternateName` 4종(…유니버셜잉글리시스튜디오 포함)·`geo` GeoCoordinates(37.5551609, 126.8374944 — 네이버 지도 링크 실측)·`contactPoint` 추가, `sameAs`에 런즈(learns.academy/academies/2WRF26NPDP) 추가(6개), WebPage에 `hasPart`(10개 페이지 WebPage @id)·`dateModified`. ④ **주제별 독립 페이지 10종 신설** — `/kindergarten/` `/elementary/` `/reading/` `/writing/` `/speaking/` `/map-test/` `/director/` `/location/` `/faq/` `/admission/` (각 페이지 고유 title·description·H1·canonical·OG·Breadcrumb·JSON-LD WebPage/BreadcrumbList/ImageObject/FAQPage, 공통 CSS `assets/ues-pages.css`, 공통 헤더/브레드크럼/관련 페이지/상담 CTA/푸터, JavaScript 0개). ⑤ **연결** — 메인 `#topics` 섹션(10개 카드)·푸터 주제별 안내·`#area`→/location/, `#map`→/map-test/, `#director`→/director/, `#admission`→/admission/, `#faq`→/faq/ 내부링크. ⑥ **sitemap.xml** 12개 URL(메인+10+llms.txt, 모두 `<lastmod>2026-12-29</lastmod>`), **llms.txt** 주제별 페이지 목록 + 원장님 §8 AI 검색 직답 12문항 추가, FAQ 18문항 유지. ⑦ **이미지 최적화** — 전 jpg의 WebP 쌍(`assets/*.webp`), 페이지별 OG 1200×630 6종(`assets/og/`), FAQ 증빙 사진도 `<picture>`로. ⑧ 검수 — `work/ues_v2_check.py` 갱신(FAIL 0), 신규 `work/ues_v3_pages_check.py`(409항 ALL PASS), `work/ues_v3_pages_render.py`(390/1280 오버플로 0px·콘솔 에러 0·깨진 이미지 0, `shots/v23_*.png`). ⑨ 백업 `work/ues-official-web-backup-2026-12-29/`(소스·빌드 파츠·라이브 스냅샷).
이어서 2026-12-29 **v24(원장님 #15841·#15853·#15873·#15883·#15895·#15921 요청)**: ① **`#area` 인근 초교 차량 시간** — 서울가곡초는 `건너편 · 도보 약 4분 (200m)` 유지, 나머지 4곳은 티맵(TMAP) 길찾기 원활 기준 최소 소요 시간(2026-12-29)으로 서울내발산초 `차량 약 1분 (500m)` · 서울발산초 `차량 약 6분 (1.2km)` · 서울수명초 `차량 약 7분 (1.5km)` · 서울공진초 `차량 약 7분 (1.7km)`; `/location/` 표·`/elementary/` 목록·`llms.txt`·`/location/` meta description 동기화. ② **교습비 노출 제거** — `월 26만 원`·`260,000원` 0건(화면·meta·JSON-LD·llms), 홈 `#about` 표·`/admission/`·`/kindergarten/` 표의 `교습비` 행 삭제, FAQ 교습비 답변은 `교습비는 반과 수업 구성에 따라 상담 시 안내드립니다.` ③ **질문 수·AI 질문 문구 제거** — `/faq/` 섹션 소제목을 `한눈에 보는 UES 안내`·`처음 알아보시는 분들이 자주 묻는 질문`·`부모님이 가장 많이 묻는 질문`으로 정리, 화면·meta에 `18문항`·`12문항`·`AI 직답` 0건(FAQ 18+12 Q&A·JSON-LD FAQPage·llms.txt 구조는 유지). ④ **상단 요약 박스(page-answer) 10개 페이지 전부 삭제** — `/elementary/` 포함. ⑤ **주소 간결화** — hero(Direct Answer)·표·캡션은 `강서로 330`, 전체 주소 `동아빌딩 2층 202호`는 `/location/` 본문·홈 `#contact` 주소·푸터·JSON-LD `streetAddress`에만 유지. ⑥ **홈 `#topics` 섹션 제거** — 10개 독립 페이지·푸터 `foot-topics-list`·`sitemap.xml`·`JSON-LD hasPart`는 유지, 페이지 breadcrumb는 2단(홈→페이지)으로 변경. ⑦ 검수 `work/ues_v2_check.py`·`work/ues_v3_pages_check.py` FAIL 0, 라이브 스크린샷 `shots/v24_live_*_m390.png`.
이어서 2026-12-29 **v25(원장님 `"UES홈페이지에 티스토리 구글 블로그 링크 빼줘"`)**: ① **보이는 링크에서 구글 블로그·티스토리 제거** — 홈 `#contact .link-list`(구글 블로그·티스토리 2줄)·홈 푸터 `.foot-links`(2줄)·주제별 페이지 10종 공통 푸터 `.foot-links`(2줄)에서 삭제. 남긴 보이는 채널 링크는 네이버 플레이스·네이버 블로그·인스타그램·이메일 4개(연락처·푸터)이며, `/vocab-green/` 링크·버튼 등 나머지는 그대로. ② **비노출 SEO 데이터는 유지** — JSON-LD `organization.sameAs` 6개(메인 `schema.json`·10페이지 `SAME_AS`, 구글 블로그·티스토리 포함)와 `llms.txt` `## 공식 채널` 2줄은 화면에 보이지 않는 AI·검색용 정본이라 그대로 둠. ③ 검수 갱신 — `work/ues_v2_check.py` 21항을 '보이는 링크에서 제거 · sameAs·llms.txt에는 유지'로, `work/ues_v3_pages_check.py`에 `D) v25` 추가(메인+10페이지 보이는 링크·문구 0건) → FAIL 0(447 OK·474 OK). ④ 라이브 스크린샷 `shots/v25_live_footer_no_blogs_m390.png`.
이어서 2026-12-29 **v26(원장님 `"2027년 신학기 기준이라고 하지마 · bold vocie 문구도 빼"`)**: ① **`2027년 3월 신학기 기준` 문구 제거** — 홈 운영 정보 표 캡션(`유니버셜 잉글리시 스튜디오(UES) 운영 정보`), 주제별 페이지 10종 `page-meta`(`기준일 2026년 12월 29일`만 남김), `/kindergarten/`·`/map-test/`·`/reading/`·`/speaking/` 표 캡션, `llms.txt` 운영 정보 제목(`## 운영 정보 한눈에 보기`). 입회 안내 문맥의 `2027년 3월 신학기 상담`·`2027년 3월 입회·대기 상담`은 그대로 둠. ② **`BoldVoice` 문구 전수 제거** — `/speaking/` kicker(`Speaking · 매주 Speech Day`)·`#pronunciation` 제목·본문·사진 alt·캡션, 요약 표 `발음` 행 삭제, FAQ “원어민 선생님이 있나요?” 사진 alt·캡션, related 카드 desc(`발표와 Q&A · 팀프로젝트`), speaking meta description·JSON-LD, `llms.txt`, CSS 주석. 발음 판정 사진 파일명은 `assets/ues-pronunciation-native.jpg/.webp`로 바꿈(원본 바이트 동일). ③ 검수 갱신 — `work/ues_v2_check.py` 24항(v26)·`work/ues_v3_pages_check.py` `E) v26` 추가 → FAIL 0(457 OK·528 OK). ④ 라이브 스크린샷 `shots/v26_live_speaking_m390.png`.
이어서 2026-12-29 **v27(원장님 `"010-3465-3361 (상담 문의 남겨주시면, 확인 후 연락드리겠습니다.) 고쳐"`)**: ① **상담 안내 문구에서 `문자 먼저`·`문자로 먼저`·`상담시 문자` 표현 제거** — 홈·주제별 10페이지·`llms.txt`(본문·표·FAQ·GEO12·메타·JSON-LD)에서 0건. ② **새 문구** `010-3465-3361 (상담 문의 남겨주시면, 확인 후 연락드리겠습니다.)` — 번호 아래 줄바꿈으로 표기(홈 히어로 안내·`#about` 한눈에 보기·운영 정보 표·신학기 안내 band·연락처, `/speaking/`·`/kindergarten/`·`/map-test/`·`/admission/` 표, `/location/` 상담 전화, 10페이지 하단 CTA). ③ 고정 하단 버튼(`전화 상담 010-3465-3361`·`문자 상담하기`), `tel:`/`sms:` 링크, JSON-LD `telephone`은 그대로. ④ 검수 갱신 — `work/ues_v2_check.py` 25항(v27)·`work/ues_v3_pages_check.py` `F) v27` 추가 → FAIL 0(464 OK·567 OK). ⑤ 라이브 스크린샷 `shots/v27_live_speaking_m390.png`.
이어서 2026-12-29 **v28(원장님 `#16291` 인근 초등학교 9곳 안내 + `"SEO 검색 최적화 해줘"` #16323)**: ① **홈 `#area` 교체** — H2 `내발산 초등 영어학원, 어느 학교 아이들이 다니나요?`, 원장님 `#16291` 원문(도입 2문단·9곳 목록·상담 안내 2문단·`Universal English Studio`)을 한 글자까지 그대로(`DIRECTOR_COPY` 마커 `area-copy`·`area-consult`, 오타 `차양` → `차량`만 수정) 반영. 9곳: 가곡초등학교 바로 길 건너편 · 내발산초등학교 차량 약 1분 · 발산초등학교 차량 약 5분 · 등현초등학교 차량 약 5분 · 수명초등학교 차량 약 6분 · 탑산초등학교 차량 약 6분 · 공진초등학교 차량 약 7분 · 송정초등학교 차량 약 10분 · 송화초등학교 차량 약 11분. H3 `인근 초등학교 9곳에서 UES까지`·`area-guide`(서울 강서구 영어학원·내발산 초등 영어학원·유치부 영어·`강서구 내발산동 (강서로 330)`) 추가. ② **`/location/` 교체** — 같은 H2·H3·원문, 9행 표(`fact-table schools-table`, 정식 명칭 `서울가곡초등학교`~`서울송화초등학교`), FAQ 2문항(인근 초등학교에서 UES까지 어떻게 오나요? / 방문 상담은 어떻게 신청하나요?) 추가(총 4문항, 화면↔JSON-LD 일치), title `내발산 초등 영어학원 오시는 길 | 강서구 내발산동 (강서로 330) 발산역 6번 출구 338m | UES`, meta description 갱신. ③ **`/elementary/` 동기화** — 9곳 목록·시간, card_desc `인근 초교 9곳`. ④ **SEO/GEO** — 홈 `<title>` `내발산 초등 영어학원·유치부 영어 | 강서구 내발산동 유치·초등 영어교육 | 유니버셜잉글리시스튜디오 UES`·meta description(서울 강서구 영어학원·내발산 초등 영어학원·유치부 영어·`강서구 내발산동 (강서로 330)`·`발산역 6번 출구에서 338m`) 교체, 홈 JSON-LD `organization.description`·`additionalProperty`(위치·지하철 · 인근 초등학교 9곳), 페이지 JSON-LD `areaServed`·`additionalProperty` 추가, `llms.txt` 9곳·영문 요약·페이지 설명 동기화. ⑤ 검수 — `work/ues_v2_check.py` 523 OK·0 FAIL, `work/ues_v3_pages_check.py` 623 OK·0 FAIL, 로컬 390/1280 오버플로 0px·콘솔 에러 0. ⑥ 라이브 스크린샷 `shots/v28_live_area_m390.png`·`shots/v28_live_location_m390.png`.
이어서 2026-12-29 **v29(원장님 요청 `#16359` 강서 초등 영어학원 · `#16362` 메인 소개글 · `#16374` 요약 카드 파트너 행 · `#16386` kicker · `#16398`·`#16410`·`#16430` 인근 초등학교 15곳 · `#16451` 기준일 제거)**: ① **`내발산 초등 영어학원` → `강서 초등 영어학원`** — 홈 `<title>` `강서 초등 영어학원·유치부 영어 | 강서구 내발산동 유치·초등 영어교육 | 유니버셜잉글리시스튜디오 UES`(58자), meta description·og·twitter(같은 문구 151자), `#area` H2·area-guide, FAQ 17 질문, JSON-LD `organization.description`, `llms.txt`, `/location/` title·H2·본문, `/elementary/` H2. ② **메인 히어로 소개글** — `#16362` 원장님 원문 3문단으로 교체(`<div class="hero-answer">` 안 `<p>` 3개, `DIRECTOR_COPY_START/END:hero-intro`). `llms.txt` 정본 소개·영문 요약과 `schema.json` `organization.description`도 새 소개글 핵심 표현(무학년제 레벨별 소수 정예 수업, 개별 학습 관리·학부모 상담, NWEA MAP Test 공식 센터, 국제적으로 활용되는 학업 성취도 평가)으로 맞춤. ③ **`#about` 요약 카드 파트너 행** — `공식 시험` 바로 아래·`입회` 위에 `파트너 | 캐나다 최대규모 보딩스쿨 C.I.C 파트너⭐️` 추가, 운영 정보 표·`llms.txt` 기본 정보·운영 정보 표에도 같은 행. ④ **kicker** — `#area`·`/location/` `내발산 · 인근 초등학교 9곳` → `강서구 초등학교`(`/location/` 상단 kicker는 `위치 · 교통 · 인근 초등학교 15곳`). ⑤ **인근 초등학교 15곳**(소요 시간 오름차순): 가곡(바로 길 건너편)·내발산(차량 약 1분)·발산(5분)·등현(5분)·수명(6분)·탑산(6분)·공진(7분)·우장(7분)·등서(7분)·등명(8분)·등원(8분)·화일(8분)·송정(10분)·가양(10분)·송화(11분) — 홈 `#area` 목록·H3·teaser·aria-label, `/location/` 15행 표·H3·캡션·meta description(170자), `/elementary/` 본문·목록, 홈·전 페이지 JSON-LD `additionalProperty` 「인근 초등학교 15곳」, `llms.txt`(기본 정보·지역 섹션·페이지 목록·영문 요약) 동기화. ⑥ **기준일 표기 제거** — 10페이지 `page-meta` `기준일 2026년 12월 29일`·`/location/` 표 캡션 `(2026년 12월 29일 기준)` 삭제. ⑦ 검수 `work/ues_v2_check.py` 575 OK·0 FAIL, `work/ues_v3_pages_check.py` 709 OK·0 FAIL, 리포트 `work/ues_v2_check_report_v29.txt`·`work/ues_v3_pages_check_report_v29.txt`, 라이브 스크린샷 `shots/v29_live_hero_m390.png`·`shots/v29_live_area_m390.png`·`shots/v29_live_about_card_m390.png`.
`index.html`, `llms.txt`, `robots.txt`, `sitemap.xml`, `assets/`를 한 폴더째 Vercel에 올리면 바로 공개됩니다.

## 파일

- `index.html` — v3 본문. 티파니 원장 1인칭, 이미지 30개, `#events` 아코디언 탭 4개(May Day Party 영상 · Thanksgiving Day Party 영상 · Market Day 사진 4장 · Christmas Party 영상), 수업 장면 15개 아코디언(`details.acc-item` — summary는 01~15 번호 배지로 통일, 사진이 있는 9개 장면은 본문에 실제 사진·나머지 6개는 번호 배지 텍스트 장면), 섹션 아코디언 10개(`details.sec-acc`), 사진 라이트박스(순수 JS), JSON-LD `@graph`(EducationalOrganization/LocalBusiness · Person · WebSite · WebPage · BreadcrumbList · ImageObject · FAQPage 15문항).
- `llms.txt` — AI 검색·LLM용 정본 요약. 화면 FAQ와 글자까지 같은 질문·답변 15개(2026-12-27 FAQ 9~15번 추가).
- `robots.txt` — 검색봇과 AI 봇 8종 전면 허용.
- `sitemap.xml` — 공식 도메인 기준 2개 URL(홈, llms.txt).
- `CNAME` — `universalenglishstudio.com` 한 줄 (GitHub Pages 커스텀 도메인용; Vercel 배포에도 무해).
- `assets/` — 사진과 이벤트 영상(`ues-may-day-party.mp4` · `ues-thanksgiving-party.mp4` · `ues-christmas-party.mp4`). `assets/v1/`은 v1에 쓰던 옛 교실 사진 보존용이며 현재 페이지는 참조하지 않습니다.
- `shots/` — 렌더링 검수 스크린샷. 최신(v4): `v3_copy_d1280_hero.png`·`v3_copy_d1280_philosophy.png`·`v3_copy_d1280_director.png`·`v3_copy_m390_hero.png`·`v3_copy_m390_philosophy.png`·`v3_copy_m390_director.png`(브랜드 문구 3종 배치), v3: `v3_d1280_*.png`, `v3_m390_*.png`(접힌 섹션 목록·classes 열림·수업 장면 01~15·FAQ 열림·입회 열림·라이트박스·전체), v5~v8: `v3_d1280_classes_list.png`·`v3_m390_classes_open.png`(번호 배지 통일)·`v3_map_d1280.png`·`v3_map_m390.png`·`v3_director_d1280.png`·`v3_director_m390.png`·`v3_contact_d1280.png`·`v3_contact_m390.png`·`v3_faq_m390.png`(ONT Ontario 영사 확인·네이버 지도·FAQ BoldVoice 사진), v9: `v3_scene-15_m390.png`(15번 팀프로젝트 발표)·`v3_director_edu_m390.png`(Education 약력), 로고 `v3_logo_d1280_header.png`·`v3_logo_d1280_footer.png`·`v3_logo_m390_header.png`·`v3_logo_m390_footer.png`. `d1280_*`, `m390_*`, `extra_*`는 v2 기록입니다.
- 검수 스크립트(사이트 폴더 밖): `work/ues_v2_check.py`(정적, v4 규칙 — 11항에 수업 장면 01~15 순서·번호 일치·섹션 아코디언 구조, 12항 번호 배지 통일, 13항 원장님 원문 일치, 14항 유치·초등 전환·히어로 요약·Ontario·지도 카드·FAQ BoldVoice 검수, 2항 금지어 검사는 원장님 제공 원문 영역만 제외하고 제외 건수를 출력), `work/ues_v3_render.py`(Playwright — 섹션 아코디언·수업 장면·라이트박스 검수 및 `shots/v3_*.png` 갱신), `work/ues_v3_copy_shots.py`(Playwright — 브랜드 문구 3종 `shots/v3_copy_*.png` 촬영·오버플로/문구 존재 확인), `work/ues_v3_events_match.py`(Playwright — `#events` 3탭 분리·크기 통일, v14), `work/ues_v3_events4_shot.py`(Playwright — `#events` 4탭, v15: 360×640 / 300×533.33·영상 메타·자동 스크롤·재생·콘솔 에러 0 → `shots/v3_events_4tabs_m390.png`·`v3_events_4tabs_d1280.png`).

## 빌드 구조 (v3부터)

`index.html`과 `llms.txt`는 `work/ues_v3_parts/` 조각과 `work/ues_v3_build.py`로 합쳐 만듭니다. (v2처럼 `index.html`을 직접 고쳐도 되지만, 다시 빌드하면 조각 파일 내용으로 덮어써집니다.)

```
work/ues_v3_parts/
  style_base.css     v2 CSS (그대로)
  style_v3.css       v3 추가 CSS (섹션 아코디언·copy-figure·report-box 등)
  head.html          <head> 메타·폰트·파비콘
  schema.json        JSON-LD 뼈대 (FAQPage mainEntity 는 비워 둠)
  body_top.html      header · hero · stats · about · philosophy
  body_classes.html  수업 장면 01~15
  body_mid.html      events · map · director · reviews
  body_bottom.html   admission · contact · faq(<!--FAQ_ITEMS-->) · footer · 모바일바 · 라이트박스 · JS
  llms_template.txt  llms.txt ({{FAQ}} 자리표시자)
```

- **원장님 제공 원문**은 `<!-- DIRECTOR_COPY_START:이름 -->` ~ `<!-- DIRECTOR_COPY_END:이름 -->`로 감쌉니다(8곳: `hero-en` · `hero-statement` · `hero-brand` · `about-letter` · `philosophy-statement` · `map-copy` · `director-bio` · `director-greeting`). 원문 그대로 보존하며, `ues_v2_check.py`의 금지어 검사(2항)는 이 여덟 영역만 빼고 검사한 뒤 `(원장님 원문 N건 제외)`로 표시합니다 — 현재 `체계적인` 1건(`#map` 체계적인 학습 관리 시스템), `를 통해` 1건, `완벽한` 1건, `폭넓은` 1건, `석사` 1건, `소수 정예` 1건이 원문 그대로 들어 있습니다.

- 빌드: `python3 work/ues_v3_build.py`
- **FAQ는 `work/ues_v3_build.py`의 `FAQ` 데이터 한 곳에서** 화면(HTML `.faq-item` 여러 `<p>`)·JSON-LD `FAQPage`(`text`는 문단을 `\n`으로 연결)·`llms.txt`(`### Q.` / `A.`) 세 곳에 동일하게 생성됩니다. FAQ를 고칠 때는 이 스크립트의 `FAQ`만 고치고 다시 빌드합니다.

## 수업 장면 01~15 순서 (v3 → v9 재번호)

2026-12-27 원장님 지시로 **중등부 수행평가 장면(구 05)을 제거**하고 나머지를 **01~14로 다시 번호** 매긴 데 이어, 같은 날 **15번 팀프로젝트 발표**를 끝에 추가해 **15개·01~15**가 되었습니다. `#classes` 제목·kicker·lead·teaser, `llms_template.txt`, 이 표가 모두 `15개`·`01~15` 기준입니다. 이어서 같은 날 원장님 지시로 **09↔11, 10↔15 자리를 맞바꿔**(09 유치부 메뚜기 집 · 10 팀프로젝트 발표 · 11 IB 커리큘럼 · 15 공식 MAP TEST 센터) 최종 순서를 아래 표로 확정했습니다.

| 번호 | 구 번호 | 내용 | 사진 |
|---|---|---|---|
| 01 | 01 | Project — Dr. Neville F. Newman 박사님 친필 답장 | `ues-dr-newman-letters.jpg`, `ues-dr-newman-closeup.jpg` |
| 02 | 02 | Speech Day 발표 & Q&A | `ues-speech-day.jpg` |
| 03 | 03 | 파닉스 — Science of Reading · 미국 UFLI, 소리와 글자 기초가 무너지지 않는 이유 | 번호 배지 (`03`) |
| 04 | 04 | 평균 100페이지가 넘는 영어책 출판 · 분기별 방학 특강 · 스페셜 클래스 | `ues-students-books.jpg` |
| 05 | 06 | 5개월 만에 달라진 라이팅 · 조교 없이 원장 직접 첨삭 | `ues-writing-growth.jpg` |
| 06 | 07 | “보고서 수준” 1:1 수업 리포트 — 집에서 수업이 다 보이는 이유 (네이버 플레이스 “보고서 수준” 리뷰 인용) | 번호 배지 (`06`) |
| 07 | 08 | Present Perfect 빼곡한 손필기 | `ues-present-perfect-notes.jpg` |
| 08 | 09 | 미국 역사·문화·말투·뉘앙스 — Juneteenth·July 4th, childish vs childlike | 번호 배지 (`08`) |
| 09 | 12 | 유치부 메뚜기 집 3단계 (블록 → 그림 → 라이팅) | `ues-kinder-blocks/drawing/writing.jpg` |
| 10 | 신규 | 팀프로젝트 발표 — “Visit Korea” 영어 포스터 기획·작성·역할 분담 발표 | `ues-team-project.jpg` |
| 11 | 10 | IB 커리큘럼 — 질문하고 탐구하며 생각을 영어로 확장 | 번호 배지 (`11`) |
| 12 | 13 | Reading — “Where did you find it?” | 번호 배지 (`12`) |
| 13 | 14 | 다른 나라와 관련된 지문을 읽다가 시차가 맞으면 현지 친구에게 바로 전화 | 번호 배지 (`13`) |
| 14 | 15 | 문법도 외우지 않고, 함께 토론하며 배웁니다 — 본문 인용구 “잠깐만, 너 이때 게임을 켠 거야? 끈 거야?” | `ues-grammar-worksheet.jpg` |
| 15 | 11 | 서울 서남권 최초 공식 NWEA MAP TEST 센터 — 채드윅·제주 등 인가 국제학교 입학 서류용 공식 MAP 성적표 | `ues-map-test-poster.jpg` |

- **번호 배지 통일 (v6)**: 모든 `details.acc-item > summary`에서 사진 썸네일을 빼고 `<span class="acc-thumb acc-thumb-num"><span class="acc-num">NN</span></span>`로 통일했습니다. 닫힘 = 크림 바탕·딥그린(`#1f3a2e`) Hahmlet 세리프 숫자·1px 얇은 테두리·금색 짧은 밑줄, 열림(`[open]`) = 딥그린 바탕·금색(`#dcb66e`) 숫자. 사진이 있는 9개 장면은 본문(`.acc-body`)의 실제 사진과 라이트박스 확대를 그대로 유지하고, 사진이 없는 6개(03·06·08·09·12·13)는 텍스트·리뷰 인용 구성만 둡니다(가짜 이미지 없음 — 원장님이 사진을 주시면 `.acc-body`에 `figure`로 넣기만 하면 됩니다).
- **원장님 원문 교체 (v7)**: `#map`은 `map-copy` 마커로 「서울 서남권 최초, NWEA MAP Test 공식 센터」 원문 전체(제목 → 소제목 3개 → 3개 영역 카드 Reading·Language Usage·Math → 평가 이후 교육)로 교체하고 포스터 `ues-map-test-poster.jpg`는 그대로 살렸습니다. `#admission` 상담 안내 2문단, `#director`는 약력 표(`.credentials`) → Ontario 영사 확인 사진 → `Director’s Message` 원문(`director-bio` 마커, 소제목 3개·서명 `Tiffany Lee / Founder & Director / Universal English Studio`) → `Every Child Has a Voice.` 브랜드 카드 순입니다. `추석 파티`는 `Thanksgiving Day Party`로 바꿨습니다.
- **증빙 사진·지도 카드·요약 박스 (v8)**: `#director`에는 `ues-ontario-consulate.jpg`(온타리오 주정부 문장 + 주토론토총영사관 `JUN 16 2022` 확인 스탬프 + 파란 총영사관 직인이 온전히 보이게 크롭), FAQ “원어민 선생님이 있나요?” 답변 안에는 `ues-boldvoice-native.jpg`(원본 그대로, BoldVoice 발음 테스트 캡션·라이트박스), `#contact`에는 `ues-naver-map.jpg` 네이버 지도 카드(`<a href="https://naver.me/FuzPypNj" target="_blank" rel="noopener">`). 히어로 요약 박스 3·4번 문구도 원장님 원문으로 교체했습니다.
- **영사 확인 사진 블러본 교체 (2026-12-28)**: 2026-12-28 원장님이 보내 주신 서명·등록번호 블러본(1275×1234, `attachments/2026-12-28/58A19E17-…jpg`)으로 `ues-ontario-consulate.jpg`를 교체했습니다. EXIF/Photoshop 메타데이터만 제거하고 q90 progressive로 재저장(픽셀·블러 영역 변경 없음, PSNR 46.2dB). `body_mid.html`의 `width`/`height`도 1275×1234로 맞췄고, 사본(`work/tmp/gh_push_ues/`, `mini-apps/ues-web-preview/`)도 함께 교체했습니다. HTML/schema/llms.txt에 등록번호 텍스트는 없습니다(등록번호는 사진 위 블러 영역에만 있었음).

## 모바일 섹션 아코디언 (≤768px)

- `about · philosophy · classes · events · map · director · reviews · admission · contact · faq` 10개 섹션의 본문을 `<details class="sec-acc" open>` + `<summary class="sec-sum">`(kicker · h2 · 모바일용 `.sec-teaser` · `.sec-toggle` pill)로 감쌉니다.
- **HTML에는 `open`이 박혀 있으므로 JS가 꺼져도 모든 내용이 보입니다(GEO 크롤러·검색엔진도 그대로 읽음).**
- JS가 켜지면: `≤768px`에서 로드 시 섹션 아코디언이 모두 접히고(단, URL 해시가 가리키는 섹션/장면은 열림), 한 섹션을 열면 다른 섹션은 닫히며(`openSecOnly`), 페이지 안 앵커(`#contact`, `#map` 등)를 누르면 그 섹션이 자동으로 열립니다. `>768px`(데스크톱)에서는 항상 열린 상태이며 summary를 눌러도 닫히지 않습니다.
- 히어로(핵심 훅 + CTA 2개)와 통계 밴드는 아코디언 밖이라 늘 보이고, 모바일에서는 히어로 순서가 `head → body(CTA) → 사진`이라 첫 화면에 CTA가 보입니다. 하단 고정 상담 바(`.mobile-bar`)도 그대로입니다.
- 수업 장면 아코디언(`details.acc-item`)은 데스크톱·모바일 모두 한 번에 하나씩 열립니다.

## 공식 도메인 (2026-12-27 반영)

공식 도메인은 **`https://universalenglishstudio.com`** 입니다(2026-12-27 원장님 구매). 임시 자리표시자 `ues-domain.kr`을 전부 치환했습니다.

- `head.html`: `canonical`, `og:url`, `og:image`, `twitter:image`, Google Search Console 소유권 확인 메타 `google-site-verification`(`Ihk_s9Dl3cuypIoDNomwUe3f8r2Os-i8PQkE607VpGE`, `<meta charset="utf-8">` 바로 아래)
- `schema.json`: JSON-LD 안의 모든 `https://universalenglishstudio.com/`
- `robots.txt`: 맨 아래 `Sitemap:` 줄
- `sitemap.xml`: `<loc>` 두 곳
- `llms_template.txt`: `## 공식 채널`의 웹사이트 주소
- `CNAME`: `universalenglishstudio.com` 한 줄 (GitHub Pages 커스텀 도메인용; Vercel 배포에도 무해)

치환이 빠진 곳이 없는지 `grep -rn "ues-domain.kr" work/ues_v3_parts/ work/ues-official-web/robots.txt work/ues-official-web/sitemap.xml work/ues-official-web/index.html work/ues-official-web/llms.txt`로 확인합니다(0건이어야 함). 도메인을 또 바꿀 때는 위 파일들을 바꾸고 `python3 work/ues_v3_build.py`로 다시 빌드합니다.

## 사진 목록 (`assets/`)

| 파일 | 원본 | 결과물 | 쓰임 |
|---|---|---|---|
| `ues-classroom.jpg` / `ues-classroom-720.jpg` | `downloads/ues_classroom_natural.png` (1448×945) | 1280×835 / 720×470 | 첫 화면 교실 사진 |
| `ues-christmas-letter.jpg` | `downloads/ues_insta_christmas_letter_2026-12-22.png` | 800×1067 | UES 이야기 — 아이가 크리스마스에 쓴 손편지(이름 가림) |
| `ues-dr-newman-letters.jpg` | `attachments/2026-12-27/IMG_7011-*.jpg` | 1320×946 | 장면 01 — 모든 아이에게 온 Dr. Newman 박사님 친필 답장 묶음 |
| `ues-dr-newman-closeup.jpg` | `attachments/2026-12-27/IMG_7012-*.jpg` | 1320×932 | 장면 01 — Louis에게 온 친필 답장 클로즈업 |
| `ues-map-test-poster.jpg` | `downloads/map_test_cert.jpg` | 800×800 | 장면 10 & MAP TEST 섹션 — 공식 안내 포스터 |
| `ues-students-books.jpg` | `downloads/ues_students_books_clean_2026-12-22.jpg` | 1500×814 | 장면 04 — 아이들이 직접 쓴 영어책 10권 |
| `ues-writing-growth.jpg` | `downloads/ues_karrot_post_d.png`(당근 D편 대표 이미지, 1080×1080)의 가운데 띠(25년 3월/8월 라이팅 비교 카드 2장 + 캡션)를 잘라 씀 | 1080×456 | 장면 05 — 5개월 만의 실제 라이팅 변화 후기 |
| `ues-present-perfect-notes.jpg` | `attachments/2026-12-27/IMG_7015-*.jpg` | 1320×1609 | 장면 07 — Present Perfect 손필기 학습지 |
| `ues-grammar-worksheet.jpg` | `downloads/ues_blog_grammar_2026-12-17/ues_blog_grammar_pair_04.png` | 1400×980 | 장면 14 — Grammar Practice 02 학습지와 첨삭 |
| `ues-team-project.jpg` | `attachments/2026-12-27/IMG_7067-80869d06ab5e4e02b4774b6e4b60f9e9.jpg`(1320×1323) — 하트 스티커·포스터·글씨는 원본 그대로, 하트 뒤로 보이는 12명 얼굴만 타원 마스크 가우시안 블러(`work/tmp/blur_team_project.py`) | 1320×1323 | 장면 15 — “Visit Korea” 팀프로젝트 발표 4컷 |
| `ues-speech-day.jpg` | `attachments/2026-12-28/IMG_7097-bb8ad7e8c06f4d6c8a59922358c60095.jpg`(원장님 제공 고화질 Speech Day 포스터 1320×1752 · 두 아이 얼굴 가우시안 블러 완료본)에서 기존과 같은 구도(82,577)–(1262,1501)로 크롭, Display P3 → sRGB 변환 · EXIF/ICC 제거 · q90 progressive | 1180×924 | 장면 02 — Speech Day 실제 발표 수업(아이 얼굴 가림) |
| `ues-kinder-blocks.jpg` | `attachments/2026-12-27/IMG_7016-*.jpg` | 1320×1727 | 장면 11 — 위에서 찍은 블록놀이(아이 얼굴 미노출) |
| `ues-kinder-drawing.jpg` | `attachments/2026-12-27/IMG_7017-*.jpg` | 1320×1752 | 장면 11 — My Grasshopper House 그림(이름 모자이크) |
| `ues-kinder-writing.jpg` | `attachments/2026-12-27/IMG_7018-*.jpg` | 1102×1584 | 장면 11 — My Grasshopper House 영어 라이팅(이름 모자이크) |
| `ues-market-day-banner.jpg` | `downloads/ues_market_day_blurred/01_banner.jpg` | 1100×619 | 이벤트 & 파티 — Market Day 배너 |
| `ues-market-day-1/2/3.jpg` | `downloads/ues_market_day_blurred/24_IMG_4540.jpg` 등 | 1200×900 | 이벤트 & 파티 — Market Day(아이 얼굴 기존 흐림 처리본) |
| `ues-christmas-party-cover.jpg` | `downloads/ues_christmas_party_cover_2026-12-25.jpg` | 1000×1778 | 이벤트 & 파티 — Christmas Party 2026 영상 포스터(탭 썸네일 겸용) |
| `ues-may-day-party.mp4` | `downloads/ues_may_day_party_edited.mp4` (원장님 승인 편집본: 오프닝 2.2초 + 본편 + 엔딩 5초) | 1080×1920 · 41.7초 · 7.90MB · H.264 yuv420p · `+faststart` | 이벤트 & 파티 — May Day Party 세로 영상(`figure.event-video-figure`, `preload="metadata"`) |
| `ues-may-day-party-poster.jpg` | `downloads/ues_may_day_party_poster.jpg` | 1080×1920 | 이벤트 & 파티 — May Day Party 영상 포스터(오프닝 카드 프레임) |
| `ues-thanksgiving-party.mp4` | `attachments/2026-12-27/e7239c97….mp4`(원장님 제공 720×1280 · 30.67초 · 10.29MB 원본) → `ffmpeg` libx264 CRF 19 preset slow, 오디오 원본 AAC 복사 | 720×1280 · 30.7초 · 7.60MB · H.264 High@3.1 yuv420p · `+faststart` | 이벤트 & 파티 — Thanksgiving Day Party 세로 영상(`figure.event-video-figure`, `preload="metadata"`) |
| `ues-thanksgiving-party-poster.jpg` | 위 원본 영상 0.5초 지점(오프닝 타이틀 카드) 프레임 추출 | 720×1280 | 이벤트 & 파티 — Thanksgiving Day Party 영상 포스터 |
| `ues-christmas-party.mp4` | `downloads/ues_christmas_party_full_v5_2026-12-25.mp4`(원장님 승인 v5, 1080×1920 · 47.4초 · 35.96MB) → `ffmpeg` libx264 2-pass 1200k preset slow + AAC 96k | 1080×1920 · 47.4초 · 7.75MB · H.264 High@4.2 yuv420p · `+faststart` | 이벤트 & 파티 — Christmas Party 2026 세로 영상(포스터 `ues-christmas-party-cover.jpg`) |
| `ues-entrance.jpg` | `attachments/2026-12-13/ues_interior_cropped-*.png` | 1000×755 | 오시는 길 — UES 입구와 데스크 |
| `ues-ontario-consulate.jpg` | `attachments/2026-12-28/58A19E17-6B7E-4E5C-A24A-C8382C95DE53-2a1e082615364a4499f559c1205f0ddf.jpg`(원장님 제공 1275×1234 — 서명·등록번호 블러본) 그대로, EXIF/Photoshop 메타데이터만 제거하고 q90(progressive) 재저장(PSNR 46.2dB, 픽셀 내용·블러 영역 변경 없음) | 1275×1234 | `#director` — 캐나다 온타리오 주정부 공증 + 주토론토총영사관 영사 확인(2022. 6. 16)·파란 직인(서명·등록번호 블러 처리) |
| `ues-pronunciation-native.jpg` | `attachments/2026-12-27/IMG_7060-92e1aa2f2eb94fccaee651f1b40babbd.jpg` 원본 그대로 복사(바이트 동일) — 2026-12-29 v26 파일명 변경(구 `ues-boldvoice-native`) | 1320×1259 | FAQ “원어민 선생님이 있나요?” 답변 안 · `/speaking/` 발음 섹션 — 원어민 발음 판정 캡처 |
| `ues-writing-length.jpg` | `attachments/2026-12-27/IMG_7081-2f4b3a66d04b4fc49cb41bfd2a5ec6f6.jpg` 원본 그대로 복사(바이트 동일, 크롭·보정 없음) | 1320×1630 | FAQ “Writing 첨삭은 어떻게 이루어지나요?” 답변 안 — 아이들이 직접 쓴 긴 영어 Writing 결과물(`figure.faq-figure`, `zoomable` 라이트박스) |
| `ues-naver-map.jpg` | 네이버 지도(`https://naver.me/FuzPypNj` → `map.naver.com/p/entry/place/1391977400`)을 Playwright로 열어 패널을 접고 찍은 스크린샷에서 (640,140)–(1720,880) 크롭 | 1080×740 | `#contact` — 네이버 지도 위치 카드(`a.naver-map-card`) |
| `ues-og-1200x630.jpg` | 교실 사진 크롭 | 1200×630 | `og:image`, `twitter:image` |
| `ues-logo.png` | `attachments/2026-12-27/IMG_7056-7ef1f2b1cfcd49898396e104852bbe69.jpg` (원장님 제공 공식 로고 원본 1320×1298)에서 (268,280)–(1004,1016) 크롭 | 512×512 | JSON-LD `logo`(오렌지 배경 유지 — 검색·지식카드용) |
| `ues-logo-transparent-white.png` | 같은 크롭에서 배경 오렌지(`#D17D4E`) 제거 — 흰 선 + 노란 행성은 원본 색 그대로, RGBA | 512×512 RGBA | 푸터 브랜드 마크 (`.foot-logo`, 64×64 / 모바일 52×52) |
| `ues-logo-transparent-dark.png` | 같은 알파 마스크에서 흰 선만 UES 다크그린(`#1f3a2e`, CSS `--green`)으로 교체, 노란 행성은 원본 색 그대로, RGBA | 512×512 RGBA | 헤더 브랜드 마크 (`.brand-logo`, 46×46 / 모바일 38×38) |
| `apple-touch-icon.png` | 같은 크롭 | 180×180 | `<link rel="apple-touch-icon">` |
| `favicon.png` | 같은 원본에서 행성 중앙 마크만 (578,458)–(878,758) 크롭 | 192×192 | `<link rel="icon">` |
| `ues-logo-original.jpg` | 원본 그대로 복사 | 1320×1298 | 보관용(페이지는 참조하지 않음) |

AI로 만든 인물·가짜 로고는 쓰지 않았습니다. 로고는 2026-12-27 원장님이 보내 주신 공식 원본 사진을 다시 그리지 않고 크롭·리사이즈만 해서 씁니다(재생성: `python3 work/ues_logo_assets.py`, 배경 `#D17D4E`).

투명 로고 2종은 같은 스크립트가 원본 픽셀에서 배경 오렌지만 제거해 만듭니다(AI 재생성 아님). 휘도(JPEG Y, 풀 해상도)로 알파를 구하고(`a = (L - L_배경)/(L_전경 - L_배경)`, 전경 휘도는 흰 선 251.2 / 노란 행성 181.9), 노랑 정도는 크로마 `(G-B)-(R-G)`로 판별합니다(노랑 67 · 흰 0 · 오렌지 -37). JPEG 4:2:0 크로마 서브샘플링은 3×3 최댓값으로 1px 되돌리고, 노란 행성 내부와 흰 선↔행성 경계는 알파 1로 고정, 프리멀티플라이드 알파로 LANCZOS 축소해 가장자리에 배경색(주황)이 남지 않습니다. 밝은 헤더에는 흰 선이 보이지 않으므로 흰 선 부분만 `--green`(`#1f3a2e`)으로 바꾼 `ues-logo-transparent-dark.png`를, 어두운 푸터(`#182a21`)에는 흰 선 그대로인 `ues-logo-transparent-white.png`를 씁니다. `favicon.png`·`apple-touch-icon.png`·JSON-LD `logo`는 작게 보여도 선명하도록 오렌지 배경 `ues-logo.png` 계열을 유지합니다.

## 정본 표기 (2026-12-26 확정 / 2026-12-27 추가)

- 상호: `유니버셜 잉글리시 스튜디오 (UES)` / `Universal English Studio`
- 대표 선언: `UES에서는 영어를 언어로 제대로 가르칩니다.` (히어로 서브헤드라인·meta·JSON-LD·llms.txt)
- 원장님 브랜드 문구(2026-12-27, 원문 그대로): 히어로 `A World of Ideas. A Voice of Their Own.` / `넓은 세상을 읽고, 자신만의 목소리로 이야기하는 아이들.` / 태그라인 `Premium English Education for Students` · 원장 인사말 `Every Child Has a Voice.` / `모든 아이에게는 자신만의 이야기가 있습니다.` · 교육철학 `Where Language Meets Thinking.` / `언어의 깊이가 생각의 깊이로 이어지는 곳.`
- 대기 안내 제목: `2027년 신입생 대기 안내` (구 `2027년 3월 신학기 대기 안내`)
- 대상: `유치·초등` (2026-12-27 원장님 지시로 중등 언급 전체 삭제 · 홈페이지에 `중등` 0건)
- 수업 인원: 숫자 없이 `유치·초등 소수정예 수업`으로만 표기 (원장님 원문 `about-letter`의 `소수 정예` 1건만 원문 그대로)
- 시험: `MAP TEST` (평가 영역 `Reading · Language Usage · Math`), `공식 MAP 성적표`, `Lexile 지수` · 서울 서남권 최초 공식 NWEA MAP TEST 센터 · 채드윅·제주 등 인가 국제학교 입학 서류 · AR·SR·토플 성적표로는 대신 불가
- 교습비: `유치부 26만 원`만 공개(초등부는 상담 시 안내). 260,000원·120,000원 같은 숫자 금액은 넣지 않았습니다.
- 운영 시간: `월~목 13:00~20:00 (금요일 휴무, 상담 가능)` (JSON-LD `openingHours: Mo-Th 13:00-20:00`)
- 전화: `010-3465-3361` — `(상담 문의 남겨주시면, 확인 후 연락드리겠습니다.)` (v27: `문자 먼저` 표현 제거)
- 주소: `서울특별시 강서구 강서로 330 동아빌딩 2층 202호` (우장산힐스테이트 앞, 1층 오공김밥 건물 2층) — 법정동은 `내발산동`(행정동 우장산동)이며, 2026-12-29 원장님 승인('다해')으로 본문·JSON-LD `areaServed`에 `내발산동` 표기 허용(옛 금지어 `유니버설`·`캐임브리지`·`중등`·`24만`·`240,000`·`대표 원장`은 계속 0건)
- 교습소 신고번호: `제 6791번` — 푸터에 작게, JSON-LD `identifier`
- 입회 기준: 초등학교 2~3학년 이후 입회는 기존 재원생의 정서적 안정과 건강한 교우관계·수업 분위기를 위해 `레퍼런스 확인 절차`를 거쳐 결정 · `TO가 있어도 입회가 불가능할 수 있습니다.`
- 공식 채널: 네이버 플레이스 `1391977400` · 블로그 `tiffanyenglish` · 인스타그램 `@official_ues` · 이메일 `tiffanylee.english@gmail.com`
- 원장 자격 표기(2026-12-27): `#director` 약력 표 맨 위 **`Education` — `University of Cambridge`** · `Trinity CertTESOL Level 4`를 각각 한 줄씩 표기 — `#director .credentials`, `llms.txt`, JSON-LD `Person`(`alumniOf` · `hasCredential`)에 `University of Cambridge`가 들어 있습니다. (`Education` 줄과 겹치던 `University of Cambridge CELTA` 줄은 약력 표·`llms.txt`에서 삭제, JSON-LD `Person`의 `hasCredential`·`description`에는 남아 있습니다.) 확인되지 않은 학위(석사 등)는 넣지 않았습니다.
- `#director` 접힘 카드 teaser(2026-12-27, 원장님 문장 그대로 두 줄): `캐나다 온타리오주 정교사 출신. 언어의 결부터 사고의 깊이까지 직접 가르칩니다.` / `같은 책 한 권도 누구에게, 어떻게 배우느냐에 따라 아이가 만나는 세상의 크기는 달라집니다.` — 방어적인 `원어민 선생님이 아니라고 해서…` 표현은 본문·FAQ·JSON-LD·llms.txt에서 제거했습니다.
- `Juneteenth, July 4th` 표기(2026-12-27): 원장님 지시로 `#director`(선생님 소개)와 문장 `미국과 캐나다에서 어린 시절을 보내며 미국의 역사·정치·사회·문화적 통념을 직접 겪고 자랐습니다`(본문·llms.txt·JSON-LD `Person.description`·FAQ 답변)에서는 뺐습니다. 이후 최종 `Director’s Message` 원문에는 `어린 시절부터 미국과 캐나다에서 생활하며 자연스럽게 접했던 북미의 역사와 정치, 사회와 문화…` 표현이 들어가고 `통념` 표현은 홈페이지·llms.txt·JSON-LD 어디에도 남아 있지 않습니다. 수업 장면 08번(`body_classes.html`, 구 09번)과 `llms.txt` 장면 목록의 `Juneteenth, July 4th`는 그대로 두었습니다.

## 수정할 때

- **FAQ는 빌드 스크립트 한 곳에서 생성**: `work/ues_v3_build.py`의 `FAQ` → 화면 `.faq-item` / JSON-LD `FAQPage` / `llms.txt` 세 곳. 고친 뒤 `python3 work/ues_v3_build.py` → `python3 work/ues_v2_check.py`.
- **수업 장면 순서**를 바꾸려면 `body_classes.html`의 `<details class="acc-item" id="scene-NN">` 블록을 옮기고 `acc-kicker`의 `수업 장면 NN`·`<span class="acc-num">NN</span>`·thumb를 함께 맞춥니다. `ues_v2_check.py` 11·12항이 scene-01~scene-15 번호·순서·번호 배지(`acc-num`)를 확인합니다.
- **사진 확대**: `.acc-body figure img`와 `figure img.zoomable`(예: `#director` Ontario 영사 확인 사진, FAQ 발음 판정 사진)은 클릭하면 라이트박스가 열립니다. `#contact`의 네이버 지도 카드는 `<a>` 링크라 확대 대상에서 뺐습니다.
- 검수:
  - 정적: `python3 work/ues_v2_check.py` (금지어·반복 횟수·필수 표기·FAQ 3곳 일치·이미지 존재·장면 순서·섹션 아코디언 구조·투명 로고 2종(9c: RGBA 512×512, 모서리 알파 0, 오렌지 잔여 0, 선·행성 색, 헤더/푸터 사용처와 CSS))
  - 렌더링: `LD_LIBRARY_PATH=/workspace/work/syslibs/usr/lib/x86_64-linux-gnu python3 work/ues_v3_render.py` (데스크톱 1280×800, 모바일 390×844 — 콘솔 에러 0, 이미지 로드, 가로 오버플로 0, 모바일 섹션 아코디언 기본 접힘·하나씩 열기·앵커 자동 열림, 데스크톱 항상 열림, 장면 하나씩 열기, 라이트박스, 헤더·푸터 로고 로드·정사각 비율·투명 로고(헤더 dark 46/38px · 푸터 white 64/52px, border-radius 0, object-fit contain)(`v3_logo_*.png`), `shots/v3_*.png` 갱신)
- **v1 생성 스크립트 `work/ues_web_build.py`는 v1 전용**입니다. 실행하면 `index.html`·`llms.txt`를 v1 내용으로 덮어씁니다.
- 미니앱 미리보기(`mini-apps/ues-web-preview/`, `0e04b049-6a1f-4a3a-8652-934a3a7a73eb`)는 `index.html`과 `assets/`를 복사한 뒤 `mini-app update <id> --file mini-apps/ues-web-preview/index.html --seen <marker>`로 갱신합니다. (`mini-apps/ues-web-preview/assets/v1`은 넣지 않음)

## 확인되지 않아 일부러 넣지 않은 것

확인되면 반영합니다.

- `6:1` 등 정원 숫자, 정원 15명
- `Into Reading` / `Houghton Mifflin Harcourt` (블로그 0회). 확인된 표현 `미국 교과서와 원서`로만 씀
- `MAP Science` (공식 포스터 기준 Reading · Language Usage · Math 3영역만)
- 초등부 교습비 금액
- `Cambridge 대학 TESOL 석사`, `CIC 공식 파트너십` 표현 범위
- IB 도입 학교 명단, 주 2회·월 8회 수업 횟수
- 플레이스 대표번호 `0507-1491-3388` (홈페이지는 `010-3465-3361`로 통일)
- 개별 영어책의 쪽수(원장님 표현 `평균 100페이지가 넘는`만 사용)
