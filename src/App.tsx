import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import html2canvas from "html2canvas";
import QRCode from "qrcode";
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  ChevronRight, 
  User, 
  GraduationCap, 
  RotateCcw, 
  TrendingUp, 
  Brain, 
  Compass, 
  Users, 
  FolderGit, 
  Award, 
  Flame, 
  FileText,
  AlertTriangle,
  Download,
  X,
  Smartphone,
  Phone,
  CheckCircle2,
  QrCode,
  Settings,
  Trash2,
  BarChart3
} from "lucide-react";
import { questions } from "./data/questions";
import { getMatchedJob, futureJobs } from "./data/jobs";
import { StudentInfo, PersonalityType, FutureJob, ConsultFeedback } from "./types";
import CameraModule from "./components/CameraModule";
import QRCodeModule from "./components/QRCodeModule";
import { getThemeIdByJobId, themes } from "./data/themes";

const cardThemes = {
  theme01: 'https://i.postimg.cc/K4hN67Dv/tema1.png',
  theme02: 'https://i.postimg.cc/3WjBYytQ/tema2.png',
  theme03: 'https://i.postimg.cc/Bt5g48mJ/tema3.png',
  theme04: 'https://i.postimg.cc/Z0Pc49wq/tema4.png',
  theme05: 'https://i.postimg.cc/sGKfgDZH/tema5.png',
  theme06: 'https://i.postimg.cc/F1XZMbg6/tema6.png',
  theme07: 'https://i.postimg.cc/pyMZwQY1/tema7.png',
  theme08: 'https://i.postimg.cc/G9nQWPJ5/tema8.png',
  theme09: 'https://i.postimg.cc/pyMZwQY7/tema9.png',
  theme10: 'https://i.postimg.cc/Hj12q09x/tema10.png'
};

const getThemeBg = (themeId: number): string => {
  // 10개의 이미지 파일명('포토카드1.png' ~ '포토카드10.png')이 직업 테마 조건문(switch/case)에 따라 background-image 주소로 정확히 주입됨
  switch (themeId) {
    case 1: return "https://i.postimg.cc/87xwp3fn/potokadeu1.png";
    case 2: return "https://i.postimg.cc/v19hczWs/potokadeu2.png";
    case 3: return "https://i.postimg.cc/gwRsnDvb/potokadeu3.png";
    case 4: return "https://i.postimg.cc/gwRsnDvd/potokadeu4.png";
    case 5: return "https://i.postimg.cc/gwRsnDv9/potokadeu5.png";
    case 6: return "https://i.postimg.cc/06mnbfpN/potokadeu6.png";
    case 7: return "https://i.postimg.cc/Z93HCcrR/potokadeu7.png";
    case 8: return "https://i.postimg.cc/2qvGVw43/potokadeu8.png";
    case 9: return "https://i.postimg.cc/Tym0p9rp/potokadeu9.png";
    case 10: return "https://i.postimg.cc/dkYBdyBw/potokadeu10.png";
    default: return "https://i.postimg.cc/87xwp3fn/potokadeu1.png";
  }
};

const getThemeBgValue = (themeId: number): string => {
  // 10대 테마별 배경 이미지 경로 강제 동기화 (2중/3중 방어막 적용)
  switch (themeId) {
    case 1: return "url('https://i.postimg.cc/87xwp3fn/potokadeu1.png'), url('포토카드1.png'), url('/포토카드1.png'), url('포토카드1.PNG')";
    case 2: return "url('https://i.postimg.cc/v19hczWs/potokadeu2.png'), url('포토카드2.png'), url('/포토카드2.png'), url('포토카드2.PNG')";
    case 3: return "url('https://i.postimg.cc/gwRsnDvb/potokadeu3.png'), url('포토카드3.png'), url('/포토카드3.png'), url('포토카드3.PNG')"; // PNG fallback
    case 4: return "url('https://i.postimg.cc/gwRsnDvd/potokadeu4.png'), url('포토카드4.png'), url('/포토카드4.png'), url('포토카드4.PNG')";
    case 5: return "url('https://i.postimg.cc/gwRsnDv9/potokadeu5.png'), url('포토카드5.png'), url('/포토카드5.png'), url('포토카드5.PNG')";
    case 6: return "url('https://i.postimg.cc/06mnbfpN/potokadeu6.png'), url('포토카드6.png'), url('/포토카드6.png'), url('포토카드6.PNG')";
    case 7: return "url('https://i.postimg.cc/Z93HCcrR/potokadeu7.png'), url('포토카드7.png'), url('/포토카드7.png')";
    case 8: return "url('https://i.postimg.cc/2qvGVw43/potokadeu8.png'), url('포토카드8.png'), url('/포토카드8.png')";
    case 9: return "url('https://i.postimg.cc/Tym0p9rp/potokadeu9.png'), url('포토카드9.png'), url('/포토카드9.png')";
    case 10: return "url('https://i.postimg.cc/dkYBdyBw/potokadeu10.png'), url('포토카드10.png'), url('/포토카드10.png')";
    default: return "url('https://i.postimg.cc/87xwp3fn/potokadeu1.png'), url('포토카드1.png'), url('/포토카드1.png')";
  }
};

const jobMessages: Record<string, string> = {
  ai_service_planner: "세상의 크고 작은 불편함을 해결할 스마트한 생각, 너의 반짝이는 기획이 내일의 일상을 바꿀 거야!",
  white_hacker_security: "아무도 보지 못하는 어둠 속에서 세상을 안전하게 지키는 일, 너의 정의로운 분석력이 열쇠란다!",
  big_data_scientist: "숫자 속에 숨겨진 트렌드를 읽어 세상을 한 발짝 앞서 내다보는 힘, 네가 바로 미래를 이끌 길잡이야!",
  autonomous_algorithm_dev: "네가 설계한 똑똑한 길찾기 신경망을 타고, 세상의 모든 이동 수단이 더 멀리, 더 안전하게 뻗어나갈 거야!",
  cloud_architect: "무한히 넓은 가상 공간에 디지털 영토를 개척하고 조율하는 너야말로, 웹 세상의 보이지 않는 위대한 건축가야!",
  smart_factory_designer: "복잡한 공정과 똑똑한 로봇을 조화롭게 이끄는 리더십으로, 미래 스마트 제조 산업의 심장을 뜨겁게 뛰게 해줘!",
  eco_energy_researcher: "탄소 없는 맑은 하늘과 푸른 바다를 돌려주는 청정 과학, 지구를 지켜낼 멋진 기술의 주역이 되어줘!",
  bio_medicine_researcher: "유전자의 신비를 풀고 난치병을 이겨낼 백신을 만드는 너의 손길이, 인류에게 건강한 미래라는 선물을 안겨줄 거야!",
  fintech_engineer: "국경과 한계를 넘어 안전하고 빠른 가치 흐름을 이끄는 너, 새로운 디지털 금융 영토를 선도할 선구자란다!",
  robotics_engineer: "상상 속에만 존재하던 지능형 로봇에 생명력을 불어넣는 창조자, 네가 만드는 기술이 누군가의 든든한 동반자가 될 거야!",
  brain_artificial_organ_dev: "마비된 몸을 움직이고 생명을 구하는 나노 공학의 기적, 네가 열어갈 생명 과학의 미래는 언제나 밝단다!",
  blockchain_web3_developer: "중앙 서버 없이 투명하게 가치를 나누는 신뢰의 세상, 너의 블록체인 코딩이 무한한 연결을 완성할 거야!",
  smart_farm_technician: "사물인터넷 기술로 청정 농업의 새 지평을 여는 스마트파머, 네가 가꾸는 미래가 전 세계의 풍요로운 식탁이 될 거야!",

  digital_media_pd: "사람들의 감성을 흔드는 특별한 스토리와 트렌디한 영상, 너의 놀라운 기획력이 전 세계의 화면을 물들일 거야!",
  ui_ux_designer: "사용자의 마음을 가장 먼저 이해하고 배려하는 섬세함, 너의 감각적인 터치 하나가 세상을 훨씬 편리하게 만들 거야!",
  youth_counselor: "누군가의 무거운 마음을 따뜻하게 안아주고 고민을 들어주는 일, 네가 건네는 작은 위로가 세상에서 가장 큰 희망이야!",
  brand_marketer: "브랜드의 매력적인 가치를 찾아내어 수많은 팬들의 가슴을 뛰게 만드는 스토리텔러, 네가 알리는 세상은 늘 특별해!",
  global_diplomat: "국가와 인종을 넘어 사람들의 마음을 따뜻하게 이어주는 평화의 메신저, 네가 펼치는 외교가 세상의 조화를 이끌 거야!",
  alternative_school_teacher: "한 명 한 명의 개성과 소질을 반짝이는 보석처럼 빚어내는 다정한 멘토, 네가 밝히는 교육의 온기가 미래를 키울 거야!",
  copywriter_writer: "독자의 마음에 오래도록 울림을 줄 한 줄의 문장, 너의 상상력이 밤하늘의 별처럼 매혹적으로 빛날 거야!",
  art_curator: "평범한 일상에 예술의 가치를 더하고 신선한 영감을 선물하는 문화 설계자, 너의 시선이 세상을 더 아름답게 만들어!",
  lifestyle_coach: "바쁜 세상에서 몸과 마음의 균형을 찾고 행복한 삶을 지탱하도록 돕는 든든한 등대, 네가 바로 삶의 마스터야!",
  speech_consultant: "자신의 생각을 당당하고 멋진 목소리로 세상을 향해 전하도록 돕는 코치, 네가 세운 소통의 다리가 참 든든해!",
  ngo_activist: "세상의 어둡고 소외된 곳에 직접 찾아가 사랑과 따뜻한 불씨를 피우는 인권 평화 기획자, 늘 너의 발걸음을 응원해!",
  barrier_free_designer: "누구에게도 턱이 없고 차별 없는 공공 공간을 디자인하는 마음, 너의 따뜻한 배려가 세상을 더 조화롭게 바꿔!",
  multicultural_educator: "서로 다른 문화를 이해하고 조화롭게 소통하도록 이끄는 따뜻한 안내자, 너의 열린 시선이 글로벌 세상을 키워!",

  cpa_tax_accountant: "수많은 숫자 속에 담긴 정확한 세무와 회계 질서를 바로잡는 투명함, 네가 바로 경제 신뢰를 지켜주는 든든한 초석이야!",
  digital_forensics_investigator: "미세한 디지털 흔적을 쫓아 감춰진 진실과 정의를 밝혀내는 활약, 너의 날카롭고 공정한 분석력을 보여줘!",
  smart_logistics_manager: "전 세계 물류의 시작과 끝을 똑똑하게 관리하고 최적화하는 총괄 책임자, 너의 완벽한 조율이 세상을 유기적으로 잇고 있어!",
  hr_administration_expert: "조직의 중심에서 구성원들의 잠재력을 끌어올리고 이끄는 인적 행정의 기획자, 네가 있어 일터가 늘 행복해!",
  customs_patent_attorney: "지적 재산과 소중한 권리를 지키는 예리한 법률 조력자, 너의 공정하고 논리적인 안목이 든든한 안전핀이야!",
  drone_air_traffic_controller: "하늘길을 누비는 무수히 많은 드론의 흐름을 안전하게 관제하는 입체적 관제사, 너의 빈틈없는 판단력을 신뢰해!",
  smartcity_planner: "도시를 가장 효율적이고 스마트하게 설계하는 지능형 공간 설계사, 너의 청사진이 사람들의 행복한 내일이 될 거야!",
  information_security_auditor: "기업과 공공 인프라의 핵심 자산을 안전하고 완벽하게 진단하는 수호자, 너의 엄격함이 신뢰 사회를 완성한단다!",
  asset_wealth_manager: "소중한 가치를 더 가치 있게 분석하고 성장시키는 자산의 길잡이, 너의 꼼꼼한 포트폴리오가 내일의 여유를 줄 거야!",
  compliance_officer: "윤리적인 원칙과 신뢰를 바로 세워 공정하고 건전한 세상을 만드는 준법 책임자, 너의 곧은 원칙이 빛날 거야!",
  medical_data_manager: "방대한 건강 정보를 체계적으로 관리해 정밀 의료의 신뢰를 다져주는 정보 관리자, 너의 정확함이 생명을 살린단다!",
  autonomous_traffic_operator: "미래의 도로와 교통 흐름을 3차원으로 예측하여 매끄럽게 통제하는 사령관, 너의 손끝에서 모빌리티가 시작돼!",

  digital_fashion_designer: "세상의 모든 가상 아바타가 너의 옷을 입는 그날까지, 너의 특별한 상상력을 마음껏 펼쳐봐!",
  short_form_creator: "단 몇 초 만에 사람들의 이목을 사로잡고 유쾌한 영감을 주는 트렌드 리더, 너의 짧고 강렬한 아이디어를 세상에 보여줘!",
  metaverse_space_creator: "가상과 현실의 경계를 넘나들며 완전히 새로운 시공간을 개척하고 창조하는 건축가, 네가 꿈꾸는 곳이 곧 현실이 될 거야!",
  new_media_illustrator: "화려한 디지털 화폭 위에 감성 가득한 예술적 스토리를 그려내는 마법사, 너의 풍부한 감성이 내일의 세상을 빛나게 해!",
  "3d_printing_designer": "도면 속 입체 상상을 그대로 현실로 뽑아내 가치를 만들어내는 연금술사, 무엇이든 만들 수 있는 네 손은 특별하단다!",
  global_travel_planner: "전 세계를 무대로 가슴 설레는 모험과 잊지 못할 힐링의 여정을 설계하는 나침반, 너의 계획이 누군가의 기적이 될 거야!",
  vr_game_interaction_designer: "오감을 자극하는 생생한 메타버스 세계 속 인터랙티브 재미를 기획하는 영웅, 너의 모험이 또 하나의 현실이 된단다!",
  stage_visual_director: "화려한 조명과 세련된 홀로그램 무대 비주얼을 총괄하는 연출의 천재, 너의 예술적 감각에 온 세상이 열광할 거야!",
  food_fnb_director: "세상에 없던 새로운 미식의 세계와 힙한 식음료 공간을 창작하는 예술가, 너의 감각적인 레시피가 오감을 즐겁게 할 거야!",
  drone_cinematographer: "지상에서는 볼 수 없던 역동적이고 아름다운 부감 시선을 한 폭의 영화처럼 담아내는 비행 촬영 예술가, 너의 날갯짓을 보여줘!",
  xr_education_creator: "체험하며 실감 나게 공부할 수 있는 미래형 확장현실 교실을 그리는 교육 디렉터, 너의 교실에서 배움의 행복이 싹틀 거야!",
  micro_mobility_developer: "도시를 가볍고 효율적으로 달릴 친환경 마이크로 모빌리티 엔지니어, 너의 친환경 도심 솔루션이 미래를 산뜻하게 만들 거야!"
};

export default function App() {
  // 모바일 뷰 상태 감지
  const [isMobileView, setIsMobileView] = useState(false);
  const [mobileData, setMobileData] = useState<{
    name: string;
    grade: string;
    job: FutureJob | null;
    scores: Record<string, number>;
  } | null>(null);

  const [mobileCardImage, setMobileCardImage] = useState<string | null>(null);
  const [isMobileLoadingImage, setIsMobileLoadingImage] = useState(false);

  // PC 로비 및 상태 관리
  const [step, setStep] = useState<"intro" | "questions" | "camera" | "result">("intro");
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({ name: "", grade: "" });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [selectedJob, setSelectedJob] = useState<FutureJob | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [rawFacePhoto, setRawFacePhoto] = useState<string | null>(null);

  // PC에서 생성 및 업로드된 포토카드의 고유 아이디 및 상태
  const [cardId, setCardId] = useState<string | null>(null);
  const [isUploadingCard, setIsUploadingCard] = useState(false);

  // 성향 점수 계산기
  const [scores, setScores] = useState<Record<string, number>>({
    ANALYTIC: 0,
    DIPLOMATIC: 0,
    ADMINISTRATIVE: 0,
    EXPLORATORY: 0
  });

  // 부모용 QR 코드 이미지 및 모바일 저장 가이드 모달 상태
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  // 로컬 오프라인 데이터 수집 & 관리자 상태
  const [hasSavedData, setHasSavedData] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState("");
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);
  const [adminErrorMessage, setAdminErrorMessage] = useState("");
  const [adminStats, setAdminStats] = useState({
    total: 0,
    middleSchool: 0,
    highSchool: 0,
    recentStudents: [] as any[]
  });

  // 결과 페이지 도달 시 로컬스토리지 자동 누적 저장
  useEffect(() => {
    if (step === "result" && !hasSavedData && studentInfo.name.trim() !== "" && selectedJob) {
      try {
        const existingDataStr = localStorage.getItem("youth_future_consulting_history");
        const existingData = existingDataStr ? JSON.parse(existingDataStr) : [];
        
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const date = String(now.getDate()).padStart(2, "0");
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const seconds = String(now.getSeconds()).padStart(2, "0");
        const formattedDate = `${year}-${month}-${date} ${hours}:${minutes}:${seconds}`;

        const typeMap: Record<string, string> = {
          ANALYTIC: "분석형(ANALYTIC)",
          DIPLOMATIC: "외교형(DIPLOMATIC)",
          ADMINISTRATIVE: "관리형(ADMINISTRATIVE)",
          EXPLORATORY: "탐험형(EXPLORATORY)"
        };
        
        const newRecord = {
          id: Date.now(),
          name: studentInfo.name.trim(),
          grade: studentInfo.grade === "중학생" ? "중학교" : "고등학교",
          jobTitle: selectedJob.title,
          matchingType: typeMap[selectedJob.primaryType] || selectedJob.primaryType,
          timestamp: formattedDate
        };

        const updatedData = [newRecord, ...existingData];
        localStorage.setItem("youth_future_consulting_history", JSON.stringify(updatedData));
        setHasSavedData(true);
      } catch (err) {
        console.error("Error saving data to localStorage:", err);
      }
    }
  }, [step, hasSavedData, studentInfo, selectedJob]);

  // 관리자 대시보드 통계 계산기
  const refreshAdminStats = () => {
    try {
      const existingDataStr = localStorage.getItem("youth_future_consulting_history");
      const data = existingDataStr ? JSON.parse(existingDataStr) : [];
      
      const total = data.length;
      const middleSchool = data.filter((item: any) => item.grade === "중학교").length;
      const highSchool = data.filter((item: any) => item.grade === "고등학교").length;
      const recentStudents = data.slice(0, 5); // 최근 5명

      setAdminStats({
        total,
        middleSchool,
        highSchool,
        recentStudents
      });
    } catch (err) {
      console.error("Error parsing statistics:", err);
    }
  };

  // CSV 다운로드 핸들러
  const handleDownloadCSV = () => {
    try {
      const existingDataStr = localStorage.getItem("youth_future_consulting_history");
      const data = existingDataStr ? JSON.parse(existingDataStr) : [];
      
      if (data.length === 0) {
        alert("다운로드할 참여 데이터가 없습니다.");
        return;
      }

      const headers = ["번호", "이름", "학년", "추천 직업명", "최종 매칭 유형", "제출 시간"];
      
      const rows = data.map((item: any, index: number) => [
        data.length - index,
        item.name,
        item.grade,
        item.jobTitle,
        item.matchingType,
        item.timestamp
      ]);

      const csvContent = [
        headers.join(","),
        ...rows.map((row: any[]) => 
          row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")
        )
      ].join("\n");

      const bom = "\uFEFF";
      const blob = new Blob([bom + csvContent], { type: "text/csv;charset=utf-8;" });
      
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const date = String(now.getDate()).padStart(2, "0");
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      const fileDate = `${year}${month}${date}_${hours}${minutes}${seconds}`;
      
      const fileName = `미래직업_참여현황_${fileDate}.csv`;
      
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", fileName);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("CSV download error:", err);
      alert("다운로드 중 오류가 발생했습니다.");
    }
  };

  // 데이터 전체 삭제
  const handleDeleteAllData = () => {
    if (window.confirm("정말로 누적된 전체 참여 데이터를 삭제하시겠습니까?\n삭제 후에는 복구할 수 없습니다.")) {
      localStorage.removeItem("youth_future_consulting_history");
      alert("전체 데이터가 삭제되었습니다.");
      refreshAdminStats();
    }
  };

  // 관리자 비밀번호 검증
  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput === "1004") {
      setIsAdminAuthModalOpen(false);
      setAdminErrorMessage("");
      refreshAdminStats();
      setIsAdminDashboardOpen(true);
    } else {
      setAdminErrorMessage("비밀번호가 일치하지 않습니다.");
    }
  };

  useEffect(() => {
    if (step === "result" && selectedJob) {
      const scoreStr = `${scores.ANALYTIC || 0},${scores.DIPLOMATIC || 0},${scores.ADMINISTRATIVE || 0},${scores.EXPLORATORY || 0}`;
      const params = new URLSearchParams();
      params.set("m", "true");
      params.set("n", studentInfo.name);
      params.set("g", studentInfo.grade === "중학생" ? "중" : "고");
      params.set("j", selectedJob.id);
      params.set("s", scoreStr);
      if (cardId) {
        params.set("p", cardId);
      }

      const origin = window.location.origin;
      let targetUrl = `${origin}?${params.toString()}`;
      if (cardId) {
        targetUrl = `${origin}/api/card/view/${cardId.toUpperCase()}`;
      }

      QRCode.toDataURL(targetUrl, {
        width: 300,
        margin: 1,
        color: {
          dark: "#0f172a",
          light: "#ffffff"
        }
      })
        .then((url) => {
          setQrCodeDataUrl(url);
        })
        .catch((err) => {
          console.error("QR Code generation error:", err);
        });
    }
  }, [step, selectedJob, cardId, studentInfo, scores]);

  // 포토카드 다운로드 (html2canvas 활용하여 합성된 이미지 소장)
  const handleDownloadCard = async () => {
    const canvasElement = document.getElementById("photocard-canvas");
    if (!canvasElement) {
      alert("포토카드 화면을 찾을 수 없습니다.");
      return;
    }
    
    try {
      // 캡처 진행 시 보다 고해상도 캡처를 지원하기 위해 scale 및 useCORS 옵션 지정
      const canvas = await html2canvas(canvasElement, {
        useCORS: true,
        allowTaint: true,
        scale: 2, // 고해상도 2배 확대
        backgroundColor: null
      });
      
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${studentInfo.name || "미래인"}_미래포토카드_앞면.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("다운로드 에러:", error);
      alert("포토카드 저장에 실패했습니다. 화면 캡처(스크린샷)를 이용해 주세요!");
    }
  };

  // 포토카드 뒷면 다운로드
  const handleDownloadCardBack = async () => {
    const canvasElement = document.getElementById("photocard-canvas-back");
    if (!canvasElement) {
      alert("포토카드 뒷면 화면을 찾을 수 없습니다.");
      return;
    }
    
    try {
      const canvas = await html2canvas(canvasElement, {
        useCORS: true,
        allowTaint: true,
        scale: 2,
        backgroundColor: null
      });
      
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${studentInfo.name || "미래인"}_미래포토카드_뒷면.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("뒷면 다운로드 에러:", error);
      alert("포토카드 뒷면 저장에 실패했습니다. 화면 캡처(스크린샷)를 이용해 주세요!");
    }
  };

  // 선택지 무작위 셔플된 질문 리스트 상태 관리
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof questions>(() => {
    return questions.map(q => {
      const shuffledOptions = [...q.options];
      for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = shuffledOptions[i];
        shuffledOptions[i] = shuffledOptions[j];
        shuffledOptions[j] = temp;
      }
      return { ...q, options: shuffledOptions };
    });
  });

  // 캡처 완료 시 서버에 0초 만에 완벽 합성된 포토카드 고해상도 이미지 업로드
  useEffect(() => {
    if (!capturedPhoto) {
      setCardId(null);
      return;
    }

    const uploadPhotoCard = async () => {
      setIsUploadingCard(true);
      try {
        const themeId = selectedJob ? getThemeIdByJobId(selectedJob.id) : 1;
        const resolvedBg = getThemeBg(themeId);

        const response = await fetch("/api/upload-card", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            image: capturedPhoto,
            studentName: studentInfo.name || "미래 꿈나무",
            jobTitle: selectedJob?.title || "진로 탐색가",
            hashtags: selectedJob?.tags || [],
            message: selectedJob ? jobMessages[selectedJob.id] : "세상의 변화를 이끄는 주인공이 되기를 응원합니다!",
            scores: scores,
            rawFacePhoto: rawFacePhoto || capturedPhoto,
            resolvedBg: resolvedBg,
            jobDesc: selectedJob?.description || ""
          })
        });
        if (response.ok) {
          const data = await response.json();
          setCardId(data.id);
        } else {
          console.error("Failed to upload composite photo card to temporary server store");
        }
      } catch (err) {
        console.error("Error uploading composite photo card:", err);
      } finally {
        setIsUploadingCard(false);
      }
    };

    uploadPhotoCard();
  }, [capturedPhoto, studentInfo.name, selectedJob, scores, rawFacePhoto]);

  // URL 파라미터 파싱 (모바일 QR 스캔 유입)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get("m");
    if (m === "true") {
      setIsMobileView(true);
      const n = params.get("n") || "미래 꿈나무";
      const g = params.get("g") === "중" ? "중학생" : "고등학생";
      const j = params.get("j");
      const s = params.get("s");
      const p = params.get("p"); // 업로드된 포토카드 고유 식별값

      const matchedJob = futureJobs.find((job) => job.id === j) || null;
      let parsedScores = { ANALYTIC: 0, DIPLOMATIC: 0, ADMINISTRATIVE: 0, EXPLORATORY: 0 };
      
      if (s) {
        const [a, d, ad, ex] = s.split(",").map(Number);
        parsedScores = {
          ANALYTIC: a || 0,
          DIPLOMATIC: d || 0,
          ADMINISTRATIVE: ad || 0,
          EXPLORATORY: ex || 0
        };
      }

      setMobileData({
        name: n,
        grade: g,
        job: matchedJob,
        scores: parsedScores
      });

      // 만약 고유 식별자(p)가 포함되어 있다면, 서버 임시 저장소에서 즉시 합성 카드를 비동기 로드
      if (p) {
        setIsMobileLoadingImage(true);
        fetch(`/api/card/${p}`)
          .then((res) => {
            if (res.ok) return res.json();
            throw new Error("Temporary image expired or unavailable");
          })
          .then((data) => {
            setMobileCardImage(data.image);
          })
          .catch((err) => {
            console.warn("High-quality composite card fetch failed, fallback to interactive template.", err);
          })
          .finally(() => {
            setIsMobileLoadingImage(false);
          });
      }
    }
  }, []);

  const handleStartQuestions = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentInfo.name.trim()) return;
    setStep("questions");
  };

  const handleAnswerSelect = (type: PersonalityType) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = type;
    setAnswers(updatedAnswers);

    // 실시간 성향 점수 계산 (답변 배열 전체를 순회해 실시간으로 정확하게 재산출)
    const newScores = {
      ANALYTIC: 0,
      DIPLOMATIC: 0,
      ADMINISTRATIVE: 0,
      EXPLORATORY: 0
    };
    updatedAnswers.forEach(ans => {
      if (ans) {
        newScores[ans] = (newScores[ans] || 0) + 1;
      }
    });
    setScores(newScores);

    // 터치 피드백 체감을 위해 180ms 후 자동으로 다음 질문 이동 (이동 시점에도 최종 점수 기반 매칭 준비)
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        const matched = getMatchedJob(newScores, studentInfo.name);
        setSelectedJob(matched);
        setStep("camera");
      }
    }, 180);
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNextQuestion = () => {
    const currentSelection = answers[currentQuestionIndex];
    if (!currentSelection) return;

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const finalScores = {
        ANALYTIC: 0,
        DIPLOMATIC: 0,
        ADMINISTRATIVE: 0,
        EXPLORATORY: 0
      };
      answers.forEach(ans => {
        if (ans) {
          finalScores[ans] = (finalScores[ans] || 0) + 1;
        }
      });
      setScores(finalScores);
      const matched = getMatchedJob(finalScores, studentInfo.name);
      setSelectedJob(matched);
      setStep("camera");
    }
  };

  const handlePhotoCapture = (base64Photo: string, rawFace?: string) => {
    setCapturedPhoto(base64Photo);
    if (rawFace) {
      setRawFacePhoto(rawFace);
    }
    setStep("result");
  };

  const handleReset = () => {
    setStep("intro");
    setStudentInfo({ name: "", grade: "" });
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedJob(null);
    setCapturedPhoto(null);
    setRawFacePhoto(null);
    setCardId(null);
    setMobileCardImage(null);
    setScores({
      ANALYTIC: 0,
      DIPLOMATIC: 0,
      ADMINISTRATIVE: 0,
      EXPLORATORY: 0
    });
    setHasSavedData(false);

    // Reset 시 질문들의 선택지를 다시 한 번 무작위로 셔플
    const freshShuffled = questions.map(q => {
      const shuffledOptions = [...q.options];
      for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = shuffledOptions[i];
        shuffledOptions[i] = shuffledOptions[j];
        shuffledOptions[j] = temp;
      }
      return { ...q, options: shuffledOptions };
    });
    setShuffledQuestions(freshShuffled);
  };

  // 모바일용 Canvas 포토카드 이미지로 직접 다운로드받기 기능
  const handleMobileDownload = () => {
    if (!mobileData || !mobileData.job) return;
    
    const themeId = getThemeIdByJobId(mobileData.job.id);
    const resolvedBg = getThemeBg(themeId);

    // Canvas 요소를 임시로 동적 생성하여 고화질 렌더링 후 다운로드
    const canvas = document.createElement("canvas");
    canvas.width = 450;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 테마 배경 이미지 로드
    const bgImg = new Image();
    bgImg.crossOrigin = "anonymous";
    bgImg.src = resolvedBg;

    // 사용자 얼굴 이미지 로드 (폴백 처리)
    const userImg = new Image();
    userImg.crossOrigin = "anonymous";
    if (mobileCardImage) {
      userImg.src = mobileCardImage;
    } else {
      userImg.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"; // 투명 gif
    }

    const renderLayers = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. 테마 배경 그리기
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

      // 2. 미세 은하수 스파클 레이어 그리기
      ctx.save();
      const sparkles = [
        { x: canvas.width * 0.15, y: canvas.height * 0.20, r: 2, color: "rgba(255, 255, 255, 0.7)" },
        { x: canvas.width * 0.80, y: canvas.height * 0.25, r: 3, color: "rgba(0, 243, 255, 0.9)" },
        { x: canvas.width * 0.85, y: canvas.height * 0.65, r: 2, color: "rgba(255, 215, 0, 0.7)" },
        { x: canvas.width * 0.25, y: canvas.height * 0.75, r: 3, color: "rgba(255, 255, 255, 0.9)" },
      ];
      sparkles.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.fill();
      });
      ctx.restore();

      // 3. 상단 60% 영역 스퀘어 모서리 둥근 액자틀 그리기 (px: 38.25, py: 44, pw: 373.5, ph: 404, r: 20)
      const px = 38.25;
      const py = 44;
      const pw = 373.5;
      const ph = 404;
      const pr = 20;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(px + pr, py);
      ctx.lineTo(px + pw - pr, py);
      ctx.quadraticCurveTo(px + pw, py, px + pw, py + pr);
      ctx.lineTo(px + pw, py + ph - pr);
      ctx.quadraticCurveTo(px + pw, py + ph, px + pw - pr, py + ph);
      ctx.lineTo(px + pr, py + ph);
      ctx.quadraticCurveTo(px, py + ph, px, py + ph - pr);
      ctx.lineTo(px, py + pr);
      ctx.quadraticCurveTo(px, py, px + pr, py);
      ctx.closePath();
      ctx.clip();

      if (mobileCardImage) {
        // 학생 사진 그리기
        ctx.drawImage(userImg, px, py, pw, ph);
      } else {
        // 폴백 일러스트 배경 및 이모지
        ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
        ctx.fillRect(px, py, pw, ph);
        
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 110px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("🧑‍🚀", px + pw/2, py + ph/2);
      }
      ctx.restore();

      // 4. 하단 영역 글래스모피즘 그라데이션 및 텍스트 얹기
      const isLightTheme = [1, 3, 4, 7, 9, 10].includes(themeId);
      const grad = ctx.createLinearGradient(0, canvas.height * 0.6, 0, canvas.height);
      if (isLightTheme) {
        grad.addColorStop(0, "rgba(255, 255, 255, 0)");
        grad.addColorStop(0.4, "rgba(255, 255, 255, 0.7)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0.95)");
      } else {
        grad.addColorStop(0, "rgba(10, 25, 47, 0)");
        grad.addColorStop(0.4, "rgba(10, 25, 47, 0.6)");
        grad.addColorStop(1, "rgba(10, 25, 47, 0.95)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

      // 5. 직업명 출력 (네온 글로우 효과 포함)
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isLightTheme ? "#000000" : "#ffffff";
      
      if (!isLightTheme) {
        ctx.shadowColor = "#00f3ff";
        ctx.shadowBlur = 15;
      }
      ctx.font = "bold 34px sans-serif";
      ctx.fillText(mobileData.job!.title, canvas.width / 2, 595);
      ctx.restore();

      // 6. 이름 출력
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isLightTheme ? "#111111" : "#ffffff";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText(mobileData.name, canvas.width / 2, 655);
      ctx.restore();

      // 7. 해시태그 출력
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isLightTheme ? "#444444" : "#cccccc";
      ctx.font = "normal 18px sans-serif";
      
      const tagsString = mobileData.job!.tags.slice(0, 2).map(tag => tag.startsWith('#') ? tag : `#${tag}`).join("    ");
      ctx.fillText(tagsString, canvas.width / 2, 705);
      ctx.restore();

      // 이미지 파일 내보내기
      const link = document.createElement("a");
      link.download = `${mobileData.name}_미래포토카드.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 2) {
        renderLayers();
      }
    };

    bgImg.onload = checkLoaded;
    bgImg.onerror = checkLoaded;
    userImg.onload = checkLoaded;
    userImg.onerror = checkLoaded;
  };

  // ==================== 📱 모바일 뷰 렌더링 ====================
  if (isMobileView && mobileData && mobileData.job) {
    const matchedJob = mobileData.job;
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col p-4 font-sans justify-between">
        <header className="py-4 border-b border-purple-500/20 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h1 className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              AI FUTURE LAB
            </h1>
          </div>
          <span className="text-xs bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold px-2.5 py-1 rounded-full">
            모바일 리포트
          </span>
        </header>

        <main className="flex-grow flex flex-col gap-6 py-6 max-w-md mx-auto w-full">
          {/* 타이틀 헤더 */}
          <div className="text-center">
            <h2 className="text-2xl font-black text-slate-100 mb-1">
              ✨ <span className="text-cyan-400">{mobileData.name}</span> 님의 AI 진로 카드 ✨
            </h2>
            <p className="text-sm text-slate-400">진로 박람회 1:1 진로 설문 분석 매칭 결과지</p>
          </div>

          {/* 모바일 포토카드 */}
          <div className="relative bg-slate-900 border-2 border-purple-500/40 rounded-3xl p-6 flex flex-col items-center shadow-[0_0_20px_rgba(168,85,247,0.2)] overflow-hidden">
            {mobileCardImage ? (
              // 진짜 고해상도 합성 포토카드 이미지 노출 (스마트폰 갤러리에 저장하도록 꾹 누르거나 다운로드 기능 완벽 구현)
              <div className="w-full flex flex-col items-center">
                <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-400/30 max-w-[280px] w-full aspect-[4/5] shadow-[0_0_20px_rgba(34,211,238,0.2)] mb-5">
                  <img
                    src={mobileCardImage}
                    alt="AI Future Card"
                    className="w-full h-full object-cover select-all cursor-pointer"
                    id="mobile-photo-card-img"
                  />
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-slate-950/80 border border-purple-500/40 px-3 py-1 rounded-full text-[10px] text-purple-300 font-extrabold flex items-center gap-1 w-max">
                    <span>💡 스마트폰은 이미지를 꾹 누르세요!</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-black text-slate-100 text-center mb-1">
                  {matchedJob.title}
                </h3>
                <p className="text-xs text-purple-300 font-bold mb-4">
                  {mobileData.name} 대원의 공식 미래 자아 임명장
                </p>
              </div>
            ) : (
              // 폴백 (실제 사진 유실/만료 시 깔끔한 인터랙티브 가상 카드 디자인 표시)
              <>
                <div className="absolute top-2 right-2 text-[10px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded-full">
                  ID: {matchedJob.id.toUpperCase()}
                </div>
                {/* 아바타 영역 */}
                <div className="w-48 h-48 bg-gradient-to-br from-indigo-950 to-purple-950 border-4 border-cyan-400/50 rounded-full flex items-center justify-center mb-6 relative shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                  <span className="text-7xl">🧑‍🚀</span>
                  <div className="absolute bottom-1 right-1 text-2xl bg-slate-950 p-1.5 rounded-full border border-cyan-400/30">
                    🚀
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-300 text-center mb-2 leading-snug">
                  {matchedJob.title}
                </h3>
              </>
            )}
            
            <p className="text-sm text-slate-300 text-center px-2 mb-4 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 w-full font-bold" style={{ wordBreak: "keep-all", overflowWrap: "break-word", whiteSpace: "normal" }}>
              "{jobMessages[matchedJob.id] || `${matchedJob.title} 분야에서 여러분의 소중한 꿈을 멋지게 펼치기를 항상 응원할게요!`}"
            </p>

            <div className="flex gap-1.5 flex-wrap justify-center mb-4">
              {matchedJob.tags.map((tag, idx) => (
                <span key={idx} className="text-xs bg-cyan-950/60 border border-cyan-500/20 text-cyan-300 font-bold px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={handleMobileDownload}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-extrabold text-md py-3.5 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.3)] cursor-pointer"
            >
              <Download className="w-5 h-5" />
              포토카드 이미지 다운로드
            </button>
          </div>

          {/* AI 리포트 영역 (모바일용 즉시 로딩 설계) */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col gap-4 shadow-xl">
            <h4 className="text-lg font-extrabold text-cyan-400 border-b border-slate-800 pb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              1:1 맞춤형 미래 역량 리포트
            </h4>

            <div className="flex flex-col gap-5">
              {/* 성향 키워드 */}
              <div>
                <h5 className="text-sm font-bold text-purple-300 mb-2 flex items-center gap-1">
                  <span>💡 나의 미래 성향 키워드</span>
                </h5>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-purple-950/50 text-purple-300 px-3 py-1.5 rounded-xl border border-purple-500/30 font-extrabold">
                    # {mobileData.scores.ANALYTIC > 4 ? "창의적인_아이디어형" : "스마트_분석가"}
                  </span>
                  <span className="text-xs bg-cyan-950/50 text-cyan-300 px-3 py-1.5 rounded-xl border border-cyan-500/30 font-extrabold">
                    # {mobileData.scores.EXPLORATORY > 4 ? "익스트림_도전자" : "평화적_조율가"}
                  </span>
                  <span className="text-xs bg-amber-950/50 text-amber-300 px-3 py-1.5 rounded-xl border border-amber-500/30 font-extrabold">
                    # {mobileData.grade === "중학생" ? "무한한_잠재력" : "준비된_글로벌인재"}
                  </span>
                </div>
              </div>

              {/* 미래 핵심 역량 지수 */}
              <div>
                <h5 className="text-sm font-bold text-cyan-400 mb-3">🧭 나의 핵심 미래 역량 지표</h5>
                <div className="flex flex-col gap-3">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-mono font-bold text-slate-400">
                      <span>분석지향 (Analytical)</span>
                      <span className="text-cyan-400">{Math.min(100, Math.max(15, Math.round((mobileData.scores.ANALYTIC || 0) * 16.5)))}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-cyan-500" 
                        style={{ width: `${Math.min(100, Math.max(15, Math.round((mobileData.scores.ANALYTIC || 0) * 16.5)))}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-mono font-bold text-slate-400">
                      <span>공감소통 (Diplomatic)</span>
                      <span className="text-emerald-400">{Math.min(100, Math.max(15, Math.round((mobileData.scores.DIPLOMATIC || 0) * 16.5)))}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500" 
                        style={{ width: `${Math.min(100, Math.max(15, Math.round((mobileData.scores.DIPLOMATIC || 0) * 16.5)))}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-mono font-bold text-slate-400">
                      <span>계획실행 (Administrative)</span>
                      <span className="text-amber-400">{Math.min(100, Math.max(15, Math.round((mobileData.scores.ADMINISTRATIVE || 0) * 16.5)))}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-amber-500" 
                        style={{ width: `${Math.min(100, Math.max(15, Math.round((mobileData.scores.ADMINISTRATIVE || 0) * 16.5)))}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-mono font-bold text-slate-400">
                      <span>융합탐구 (Exploratory)</span>
                      <span className="text-purple-400">{Math.min(100, Math.max(15, Math.round((mobileData.scores.EXPLORATORY || 0) * 16.5)))}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-500" 
                        style={{ width: `${Math.min(100, Math.max(15, Math.round((mobileData.scores.EXPLORATORY || 0) * 16.5)))}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 미래 한마디 */}
              <div className="border-t border-slate-800 pt-3">
                <h5 className="text-sm font-bold text-amber-400 mb-1.5">💡 미래 직업인의 한마디</h5>
                <p className="text-xs text-slate-200 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 font-bold" style={{ wordBreak: "keep-all", overflowWrap: "break-word", whiteSpace: "normal" }}>
                  "{jobMessages[matchedJob.id] || `${matchedJob.title} 분야에서 여러분의 소중한 꿈을 멋지게 펼치기를 항상 응원할게요!`}"
                </p>
              </div>
            </div>
          </div>
        </main>

        <footer className="py-6 border-t border-slate-900 text-center text-xs text-slate-600 font-mono">
          YOUTH CAREER EXPO 1:1 AI CONSULTING • SYSTEM ONLINE
        </footer>
      </div>
    );
  }

  // ==================== 💻 PC 대화형 뷰 렌더링 ====================
  const isFormValid = studentInfo.name.trim() !== "" && (studentInfo.grade === "중학생" || studentInfo.grade === "고등학생");
  const progressPercent = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);

  return (
    <div className="md:h-screen md:max-h-screen h-auto min-h-screen bg-[#020617] text-white font-sans overflow-y-auto md:overflow-hidden flex flex-col relative select-none">
      {/* Immersive UI Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_#1e1b4b_0%,_transparent_70%)] opacity-50 pointer-events-none"></div>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(34, 211, 238, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.05) 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

      {/* 헤더 바 */}
      <header className={`relative z-20 flex flex-col sm:flex-row gap-3 sm:gap-0 items-center justify-between px-4 sm:px-10 transition-all duration-300 border-b border-cyan-500/20 bg-slate-950/50 backdrop-blur-md ${step === "camera" ? "py-1.5" : "py-3"}`}>
        <div className="flex items-center gap-4">
          <div className={`w-3 transition-all duration-300 bg-cyan-400 shadow-[0_0_10px_#22d3ee] ${step === "camera" ? "h-6" : "h-8"}`}></div>
          <h1 className={`font-black tracking-tighter text-cyan-400 transition-all duration-300 ${step === "camera" ? "text-xl" : "text-2xl"}`}>
            AI CAREER NAVIGATOR <span className="text-slate-500 font-light ml-2">v2.0</span>
          </h1>
        </div>

        <div className={`flex items-center transition-all duration-300 ${step === "camera" ? "gap-4" : "gap-8"}`}>
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">STUDENT ID</p>
            {step === "intro" ? (
              <p className={`font-bold text-slate-400 transition-all duration-300 ${step === "camera" ? "text-base" : "text-xl"}`}>--- <span className="text-xs font-normal text-slate-600">등록 전</span></p>
            ) : (
              <p className={`font-bold transition-all duration-300 ${step === "camera" ? "text-base" : "text-xl"}`}>
                {studentInfo.name} <span className="text-xs font-normal text-purple-400">{studentInfo.grade}</span>
              </p>
            )}
          </div>
          <div className={`w-[1px] bg-slate-700 transition-all duration-300 ${step === "camera" ? "h-6" : "h-10"}`}></div>
          <div className="text-center">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">ANALYSIS STATUS</p>
            {step === "intro" && <p className={`font-bold text-slate-400 transition-all duration-300 ${step === "camera" ? "text-base" : "text-xl"}`}>READY</p>}
            {step === "questions" && <p className={`font-bold text-yellow-400 animate-pulse transition-all duration-300 ${step === "camera" ? "text-base" : "text-xl"}`}>TESTING</p>}
            {step === "camera" && <p className={`font-bold text-purple-400 animate-pulse transition-all duration-300 ${step === "camera" ? "text-base" : "text-xl"}`}>FITTING</p>}
            {step === "result" && <p className={`font-bold text-green-400 transition-all duration-300 ${step === "camera" ? "text-base" : "text-xl"}`}>COMPLETED</p>}
          </div>
        </div>
      </header>

      {/* 핵심 본문 */}
      <main className="flex-grow flex items-center justify-center p-3.5 z-10 min-h-0">
        <AnimatePresence mode="wait">
          {/* 1단계: 인트로 / 학생 정보 등록 화면 */}
          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col items-center"
            >
              {/* 백그라운드 워터마크 */}
              <div className="absolute top-0 right-0 p-3 select-none pointer-events-none z-0">
                <div className="text-[80px] font-black text-white/5 leading-none">EXPLORE</div>
              </div>

              {/* 상단 힙한 엠블럼 - 더 작게 */}
              <div className="w-14 h-14 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(34,211,238,0.2)] relative z-10">
                <Brain className="w-7 h-7 text-cyan-400 animate-pulse" />
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-center mb-2 tracking-tighter leading-snug relative z-10">
                미래를 탐험하는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.15)]">AI CAREER NAVIGATOR</span>
              </h2>
              <p className="text-sm md:text-base text-slate-400 text-center mb-6 font-medium leading-relaxed max-w-2xl relative z-10" style={{ letterSpacing: "-0.02em" }}>
                20개의 힙한 취향 질문으로 나에게 피팅되는 찰떡 직업을 탐색하고,<br className="hidden sm:inline" />
                미래의 내 모습이 담긴 <span className="text-cyan-400 font-bold">'AI 직업 포토카드'</span>를 소장해 보세요!
              </p>

              {/* 입력 폼 - 간격 좁힘 */}
              <form onSubmit={handleStartQuestions} className="w-full max-w-md flex flex-col gap-4 relative z-10">
                {/* 이름 입력 */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-base font-extrabold text-cyan-400 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    여러분의 이름을 가르쳐주세요
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="이름 입력 (예: 홍길동)"
                      value={studentInfo.name}
                      onChange={(e) => setStudentInfo({ ...studentInfo, name: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                        }
                      }}
                      className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-base text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.25)] transition-all font-bold"
                    />
                  </div>
                </div>

                {/* 학년 선택 */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-base font-extrabold text-purple-400 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    현재 학년이 어떻게 되나요?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setStudentInfo({ ...studentInfo, grade: "중학생" })}
                      className={`py-3 text-base font-black rounded-xl border transition-all cursor-pointer ${
                        studentInfo.grade === "중학생"
                          ? "bg-cyan-500/10 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                          : "bg-slate-900/50 border-white/10 text-slate-500 hover:border-cyan-500/30 hover:text-slate-300"
                      }`}
                    >
                      중학교
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudentInfo({ ...studentInfo, grade: "고등학생" })}
                      className={`py-3 text-base font-black rounded-xl border transition-all cursor-pointer ${
                        studentInfo.grade === "고등학생"
                          ? "bg-cyan-500/10 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                          : "bg-slate-900/50 border-white/10 text-slate-500 hover:border-cyan-500/30 hover:text-slate-300"
                      }`}
                    >
                      고등학교
                    </button>
                  </div>
                </div>

                {/* 사전 안내 문구 (팁 영역) */}
                <div className="bg-slate-950/80 border border-white/10 rounded-xl px-5 py-3 sm:py-3.5 mt-4 mb-2 text-center shadow-[0_0_12px_rgba(0,0,0,0.3)]">
                  <p className="text-sm sm:text-[15px] md:text-base text-slate-200 font-semibold leading-relaxed" style={{ wordBreak: "keep-all" }}>
                    💡 딱 맞는 답이 없더라도 나와 <span className="text-[#facc15] font-extrabold filter drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]">'가장 비슷한 보기'</span>를 골라주세요!
                  </p>
                </div>

                {/* 진입 버튼 */}
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`w-full mt-3 font-extrabold text-lg py-4 rounded-xl transition-all flex items-center justify-center gap-2 font-mono tracking-wider ${
                    isFormValid
                      ? "bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transform active:scale-[0.98] cursor-pointer"
                      : "bg-slate-800 text-slate-500 border border-slate-700/50 opacity-40 cursor-not-allowed pointer-events-none"
                  }`}
                >
                  EXPLORE START
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          )}

          {/* 2단계: 20문항 라이프스타일 질문 화면 */}
          {step === "questions" && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full max-w-5xl md:h-[calc(100vh-150px)] min-h-0 md:min-h-[500px] flex flex-col justify-between items-center gap-4"
            >
              {/* 상단 프로그레스 바 */}
              <div className="w-full bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col gap-2 shrink-0">
                <div className="flex justify-between items-center text-xs md:text-sm font-bold">
                  <span className="text-cyan-400">진로 적성 분석 탐험 진행률</span>
                  <span className="text-purple-400 font-mono">{currentQuestionIndex + 1} / {questions.length} ({progressPercent}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* 메인 질문 / 답변 가로 2단 분할 레이아웃 */}
              <div className="w-full flex flex-col md:flex-row gap-6 flex-grow py-4 min-h-0 items-stretch">
                {/* 좌측: 질문 카드 */}
                <div className="flex-1 bg-slate-950/60 border border-cyan-500/20 rounded-[1.5rem] p-6 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 p-4 select-none pointer-events-none">
                    <span className="text-[72px] font-black text-white/5 font-mono leading-none">
                      Q{String(currentQuestionIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="relative z-10 flex flex-col gap-4">
                    <span className="text-xs md:text-sm font-black text-cyan-400 uppercase tracking-widest font-mono">
                      QUESTION {currentQuestionIndex + 1}
                    </span>
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-white leading-snug" style={{ wordBreak: "keep-all" }}>
                      {shuffledQuestions[currentQuestionIndex].text}
                    </h3>
                  </div>
                </div>

                {/* 우측: 답변 옵션 리스트 */}
                <div className="flex-1 flex flex-col gap-3 justify-center">
                  {shuffledQuestions[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = answers[currentQuestionIndex] === option.type;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswerSelect(option.type)}
                        className={`w-full text-left p-4 rounded-xl border font-medium transition-all duration-200 transform hover:translate-x-1 active:scale-[0.99] cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                            : "bg-slate-900/60 border-white/10 text-slate-300 hover:border-cyan-500/40 hover:text-white"
                        }`}
                      >
                        <span className="leading-relaxed" style={{ wordBreak: "keep-all", fontSize: "1.25rem", fontWeight: 500 }}>{option.text}</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? "border-cyan-400 bg-cyan-400/20" : "border-slate-600"
                        }`}>
                          {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 하단 이전 버튼 */}
              <div className="w-full flex justify-start p-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentQuestionIndex === 0}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                    currentQuestionIndex === 0
                      ? "border-slate-800 text-slate-600 cursor-not-allowed opacity-50"
                      : "border-white/10 hover:border-cyan-400 text-slate-400 hover:text-cyan-300 cursor-pointer"
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  이전 질문으로
                </button>
              </div>
            </motion.div>
          )}

          {/* 3단계: 사진 촬영 / AI 합성 화면 */}
          {step === "camera" && selectedJob && (
            <motion.div
              key="camera"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full flex items-center justify-center"
            >
              <CameraModule
                job={selectedJob}
                studentName={studentInfo.name}
                onPhotoCapture={handlePhotoCapture}
              />
            </motion.div>
          )}

          {/* 4단계: 결과 화면 */}
          {step === "result" && selectedJob && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-7xl h-full flex flex-col justify-between items-center animate-fadeIn select-none min-h-0"
            >
              {/* 메인 3단 가로 레이아웃 고정 컨테이너 */}
              <div 
                className="result-page-container w-full md:h-[80%] h-auto border border-cyan-500/30 rounded-[1.5rem] p-3 md:p-4 shadow-[0_0_15px_rgba(34,211,238,0.06)] md:shadow-[0_0_35px_rgba(34,211,238,0.12)] relative md:overflow-hidden overflow-visible flex flex-col md:flex-row items-center md:items-stretch justify-start md:justify-between gap-6 md:gap-5 box-sizing-border-box"
                style={{
                  background: "#0a192f",
                  backgroundImage: `
                    radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
                    radial-gradient(circle at 80% 25%, rgba(0, 243, 255, 0.8) 1.5px, transparent 1.5px),
                    radial-gradient(circle at 85% 65%, rgba(255, 215, 0, 0.6) 1px, transparent 1px),
                    radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.7) 1.5px, transparent 1.5px),
                    linear-gradient(to bottom, #0a192f, #0d1e2d)
                  `,
                  backgroundSize: "100% 100%, 120px 120px, 200px 200px, 150px 150px, 100% 100%"
                }}
              >
                {/* 백그라운드 워터마크 */}
                <div className="absolute top-0 right-0 p-3 select-none pointer-events-none z-0">
                  <div className="text-[60px] font-black text-white/5 leading-none">REPORT</div>
                </div>

                {/* [1단] 좌측 패널 (너비 45%): 직관적 리포트 존 */}
                <div className="left-column w-full md:w-[45%] flex flex-col justify-start md:justify-between h-auto md:h-full gap-3 md:gap-2 relative z-10">
                  
                  {/* [최상단 패널] BEST MATCHED FUTURE JOB - 직업명과 상세 설명 문단 패널 */}
                  <div className="bg-slate-950/60 border border-cyan-500/30 rounded-xl p-4 shadow-[0_0_15px_rgba(34,211,238,0.08)] shrink-0 flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 border-b border-white/5 pb-1">
                      <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                      <span className="text-[11px] font-black text-cyan-400 uppercase tracking-widest font-mono">BEST MATCHED FUTURE JOB</span>
                    </div>
                    <div>
                      <h3 className="font-extrabold text-white tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem]" style={{ fontWeight: 800, textShadow: "0 0 16px rgba(0, 243, 255, 0.85), 0 0 32px rgba(0, 243, 255, 0.4)", lineHeight: "1.15", width: "100%", maxWidth: "none", wordBreak: "keep-all", overflowWrap: "break-word", whiteSpace: "normal" }}>
                        {selectedJob.title}
                      </h3>
                      <p className="text-slate-200 font-bold mt-1.5" style={{ fontSize: "1.25rem", lineHeight: "1.5", wordBreak: "keep-all" }}>
                        {selectedJob.description}
                      </p>
                    </div>
                  </div>

                  {/* [1] 나의 미래 핵심 역량 지표 (2x2 그리드 배열로 대폭 다이어트 및 스케치 최적화) */}
                  <div className="bg-slate-950/55 border border-cyan-500/20 rounded-xl p-3.5 flex flex-col w-full md:flex-1 min-h-0 justify-between shadow-inner relative overflow-visible">
                    {/* 타이틀 및 헤더 */}
                    <div className="flex justify-between items-center mb-1 border-b border-white/5 pb-1">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="w-4.5 h-4.5 text-cyan-400" />
                        <h4 className="text-sm font-black text-cyan-400 tracking-tight">🧭 나의 미래 핵심 역량 지표</h4>
                      </div>
                      <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold px-2 py-0.5 rounded">
                        역량 최적화 분석 완료
                      </span>
                    </div>

                    {/* 수치 분석 리포트 가로 게이지 바 (2x2 세로 전면 개편) */}
                    {(() => {
                      const analyticVal = Math.min(100, Math.max(15, Math.round((scores.ANALYTIC || 0) * 16.5)));
                      const diplomaticVal = Math.min(100, Math.max(15, Math.round((scores.DIPLOMATIC || 0) * 16.5)));
                      const administrativeVal = Math.min(100, Math.max(15, Math.round((scores.ADMINISTRATIVE || 0) * 16.5)));
                      const exploratoryVal = Math.min(100, Math.max(15, Math.round((scores.EXPLORATORY || 0) * 16.5)));

                      return (
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 py-1 flex-grow items-center">
                          {/* 분석지향 */}
                          <div className="flex flex-col gap-0.5">
                            <div className="flex justify-between items-center text-sm sm:text-xs md:text-sm">
                              <span className="font-extrabold text-slate-100 truncate" title="분석지향 (Analytical)">분석지향 (Analytical)</span>
                              <span className="font-black text-cyan-400 font-mono text-sm sm:text-[13px] md:text-sm">{analyticVal}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-cyan-500/10">
                              <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full" style={{ width: `${analyticVal}%` }} />
                            </div>
                          </div>
                          
                          {/* 공감소통 */}
                          <div className="flex flex-col gap-0.5">
                            <div className="flex justify-between items-center text-sm sm:text-xs md:text-sm">
                              <span className="font-extrabold text-slate-100 truncate" title="공감소통 (Diplomatic)">공감소통 (Diplomatic)</span>
                              <span className="font-black text-emerald-400 font-mono text-sm sm:text-[13px] md:text-sm">{diplomaticVal}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-emerald-500/10">
                              <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full" style={{ width: `${diplomaticVal}%` }} />
                            </div>
                          </div>

                          {/* 계획실행 */}
                          <div className="flex flex-col gap-0.5">
                            <div className="flex justify-between items-center text-sm sm:text-xs md:text-sm">
                              <span className="font-extrabold text-slate-100 truncate" title="계획실행 (Administrative)">계획실행 (Administrative)</span>
                              <span className="font-black text-amber-400 font-mono text-sm sm:text-[13px] md:text-sm">{administrativeVal}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-amber-500/10">
                              <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full" style={{ width: `${administrativeVal}%` }} />
                            </div>
                          </div>

                          {/* 융합탐구 */}
                          <div className="flex flex-col gap-0.5">
                            <div className="flex justify-between items-center text-sm sm:text-xs md:text-sm">
                              <span className="font-extrabold text-slate-100 truncate" title="융합탐구 (Exploratory)">융합탐구 (Exploratory)</span>
                              <span className="font-black text-purple-400 font-mono text-sm sm:text-[13px] md:text-sm">{exploratoryVal}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-purple-500/10">
                              <div className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full" style={{ width: `${exploratoryVal}%` }} />
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* [2] 나의 핵심 미래 성향 키워드 */}
                  <div className="bg-gradient-to-br from-slate-950/80 to-purple-950/20 border border-purple-500/20 rounded-xl p-3 shadow-[0_0_12px_rgba(168,85,247,0.06)] shrink-0 flex flex-col gap-1.5 w-full">
                    <h5 className="text-sm sm:text-xs md:text-sm font-bold text-purple-300 uppercase tracking-widest flex items-center gap-1">
                      <span>💡 나의 미래 성향 키워드</span>
                    </h5>
                    <div className="flex flex-wrap gap-2.5 justify-center py-0.5">
                      <span className="text-base sm:text-sm md:text-[15px] bg-purple-950/70 text-purple-300 px-5 py-2 sm:px-4.5 sm:py-1.5 rounded-xl border border-purple-500/35 font-black shadow-md transition-transform hover:scale-105">
                        # {scores.ANALYTIC > 4 ? "창의적인_아이디어형" : "스마트_분석가"}
                      </span>
                      <span className="text-base sm:text-sm md:text-[15px] bg-cyan-950/70 text-cyan-300 px-5 py-2 sm:px-4.5 sm:py-1.5 rounded-xl border border-cyan-500/35 font-black shadow-md transition-transform hover:scale-105">
                        # {scores.EXPLORATORY > 4 ? "익스트림_도전자" : "평화적_조율가"}
                      </span>
                      <span className="text-base sm:text-sm md:text-[15px] bg-amber-950/70 text-amber-300 px-5 py-2 sm:px-4.5 sm:py-1.5 rounded-xl border border-amber-500/35 font-black shadow-md transition-transform hover:scale-105">
                        # {studentInfo.grade === "중학생" ? "무한한_잠재력" : "준비된_글로벌인재"}
                      </span>
                    </div>
                  </div>

                </div>

                {/* [2단] 중앙 패널 (너비 40%): 대형 포토카드 프리뷰 존 (QR/텍스트 제거) */}
                <div className="center-column w-full md:w-[40%] flex flex-col justify-center items-center h-auto md:h-full gap-4 relative z-10">
                  <div className="w-full flex flex-row gap-3 md:gap-5 justify-center items-center shrink-0">
                    
                    {/* [앞면 카드] 대형 포토카드 뷰어 */}
                    {(() => {
                      const themeId = getThemeIdByJobId(selectedJob.id);
                      const resolvedBgValue = getThemeBgValue(themeId);

                      return (
                        <div className="flex flex-col items-center w-1/2 max-w-[155px] md:max-w-[285px] lg:max-w-[290px] shrink-0">
                          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-purple-500/30 rounded-2xl p-1 shadow-[0_0_25px_rgba(168,85,247,0.18)] relative group w-full aspect-[9/16] overflow-hidden flex flex-col justify-between">
                            {/* 상단 라이브 태그 */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-cyan-500 text-slate-950 text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-20 shadow-[0_0_8px_rgba(34,211,238,0.3)] flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping"></span>
                              <span>PORTRAIT</span>
                            </div>

                            {/* ID 기반 커스텀 스타일 우선순위 규칙 (!important 고정) */}
                            <style dangerouslySetInnerHTML={{ __html: `
                              #photocard-canvas {
                                position: relative !important;
                                width: 100% !important;
                                aspect-ratio: 9/16 !important;
                                overflow: hidden !important;
                                border-radius: 12px !important;
                                background: none !important;
                                display: flex !important;
                                flex-direction: column !important;
                                padding: 10px !important;
                                align-items: center !important;
                              }
                              #photocard-canvas .photocard-bg {
                                background-image: ${resolvedBgValue} !important;
                                background-size: cover !important;
                                background-position: center !important;
                                background-repeat: no-repeat !important;
                                position: relative !important;
                                width: 100% !important;
                                height: 100% !important;
                              }
                              #photocard-canvas .theme-background-layer {
                                position: absolute !important;
                                top: 0 !important;
                                left: 0 !important;
                                width: 100% !important;
                                height: 100% !important;
                                background: #0a192f !important;
                                background-image: 
                                  radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
                                  radial-gradient(circle at 80% 25%, rgba(0, 243, 255, 0.8) 1.5px, transparent 1.5px),
                                  radial-gradient(circle at 85% 65%, rgba(255, 215, 0, 0.6) 1px, transparent 1px),
                                  radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.7) 1.5px, transparent 1.5px),
                                  linear-gradient(to bottom, #0a192f, #0d1e2d) !important;
                                background-size: 100% 100%, 120px 120px, 200px 200px, 150px 150px, 100% 100% !important;
                                z-index: 1 !important;
                              }
                              #photocard-canvas .theme-background-layer::after {
                                content: "" !important;
                                position: absolute !important;
                                top: 0 !important;
                                left: 0 !important;
                                width: 100% !important;
                                height: 100% !important;
                                background-image: 
                                  radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
                                  radial-gradient(circle at 80% 25%, rgba(0, 243, 255, 0.8) 1.5px, transparent 1.5px),
                                  radial-gradient(circle at 85% 65%, rgba(255, 215, 0, 0.6) 1px, transparent 1px),
                                  radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.7) 1.5px, transparent 1.5px) !important;
                                background-size: 100% 100%, 120px 120px, 200px 200px, 150px 150px !important;
                                background-repeat: repeat !important;
                                z-index: 2 !important;
                                pointer-events: none !important;
                              }
                              #photocard-canvas .student-face-portrait {
                                position: absolute !important;
                                top: 5.5% !important;
                                left: 8.5% !important;
                                width: 83% !important;
                                height: 50.5% !important;
                                border-radius: 10px !important;
                                object-fit: cover !important;
                                border: none !important;
                                box-shadow: none !important;
                                overflow: hidden !important;
                                z-index: 10 !important;
                              }
                              #photocard-canvas .student-face-portrait img {
                                width: 100% !important;
                                height: 100% !important;
                                object-fit: cover !important;
                                display: block !important;
                              }
                              #photocard-canvas, #photocard-canvas * {
                                font-family: "Georgia", "Palatino", "Times New Roman", -apple-system, BlinkMacSystemFont, "Malgun Gothic Semilight", sans-serif !important;
                                letter-spacing: -0.02em !important;
                              }
                              #photocard-canvas .text-container {
                                position: absolute !important;
                                bottom: 0 !important;
                                left: 0 !important;
                                width: 100% !important;
                                height: 40% !important;
                                display: flex !important;
                                flex-direction: column !important;
                                align-items: center !important;
                                justify-content: center !important;
                                z-index: 999 !important;
                                box-sizing: border-box !important;
                                gap: 5px !important;
                                padding: 8px 12px 14px 12px !important;
                                border: none !important;
                                box-shadow: none !important;
                                background: linear-gradient(to top, rgba(10, 25, 47, 0.98) 0%, rgba(10, 25, 47, 0.65) 45%, rgba(10, 25, 47, 0) 100%) !important;
                              }
                              #photocard-canvas .job-title-box {
                                all: unset !important;
                                position: relative !important;
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                box-sizing: border-box !important;
                                background: transparent !important;
                                border: none !important;
                                box-shadow: none !important;
                                z-index: 999 !important;
                              }
                              #photocard-canvas .job-title-text {
                                font-size: 1.85rem !important;
                                font-weight: 900 !important;
                                letter-spacing: -0.03em !important;
                                color: #ffffff !important;
                                text-align: center !important;
                                text-shadow: 0 0 8px #00f3ff, 0 0 16px #00f3ff, 0 0 24px rgba(0, 243, 255, 0.6) !important;
                                word-break: keep-all !important;
                                overflow-wrap: break-word !important;
                                line-height: 1.2 !important;
                              }
                              #photocard-canvas .user-name-box {
                                all: unset !important;
                                position: relative !important;
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                box-sizing: border-box !important;
                                background: transparent !important;
                                border: none !important;
                                box-shadow: none !important;
                                z-index: 999 !important;
                                margin-top: 1px !important;
                                margin-bottom: 1px !important;
                              }
                              #photocard-canvas .user-name-text {
                                font-size: 1.35rem !important;
                                font-weight: 700 !important;
                                margin: 2px 0 !important;
                                color: #ffffff !important;
                                text-align: center !important;
                                text-shadow: none !important;
                                line-height: 1.2 !important;
                              }
                              #photocard-canvas .photocard-hashtags {
                                all: unset !important;
                                position: relative !important;
                                display: flex !important;
                                justify-content: center !important;
                                align-items: center !important;
                                gap: 6px !important;
                                white-space: nowrap !important;
                                letter-spacing: 0.5px !important;
                                background: transparent !important;
                                border: none !important;
                                box-shadow: none !important;
                                z-index: 999 !important;
                              }
                              #photocard-canvas .photocard-hashtags span {
                                font-size: 0.95rem !important;
                                font-weight: 700 !important;
                                color: #cbd5e1 !important;
                                text-shadow: none !important;
                              }
                              @media (max-width: 768px) {
                                #photocard-canvas .job-title-text {
                                  font-size: 0.95rem !important;
                                }
                                #photocard-canvas .user-name-text {
                                  font-size: 0.75rem !important;
                                }
                                #photocard-canvas .photocard-hashtags span {
                                  font-size: 0.55rem !important;
                                }
                                #photocard-canvas .text-container {
                                  padding: 4px 6px 8px 6px !important;
                                  gap: 2px !important;
                                }
                              }
                            ` }} />

                            {/* 포토카드 배경 레이어 (#photocard-canvas) */}
                            <div id="photocard-canvas">
                              {/* 강사님 업로드 배경 레이어 최우선 적용 */}
                              <div className="theme-background-layer photocard-bg" />

                              {/* [상단] 액자 프레임 형태의 인물 사진 영역 (.student-face-portrait) */}
                              <div className="student-face-portrait">
                                <img
                                  src={rawFacePhoto || `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${encodeURIComponent(studentInfo.name || "미래인")}&backgroundColor=0f172a&eyes=happy&mouth=smile`}
                                  alt="Student Face Portrait"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover rounded-2xl"
                                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "1rem" }}
                                />
                              </div>

                              {/* [하단 영역 글래스모피즘 텍스트 컨테이너] */}
                              <div className="text-container">
                                {/* [박스 1] 직업명 전용 패널 (.job-title-box) */}
                                <div className="job-title-box">
                                  <div className="job-title-text">
                                    {selectedJob.title}
                                  </div>
                                </div>

                                {/* [박스 2] 이름 전용 패널 (.user-name-box) */}
                                <div className="user-name-box">
                                  <div className="user-name-text">
                                    {(studentInfo.name || "테스트").trim()}
                                  </div>
                                </div>

                                {/* [하단] 해시태그 키워드 바닥글 (.photocard-hashtags) */}
                                <div className="photocard-hashtags">
                                  {selectedJob.tags.slice(0, 2).map((tag, idx) => (
                                    <span key={idx}>{tag.startsWith('#') ? tag : `#${tag}`}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* 직접 이미지 다운로드 버튼 */}
                          <button
                            onClick={handleDownloadCard}
                            className="w-full py-3 md:py-2 px-4 md:px-3 text-white font-extrabold text-sm md:text-xs rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-2 flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
                            style={{
                              background: "linear-gradient(135deg, #00f2fe, #4facfe)",
                              border: "none",
                              boxShadow: "0 4px 12px rgba(0, 242, 254, 0.3)",
                            }}
                          >
                            <Download className="w-3.5 h-3.5" />
                            앞면 저장하기
                          </button>
                        </div>
                      );
                    })()}

                    {/* [뒷면 카드] QR코드를 격리하고 엠블럼으로 채운 깔끔한 디자인 */}
                    {(() => {
                      const themeId = getThemeIdByJobId(selectedJob.id);
                      const resolvedBgValue = getThemeBgValue(themeId);

                      return (
                        <div className="flex flex-col items-center w-1/2 max-w-[155px] md:max-w-[285px] lg:max-w-[290px] shrink-0">
                          <div 
                            className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-purple-500/30 rounded-2xl p-1 shadow-[0_0_25px_rgba(168,85,247,0.18)] relative group w-full aspect-[9/16] overflow-hidden flex flex-col justify-between shrink-0"
                          >
                            {/* 상단 라이브 태그 */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-cyan-500 text-slate-950 text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-20 shadow-[0_0_8px_rgba(34,211,238,0.3)] flex items-center gap-1">
                              <span>REPORT CARD</span>
                            </div>

                            {/* ID 기반 커스텀 스타일 우선순위 규칙 (!important 고정) */}
                            <style dangerouslySetInnerHTML={{ __html: `
                              #photocard-canvas-back {
                                position: relative !important;
                                width: 100% !important;
                                aspect-ratio: 9/16 !important;
                                overflow: hidden !important;
                                border-radius: 12px !important;
                                background: none !important;
                                display: flex !important;
                                flex-direction: column !important;
                                padding: 16px 12px 12px 12px !important;
                                align-items: center !important;
                                justify-content: flex-start !important;
                                box-sizing: border-box !important;
                              }
                              #photocard-canvas-back .photocard-bg {
                                background-image: ${resolvedBgValue} !important;
                                background-size: cover !important;
                                background-position: center !important;
                                background-repeat: no-repeat !important;
                                position: relative !important;
                                width: 100% !important;
                                height: 100% !important;
                              }
                              #photocard-canvas-back .theme-background-layer {
                                position: absolute !important;
                                top: 0 !important;
                                left: 0 !important;
                                width: 100% !important;
                                height: 100% !important;
                                background: #0a192f !important;
                                background-image: 
                                  radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
                                  radial-gradient(circle at 80% 25%, rgba(0, 243, 255, 0.8) 1.5px, transparent 1.5px),
                                  radial-gradient(circle at 85% 65%, rgba(255, 215, 0, 0.6) 1px, transparent 1px),
                                  radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.7) 1.5px, transparent 1.5px),
                                  linear-gradient(to bottom, #0d0a1a, #1b0a2e) !important;
                                background-size: 100% 100%, 120px 120px, 200px 200px, 150px 150px, 100% 100% !important;
                                z-index: 1 !important;
                              }
                              #photocard-canvas-back .card-logo {
                                font-size: 0.85rem !important;
                                font-weight: 950 !important;
                                color: #00f3ff !important;
                                letter-spacing: 0.15em !important;
                                text-transform: uppercase !important;
                                z-index: 10 !important;
                                margin-bottom: 2px !important;
                                text-shadow: 0 0 4px rgba(0, 243, 255, 0.4) !important;
                              }
                              #photocard-canvas-back .card-title {
                                font-size: 1.45rem !important;
                                font-weight: 900 !important;
                                color: #ffffff !important;
                                text-align: center !important;
                                z-index: 10 !important;
                                text-shadow: 0 0 8px #00f3ff, 0 0 15px rgba(0, 243, 255, 0.6) !important;
                                line-height: 1.25 !important;
                                word-break: keep-all !important;
                                overflow-wrap: break-word !important;
                                white-space: normal !important;
                                margin-top: 2px !important;
                                margin-bottom: 4px !important;
                              }
                              #photocard-canvas-back .card-subtitle {
                                font-size: 1.15rem !important;
                                font-weight: 700 !important;
                                color: #e0e7ff !important;
                                z-index: 10 !important;
                                margin-top: 3px !important;
                              }
                              #photocard-canvas-back .card-divider {
                                width: 45% !important;
                                height: 1px !important;
                                background: linear-gradient(to right, transparent, #a855f7, transparent) !important;
                                margin: 6px 0 !important;
                                z-index: 10 !important;
                              }
                              #photocard-canvas-back .card-message-box {
                                width: 100% !important;
                                padding: 12px 20px !important;
                                background: rgba(15, 23, 42, 0.75) !important;
                                border: 1px solid rgba(168, 85, 247, 0.25) !important;
                                border-radius: 8px !important;
                                z-index: 10 !important;
                                font-size: 1.05rem !important;
                                line-height: 1.6 !important;
                                color: #ffffff !important;
                                text-align: center !important;
                                word-break: keep-all !important;
                                overflow-wrap: break-word !important;
                                box-sizing: border-box !important;
                                font-weight: 600 !important;
                                margin-top: 20px !important;
                                margin-bottom: 4px !important;
                              }
                              #photocard-canvas-back .card-description-box {
                                display: none !important;
                              }
                              @media (max-width: 768px) {
                                #photocard-canvas-back {
                                  padding: 24px 16px 16px 16px !important;
                                  justify-content: space-between !important;
                                  gap: 20px !important;
                                }
                                #photocard-canvas-back .card-title {
                                  font-size: 1.35rem !important;
                                  margin-top: 2px !important;
                                  margin-bottom: 2px !important;
                                }
                                #photocard-canvas-back .card-subtitle {
                                  font-size: 1.05rem !important;
                                }
                                #photocard-canvas-back .card-divider {
                                  margin: 4px 0 !important;
                                }
                                #photocard-canvas-back .card-message-box {
                                  font-size: 1.15rem !important;
                                  line-height: 1.5 !important;
                                  padding: 10px 16px !important;
                                  margin-top: 12px !important;
                                  margin-bottom: 2px !important;
                                }
                                #photocard-canvas-back .card-description-box {
                                  display: block !important;
                                  font-size: 1.05rem !important;
                                  line-height: 1.6 !important;
                                  color: #cbd5e1 !important;
                                  text-align: center !important;
                                  background: rgba(255, 255, 255, 0.03) !important;
                                  border: 1px solid rgba(0, 243, 255, 0.15) !important;
                                  border-radius: 12px !important;
                                  padding: 20px 16px !important;
                                  margin-top: 10px !important;
                                  margin-bottom: 10px !important;
                                  word-break: keep-all !important;
                                  overflow-wrap: break-word !important;
                                  z-index: 10 !important;
                                  box-sizing: border-box !important;
                                  text-shadow: none !important;
                                }
                              }
                              #photocard-canvas-back .card-qr-container {
                                width: 44px !important;
                                height: 44px !important;
                                background: transparent !important;
                                padding: 0px !important;
                                border-radius: 999px !important;
                                z-index: 10 !important;
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                box-shadow: none !important;
                              }
                              #photocard-canvas-back .card-footer-text {
                                font-size: 0.65rem !important;
                                color: #cbd5e1 !important;
                                z-index: 10 !important;
                                margin-top: 4px !important;
                                font-weight: 700 !important;
                              }
                              @media (max-width: 768px) {
                                #photocard-canvas-back {
                                  padding: 12px 8px 8px 8px !important;
                                  justify-content: space-between !important;
                                  gap: 6px !important;
                                }
                                #photocard-canvas-back .card-logo {
                                  font-size: 0.45rem !important;
                                  margin-bottom: 0px !important;
                                }
                                #photocard-canvas-back .card-title {
                                  font-size: 0.85rem !important;
                                  margin-top: 1px !important;
                                  margin-bottom: 1px !important;
                                }
                                #photocard-canvas-back .card-subtitle {
                                  font-size: 0.65rem !important;
                                }
                                #photocard-canvas-back .card-divider {
                                  margin: 2px 0 !important;
                                }
                                #photocard-canvas-back .card-message-box {
                                  font-size: 0.55rem !important;
                                  line-height: 1.4 !important;
                                  padding: 4px 8px !important;
                                  margin-top: 4px !important;
                                  margin-bottom: 1px !important;
                                }
                                #photocard-canvas-back .card-description-box {
                                  display: none !important;
                                }
                                #photocard-canvas-back .card-qr-container {
                                  width: 20px !important;
                                  height: 20px !important;
                                }
                                #photocard-canvas-back .card-qr-container div {
                                  width: 18px !important;
                                  height: 18px !important;
                                }
                                #photocard-canvas-back .card-qr-container svg {
                                  width: 10px !important;
                                  height: 10px !important;
                                }
                                #photocard-canvas-back .card-footer-text {
                                  font-size: 0.35rem !important;
                                  margin-top: 1px !important;
                                }
                              }
                            ` }} />

                            {/* 포토카드 배경 레이어 (#photocard-canvas-back) */}
                            <div 
                              id="photocard-canvas-back"
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "30px 20px",
                                boxSizing: "border-box",
                                height: "100%",
                                width: "100%",
                                aspectRatio: "9/16",
                                overflow: "hidden",
                                borderRadius: "12px",
                                position: "relative",
                                background: "none"
                              }}
                            >
                              {/* 강사님 업로드 배경 레이어 최우선 적용 */}
                              <div className="theme-background-layer photocard-bg" />

                              {/* 1구역 & 2구역: 상단 로고 및 빛나는 시안 블루 네온 직업명 타이틀 (겹침 방지 그룹화) */}
                              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", justifyContent: "flex-start", zIndex: 10 }}>
                                <div className="card-logo">Youth Future Lab</div>
                                <div className="card-title">{selectedJob.title}</div>
                                <div className="card-subtitle">{studentInfo.name || "미래인"}</div>
                                <div className="card-divider" />
                              </div>

                              {/* 3구역: 중앙 본문 설명 문구 */}
                              <div className="card-message-box z-10">
                                "{jobMessages[selectedJob.id] || "미래 Society를 설계하고 변화를 이끌어갈 멋진 활약을 응원합니다."}"
                              </div>

                              {/* 3.5구역: 모바일 전용 직업 상세 설명 문단 (PC에서는 d-none 처리됨) */}
                              <div className="card-description-box z-10">
                                {selectedJob.description}
                              </div>

                              {/* 4구역: 하단 해시태그 칩 세트, QR 아이콘 및 CERTIFIED 로고 문구 */}
                              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", justifyContent: "flex-end", gap: "10px", zIndex: 10 }}>
                                {/* 해시태그 칩 세트 */}
                                <div style={{ display: "flex", gap: "6px", justifyContent: "center", flexWrap: "wrap", zIndex: 10 }}>
                                  {selectedJob.tags.slice(0, 3).map((tag, idx) => (
                                    <span 
                                      key={idx} 
                                      style={{
                                        fontSize: "0.72rem",
                                        fontWeight: 800,
                                        background: "rgba(24, 18, 43, 0.7)",
                                        border: "1px solid rgba(168, 85, 247, 0.35)",
                                        color: "#d8b4fe",
                                        borderRadius: "6px",
                                        padding: "4px 10px",
                                        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.2)"
                                      }}
                                    >
                                      {tag.startsWith('#') ? tag : `#${tag}`}
                                    </span>
                                  ))}
                                </div>

                                <div className="card-qr-container">
                                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(168, 85, 247, 0.15)", border: "1px solid rgba(168, 85, 247, 0.4)", borderRadius: "50%", width: "40px", height: "40px" }}>
                                    <Sparkles style={{ width: "20px", height: "20px", color: "#c084fc" }} />
                                  </div>
                                </div>
                                <div className="card-footer-text">YOUTH FUTURE LAB CERTIFIED</div>
                              </div>
                            </div>
                          </div>

                          {/* 직접 이미지 다운로드 버튼 */}
                          <button
                            onClick={handleDownloadCardBack}
                            className="w-full py-3 md:py-1.5 px-4 md:px-3 text-white font-extrabold text-sm md:text-xs rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-2 flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
                            style={{
                              background: "linear-gradient(135deg, #a855f7, #ec4899)",
                              border: "none",
                              boxShadow: "0 4px 12px rgba(168, 85, 247, 0.3)",
                            }}
                          >
                            <Download className="w-3.5 h-3.5" />
                            뒷면 저장하기
                          </button>
                        </div>
                      );
                    })()}

                  </div>
                </div>

                {/* [3단] 우측 영역 (너비 15%): 강사님 스케치 구조 세로 정렬 전면 개편 */}
                <div className="right-column w-full md:w-[15%] flex flex-col justify-center items-center h-auto md:h-full border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-4 relative z-10 select-none">
                  <div className="flex flex-col md:flex-col sm:flex-row items-center gap-4 md:gap-4 sm:gap-6 text-center sm:text-left md:text-center w-full max-w-xl md:max-w-none bg-slate-900/40 md:bg-transparent p-4 sm:p-5 md:p-0 rounded-2xl border border-white/5 md:border-none">
                    
                    {/* 1. 최상단 네온 프레임 정사각형 박스 (큼직한 QR) */}
                    <div className="w-[165px] h-[165px] aspect-square bg-white p-3 rounded-2xl border-2 border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.45)] flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.75)] hover:scale-[1.03] shrink-0">
                      <QRCodeModule
                        studentName={studentInfo.name}
                        grade={studentInfo.grade}
                        scores={scores}
                        job={selectedJob}
                        cardId={cardId}
                        minimal={true}
                      />
                    </div>

                    {/* 2. 텍스트 정보 구역 */}
                    <div className="flex flex-col items-center sm:items-start md:items-center gap-2">
                      {/* 2. 중앙 텍스트 */}
                      <h5 className="font-extrabold text-cyan-300 uppercase tracking-wider font-sans mt-1.5 leading-none text-2xl sm:text-xl md:text-[1.6rem]" style={{ fontWeight: 700, textShadow: "0 0 10px rgba(34,211,238,0.5)" }}>
                        내 폰에 저장
                      </h5>

                      {/* 3. 하단 멘트 */}
                      <p className="text-sm sm:text-xs font-black text-slate-300 leading-normal max-w-[200px] md:max-w-[150px] text-center sm:text-left md:text-center" style={{ wordBreak: "keep-all" }}>
                        스마트폰 카메라로 스캔하면 고화질 카드가 즉시 열립니다!
                      </p>
                    </div>

                  </div>
                </div>

              </div>

              {/* 초기화 / 새로운 학생 시작하기 버튼 - 무지개 빛 그라데이션 트랜지션 및 오클릭 방지 안전 여백 */}
              <button
                onClick={handleReset}
                className="w-full max-w-xl py-2.5 bg-gradient-to-r from-purple-600 via-cyan-600 to-purple-600 bg-[length:200%_auto] hover:bg-[100%_center] rounded-xl text-sm md:text-base font-black tracking-wider uppercase shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] transition-all flex items-center justify-center gap-2 group cursor-pointer mt-6 mb-10 border-2 border-purple-500/50"
              >
                <RotateCcw className="w-4.5 h-4.5 group-hover:rotate-180 transition-transform duration-500" />
                새로운 진로 탐험하기 (초기화)
              </button>

              {/* 발달심리학 기반 유의 문구 */}
              <p className="mt-1 text-center text-[10px] text-slate-500 max-w-xl leading-relaxed font-medium px-4 pb-16">
                💡 본 진단은 일상 취향 기반의 간이 AI 분석입니다. 청소년기의 가능성은 무한하므로 본 결과를 참고용으로 활용하여 주체적인 미래 자아를 탐색해 보세요.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 푸터 */}
      <footer className="px-10 py-4 border-t border-slate-950 text-center text-xs text-slate-600 font-mono flex flex-col sm:flex-row justify-between items-center gap-2 z-20 bg-slate-950/40 relative">
        <span>SYSTEM VERSION: 2.1.0-ALIGNED</span>
        <span className="mx-auto sm:mx-0">COPYRIGHT © YOUTH FUTURE LAB. ALL RIGHTS RESERVED.</span>
        
        {/* 숨겨진 관리자(Admin) 진입 버튼 */}
        <button
          onClick={() => {
            setAdminPasswordInput("");
            setAdminErrorMessage("");
            setIsAdminAuthModalOpen(true);
          }}
          className="opacity-75 hover:opacity-100 transition-all p-1.5 text-slate-400 hover:text-cyan-400 cursor-pointer absolute right-4 bottom-3 sm:static hover:scale-110 active:scale-95 duration-200 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
          title="관리자 설정"
          id="admin-settings-trigger"
        >
          <Settings className="w-6 h-6" />
        </button>
      </footer>

      {/* ==================== 🔒 관리자 비밀번호 입력 모달 ==================== */}
      <AnimatePresence>
        {isAdminAuthModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdminAuthModalOpen(false)}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl relative z-10 font-sans text-slate-200"
            >
              <button
                onClick={() => setIsAdminAuthModalOpen(false)}
                className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-cyan-950/50 border border-cyan-500/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Settings className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-100">관리자 모드 로그인</h3>
                <p className="text-xs text-slate-400 mt-1">시스템 관리를 위해 비밀번호를 입력해주세요.</p>
              </div>
              
              <form onSubmit={handleVerifyPassword} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="비밀번호 입력"
                    value={adminPasswordInput}
                    onChange={(e) => setAdminPasswordInput(e.target.value)}
                    autoFocus
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors text-center"
                  />
                  {adminErrorMessage && (
                    <p className="text-xs text-red-400 mt-1.5 text-center font-medium">⚠️ {adminErrorMessage}</p>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(34,211,238,0.15)] text-sm cursor-pointer"
                >
                  확인
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== 📊 관리자 대시보드 모달 ==================== */}
      <AnimatePresence>
        {isAdminDashboardOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdminDashboardOpen(false)}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 max-w-2xl w-full shadow-2xl relative z-10 font-sans text-slate-200"
            >
              <button
                onClick={() => setIsAdminDashboardOpen(false)}
                className="absolute top-5 right-5 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
                <div className="p-2 bg-purple-950/50 border border-purple-500/30 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-black text-slate-100">AI 진로 컨설팅 관리 대시보드</h3>
                  <p className="text-xs text-slate-400">오프라인 현장 수집 참여자 데이터 관리 및 조회</p>
                </div>
              </div>

              {/* 통계 카드 */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-500 font-medium">총 참여 학생</p>
                  <p className="text-xl md:text-2xl font-black text-cyan-400 mt-1 font-mono">{adminStats.total}<span className="text-xs text-slate-400 font-normal ml-0.5">명</span></p>
                </div>
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-500 font-medium">중학생 비율</p>
                  <p className="text-xl md:text-2xl font-black text-purple-400 mt-1 font-mono">
                    {adminStats.total > 0 ? Math.round((adminStats.middleSchool / adminStats.total) * 100) : 0}
                    <span className="text-sm font-normal text-slate-400 ml-0.5">%</span>
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">({adminStats.middleSchool}명)</p>
                </div>
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-500 font-medium">고등학생 비율</p>
                  <p className="text-xl md:text-2xl font-black text-pink-400 mt-1 font-mono">
                    {adminStats.total > 0 ? Math.round((adminStats.highSchool / adminStats.total) * 100) : 0}
                    <span className="text-sm font-normal text-slate-400 ml-0.5">%</span>
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">({adminStats.highSchool}명)</p>
                </div>
              </div>

              {/* 최근 참여 현황 리스트 */}
              <div className="mb-6 text-left">
                <h4 className="text-sm font-bold text-slate-300 mb-2.5 flex items-center gap-1.5">
                  <span>📋 최근 참여자 리스트 (최대 5명)</span>
                </h4>
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-bold">
                          <th className="py-2.5 px-3 text-center w-12">번호</th>
                          <th className="py-2.5 px-3">이름</th>
                          <th className="py-2.5 px-3">학년</th>
                          <th className="py-2.5 px-4">추천 직업명</th>
                          <th className="py-2.5 px-3 text-center">시간</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50 text-slate-300 font-medium">
                        {adminStats.recentStudents.length > 0 ? (
                          adminStats.recentStudents.map((item: any, i: number) => (
                            <tr key={item.id} className="hover:bg-slate-900/30">
                              <td className="py-2 px-3 text-center text-slate-500 font-mono">{adminStats.total - i}</td>
                              <td className="py-2 px-3 font-bold text-slate-100">{item.name}</td>
                              <td className="py-2 px-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  item.grade === "중학교" ? "bg-purple-950/40 text-purple-300 border border-purple-800/30" : "bg-pink-950/40 text-pink-300 border border-pink-800/30"
                                }`}>
                                  {item.grade}
                                </span>
                              </td>
                              <td className="py-2 px-4 text-cyan-400">{item.jobTitle}</td>
                              <td className="py-2 px-3 text-center text-slate-500 font-mono text-[10px]">{item.timestamp.split(" ")[1] || item.timestamp}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={5} className="py-8 px-3 text-center text-slate-500">
                              아직 참여 완료된 데이터가 존재하지 않습니다.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* 기능 액션 버튼 */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-800/60 justify-between items-center">
                <button
                  onClick={handleDeleteAllData}
                  className="w-full sm:w-auto px-4 py-2.5 bg-red-950/40 border border-red-500/20 hover:bg-red-900/40 hover:border-red-500/40 text-red-400 hover:text-red-300 font-bold rounded-xl transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer order-2 sm:order-1"
                >
                  <Trash2 className="w-4 h-4" />
                  전체 데이터 삭제
                </button>
                <button
                  onClick={handleDownloadCSV}
                  className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer order-1 sm:order-2"
                >
                  <Download className="w-4 h-4" />
                  엑셀(CSV) 일괄 다운로드
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
