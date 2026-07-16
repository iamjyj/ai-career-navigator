export type PersonalityType = "ANALYTIC" | "DIPLOMATIC" | "ADMINISTRATIVE" | "EXPLORATORY";

export interface StudentInfo {
  name: string;
  grade: "중학생" | "고등학생" | "";
}

export interface QuestionOption {
  text: string;
  type: PersonalityType;
}

export interface Question {
  id: number;
  text: string;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption]; // 항상 4개 옵션
}

export interface FutureJob {
  id: string;
  title: string;
  description: string;
  primaryType: PersonalityType;
  tags: string[];
  outfitEmoji: string;         // 포토카드 합성에 쓰일 귀여운 상징 이모지/복장 설명
  bgGradient: string;          // 카드 배경 그라디언트 색상
  avatarConcept: string;       // 포토카드 미래 아바타 가이드
}

export interface ConsultFeedback {
  personalizedFeedback: string;
  jobReason: string;
  actionPlan: string[];
}
