import React, { useRef, useState, useEffect } from "react";
import { Camera, RefreshCw, Zap, Sparkles } from "lucide-react";
import { FutureJob } from "../types";
import { getThemeIdByJobId, themes } from "../data/themes";

interface CameraModuleProps {
  job: FutureJob;
  onPhotoCapture: (base64Photo: string, rawFacePhoto?: string) => void;
  studentName: string;
}

export default function CameraModule({ job, onPhotoCapture, studentName }: CameraModuleProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSavingBuffer, setIsSavingBuffer] = useState(false);
  const [isVirtualMode, setIsVirtualMode] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");

  // 시뮬레이션용 아바타 생성 (웹캠 거부 또는 기기 부재 시 폴백)
  const virtualAvatarUrl = `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${encodeURIComponent(studentName)}&backgroundColor=0f172a&eyes=happy&mouth=smile`;

  useEffect(() => {
    // 마운트 시 카메라 연결 시도
    startCamera(facingMode);
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async (mode: "user" | "environment" = facingMode) => {
    setIsVirtualMode(false);
    setCapturedImage(null);
    
    // 기존 스트림 정리
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: mode },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsCameraActive(true);
    } catch (err) {
      console.warn("Camera access denied or unavailable. Fallback to AI Hologram Simulation Mode.", err);
      setIsVirtualMode(true);
      setIsCameraActive(true);
    }
  };

  const toggleCamera = () => {
    const nextMode = facingMode === "user" ? "environment" : "user";
    setFacingMode(nextMode);
    startCamera(nextMode);
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (countdown !== null) return;
    
    let count = 3;
    setCountdown(count);

    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        setCountdown(count);
      } else {
        clearInterval(interval);
        setCountdown(null);
        executeCapture();
      }
    }, 1000);
  };

  const executeCapture = () => {
    setIsAnalyzing(true);
    setIsSavingBuffer(true);

    setTimeout(() => {
      // 1.5초가 지난 시점: 학생이 부동 자세를 안전히 유지한 후 실제 캡처 수행!
      setIsSavingBuffer(false);

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // 9:16 비율의 고화질 해상도 지정
      canvas.width = 450;
      canvas.height = 800;

      const themeId = getThemeIdByJobId(job.id);
      const theme = themes[themeId];

      // 1. Raw face URL 추출 (PC 프리뷰 웹 컴포넌트용 300x300 원본 크롭 사진)
      let rawFaceUrl = "";
      if (!isVirtualMode && videoRef.current) {
        const faceCanvas = document.createElement("canvas");
        faceCanvas.width = 300;
        faceCanvas.height = 300;
        const fCtx = faceCanvas.getContext("2d");
        if (fCtx) {
          const video = videoRef.current;
          const sSize = Math.min(video.videoWidth, video.videoHeight);
          const sx = (video.videoWidth - sSize) / 2;
          const sy = (video.videoHeight - sSize) / 2;
          fCtx.save();
          fCtx.translate(300, 0);
          fCtx.scale(-1, 1);
          fCtx.drawImage(video, sx, sy, sSize, sSize, 0, 0, 300, 300);
          fCtx.restore();
          rawFaceUrl = faceCanvas.toDataURL("image/png");
        }
      } else {
        // 가상 모드 시 주입된 Dicebear 아바타 또는 기본 아이콘
        rawFaceUrl = virtualAvatarUrl;
      }

      // 2. 테마 배경 비동기 로드 및 드로잉
      const themeImg = new Image();
      themeImg.src = `/themes/theme${themeId}.png`;

      const renderAllLayers = (useBgImage: boolean) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 2-1. 배경 그리기
        if (useBgImage) {
          ctx.drawImage(themeImg, 0, 0, canvas.width, canvas.height);
        } else {
          theme.drawBackground(ctx, canvas.width, canvas.height);
        }

        // 2-2. 학생 실제 얼굴 원형 클리핑 오버레이 (정중앙 X: 225, Y: 320, R: 140)
        const faceX = canvas.width / 2;
        const faceY = 320;
        const faceRadius = 140;

        ctx.save();
        ctx.beginPath();
        ctx.arc(faceX, faceY, faceRadius, 0, Math.PI * 2);
        ctx.clip();

        if (!isVirtualMode && videoRef.current) {
          const video = videoRef.current;
          const sSize = Math.min(video.videoWidth, video.videoHeight);
          const sx = (video.videoWidth - sSize) / 2;
          const sy = (video.videoHeight - sSize) / 2;

          ctx.save();
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(
            video,
            sx,
            sy,
            sSize,
            sSize,
            canvas.width - faceX - faceRadius,
            faceY - faceRadius,
            faceRadius * 2,
            faceRadius * 2
          );
          ctx.restore();
        } else {
          // 가상 모드 홀로그램 백
          ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
          ctx.fillRect(faceX - faceRadius, faceY - faceRadius, faceRadius * 2, faceRadius * 2);
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 110px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("🧑‍🚀", faceX, faceY);
        }
        ctx.restore();

        // 2-3. 얼굴 원형 테두리 네온/화이트 발광 테두리 추가
        ctx.save();
        ctx.shadowColor = "rgba(255, 255, 255, 0.6)";
        ctx.shadowBlur = 15;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(faceX, faceY, faceRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 2-4. 하단 직업명 출력 (1.5rem 상당, text shadow 광채 추가)
        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 4;

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 34px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(job.title, canvas.width / 2, 650);
        ctx.restore();

        // 2-5. 컴포넌트 업로드 및 연동
        const dataUrl = canvas.toDataURL("image/png");
        setCapturedImage(dataUrl);

        // 이미지 생성이 완전히 끝난 후 최종 부모 컴포넌트에 연동
        setTimeout(() => {
          onPhotoCapture(dataUrl, rawFaceUrl);
          setIsAnalyzing(false);
          stopCamera();
        }, 1500);
      };

      themeImg.onload = () => renderAllLayers(true);
      themeImg.onerror = () => renderAllLayers(false);
    }, 1500); // 1.5초간 "📸 찰칵! 아직 움직이지 마세요!" 노출 (완벽한 손떨림 방지)
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-[1.5rem] p-3 md:p-4 shadow-2xl relative overflow-hidden animate-pulse-slow" id="camera-module">
      {/* 백그라운드 워터마크 */}
      <div className="absolute top-0 right-0 p-3 select-none pointer-events-none">
        <div className="text-[60px] font-black text-white/5 leading-none">FITTING</div>
      </div>

      {/* STEP 2 타이틀 */}
      <div className="flex flex-col items-center justify-center relative z-10 w-full text-center mb-1">
        <h2 className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400 tracking-tight">
          STEP 2: 포토카드 사진 촬영하기
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          AI 피팅 센서를 작동시켜 미래 카드용 사진을 촬영하세요.
        </p>
      </div>

      {/* AI 분석 데이터 동조 완료 뱃지 */}
      <div className="mb-2 flex items-center gap-1.5 px-3 py-0.5 bg-cyan-500/10 border border-cyan-400/30 rounded-full animate-pulse shadow-[0_0_15px_rgba(34,211,238,0.15)] relative z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></span>
        <span className="text-[9px] font-bold text-cyan-400 tracking-widest uppercase">
          AI 진로 성향 분석 완료!
        </span>
      </div>

      {isVirtualMode && (
        <div className="mb-2 text-amber-400 text-[10px] font-bold animate-pulse z-10">
          🤖 카메라 연결 불가! 스마트 AI 홀로그램 필터가 시뮬레이션을 시작해요!
        </div>
      )}

      {/* 카메라 프리뷰 바로 위 시선 가이드 텍스트 (가장 중요) */}
      <div className="text-center relative z-10 mb-2">
        <p className="text-xs md:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-cyan-300 tracking-wide filter drop-shadow-[0_0_6px_rgba(34,211,238,0.5)]">
          "여기 보세요! 미래의 나를 만날 준비, 되셨나요? 😊"
        </p>
      </div>

      {/* 카메라 뷰포트 홀더 - 세로 길이 380px -> 330px 컴팩트 축소 (13% 축소) */}
      <div className="relative w-[300px] h-[330px] bg-slate-900 border-4 border-orange-500 rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(249,115,22,0.4)] flex flex-col justify-center items-center mt-0.5 z-10">
        {countdown !== null && (
          <div className="absolute inset-0 bg-black/75 z-30 flex flex-col items-center justify-center gap-4 text-center p-4">
            <span className="text-sm md:text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-yellow-400 to-orange-400 animate-pulse filter drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">
              📸 사진 촬영 중... 움직이지 마세요!
            </span>
            <span className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-purple-400 animate-ping">
              {countdown}
            </span>
          </div>
        )}

        {isAnalyzing && (
          <div className="absolute inset-0 bg-slate-950/90 z-30 flex flex-col items-center justify-center gap-3 text-center p-4">
            <Zap className="w-12 h-12 text-yellow-400 animate-bounce animate-pulse filter drop-shadow-[0_0_10px_rgba(234,179,8,0.6)]" />
            {isSavingBuffer ? (
              <>
                <span className="text-base sm:text-lg font-black text-[#facc15] animate-pulse whitespace-nowrap" style={{ textShadow: "0 0 12px rgba(250, 204, 21, 0.8), 0 0 24px rgba(250, 204, 21, 0.4)" }}>
                  📸 얼음! 그대로 멈춰주세요!
                </span>
                <span className="text-xs sm:text-sm font-medium text-white tracking-wide whitespace-nowrap">
                  AI 정밀 스캔 중... 잠시만 대기 (1초)
                </span>
              </>
            ) : (
              <>
                <span className="text-base font-black text-green-400 filter drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]">
                  찰칵! 촬영이 완료되었습니다. 🎉
                </span>
                <span className="text-xs font-bold text-cyan-300 animate-pulse">
                  이미지 생성 중... 잠시만 기다려 주세요.
                </span>
              </>
            )}
            <div className="w-40 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1 animate-pulse">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 animate-infinite-loading w-2/3"></div>
            </div>
          </div>
        )}

        {!capturedImage ? (
          <>
            {!isVirtualMode ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="flex flex-col items-center gap-4 p-4">
                <img
                  src={virtualAvatarUrl}
                  alt="AI Hologram"
                  className="w-28 h-28 animate-pulse border-2 border-purple-400/50 rounded-full p-2 bg-slate-950/50 shadow-[0_0_25px_rgba(168,85,247,0.3)]"
                />
                <div className="text-center">
                  <p className="text-sm font-bold text-purple-400">Hologram Sensor Active</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Ready to synthesize 3D Avatar</p>
                </div>
              </div>
            )}
            
            {/* 최종 포토카드 원형 크기와 일치하는 은은한 네온 블루 원형 가이드라인 (약 10% 축소 210px) */}
            <div 
              className="absolute pointer-events-none z-20 flex flex-col items-center justify-center"
              style={{
                position: "absolute",
                top: "40%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "210px",
                aspectRatio: "1",
                borderRadius: "50%",
                border: "2px dashed #00f2fe",
                boxShadow: "0 0 12px rgba(0, 242, 254, 0.4)",
              }}
            />
            {/* 가이드 안내 문구 축소 */}
            <div 
              className="absolute pointer-events-none z-20"
              style={{
                position: "absolute",
                top: "75%",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: "0.85rem",
                fontWeight: "bold",
                color: "#00f2fe",
                textShadow: "0 0 6px rgba(0, 242, 254, 0.6)",
                textAlign: "center",
                width: "100%",
                padding: "0 10px"
              }}
            >
              원 안에 얼굴을 맞춰주세요!
            </div>
            
            <div className="absolute top-3 left-3 text-[10px] font-mono text-cyan-400 flex items-center gap-1 bg-black/40 px-1.5 py-0.5 rounded z-20">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
              REC: 1080P
            </div>
          </>
        ) : (
          <img
            src={capturedImage}
            alt="AI Future Card"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {/* 액션 버튼들 수직 정렬 배치로 Zero-Scroll 및 100% 가시성 달성 */}
      <div className="flex flex-col mt-3 w-full max-w-xs justify-center relative z-10">
        {!capturedImage ? (
          <button
            onClick={capturePhoto}
            disabled={countdown !== null}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-extrabold text-base py-3 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transform active:scale-95 transition-all cursor-pointer"
          >
            <Camera className="w-5 h-5" />
            미래 촬영하기
          </button>
        ) : (
          <button
            onClick={() => startCamera(facingMode)}
            className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-extrabold text-base py-3 rounded-xl border border-cyan-500/40 transform active:scale-95 transition-all cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" />
            재촬영하기
          </button>
        )}
      </div>
    </div>
  );
}
