import { FutureJob } from "../types";

export interface ThemeConfig {
  id: number;
  name: string;
  primaryColor: string; // e.g., "#22d3ee" (cyan)
  secondaryColor: string; // e.g., "#a855f7" (purple)
  glowColor: string;
  bgGradientClass: string; // CSS class for background-image
  drawBackground: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
}

// 50종 직업과 10가지 테마 매핑 사전
export const jobThemeMap: Record<string, number> = {
  // 테마 1: AI/클라우드 서버룸 (사이언/블루)
  ai_service_planner: 1,
  cloud_architect: 1,
  autonomous_algorithm_dev: 1,
  robotics_engineer: 1,
  fintech_engineer: 1,
  autonomous_traffic_operator: 1,

  // 테마 2: 정보보안 벙커 (그린/매트릭스)
  white_hacker_security: 2,
  information_security_auditor: 2,
  blockchain_web3_developer: 2,

  // 테마 3: 첨단 바이오 신약 랩 (민트/에메랄드)
  eco_energy_researcher: 3,
  bio_medicine_researcher: 3,
  brain_artificial_organ_dev: 3,
  smart_farm_technician: 3,
  medical_data_manager: 3,

  // 테마 4: 네온 게이밍&UI 스튜디오 (퍼플/바이올렛)
  vr_game_interaction_designer: 4,
  ui_ux_designer: 4,
  new_media_illustrator: 4,
  metaverse_space_creator: 4,

  // 테마 5: 아늑한 휴머니티 상담소 (웜 엠버/골드)
  youth_counselor: 5,
  alternative_school_teacher: 5,
  compliance_officer: 5,
  customs_patent_attorney: 5,
  cpa_tax_accountant: 5,
  hr_administration_expert: 5,

  // 테마 6: 가상 스마트 시티 조망대 (스카이블루)
  smartcity_planner: 6,
  drone_air_traffic_controller: 6,
  barrier_free_designer: 6,

  // 테마 7: 글로벌 빅데이터 커맨드센터 (다크 네이비)
  big_data_scientist: 7,
  smart_factory_designer: 7,
  digital_forensics_investigator: 7,
  smart_logistics_manager: 7,

  // 테마 8: 사이버 스트리트웨어 패션 아틀리에 (딥 마젠타)
  digital_fashion_designer: 8,
  short_form_creator: 8,

  // 테마 9: 확장현실 모션캡처 XR 스테이지 (레이저 핑크)
  stage_visual_director: 9,
  xr_education_creator: 9,
  digital_media_pd: 9,
  brand_marketer: 9,
  speech_consultant: 9,

  // 테마 10: 글로벌 원정대 키친&서재 (웜 브론즈/골든)
  global_travel_planner: 10,
  food_fnb_director: 10,
  ngo_activist: 10,
  multicultural_educator: 10,
  global_diplomat: 10,
};

export const getThemeIdByJobId = (jobId: string): number => {
  return jobThemeMap[jobId] || 1; // 기본은 테마 1
};

export const themes: Record<number, ThemeConfig> = {
  1: {
    id: 1,
    name: "AI 및 클라우드 서버룸 (Theme 1)",
    primaryColor: "#22d3ee",
    secondaryColor: "#3b82f6",
    glowColor: "rgba(34, 211, 238, 0.4)",
    bgGradientClass: "from-slate-950 via-blue-950 to-cyan-950",
    drawBackground: (ctx, w, h) => {
      // 배경 딥 그라데이션
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#030712");
      bg.addColorStop(0.5, "#0b1329");
      bg.addColorStop(1, "#111827");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 사이언 디지털 그리드 라인
      ctx.strokeStyle = "rgba(34, 211, 238, 0.04)";
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let j = 0; j < h; j += 30) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(w, j);
        ctx.stroke();
      }

      // 좌우에 정밀 서버 랙 기둥 실루엣 & 반짝이는 LED 노드
      ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
      ctx.fillRect(0, 0, 50, h);
      ctx.fillRect(w - 50, 0, 50, h);

      ctx.strokeStyle = "rgba(34, 211, 238, 0.15)";
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, 50, h);
      ctx.strokeRect(w - 50, 0, 50, h);

      // 서버 LED 그리기
      for (let y = 40; y < h - 100; y += 25) {
        // 왼쪽 서버 LED
        ctx.fillStyle = Math.random() > 0.3 ? "#22d3ee" : "#1d4ed8";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(25, y, 4, 0, Math.PI * 2);
        ctx.fill();

        // 오른쪽 서버 LED
        ctx.fillStyle = Math.random() > 0.3 ? "#3b82f6" : "#22d3ee";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(w - 25, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // 중앙 하단 원형 가상 홀로그램 무대
      ctx.strokeStyle = "rgba(34, 211, 238, 0.3)";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.ellipse(w / 2, 480, 100, 25, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(34, 211, 238, 0.15)";
      ctx.beginPath();
      ctx.ellipse(w / 2, 480, 120, 30, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 위로 뿜어지는 홀로그램 광선 기둥들
      const rayGrad = ctx.createLinearGradient(w / 2, 480, w / 2, 300);
      rayGrad.addColorStop(0, "rgba(34, 211, 238, 0.25)");
      rayGrad.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 80, 480);
      ctx.lineTo(w / 2 - 40, 300);
      ctx.lineTo(w / 2 + 40, 300);
      ctx.lineTo(w / 2 + 80, 480);
      ctx.closePath();
      ctx.fill();

      ctx.shadowBlur = 0;
    }
  },
  2: {
    id: 2,
    name: "정보보안 벙커 (Theme 2)",
    primaryColor: "#10b981",
    secondaryColor: "#047857",
    glowColor: "rgba(16, 185, 129, 0.4)",
    bgGradientClass: "from-slate-950 via-emerald-950 to-neutral-950",
    drawBackground: (ctx, w, h) => {
      // 딥 스파이 그린 배경 그라데이션
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#022c22");
      bg.addColorStop(0.6, "#020617");
      bg.addColorStop(1, "#022c22");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 사이버 메트릭스 바이너리 스택 이펙트
      ctx.fillStyle = "rgba(16, 185, 129, 0.08)";
      ctx.font = "bold 9px monospace";
      for (let x = 20; x < w - 20; x += 30) {
        for (let y = 30; y < h - 100; y += 40) {
          if (Math.random() > 0.4) {
            ctx.fillText(Math.random() > 0.5 ? "1" : "0", x, y);
            ctx.fillText(Math.random() > 0.5 ? "0" : "1", x + 10, y + 15);
          }
        }
      }

      // 정중앙 가상 방화벽 방패 홀로그램 실루엣
      ctx.save();
      ctx.shadowColor = "#10b981";
      ctx.shadowBlur = 15;
      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      // 방패 모양 그리기
      const cx = w / 2;
      const cy = 200;
      ctx.moveTo(cx, cy - 40);
      ctx.bezierCurveTo(cx + 40, cy - 40, cx + 50, cy - 30, cx + 50, cy + 10);
      ctx.bezierCurveTo(cx + 50, cy + 50, cx, cy + 80, cx, cy + 80);
      ctx.bezierCurveTo(cx, cy + 80, cx - 50, cy + 50, cx - 50, cy + 10);
      ctx.bezierCurveTo(cx - 50, cy - 30, cx - 40, cy - 40, cx, cy - 40);
      ctx.closePath();
      ctx.stroke();

      // 방패 내부 자물쇠 아이콘 드로잉
      ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
      ctx.fill();
      ctx.restore();
    }
  },
  3: {
    id: 3,
    name: "첨단 바이오 신약 랩 (Theme 3)",
    primaryColor: "#14b8a6",
    secondaryColor: "#0f766e",
    glowColor: "rgba(20, 184, 166, 0.4)",
    bgGradientClass: "from-slate-950 via-teal-950 to-emerald-950",
    drawBackground: (ctx, w, h) => {
      // 민트 에메랄드 신비로운 랩실 분위기
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#042f2e");
      bg.addColorStop(0.5, "#020617");
      bg.addColorStop(1, "#064e3b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 생명 유전자 이중나선 (DNA) 추상 벡터선
      ctx.save();
      ctx.strokeStyle = "rgba(20, 184, 166, 0.12)";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#14b8a6";
      ctx.shadowBlur = 5;

      ctx.beginPath();
      for (let y = 50; y < h - 150; y += 4) {
        const xOffset1 = Math.sin(y * 0.02) * 50 + (w / 2);
        const xOffset2 = Math.sin(y * 0.02 + Math.PI) * 50 + (w / 2);
        
        ctx.arc(xOffset1, y, 1, 0, Math.PI * 2);
        ctx.arc(xOffset2, y, 1, 0, Math.PI * 2);

        // 일정 가격마다 수평선 연결하여 사다리 유전자 결합 구조 형성
        if (y % 24 === 0) {
          ctx.moveTo(xOffset1, y);
          ctx.lineTo(xOffset2, y);
        }
      }
      ctx.stroke();
      ctx.restore();

      // 좌우 투명 배양관 기둥 실루엣
      ctx.fillStyle = "rgba(20, 184, 166, 0.03)";
      ctx.fillRect(10, 40, 60, h - 150);
      ctx.fillRect(w - 70, 40, 60, h - 150);
      ctx.strokeStyle = "rgba(20, 184, 166, 0.15)";
      ctx.strokeRect(10, 40, 60, h - 150);
      ctx.strokeRect(w - 70, 40, 60, h - 150);

      // 배양관 속 동글동글 웰니스 나노 산소 버블 그리기
      ctx.fillStyle = "rgba(20, 184, 166, 0.25)";
      for (let b = 0; b < 10; b++) {
        ctx.beginPath();
        ctx.arc(20 + Math.random() * 40, 100 + Math.random() * 400, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w - 60 + Math.random() * 40, 100 + Math.random() * 400, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
  4: {
    id: 4,
    name: "네온 게이밍&UI 스튜디오 (Theme 4)",
    primaryColor: "#a855f7",
    secondaryColor: "#ec4899",
    glowColor: "rgba(168, 85, 247, 0.4)",
    bgGradientClass: "from-slate-950 via-purple-950 to-pink-950",
    drawBackground: (ctx, w, h) => {
      // 화려한 딥 사이버 퍼플 레이아웃
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#1e1b4b");
      bg.addColorStop(0.5, "#090514");
      bg.addColorStop(1, "#311042");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 보라 핑크 듀얼 모니터 데스크 광원 프레임 구조 그리기 (Reference 4)
      ctx.save();
      ctx.shadowColor = "#a855f7";
      ctx.shadowBlur = 20;
      ctx.strokeStyle = "rgba(168, 85, 247, 0.4)";
      ctx.lineWidth = 3;
      
      // 배경의 네온 사각형들
      ctx.strokeRect(w / 2 - 80, 100, 160, 200);
      
      ctx.strokeStyle = "rgba(236, 72, 153, 0.4)";
      ctx.shadowColor = "#ec4899";
      ctx.strokeRect(w / 2 - 100, 80, 200, 240);
      ctx.restore();

      // 대각선 광섬유 레이저 빔
      ctx.strokeStyle = "rgba(168, 85, 247, 0.1)";
      ctx.lineWidth = 1;
      for (let d = -200; d < w + 200; d += 80) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + 200, h);
        ctx.stroke();
      }
    }
  },
  5: {
    id: 5,
    name: "아늑한 휴머니티 상담소 (Theme 5)",
    primaryColor: "#f59e0b",
    secondaryColor: "#ea580c",
    glowColor: "rgba(245, 158, 11, 0.4)",
    bgGradientClass: "from-slate-950 via-stone-900 to-amber-950",
    drawBackground: (ctx, w, h) => {
      // 웜 브라운 및 차분한 주황빛의 지적인 공간
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#1c1917");
      bg.addColorStop(0.6, "#0c0a09");
      bg.addColorStop(1, "#291305");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 따스한 감성 사각형 네온 조명 백그라운드 (Reference 5)
      ctx.save();
      ctx.shadowColor = "#f59e0b";
      ctx.shadowBlur = 15;
      ctx.strokeStyle = "rgba(245, 158, 11, 0.3)";
      ctx.lineWidth = 2;
      ctx.strokeRect(w / 2 - 90, 90, 180, 230);
      ctx.restore();

      // 양옆의 고풍스러운 가구 및 따스한 은은한 오라 램프 원형 실루엣
      ctx.fillStyle = "rgba(245, 158, 11, 0.05)";
      ctx.beginPath();
      ctx.arc(60, 280, 50, 0, Math.PI * 2);
      ctx.arc(w - 60, 280, 50, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(60, 280, 6, 0, Math.PI * 2);
      ctx.arc(w - 60, 280, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  },
  6: {
    id: 6,
    name: "가상 스마트 시티 조망대 (Theme 6)",
    primaryColor: "#06b6d4",
    secondaryColor: "#2563eb",
    glowColor: "rgba(6, 182, 212, 0.4)",
    bgGradientClass: "from-slate-950 via-indigo-950 to-blue-950",
    drawBackground: (ctx, w, h) => {
      // 시티 라이트 다크 블루 배경
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#080b17");
      bg.addColorStop(0.5, "#0b1430");
      bg.addColorStop(1, "#030712");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 배경 뒤 빌딩 마천루 라인 아웃라인
      ctx.fillStyle = "rgba(6, 182, 212, 0.03)";
      ctx.fillRect(40, 180, 60, 200);
      ctx.fillRect(110, 120, 80, 260);
      ctx.fillRect(w - 190, 140, 70, 240);
      ctx.fillRect(w - 110, 200, 70, 180);

      ctx.strokeStyle = "rgba(6, 182, 212, 0.1)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(40, 180, 60, 200);
      ctx.strokeRect(110, 120, 80, 260);
      ctx.strokeRect(w - 190, 140, 70, 240);
      ctx.strokeRect(w - 110, 200, 70, 180);

      // 빌딩 내부 촘촘한 창문 그리드 네온
      ctx.fillStyle = "rgba(6, 182, 212, 0.15)";
      for (let wy = 140; wy < 350; wy += 20) {
        ctx.fillRect(130, wy, 6, 6);
        ctx.fillRect(150, wy, 6, 6);
        ctx.fillRect(w - 170, wy, 6, 6);
      }

      // 전면 웅장한 스마트시티 메인 홀로그램 빌딩 서클 (Reference 6)
      ctx.save();
      ctx.shadowColor = "#06b6d4";
      ctx.shadowBlur = 12;
      ctx.strokeStyle = "rgba(6, 182, 212, 0.35)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(w / 2, 380, 80, 20, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 상승하는 고정밀 도시 와이어프레임 타워 기둥
      ctx.beginPath();
      ctx.moveTo(w / 2, 220);
      ctx.lineTo(w / 2 - 35, 380);
      ctx.lineTo(w / 2 + 35, 380);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
  },
  7: {
    id: 7,
    name: "글로벌 빅데이터 커맨드센터 (Theme 7)",
    primaryColor: "#3b82f6",
    secondaryColor: "#1d4ed8",
    glowColor: "rgba(59, 130, 246, 0.4)",
    bgGradientClass: "from-slate-950 via-slate-900 to-blue-950",
    drawBackground: (ctx, w, h) => {
      // 딥 블루 우주 사령실
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#050b18");
      bg.addColorStop(0.5, "#0b162f");
      bg.addColorStop(1, "#030712");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 메인 통제실 대형 세계지도 홀로그램 아웃라인 (Reference 7)
      ctx.strokeStyle = "rgba(59, 130, 246, 0.15)";
      ctx.lineWidth = 1;
      ctx.strokeRect(40, 80, w - 80, 160);

      // 지도 분위기의 기하학적 파동 동심원
      ctx.strokeStyle = "rgba(59, 130, 246, 0.12)";
      ctx.beginPath();
      ctx.arc(w / 2 - 50, 160, 30, 0, Math.PI * 2);
      ctx.arc(w / 2 + 60, 150, 45, 0, Math.PI * 2);
      ctx.stroke();

      // 수평 데이터 분석 모니터 그리드
      ctx.fillStyle = "rgba(59, 130, 246, 0.05)";
      ctx.fillRect(50, 260, 80, 40);
      ctx.fillRect(w - 130, 260, 80, 40);
      ctx.strokeStyle = "rgba(59, 130, 246, 0.2)";
      ctx.strokeRect(50, 260, 80, 40);
      ctx.strokeRect(w - 130, 260, 80, 40);
    }
  },
  8: {
    id: 8,
    name: "사이버 스트리트웨어 패션 아틀리에 (Theme 8)",
    primaryColor: "#ec4899",
    secondaryColor: "#a855f7",
    glowColor: "rgba(236, 72, 153, 0.4)",
    bgGradientClass: "from-slate-950 via-rose-950 to-purple-950",
    drawBackground: (ctx, w, h) => {
      // 스트리트 퍼플 감성
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#1c0722");
      bg.addColorStop(0.5, "#0a030d");
      bg.addColorStop(1, "#280b18");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 정중앙 가상 크레이티브 그래피티 네온 스퀘어 링
      ctx.save();
      ctx.shadowColor = "#ec4899";
      ctx.shadowBlur = 15;
      ctx.strokeStyle = "rgba(236, 72, 153, 0.35)";
      ctx.lineWidth = 3;
      ctx.strokeRect(w / 2 - 90, 80, 180, 240);
      ctx.restore();

      // 좌우에 옷걸이 및 행거 바 레이아웃 실루엣 (Reference 8)
      ctx.strokeStyle = "rgba(168, 85, 247, 0.2)";
      ctx.lineWidth = 4;
      // 왼쪽 행거 레일
      ctx.beginPath();
      ctx.moveTo(10, 80);
      ctx.lineTo(45, 80);
      ctx.lineTo(45, 420);
      ctx.stroke();

      // 오른쪽 행거 레일
      ctx.beginPath();
      ctx.moveTo(w - 10, 80);
      ctx.lineTo(w - 45, 80);
      ctx.lineTo(w - 45, 420);
      ctx.stroke();

      // 간편 티셔츠 옷 실루엣 몇 개 그리기
      ctx.fillStyle = "rgba(168, 85, 247, 0.12)";
      ctx.fillRect(25, 120, 15, 60);
      ctx.fillRect(25, 200, 15, 70);
      ctx.fillRect(w - 40, 140, 15, 65);
      ctx.fillRect(w - 40, 230, 15, 80);
    }
  },
  9: {
    id: 9,
    name: "확장현실 모션캡처 XR 스테이지 (Theme 9)",
    primaryColor: "#f43f5e",
    secondaryColor: "#f97316",
    glowColor: "rgba(244, 63, 94, 0.4)",
    bgGradientClass: "from-slate-950 via-red-950 to-orange-950",
    drawBackground: (ctx, w, h) => {
      // 마젠타 오렌지 역동적 레이저 광선 무대
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#2c0211");
      bg.addColorStop(0.6, "#030005");
      bg.addColorStop(1, "#2c1502");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 교차하는 트러스 구조 기둥 & 붉은 네온 레이저 라인들 (Reference 9)
      ctx.strokeStyle = "rgba(244, 63, 94, 0.2)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      // 대각선 레이저 빔 교차선들
      ctx.moveTo(0, 50); ctx.lineTo(w, 280);
      ctx.moveTo(w, 50); ctx.lineTo(0, 280);
      ctx.moveTo(0, 120); ctx.lineTo(w, 350);
      ctx.moveTo(w, 120); ctx.lineTo(0, 350);
      ctx.stroke();

      // 바닥 입체 네온 가이드 트랙 라인 (소실점 투영선)
      ctx.strokeStyle = "rgba(249, 115, 22, 0.35)";
      ctx.lineWidth = 2.5;
      for (let x = 60; x <= w - 60; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 480);
        ctx.lineTo(w / 2 + (x - w / 2) * 0.1, 350);
        ctx.stroke();
      }
    }
  },
  10: {
    id: 10,
    name: "글로벌 원정대 키친&서재 (Theme 10)",
    primaryColor: "#f59e0b",
    secondaryColor: "#b45309",
    glowColor: "rgba(245, 158, 11, 0.4)",
    bgGradientClass: "from-slate-950 via-amber-950 to-stone-950",
    drawBackground: (ctx, w, h) => {
      // 럭셔리 골든 글로브 스타일
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#271b03");
      bg.addColorStop(0.5, "#0b0802");
      bg.addColorStop(1, "#1c1405");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 천장/배경 속 대형 세계지도 윤곽선 웅장하게 발광 (Reference 10)
      ctx.save();
      ctx.shadowColor = "#f59e0b";
      ctx.shadowBlur = 10;
      ctx.strokeStyle = "rgba(245, 158, 11, 0.22)";
      ctx.lineWidth = 1.5;
      // 심플 지리 좌표 보조 그리드선 그리기
      for (let y = 80; y < 280; y += 40) {
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(w - 40, y);
        ctx.stroke();
      }
      for (let x = 60; x < w; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 60);
        ctx.lineTo(x, 260);
        ctx.stroke();
      }
      ctx.restore();

      // 양옆의 우드 선반 수직 지지대 바 및 무드 조명 라인들
      ctx.fillStyle = "rgba(245, 158, 11, 0.04)";
      ctx.fillRect(0, 0, 40, h);
      ctx.fillRect(w - 40, 0, 40, h);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.15)";
      ctx.strokeRect(0, 0, 40, h);
      ctx.strokeRect(w - 40, 0, 40, h);
    }
  }
};
