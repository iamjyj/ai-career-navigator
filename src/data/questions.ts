import { Question } from "../types";

export const questions: Question[] = [
  {
    id: 1,
    text: "내 유튜브 피드에 가장 먼저 떴으면 하는 영상은?",
    options: [
      { text: "최신 하이테크 IT 전자기기 리뷰", type: "ANALYTIC" },
      { text: "감동 다큐 & 웹드라마 하이라이트", type: "DIPLOMATIC" },
      { text: "동기부여 공부 자극 & 시사 교양 요약", type: "ADMINISTRATIVE" },
      { text: "최애 아이돌 무대 무한 중독 직캠", type: "EXPLORATORY" }
    ]
  },
  {
    id: 2,
    text: "코노에서 내가 부르는 첫 곡의 장르와 무드는?",
    options: [
      { text: "딕션 폭발 힙합 랩 & 테크니컬 락", type: "ANALYTIC" },
      { text: "가사 중심 감성 발라드 & 인디 음악", type: "DIPLOMATIC" },
      { text: "차트 1위 대세 K-Pop 댄스곡", type: "ADMINISTRATIVE" },
      { text: "SNS 핫트렌드 시티팝 & 해외 팝송", type: "EXPLORATORY" }
    ]
  },
  {
    id: 3,
    text: "넷플릭스에서 절대로 거르지 않는 최애 장르는?",
    options: [
      { text: "반전 소름 추리 · SF · 스릴러", type: "ANALYTIC" },
      { text: "몽글몽글 로맨스 & 힐링 성장극", type: "DIPLOMATIC" },
      { text: "빌런 소탕 100% 사이다 복수극", type: "ADMINISTRATIVE" },
      { text: "스케일 폭발 짜릿한 액션 블록버스터", type: "EXPLORATORY" }
    ]
  },
  {
    id: 4,
    text: "평소 내가 가장 자주 입고 다니는 OOTD 무드는?",
    options: [
      { text: "깔끔하고 스마트한 모던 캐주얼", type: "ANALYTIC" },
      { text: "포근하고 부드러운 미니멀 데일리", type: "DIPLOMATIC" },
      { text: "단정함의 정석 클래식 & 스쿨 룩", type: "ADMINISTRATIVE" },
      { text: "나만의 개성을 뽐내는 힙한 스트릿", type: "EXPLORATORY" }
    ]
  },
  {
    id: 5,
    text: "친구 선물을 사러 소품숍에 갔을 때, 가장 오래 머무는 코너는?",
    options: [
      { text: "조립 키트 & 작동 완구 테크 코너", type: "ANALYTIC" },
      { text: "향수 · 디퓨저 · 감성 인테리어 코너", type: "DIPLOMATIC" },
      { text: "플래너 · 필기구 실용 문구 정돈 코너", type: "ADMINISTRATIVE" },
      { text: "캐릭터 케이스 & 이색 디자인 소품 코너", type: "EXPLORATORY" }
    ]
  },
  {
    id: 6,
    text: "친구들과 테마파크(놀이공원)에 갈 때 나의 포지션은?",
    options: [
      { text: "오픈런 동선과 할인 꿀팁 분석가", type: "ANALYTIC" },
      { text: "친구들 멘탈과 간식 챙기는 공감 대장", type: "DIPLOMATIC" },
      { text: "탑승 순서 타임라인 짜는 계획 총무", type: "ADMINISTRATIVE" },
      { text: "머리띠 바로 사고 어트랙션 돌격 모험가", type: "EXPLORATORY" }
    ]
  },
  {
    id: 7,
    text: "내 스마트폰 바탕화면이나 인스타 피드를 정리하는 스타일은?",
    options: [
      { text: "효율 극대화 심플 다크 테마", type: "ANALYTIC" },
      { text: "시적 문구 & 감성 일러스트 배경", type: "DIPLOMATIC" },
      { text: "격자 맞춤 완벽 폴더 정렬 테마", type: "ADMINISTRATIVE" },
      { text: "힙한 디자인 & 한정판 아트 자주 리셋", type: "EXPLORATORY" }
    ]
  },
  {
    id: 8,
    text: "세상을 놀라게 한 최신 인공지능(AI) 발표 뉴스를 보면?",
    options: [
      { text: "구현 원리와 알고리즘 분석하기", type: "ANALYTIC" },
      { text: "소외 계층 지원 및 활용 방안 상상하기", type: "DIPLOMATIC" },
      { text: "기술 편향과 윤리 준수 여부 감시하기", type: "ADMINISTRATIVE" },
      { text: "트렌디 AI 프로필 즉시 생성해 써보기", type: "EXPLORATORY" }
    ]
  },
  {
    id: 9,
    text: "친구와 사소한 갈등이나 의견 대립이 생겼을 때 대처법은?",
    options: [
      { text: "감정 빼고 팩트 기반 논리 대화", type: "ANALYTIC" },
      { text: "상처 없이 다정하게 공감 조율", type: "DIPLOMATIC" },
      { text: "규칙 및 기존 매뉴얼 기준 정돈", type: "ADMINISTRATIVE" },
      { text: "즉흥적인 분위기 전환과 기분 풀기", type: "EXPLORATORY" }
    ]
  },
  {
    id: 10,
    text: "독서실이나 카페에서 공부를 시작하기 직전 나의 행동은?",
    options: [
      { text: "오늘 공부량과 진도 시뮬레이션", type: "ANALYTIC" },
      { text: "차분한 맞춤형 플리 음악 집중", type: "DIPLOMATIC" },
      { text: "책상 위 필기구 정돈과 스톱워치 세팅", type: "ADMINISTRATIVE" },
      { text: "음료 · 이색 간식 즉흥 구매하기", type: "EXPLORATORY" }
    ]
  },
  {
    id: 11,
    text: "내가 웹툰 속 주인공이 된다면, 어떤 매력으로 승부하고 싶어?",
    options: [
      { text: "사건을 해결하는 뇌섹 지략가", type: "ANALYTIC" },
      { text: "감동과 선한 영향력의 힐링 주인공", type: "DIPLOMATIC" },
      { text: "위기에도 원칙을 지키는 든든한 수호자", type: "ADMINISTRATIVE" },
      { text: "예측 불허 순발력의 트렌드세터", type: "EXPLORATORY" }
    ]
  },
  {
    id: 12,
    text: "100만 원짜리 상품권이 생겨서 한 카테고리에 올인해야 한다면?",
    options: [
      { text: "얼리어답터용 최첨단 스마트 테크 기기", type: "ANALYTIC" },
      { text: "감수성 자극 최고급 오디오 & 한정 예술품", type: "DIPLOMATIC" },
      { text: "실용적이고 오래 쓰는 명품 클래식 아이템", type: "ADMINISTRATIVE" },
      { text: "SNS 대세 리미티드 스트릿 의류", type: "EXPLORATORY" }
    ]
  },
  {
    id: 13,
    text: "심리테스트 결과를 보고 \"완전 내 얘기!\"라며 감탄하는 지점은?",
    options: [
      { text: "데이터 기반 일 처리 방식 분석", type: "ANALYTIC" },
      { text: "복잡한 속마음에 대한 따뜻한 위로", type: "DIPLOMATIC" },
      { text: "투철한 책임감과 철저한 계획성 입증", type: "ADMINISTRATIVE" },
      { text: "톡톡 튀는 반전 매력과 즉흥 유머", type: "EXPLORATORY" }
    ]
  },
  {
    id: 14,
    text: "모둠 과제 단톡방이 열렸을 때, 내가 선호하는 소통 스타일은?",
    options: [
      { text: "핵심 논점과 자료 링크만 심플 공유", type: "ANALYTIC" },
      { text: "따뜻한 이모티콘 격려와 응원", type: "DIPLOMATIC" },
      { text: "발표 및 마감 타임라인 정확한 분배", type: "ADMINISTRATIVE" },
      { text: "새롭고 힙한 디자인 레퍼런스 제시", type: "EXPLORATORY" }
    ]
  },
  {
    id: 15,
    text: "화려한 네온이 빛나는 첨단 미래형 팝업스토어를 발견했다면?",
    options: [
      { text: "내부 제어 시스템과 구현 원리 분석", type: "ANALYTIC" },
      { text: "공간 이면에 담긴 스토리 철학 감상", type: "DIPLOMATIC" },
      { text: "대기 시스템과 관람 동선 효율 체크", type: "ADMINISTRATIVE" },
      { text: "인스타 릴스용 비주얼 영상 촬영", type: "EXPLORATORY" }
    ]
  },
  {
    id: 16,
    text: "친구가 수행평가 점수가 낮게 나와 우울하다고 털어놓을 때 내 말은?",
    options: [
      { text: "채점 기준표 분석 및 다음 대책 제시", type: "ANALYTIC" },
      { text: "그간의 노력 공감과 맛있는 음식 위로", type: "DIPLOMATIC" },
      { text: "제출 가이드라인 및 플래너 재점검", type: "ADMINISTRATIVE" },
      { text: "훌훌 털어버릴 신나는 기분 전환 제안", type: "EXPLORATORY" }
    ]
  },
  {
    id: 17,
    text: "학급 축제에서 우리 반 부스를 기획할 때 기여하고 싶은 파트는?",
    options: [
      { text: "순환 알고리즘 및 대기 최소화 동선 설계", type: "ANALYTIC" },
      { text: "모두가 참여할 수 있는 소통 & 만족도 관리", type: "DIPLOMATIC" },
      { text: "예산 산정 및 물품 대여 완벽 행정 처리", type: "ADMINISTRATIVE" },
      { text: "축제 무드용 힙한 음악 & 공간 스타일링", type: "EXPLORATORY" }
    ]
  },
  {
    id: 18,
    text: "비가 쏟아지는 날, 창밖을 보며 빠져드는 생각의 흐름은?",
    options: [
      { text: "안 풀리던 논리 고민 및 지식 정리", type: "ANALYTIC" },
      { text: "센치한 감성 일기 및 안부 묻기", type: "DIPLOMATIC" },
      { text: "흔들림 없는 계획 루틴 홈스쿨링", type: "ADMINISTRATIVE" },
      { text: "어울리는 이색 맛집 및 실내 액티비티", type: "EXPLORATORY" }
    ]
  },
  {
    id: 19,
    text: "모둠 환경미화 활동을 할 때 가장 잘 해낼 수 있는 역할은?",
    options: [
      { text: "칠판 비율에 맞춘 유익한 상식 데이터 구성", type: "ANALYTIC" },
      { text: "다정한 의견 조율과 화합 주도", type: "DIPLOMATIC" },
      { text: "비품 수량 사전 파악 및 제한 시간 내 완수", type: "ADMINISTRATIVE" },
      { text: "화려하고 튀는 색 조합 조형물 설치", type: "EXPLORATORY" }
    ]
  },
  {
    id: 20,
    text: "거대한 프로젝트나 시험을 완전히 마친 날 저녁의 보람은?",
    options: [
      { text: "분석 전략의 적중과 완벽한 성과의 쾌감", type: "ANALYTIC" },
      { text: "팀원과의 따뜻한 정서적 유대감 형성", type: "DIPLOMATIC" },
      { text: "마감 이탈 없는 완벽한 임무 책임 완수", type: "ADMINISTRATIVE" },
      { text: "트렌디 감각 분출을 통한 짜릿한 해방감", type: "EXPLORATORY" }
    ]
  }
];
