import { FutureJob } from "../types";

export const futureJobs: FutureJob[] = [
  // ------------------ 1. ANALYTIC (분석형 - NT) 13종 ------------------
  {
    id: "ai_service_planner",
    title: "인공지능(AI) 서비스 기획자",
    description: "사람들의 문제를 해결해 줄 유용한 인공지능 기술을 연구하여 새로운 앱과 서비스를 설계해요. 기술과 사람의 마음을 조화롭게 연결하는 기획 전문가입니다.",
    primaryType: "ANALYTIC",
    tags: ["#AI기획자", "#기술과인간", "#미래앱개발"],
    outfitEmoji: "🧠 인공지능 마인드 매핑 디바이스와 세련된 오피스 정장 슈트",
    bgGradient: "from-slate-950 via-indigo-950 to-cyan-950",
    avatarConcept: "자유로운 디지털 아이디어 보드와 AI 프로세서 노드가 공중에 부유하는 프로필"
  },
  {
    id: "white_hacker_security",
    title: "화이트해커 및 정보보안 전문가",
    description: "시스템의 약점을 미리 파악하고 악성 해커의 사이버 침입을 안전하게 방어하는 기술 영웅이에요. 전 세계의 소중한 개인 정보와 금융 인프라를 철통 수호합니다.",
    primaryType: "ANALYTIC",
    tags: ["#화이트해커", "#정보보안", "#사이버수호자"],
    outfitEmoji: "🛡️ 철통 보안 패치가 부착된 오버사이즈 후디와 최첨단 바이오인식 스마트 글래스",
    bgGradient: "from-slate-900 via-neutral-950 to-slate-900",
    avatarConcept: "보안 방화벽을 나타내는 연두색 빛의 코딩 스캔 라인과 자물쇠 그래픽 배경"
  },
  {
    id: "big_data_scientist",
    title: "빅데이터 데이터 과학자",
    description: "흩어져 있는 수많은 디지털 정보와 로그 데이터 속에 숨겨진 트렌드를 밝혀내어 미래 변화를 예측해요. 복잡한 숫자와 패턴을 가치 있는 이야기로 바꾸는 마법사입니다.",
    primaryType: "ANALYTIC",
    tags: ["#데이터과학자", "#빅데이터", "#트렌드분석"],
    outfitEmoji: "📊 데이터 가상 레이더 홀로그램과 인텔리전트 네이비 블레이저 슈트",
    bgGradient: "from-slate-950 via-cyan-950 to-blue-950",
    avatarConcept: "수천 개의 분석 차트 노드와 반짝이는 데이터 포인트가 은하수처럼 회전하는 모습"
  },
  {
    id: "autonomous_algorithm_dev",
    title: "자율주행 알고리즘 개발자",
    description: "자동차나 드론이 운전자 없이도 도로 상태를 감지하여 목적지까지 완벽히 찾아가도록 인공지능 길찾기 신경망을 정교하게 코딩해요. 차세대 안전한 이동 수단을 완성합니다.",
    primaryType: "ANALYTIC",
    tags: ["#자율주행", "#딥러닝인공지능", "#미래모빌리티"],
    outfitEmoji: "🚗 가상 드라이빙 테스트 헬멧과 가죽 바이커 재킷, 센서 홀로그램 링",
    bgGradient: "from-zinc-900 via-blue-950 to-slate-950",
    avatarConcept: "안전 조준선 HUD 격자망과 자율주행 도로 스캔 라인이 발밑을 비추는 구도"
  },
  {
    id: "cloud_architect",
    title: "클라우드 아키텍트",
    description: "인터넷 가상 공간인 클라우드 위에 전 세계 유저가 쾌적하게 쓸 수 있는 초대형 서버 인프라를 설계하고 최적화해요. 디지털 우주 전체의 정보 고속도로를 조율합니다.",
    primaryType: "ANALYTIC",
    tags: ["#클라우드", "#서버아키텍처", "#디지털고속도로"],
    outfitEmoji: "☁️ 네온 스카이블루 LED가 장착된 미래형 테크웨어 베스트와 태블릿",
    bgGradient: "from-slate-950 via-blue-950 to-cyan-950",
    avatarConcept: "구름 모양의 디지털 데이터 노드와 광섬유 빛의 기둥들이 상승하는 아바타"
  },
  {
    id: "smart_factory_designer",
    title: "스마트팩토리 공정 설계사",
    description: "모든 기계와 로봇이 스스로 제품을 똑똑하게 만들어내는 인공지능 무인 자동화 공장을 정교하게 설계해요. 제조 산업의 효율성을 극대화하는 산업 스마트화의 주역입니다.",
    primaryType: "ANALYTIC",
    tags: ["#스마트공장", "#공정자동화", "#미래조립로봇"],
    outfitEmoji: "⚙️ 오렌지 포인트 기계식 액추에이터 슈트와 웨어러블 분석 태블릿",
    bgGradient: "from-slate-950 via-stone-900 to-zinc-950",
    avatarConcept: "조립식 기계 부품들과 정밀 회로 그리드 홀로그램이 주변을 정돈하는 뷰"
  },
  {
    id: "eco_energy_researcher",
    title: "친환경 에너지 연구원",
    description: "태양광, 풍력, 수소와 같은 청정 무공해 에너지를 더 안전하고 오래 쓸 수 있도록 신소재와 전력 분배 기술을 발명해요. 지구온난화와 환경 오염으로부터 인류를 구하는 연구원입니다.",
    primaryType: "ANALYTIC",
    tags: ["#친환경에너지", "#수소태양광", "#기후위기영웅"],
    outfitEmoji: "🌿 가슴에 녹색 광선 코어가 탑재된 경량 방열 수트와 기후 센서 링",
    bgGradient: "from-emerald-950 via-teal-950 to-stone-955",
    avatarConcept: "빛나는 청정 에너지 배터리 셀과 푸른 잎사귀 분자 구조가 주변을 맴도는 모습"
  },
  {
    id: "bio_medicine_researcher",
    title: "바이오 의약품 연구원",
    description: "유전자 분석을 활용해 희귀 난치병을 근본적으로 정밀 치료하는 혁신 신약과 백신을 연구 개발해요. 인류의 건강한 미래와 무병장수의 꿈을 실현시키는 생명 공학 과학자입니다.",
    primaryType: "ANALYTIC",
    tags: ["#바이오신약", "#유전자연구", "#미래생명공학"],
    outfitEmoji: "🧪 정밀 분자 구조 홀로그램 안경과 에메랄드빛 테두리가 들어간 흰색 연구원 가운",
    bgGradient: "from-teal-950 via-slate-900 to-cyan-950",
    avatarConcept: "DNA 이중 나선 나노 입자들이 빛을 내며 정밀하게 회전하는 프로필"
  },
  {
    id: "fintech_engineer",
    title: "핀테크 금융 공학자",
    description: "인공지능과 알고리즘을 이용해 국경 없이 안전하고 빠른 실시간 금융 서비스와 자산 예측 시스템을 개발해요. 똑똑한 가치 이동의 새 시대를 개척합니다.",
    primaryType: "ANALYTIC",
    tags: ["#핀테크", "#금융알고리즘", "#디지털자산"],
    outfitEmoji: "🪙 금빛 홀로그램 화폐 기호들이 수놓아진 스마트 클래식 블레이저 슈트",
    bgGradient: "from-slate-950 via-indigo-950 to-slate-950",
    avatarConcept: "빛의 궤적을 그리며 솟구치는 가상 자산 가치 흐름 차트 배경"
  },
  {
    id: "robotics_engineer",
    title: "로봇 공학 엔지니어",
    description: "재난 현장에서 사람을 구하는 로봇이나 일상에서 도우미 역할을 하는 지능형 반려 로봇의 인공지능 뇌와 몸체를 설계해요. 기계에 생명과 능력을 불어넣는 최고의 엔지니어입니다.",
    primaryType: "ANALYTIC",
    tags: ["#로봇공학", "#반려로봇", "#인공지능관절"],
    outfitEmoji: "🤖 스마트 기계팔 외골격 슈트와 기계 통신 제어용 웨어러블 밴드",
    bgGradient: "from-zinc-900 via-blue-950 to-neutral-900",
    avatarConcept: "가상의 기계 도면 레이아웃과 소형 무인 비행 보조 로봇이 부유하는 연출"
  },
  {
    id: "brain_artificial_organ_dev",
    title: "뇌과학 및 인공장기 개발자",
    description: "뇌 신호 전달 방식을 규명해 마비 환자의 행동을 돕고, 인체 세포와 정밀 나노 공학으로 망가진 장기를 새롭게 재생해 내는 기술을 연구해요. 기적을 현실로 일궈내는 생명 과학자예요.",
    primaryType: "ANALYTIC",
    tags: ["#뇌과학", "#인공장기", "#바이오헬스케어"],
    outfitEmoji: "🧠 뇌파 활성 바이오 센서 홀로그램 헤드셋과 첨단 재생 슈트",
    bgGradient: "from-slate-950 via-purple-950 to-cyan-950",
    avatarConcept: "빛나는 홀로그램 인체 뉴런 네트워크와 나노 셀이 안전하게 연결된 포즈"
  },
  {
    id: "blockchain_web3_developer",
    title: "웹3.0 블록체인 개발자",
    description: "중앙 서버 없이도 전 세계의 수많은 사람들이 위조나 변조 불가능한 계약과 토큰 경제를 투명하게 공유할 수 있는 미래형 웹 서비스를 개발해요. 신뢰의 무한 디지털 영토를 선도합니다.",
    primaryType: "ANALYTIC",
    tags: ["#블록체인", "#웹3", "#탈중앙화기반"],
    outfitEmoji: "🔗 보라색 체인 링 홀로그램 데코가 장식된 미래형 어반 아웃도어 가죽 슈트",
    bgGradient: "from-slate-900 via-zinc-950 to-purple-950",
    avatarConcept: "무한히 생성되는 암호 해시 노드들이 사슬처럼 반짝이며 회전하는 백그라운드"
  },
  {
    id: "smart_farm_technician",
    title: "스마트팜 시스템 테크니션",
    description: "기후 이변 속에서도 사물인터넷(IoT) 센서가 식물의 상태를 정확히 분석해 농사를 짓는 미래 수직농장을 관리해요. 전 세계 식량난을 단숨에 해결하는 청정 하이테크 농업 마스터입니다.",
    primaryType: "ANALYTIC",
    tags: ["#스마트팜", "#IoT센서", "#청린농업마스터"],
    outfitEmoji: "🌱 영양액 유량 측정 전자가 부착된 캐주얼 점프수트와 스마트 팜 밴드",
    bgGradient: "from-green-950 via-teal-950 to-stone-900",
    avatarConcept: "눈부신 LED 인공 태양 광선과 홀로그램 수직 정원이 기분 좋게 뻗은 연출"
  },

  // ------------------ 2. DIPLOMATIC (외교형 - NF) 13종 ------------------
  {
    id: "digital_media_pd",
    title: "디지털 미디어 콘텐츠 기획자(PD)",
    description: "사람들의 취향을 꿰뚫어 보는 참신한 기획력과 트렌디한 감각으로 전 세계 유튜브와 모바일 화면을 흔들 미디어 콘텐츠와 다큐를 제작해요. 새로운 문화 신드롬을 선도하는 예술가입니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#미디어콘텐츠", "#유튜브기획", "#크리에이티브PD"],
    outfitEmoji: "🎬 무선 테크니컬 고성능 인이어 마이크와 트렌디한 데님 재킷",
    bgGradient: "from-purple-950 via-indigo-950 to-slate-950",
    avatarConcept: "형형색색의 영상 타임라인 프레임과 사운드 웨이브가 파동을 그리며 흔들리는 연출"
  },
  {
    id: "ui_ux_designer",
    title: "UI·UX 스크린 디자이너",
    description: "스마트폰 앱을 사용할 때 누구나 막힘없이 편리하게 누르고 기분 좋은 만족을 느끼도록 전체적인 화면 구성과 인터랙션을 세심하게 디자인해요. 사람과 앱을 가장 부드럽게 이어주는 마이다스의 손입니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#UIUX디자인", "#유저경험", "#모바일화면기획"],
    outfitEmoji: "🎨 홀로그램 컬러 팔레트 글래스와 세련된 베이지 슬랙스 스타일링",
    bgGradient: "from-slate-900 via-rose-950 to-slate-900",
    avatarConcept: "다양한 모양의 버튼 프레임과 앱 와이어프레임 선들이 은은하게 빛나는 연출"
  },
  {
    id: "youth_counselor",
    title: "청소년 전담 심리상담사",
    description: "사춘기 청소년의 무거운 고민과 마음의 소리를 다정하게 귀담아듣고, 건강하고 행복하게 세상에 나아갈 수 있도록 치유해 줘요. 마음의 상처를 보듬어 희망의 꽃을 틔웁니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#심리상담사", "#마음상담", "#위로와치유"],
    outfitEmoji: "🧸 따스한 온기가 감도는 파스텔 톤 가디건과 다정함을 전하는 찻잔",
    bgGradient: "from-amber-950 via-stone-900 to-rose-950",
    avatarConcept: "치유의 꽃씨들과 부드럽고 따뜻한 골드 오라가 방 전체를 화사하게 덮은 뷰"
  },
  {
    id: "brand_marketer",
    title: "기업 브랜드 마케터",
    description: "제품이 담고 있는 고유한 가치와 매력을 세상에 널리 알려 소비자들의 열광적인 팬덤을 만들어 내는 스토리 마법사예요. 트렌디한 광고와 힙한 커뮤니티 이벤트를 창조합니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#브랜드마케팅", "#스토리텔러", "#팬덤크리에이션"],
    outfitEmoji: "📣 네온 메가폰 홀로그램과 트렌디한 패션 안경, 댄디 스타일링 슈트",
    bgGradient: "from-indigo-950 via-purple-950 to-rose-950",
    avatarConcept: "하트 기호들과 엄지척 이모지 소셜 미디어 좋아요 노드들이 환하게 터지는 배경"
  },
  {
    id: "global_diplomat",
    title: "글로벌 공공 외교관",
    description: "국가와 인종의 경계를 넘어 전 세계 사람들과 따뜻한 소통을 이어가며 기후 변화나 전쟁 예방 등 세계적인 갈등을 예방하고 공생 방안을 찾아요. 평화로운 미래의 가교 역할을 합니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#글로벌외교관", "#평화구축", "#소통협상"],
    outfitEmoji: "🇺🇳 각국의 전통 매듭 데코와 세련된 퓨전 전통 엠브로이더리 정장 재킷",
    bgGradient: "from-blue-950 via-slate-900 to-indigo-950",
    avatarConcept: "세계 조화의 메신저답게 전 지구 기호와 평화의 비둘기가 은은히 노출되는 뷰"
  },
  {
    id: "alternative_school_teacher",
    title: "특수 교육 및 대안학교 교사",
    description: "획일화된 수업에서 벗어나 개성 넘치는 학생들이 자신만의 탁월한 달란트와 소질을 찾아 발현할 수 있도록 주도적인 맞춤 교육 프로그램을 실천해요. 교육의 따뜻한 혁신가입니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#특수대안교육", "#달란트발굴", "#다정한멘토링"],
    outfitEmoji: "📖 가상 인터랙션 책 모양 홀로그램 배지와 화사한 코랄빛 아우터",
    bgGradient: "from-rose-950 via-stone-900 to-orange-950",
    avatarConcept: "꿈과 배움의 나무들이 아기자기하게 자라나는 일러스트형 교육실 배경"
  },
  {
    id: "copywriter_writer",
    title: "카피라이터 및 웹소설 작가",
    description: "단 한 줄의 강력한 문장과 흥미진진한 소설적 상상력으로 독자들의 가슴을 뜨겁게 울리고 밤새 화면을 넘기게 만들어요. 글로 세상을 뒤흔드는 매혹적인 창작자입니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#카피라이터", "#웹소설작가", "#매혹의글쓰기"],
    outfitEmoji: "✍️ 반짝이는 깃펜 홀로그램 스마트 필기 패드와 분위기 있는 오버핏 셔츠",
    bgGradient: "from-slate-900 via-violet-950 to-slate-950",
    avatarConcept: "원고지 격자 무늬와 매력적인 문자 타이포그래피 노드들이 은하수처럼 흐르는 뷰"
  },
  {
    id: "art_curator",
    title: "문화 예술 기획가 및 큐레이터",
    description: "숨어 있는 개성 있는 미술품이나 미디어 아트 작가를 발굴해 특별하고 독창적인 주제의 전시회를 만들고 작품 속 이야기를 전해요. 우리 일상에 신선한 영감을 불어넣는 큐레이터입니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#전시기획자", "#미술큐레이터", "#일상속예술가"],
    outfitEmoji: "🖼️ 예술 갤러리 감성이 돋보이는 모던 프레임 안경과 모노톤 스타일링",
    bgGradient: "from-slate-950 via-purple-950 to-stone-950",
    avatarConcept: "추상적인 현대 미술 명작 프레임들이 입체적으로 부유하는 갤러리 쇼룸 배경"
  },
  {
    id: "lifestyle_coach",
    title: "라이프스타일 전문 코치",
    description: "현대인들이 몸과 마음의 균형을 유지하고, 자신만의 개성 넘치는 일상 패턴과 명상, 웰니스 운동을 통해 삶을 건강하게 지속하도록 돕는 든든한 등대이자 라이프 멘토입니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#라이프코치", "#웰니스멘토링", "#균형잡힌삶"],
    outfitEmoji: "🧘 웰니스 스마트 가이드 밴드와 은은한 파스텔 파란색 편안한 요가 가디건",
    bgGradient: "from-cyan-950 via-emerald-950 to-stone-950",
    avatarConcept: "마음을 치유하는 편안한 오라 링과 평화로운 싱잉볼 소리 파동 파편 배경"
  },
  {
    id: "speech_consultant",
    title: "스피치 및 소통 컨설턴트",
    description: "발표 불안을 겪거나 소통에 어려움이 있는 사람들에게 목소리 톤과 진심 어린 제스처를 코칭해 자신감 넘치는 전달자로 성장시켜 줘요. 말의 진정한 힘을 이끌어냅니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#스피치컨설턴트", "#소통협상력", "#발표자신감"],
    outfitEmoji: "🎙️ 골든 마이크 홀로그램 엠블럼 배지와 세련된 라펠 정장 자켓",
    bgGradient: "from-slate-950 via-amber-950 to-indigo-950",
    avatarConcept: "아름다운 소리의 웅장한 도레미파 멜로디 파형이 원형으로 둘러싸며 도는 연출"
  },
  {
    id: "ngo_activist",
    title: "비영리 기구(NGO) 활동가",
    description: "전 지구의 소외된 난민과 아동, 그리고 동물권을 지키기 위해 따뜻한 사랑과 정의를 실천하는 정의로운 인권 평화 기획자예요. 세상의 어두운 곳에 희망의 불을 밝힙니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#NGO활동가", "#세계평화수호", "#실천적정의"],
    outfitEmoji: "🌍 세계지도 마크가 새겨진 활동적인 에코백과 실용적인 올리브 점퍼",
    bgGradient: "from-emerald-950 via-stone-900 to-indigo-950",
    avatarConcept: "지구본 일러스트와 맞잡은 다정스러운 손의 실루엣 기호가 비추는 연출"
  },
  {
    id: "barrier_free_designer",
    title: "배리어프리 배려 공간 디자이너",
    description: "장애인이나 노약자, 어린이도 아무런 문턱과 제약 없이 공공시설과 지하철을 편리하게 이용할 수 있도록 모든 사람을 위한 '유니버설 공간'을 친근하게 설계해요. 차별 없는 미래 도시를 만듭니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#배리어프리", "#유니버설디자인", "#모두를위한공간"],
    outfitEmoji: "📐 모두를 위한 눈높이 정밀 스마트 줄자 디바이스와 노란색 안전 배지 셔츠",
    bgGradient: "from-teal-950 via-stone-900 to-emerald-950",
    avatarConcept: "따뜻한 휠체어 램프 곡선 디자인과 옐로 안전 블록 그리드가 가볍게 조화된 뷰"
  },
  {
    id: "multicultural_educator",
    title: "다문화 언어 교육 전문가",
    description: "국적과 배경이 서로 다른 이주 배경 학생들과 다문화 가정의 아이들이 학교와 사회생활에 완벽히 적응할 수 있게 다정한 언어 교육과 심리 멘토링을 선물해 줘요. 문화적 차이를 무지개 다리로 메웁니다.",
    primaryType: "DIPLOMATIC",
    tags: ["#다문화언어교육", "#무지개교사", "#소통융합가"],
    outfitEmoji: "🌈 무지개 빛깔이 수놓인 귀여운 언어 카드 팩 스마트 팔찌와 화사한 니트",
    bgGradient: "from-rose-950 via-indigo-950 to-slate-950",
    avatarConcept: "여러 나라의 인사말 말풍선들이 파스텔 톤 구름처럼 뿜어져 나오는 배경"
  },

  // ------------------ 3. ADMINISTRATIVE (관리형 - SJ) 12종 ------------------
  {
    id: "cpa_tax_accountant",
    title: "공인회계사 및 세무사",
    description: "기업과 개인의 복잡한 재정 장부를 한 치의 오차도 없이 신뢰할 수 있도록 정밀 검증하고, 투명하고 영리한 자금과 세금 설계를 도와줘요. 최고의 경제 재무 주치의입니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#회계사", "#세무컨설팅", "#신뢰의재정마스터"],
    outfitEmoji: "💼 정밀 숫자가 표기되는 스마트 골드 계산용 가상 배지와 말끔한 핀스트라이프 네이비 슈트",
    bgGradient: "from-slate-950 via-slate-900 to-blue-950",
    avatarConcept: "황금빛 숫자 데이터 열과 엄격하고 차분한 격자 장부가 공간에 어우러지는 모습"
  },
  {
    id: "digital_forensics_investigator",
    title: "디지털 포렌식 사이버 수사관",
    description: "범죄의 흔적이 지워진 하드디스크나 소셜 미디어 데이터를 정밀 복원·추적하여 결정적인 범죄 증거를 꼼꼼하게 채택해 내요. 디지털 공간 속 정의를 바로 세우는 과학 수사관입니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#디지털포렌식", "#사이버경찰", "#과학수사대"],
    outfitEmoji: "🔬 정밀 데이터 파라미터가 반짝이는 스마트 암 밴드와 전문 사이버 수사대 다크 재킷",
    bgGradient: "from-slate-900 via-neutral-950 to-indigo-950",
    avatarConcept: "복원된 디지털 코드 조각과 파란 수사선 레이더가 웅장하게 도는 구도"
  },
  {
    id: "smart_logistics_manager",
    title: "지능형 스마트 물류 관리사",
    description: "전 세계 물건들이 비행기와 자율주행 트럭을 타고 최단 시간 만에 안전하게 배송되도록 복잡한 유통 허브망을 인공지능 기술로 막힘없이 통제해요. 톱니바퀴 같은 세계 무역망을 조율합니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#스마트물류", "#물동량분석", "#유통허브마스터"],
    outfitEmoji: "📦 실시간 배송 상황을 추적하는 투명 홀로그램 패드와 편안한 액티브 물류 조끼",
    bgGradient: "from-slate-950 via-cyan-950 to-stone-900",
    avatarConcept: "수천 개의 컨테이너 박스 이동 경로를 실시간 라인 아트로 표현해 보여주는 뷰"
  },
  {
    id: "hr_administration_expert",
    title: "기업 행정 및 인사 전문가",
    description: "회사 내 모든 직원들이 자신의 소중한 역량을 마음껏 꽃피울 수 있게 부서를 배치하고, 안전하고 공정한 근무 환경과 복지 혜택을 꼼꼼히 챙겨줘요. 일하기 좋은 따뜻한 일터의 수호자입니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#인사전문가", "#회사조직행정", "#직원동반성장"],
    outfitEmoji: "📁 직원 성장 이력이 표시되는 인텔리전트 가상 스크롤 배지와 차분한 클래식 셔츠",
    bgGradient: "from-slate-950 via-indigo-950 to-slate-900",
    avatarConcept: "사원 성장 성취도 원형 차트들과 조화로운 조직 격자 맵이 온화하게 비추는 배경"
  },
  {
    id: "customs_patent_attorney",
    title: "관세사 및 변리사",
    description: "개인이 발명한 특허나 세계와 무역할 때 오가는 복잡한 물품 통관 서류들을 법률에 입각해 공정하게 검토하고 신속히 통과하도록 발명 특허와 법률 권리를 완벽히 대변해 줘요.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#관세변리사", "#특허지적재산권", "#공인행정법률"],
    outfitEmoji: "📜 특허 및 통관 공인 인증 씰 홀로그램 배지와 기품 넘치는 블랙 수트 자켓",
    bgGradient: "from-slate-950 via-slate-900 to-slate-950",
    avatarConcept: "엄격한 법률 조항 텍스트가 스크롤링되는 기품 있고 정교한 서재 일러스트 배경"
  },
  {
    id: "drone_air_traffic_controller",
    title: "드론 항공 관제사",
    description: "빌딩 숲 위 하늘길을 날아다니는 수백 대의 드론과 비행체가 공중에서 서로 부딪히지 않도록 안전한 드론 항로를 초단위로 촘촘히 배정하고 실시간 비행 승인을 지휘하는 공중 관제관입니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#드론관제사", "#미래공중항로", "#실시간안전관제"],
    outfitEmoji: "📡 고해상도 드론 항공 경로를 가시화하는 대형 홀로그램 헤드셋과 스마트 점퍼",
    bgGradient: "from-zinc-950 via-blue-950 to-slate-950",
    avatarConcept: "입체 하늘길 비행 항로 벡터 궤적선이 사방으로 뻗어나가는 항공 모니터링 뷰"
  },
  {
    id: "smartcity_planner",
    title: "도시 계획 및 스마트시티 설계가",
    description: "인구 밀집, 교통 체증 문제를 해결하기 위해 빅데이터 교통 분석을 바탕으로 최첨단 빌딩, 자율주행 도로망, 친환경 공원이 완벽히 연계된 꿈의 도시 구조를 현실감 있게 기획해요.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#도시설계가", "#스마트시티기획", "#교통인프라분석"],
    outfitEmoji: "🏗️ 3D 가상 도심 모델링 가상 컨트롤러 기기와 짙은 올리브 오피스 블레이저",
    bgGradient: "from-blue-950 via-slate-950 to-emerald-950",
    avatarConcept: "초록색 스마트 센서 네트워크 기둥과 친환경 전원주택 미니어처가 회전하는 배경"
  },
  {
    id: "information_security_auditor",
    title: "정보보호 공인 감사관",
    description: "기업들이 고객들의 소중한 개인정보를 안전하게 다루고 있는지 법률과 국가 표준 가이드라인에 따라 꼼꼼하게 심사하고, 혹시 모를 내부 유출 위험 요소를 완벽히 시정 조치해요.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#정보보안감사", "#개인정보보호", "#공인보안인증"],
    outfitEmoji: "📂 철통 암호 인증 가상 키 홀로그램과 믿음직한 네이비 셔츠&넥타이 코디",
    bgGradient: "from-slate-950 via-neutral-900 to-zinc-950",
    avatarConcept: "공인 보안 인증 승인 마크와 자물쇠 보안 체크라인 홀로그램이 빛나는 뷰"
  },
  {
    id: "asset_wealth_manager",
    title: "자산 관리 자산운용가",
    description: "고객과 회사의 소중한 종잣돈을 안전한 부동산, 신기술 주식, 미래 혁신 자산 등에 전략적이고 계획적으로 분배하여 위험은 낮추고 수익을 극대화하도록 영리한 투자 컨설팅을 제공해요.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#자산운용가", "#영리한포트폴리오", "#미래가치투자"],
    outfitEmoji: "📈 황금빛 포트폴리오 가상 관리 태블릿과 격조 높은 맞춤 드레스 자켓",
    bgGradient: "from-slate-950 via-amber-950 to-slate-950",
    avatarConcept: "빛나는 황금빛 리스크 관리 밸런스 저울과 주가 지수 그래프 실루엣 배경"
  },
  {
    id: "compliance_officer",
    title: "준법감시인 및 법률 사무원",
    description: "기업의 모든 경영과 마케팅 활동이 법의 테두리를 벗어나지 않고 도덕적으로 공정하게 진행되는지 상시 감시하고 조율해요. 투명한 윤리 경영의 나침반이자 공정한 법률 지원가입니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#준법감시인", "#법률사무원", "#윤리경영감사"],
    outfitEmoji: "⚖️ 정의와 공정을 상징하는 밸런스 스코프 홀로그램 배지와 클래식 그레이 슈트",
    bgGradient: "from-slate-950 via-slate-900 to-indigo-950",
    avatarConcept: "고풍스러운 도서관 책꽂이와 법전 텍스트 아웃라인이 품격 있게 어우러지는 배경"
  },
  {
    id: "medical_data_manager",
    title: "의료 데이터 정보 관리사",
    description: "전국의 병원에 흩어져 있는 환자들의 진료 이력과 의료 데이터를 안전하고 빈틈없이 암호화 관리해요. 의사들이 희귀병을 역학 조사할 수 있도록 가치 있는 보건 통계를 설계합니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#의료데이터", "#병원전산관리", "#보건통계설계"],
    outfitEmoji: "🏥 생명 바이탈 사인 광선 배지와 세련된 청록색 퓨처 보건 가운",
    bgGradient: "from-teal-950 via-cyan-950 to-slate-950",
    avatarConcept: "빛나는 심장박동 파형 심폐 소생 모니터 그래프와 바이오 칩 아이콘 배경"
  },
  {
    id: "autonomous_traffic_operator",
    title: "자율주행 교통 시스템 관리원",
    description: "도로 위의 수만 대 자율주행 차량이 완벽히 교차하며 한 치의 흐트러짐도 없도록 위성 항법 정보와 스마트 도로 센서 신호를 상시 모니터링하여 병목 현상을 해결하는 관리원입니다.",
    primaryType: "ADMINISTRATIVE",
    tags: ["#자율주행교통", "#위성항법통제", "#스마트도로관리"],
    outfitEmoji: "🛣️ 실시간 스마트 도로 교통 관제 제어반 스마트 리스트 패드와 안전 유니폼",
    bgGradient: "from-slate-950 via-slate-900 to-slate-950",
    avatarConcept: "자유로운 차량 흐름 경로와 정밀 위성 GPS 궤도선 데이터 그리드 연출"
  },

  // ------------------ 4. EXPLORATORY (탐험형 - SP) 12종 ------------------
  {
    id: "digital_fashion_designer",
    title: "디지털 패션 및 패션 테크 디자이너",
    description: "실제 원단 대신 가상의 디지털 섬유와 빛의 텍스처로 개성 넘치는 메타버스 아바타 의상을 만들어요. 입는 사람의 기분에 맞게 형태와 색깔이 변하는 맞춤 미래 패션을 창작합니다.",
    primaryType: "EXPLORATORY",
    tags: ["#디지털패션", "#웨어러블의상", "#메타버스디자이너"],
    outfitEmoji: "🧥 빛을 발하는 광섬유 네온 스마트 점퍼와 홀로그램 패션 스타일 가이드 스마트 패드",
    bgGradient: "from-rose-950 via-slate-950 to-purple-950",
    avatarConcept: "아름다운 홀로그램 옷본 패턴과 빛나는 바늘실 디자인 궤적이 수놓아진 뷰"
  },
  {
    id: "short_form_creator",
    title: "모바일 숏폼 크리에이터",
    description: "단 15초의 짧은 시간 안에 뇌리에 강렬하게 꽂히는 음악, 신선한 연출, 그리고 톡톡 튀는 안무로 전 세계 숏폼 트렌드를 휩쓸 트렌디한 모바일 마스터 아티스트이자 영상 크리에이터입니다.",
    primaryType: "EXPLORATORY",
    tags: ["#숏폼크리에이터", "#트렌드세터", "#릴스쇼츠마스터"],
    outfitEmoji: "🤳 링 라이트 가상 크리에이터 홀로그램 링과 힙한 오버사이즈 레트로 재킷",
    bgGradient: "from-amber-950 via-rose-950 to-purple-950",
    avatarConcept: "엄청난 수의 불꽃 이모지와 수천 개의 하트 세례가 팝콘처럼 터져 오르는 연출"
  },
  {
    id: "metaverse_space_creator",
    title: "가상 메타버스 공간 크리에이터",
    description: "상상만 하던 환상적인 공중 도시, 비밀 가득한 어드벤처 맵, 아름다운 가상 예술 전시 공간을 누구나 자유롭게 뛰놀 수 있는 메타버스 가상 영토로 직접 한 땀 한 땀 코딩해 설계합니다.",
    primaryType: "EXPLORATORY",
    tags: ["#메타버스크리에이터", "#가상영토코딩", "#공간디렉션"],
    outfitEmoji: "🕶️ VR 컨트롤러 고성능 가상 글러브와 힙한 형광색 네온 윈드브레이커 점퍼",
    bgGradient: "from-indigo-950 via-slate-900 to-cyan-950",
    avatarConcept: "3D 폴리곤 격자 공간들이 조각조각 조립되며 입체적으로 형성되는 포토 뷰"
  },
  {
    id: "new_media_illustrator",
    title: "뉴미디어아트 일러스트레이터",
    description: "정적인 그림을 넘어 독자가 화면을 터치하면 아름답게 움직이거나 감미로운 배경음악이 들리는 스마트 뉴미디어 동화와 하이퍼 일러스트를 만들어요. 그림과 기술의 경계를 허뭅니다.",
    primaryType: "EXPLORATORY",
    tags: ["#뉴미디어일러스트", "#인터랙티브동화", "#비주얼아티스트"],
    outfitEmoji: "🖌️ 3D 가상 정밀 펜슬과 트렌디한 예술가 베레모, 비주얼 크리에이션 슈트",
    bgGradient: "from-fuchsia-950 via-slate-950 to-indigo-950",
    avatarConcept: "찬란한 수채화 물감이 공중에 번져 흩어지는 듯한 감성적 미디어 아트 배경"
  },
  {
    id: "3d_printing_designer",
    title: "3D 프린팅 제품 디자이너",
    description: "고객이 원하는 모양의 안경테부터 친환경 조립식 전원주택 자재까지, 상상 속 모든 형태의 맞춤 가구를 3D 도면으로 설계해 프린터로 즉시 뽑아내는 제품 혁신 디자이너입니다.",
    primaryType: "EXPLORATORY",
    tags: ["#3D프린팅제품", "#스마트설계", "#개인맞춤제조"],
    outfitEmoji: "📐 3D 정밀 레이저 스캐너 마이크로 돋보기 글래스와 실용적인 작업용 워크웨어 베스트",
    bgGradient: "from-stone-900 via-neutral-950 to-orange-950",
    avatarConcept: "나노 정밀 도면 라인 격자와 투명한 제품 모형 입체가 조형되는 연출"
  },
  {
    id: "global_travel_planner",
    title: "글로벌 여행 상품 기획가",
    description: "남들이 가본 적 없는 숨겨진 명소를 탐험해 발굴하고, 친환경 도보 여행, 현지인 체험 등 나만의 특별한 이야기가 가득 찬 힙한 글로벌 테마 여행 루트를 맞춤 디자인해 줘요.",
    primaryType: "EXPLORATORY",
    tags: ["#여행기획자", "#테마여행디자인", "#글로벌탐험"],
    outfitEmoji: "✈️ 나침반 홀로그램 스마트 손목시계와 튼튼한 캐주얼 레저 사파리 점퍼",
    bgGradient: "from-amber-950 via-stone-900 to-teal-950",
    avatarConcept: "유명한 에펠탑과 이국적 열대지방 야자수가 어우러진 신나는 아바타 월드 배경"
  },
  {
    id: "vr_game_interaction_designer",
    title: "실감형 게임 인터랙션 디자이너",
    description: "가상현실(VR) 게임 속에서 몬스터를 칼로 벴을 때 전해지는 미세한 칼바람의 전율이나 손맛을 촉각 하이테크 기술로 완벽하게 튜닝해 게이머에게 극한의 몰입감을 선사합니다.",
    primaryType: "EXPLORATORY",
    tags: ["#VR게임디자인", "#촉각인터랙션", "#최상의게임몰입"],
    outfitEmoji: "🎮 진동 피드백용 전술 햅틱 조끼와 스마트 가상 게이밍 키보드 마우스 배지",
    bgGradient: "from-slate-950 via-purple-950 to-emerald-950",
    avatarConcept: "파란색 게임 체력 바 게이지와 강력한 타격 스파크 이펙트 홀로그램 배경"
  },
  {
    id: "stage_visual_director",
    title: "무대 비주얼 디렉터",
    description: "아이돌 콘서트나 웅장한 대형 뮤지컬 무대 위에 가상의 레이저 광선, 입체 안개 그래픽, 실시간 미디어 아트를 결합해 관객들의 숨결을 멎게 할 압도적 시각 무대를 진두지휘해요.",
    primaryType: "EXPLORATORY",
    tags: ["#무대총감독", "#콘서트비주얼", "#레이저미디어아트"],
    outfitEmoji: "🎤 다채널 대형 무대 관제 전용 투명 무선 마이크 헤드셋과 어반 시크 슈트",
    bgGradient: "from-violet-950 via-slate-950 to-fuchsia-950",
    avatarConcept: "관객들의 신나는 함성 소리 스펙트럼과 컬러풀한 스포트라이트 조명이 교차하는 연출"
  },
  {
    id: "food_fnb_director",
    title: "F&B 푸드 디렉터 및 메뉴 개발자",
    description: "현대인의 지친 입맛과 지갑을 동시에 공략하기 위해, 인공지능이 제안하는 트렌디한 청정 레시피를 바탕으로 맛, 플레이팅, 매장 인테리어까지 총괄 브랜딩하는 미식 디렉터예요.",
    primaryType: "EXPLORATORY",
    tags: ["#푸드디렉터", "#힙한메뉴개발", "#미식브랜딩총괄"],
    outfitEmoji: "🍳 황금빛 월계수 장식이 새겨진 힙한 크로스 앞치마 퓨처 미식 쉐프 자켓",
    bgGradient: "from-orange-950 via-stone-900 to-amber-950",
    avatarConcept: "신선한 식재료 나노 분자와 맛의 풍미가 수증기처럼 은은히 풍기는 연출"
  },
  {
    id: "drone_cinematographer",
    title: "드론 촬영 미디어 감독",
    description: "고성능 촬영 카메라가 탑재된 드론을 이용해, 사람이 직접 접근하기 힘든 깎아지른 절벽이나 도심 빌딩 숲 공중에서 생생한 영화나 다큐멘터리의 버드 아이 뷰(Bird-eye view) 명장면을 멋지게 담아내요.",
    primaryType: "EXPLORATORY",
    tags: ["#드론촬영감독", "#영화항공촬영", "#모바일드론짐벌"],
    outfitEmoji: "📹 드론 짐벌 고성능 원격 제어용 무선 스마트 송수신 패드와 고글",
    bgGradient: "from-slate-950 via-blue-950 to-indigo-950",
    avatarConcept: "가상의 격자 카메라 그리드선과 대형 드론 날개가 하늘 높이 부유하는 포즈"
  },
  {
    id: "xr_education_creator",
    title: "XR 실감형 교육 콘텐츠 제작자",
    description: "교과서 속 지루한 활자를 벗어나, 학생들이 고글을 쓰고 교실 안에서 직접 백악기 시대 공룡을 만지거나 화성을 탐험할 수 있도록 실감 나는 확장현실(XR) 학습 게임을 제작해요.",
    primaryType: "EXPLORATORY",
    tags: ["#XR교육콘텐츠", "#체험형확장현실", "#재미있는과학교실"],
    outfitEmoji: "🦖 가상 공룡 홀로그램이 부착된 화사한 캐주얼 민트 스웨터",
    bgGradient: "from-teal-950 via-slate-950 to-purple-950",
    avatarConcept: "찬란하게 반짝이는 태양계 행성들과 입체 피라미드 역사 씬이 부유하는 뷰"
  },
  {
    id: "micro_mobility_developer",
    title: "마이크로 모빌리티 제품 개발자",
    description: "혼잡한 미래 도심 구석구석을 자유롭게 빠져나갈 친환경 스마트 전동 킥보드, 일인용 모빌리티 포드의 경량 배터리와 세련된 기체 디자인을 설계해요. 가장 빠르고 가벼운 이동을 연구합니다.",
    primaryType: "EXPLORATORY",
    tags: ["#마이크로모빌리티", "#전동킥보드개발", "#일인용미래포드"],
    outfitEmoji: "🛴 경량 탄소 섬유 안전 헬멧과 액티브 오렌지 포인팅 라이더 슈트",
    bgGradient: "from-zinc-950 via-stone-900 to-orange-950",
    avatarConcept: "눈부신 LED 헤드라이트 빔 and 무선 충전 충전 유도선 코일 그리드 뷰"
  }
];

export function getMatchedJob(scores: Record<string, number>, studentName?: string): FutureJob {
  const types: ("ANALYTIC" | "DIPLOMATIC" | "ADMINISTRATIVE" | "EXPLORATORY")[] = [
    "ANALYTIC",
    "DIPLOMATIC",
    "ADMINISTRATIVE",
    "EXPLORATORY"
  ];
  
  let maxScore = -1;
  let maxTypes: ("ANALYTIC" | "DIPLOMATIC" | "ADMINISTRATIVE" | "EXPLORATORY")[] = [];
  
  for (const type of types) {
    const score = scores[type] || 0;
    if (score > maxScore) {
      maxScore = score;
      maxTypes = [type];
    } else if (score === maxScore) {
      maxTypes.push(type);
    }
  }
  
  // Pick one of the max types at random (tie-breaker)
  const maxType = maxTypes.length > 0 ? maxTypes[Math.floor(Math.random() * maxTypes.length)] : types[0];
  
  // Filter jobs by primaryType
  const matchingJobs = futureJobs.filter(job => job.primaryType === maxType);
  if (matchingJobs.length === 0) {
    return futureJobs[0];
  }
  
  // Pick one at random
  const randomIndex = Math.floor(Math.random() * matchingJobs.length);
  return matchingJobs[randomIndex];
}
