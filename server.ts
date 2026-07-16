import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for webcam base64 images
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Temporary card image store (In-memory Store)
interface CardData {
  image: string;
  studentName?: string;
  jobTitle?: string;
  hashtags?: string[];
  message?: string;
  scores?: Record<string, number>;
  rawFacePhoto?: string;
  resolvedBg?: string;
  jobDesc?: string;
}
const cardImageStore = new Map<string, CardData>();

// API for uploading simulated or captured base64 photo card
app.post("/api/upload-card", (req, res) => {
  const { image, studentName, jobTitle, hashtags, message, scores, rawFacePhoto, resolvedBg, jobDesc } = req.body;
  if (!image) {
    return res.status(400).json({ error: "Missing image data" });
  }

  // Generate a random 6-character uppercase alphanumeric ID
  const cardId = Math.random().toString(36).substring(2, 8).toUpperCase();
  cardImageStore.set(cardId, {
    image,
    studentName: studentName || "미래 꿈나무",
    jobTitle: jobTitle || "진로 탐색가",
    hashtags: hashtags || ["#꿈꾸는미래", "#새로운도전"],
    message: message || "세상의 변화를 이끄는 주인공이 되기를 응원합니다!",
    scores: scores || { ANALYTIC: 50, DIPLOMATIC: 50, ADMINISTRATIVE: 50, EXPLORATORY: 50 },
    rawFacePhoto: rawFacePhoto || "",
    resolvedBg: resolvedBg || "",
    jobDesc: jobDesc || ""
  });

  // Auto delete after 1 hour to prevent memory leak
  setTimeout(() => {
    cardImageStore.delete(cardId);
  }, 1000 * 60 * 60);

  res.json({ id: cardId });
});

// API for fetching uploaded card image
app.get("/api/card/:id", (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ error: "Missing card ID" });
  }
  const cardData = cardImageStore.get(id.toUpperCase());
  if (!cardData) {
    return res.status(404).json({ error: "Card not found or expired" });
  }
  res.json({ image: cardData.image });
});

// API for streaming raw image directly as a PNG file
app.get("/api/card/raw/:id", (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).send("Missing card ID");
  }
  const cardData = cardImageStore.get(id.toUpperCase());
  if (!cardData) {
    return res.status(404).send("Card not found or expired");
  }

  try {
    const base64Data = cardData.image.replace(/^data:image\/png;base64,/, "");
    const imgBuffer = Buffer.from(base64Data, "base64");
    res.writeHead(200, {
      "Content-Type": "image/png",
      "Content-Length": imgBuffer.length,
      "Content-Disposition": `inline; filename="AI_Future_Card_${id.toUpperCase()}.png"`,
    });
    res.end(imgBuffer);
  } catch (err) {
    console.error("Error streaming raw card image:", err);
    res.status(500).send("Internal server error");
  }
});

// API for showing a beautiful lightweight public landing page for direct download without authentication or complex scripts
app.get("/api/card/view/:id", (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).send("Missing card ID");
  }
  const cardData = cardImageStore.get(id.toUpperCase());
  if (!cardData) {
    return res.status(404).send(`
      <html>
        <head>
          <title>만료된 카드</title>
          <meta charset="utf-8"/>
          <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
          <style>
            body { background-color: #020617; color: #94a3b8; font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
            .box { text-align: center; padding: 20px; max-width: 400px; }
            h2 { color: #f1f5f9; margin-bottom: 12px; }
          </style>
        </head>
        <body>
          <div class="box">
            <div style="font-size: 4rem; margin-bottom: 15px;">⚠️</div>
            <h2>카드가 존재하지 않거나 만료되었습니다.</h2>
            <p>보안 및 임시 데이터 보호를 위해 생성된 포토카드는 1시간이 지나면 자동으로 완전히 파기됩니다.</p>
          </div>
        </body>
      </html>
    `);
  }

  const { studentName, jobTitle, hashtags, message, scores, rawFacePhoto, resolvedBg, jobDesc } = cardData;
  const hash1 = hashtags && hashtags[0] ? (hashtags[0].startsWith('#') ? hashtags[0] : `#${hashtags[0]}`) : "#미래인재";
  const hash2 = hashtags && hashtags[1] ? (hashtags[1].startsWith('#') ? hashtags[1] : `#${hashtags[1]}`) : "#진로탐색";

  // 테마 번호 유도 (resolvedBg에서 themeID를 추출하거나 기본값 1)
  let themeId = 1;
  if (resolvedBg) {
    const match = resolvedBg.match(/(?:tema|theme|포토카드)(\d+)/i) || resolvedBg.match(/(\d+)/);
    if (match) {
      themeId = parseInt(match[1], 10);
    }
  }

  // 테마 포인트 컬러 광채 맵핑 및 밝은 배경 / 어두운 배경 고대비 텍스트 색상 결정
  // 밝은 배경 그룹: 테마 01, 03, 04, 07, 09, 10
  // 어두운 배경 그룹: 테마 02, 05, 06, 08
  const isLightTheme = [1, 3, 4, 7, 9, 10].includes(themeId);
  const textColor = isLightTheme ? "#000000" : "#ffffff";
  const hashtagColor = isLightTheme ? "#000000" : "#ffffff";

  const textShadowStyle = isLightTheme 
    ? "none !important" 
    : "0 2px 4px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,0.8) !important";

  // 10대 테마별 배경 이미지 경로 강제 동기화 (2중/3중 방어막 적용)
  let resolvedBgValue = "url('https://i.postimg.cc/87xwp3fn/potokadeu1.png'), url('포토카드1.png'), url('/포토카드1.png')";
  switch (themeId) {
    case 1: resolvedBgValue = "url('https://i.postimg.cc/87xwp3fn/potokadeu1.png'), url('포토카드1.png'), url('/포토카드1.png'), url('포토카드1.PNG')"; break;
    case 2: resolvedBgValue = "url('https://i.postimg.cc/v19hczWs/potokadeu2.png'), url('포토카드2.png'), url('/포토카드2.png'), url('포토카드2.PNG')"; break;
    case 3: resolvedBgValue = "url('https://i.postimg.cc/gwRsnDvb/potokadeu3.png'), url('포토카드3.png'), url('/포토카드3.png'), url('포토카드3.PNG')"; break;
    case 4: resolvedBgValue = "url('https://i.postimg.cc/gwRsnDvd/potokadeu4.png'), url('포토카드4.png'), url('/포토카드4.png'), url('포토카드4.PNG')"; break;
    case 5: resolvedBgValue = "url('https://i.postimg.cc/gwRsnDv9/potokadeu5.png'), url('포토카드5.png'), url('/포토카드5.png'), url('포토카드5.PNG')"; break;
    case 6: resolvedBgValue = "url('https://i.postimg.cc/06mnbfpN/potokadeu6.png'), url('포토카드6.png'), url('/포토카드6.png'), url('포토카드6.PNG')"; break;
    case 7: resolvedBgValue = "url('https://i.postimg.cc/Z93HCcrR/potokadeu7.png'), url('포토카드7.png'), url('/포토카드7.png')"; break;
    case 8: resolvedBgValue = "url('https://i.postimg.cc/2qvGVw43/potokadeu8.png'), url('포토카드8.png'), url('/포토카드8.png')"; break;
    case 9: resolvedBgValue = "url('https://i.postimg.cc/Tym0p9rp/potokadeu9.png'), url('포토카드9.png'), url('/포토카드9.png')"; break;
    case 10: resolvedBgValue = "url('https://i.postimg.cc/dkYBdyBw/potokadeu10.png'), url('포토카드10.png'), url('/포토카드10.png')"; break;
  }

  const tagsHtml = (hashtags && hashtags.length > 0 ? hashtags : ["#미래인재", "#진로탐색", "#AI진로"])
    .map(tag => `<span class="tag-chip">${tag.startsWith('#') ? tag : '#' + tag}</span>`)
    .join("\n");

  const html = `
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css">
  <title>${studentName} 님의 미래 AI 진로 포토카드</title>
  <style>
    body {
      background: #0b0f19 !important;
      color: #f1f5f9;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      min-height: 100vh;
      margin: 0;
      padding: 12px 10px !important;
      box-sizing: border-box;
      overflow-x: hidden;
    }
    .container {
      max-width: 380px;
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px !important;
    }
    .header-section {
      margin-bottom: 2px;
    }
    .card-title {
      font-size: 1.5rem;
      font-weight: 900;
      margin: 0 0 2px 0;
      background: linear-gradient(135deg, #00f2fe, #4facfe);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: -0.03em;
    }
    .card-subtitle {
      font-size: 0.75rem;
      color: #64748b;
      margin: 0;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    
    /* [첫 번째 카드] 앞면: 오리지널 포토카드 디스플레이 */
    .front-card {
      width: 100%;
      max-width: 380px;
      aspect-ratio: 9/16;
      border-radius: 20px;
      overflow: hidden;
      border: 2px solid rgba(0, 242, 254, 0.4) !important;
      box-shadow: 0 8px 30px rgba(0, 242, 254, 0.25) !important;
      background: #0a192f !important;
      background-image: 
        radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
        radial-gradient(circle at 80% 25%, rgba(0, 243, 255, 0.8) 1.5px, transparent 1.5px),
        radial-gradient(circle at 85% 65%, rgba(255, 215, 0, 0.6) 1px, transparent 1px),
        radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.7) 1.5px, transparent 1.5px),
        linear-gradient(to bottom, #0a192f, #0d1e2d) !important;
      background-size: 100% 100%, 120px 120px, 200px 200px, 150px 150px, 100% 100% !important;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      box-sizing: border-box;
    }
    .photocard-bg {
      background-image: ${resolvedBgValue} !important;
      background-size: cover !important;
      background-position: center !important;
      background-repeat: no-repeat !important;
      position: relative !important;
      width: 100% !important;
      height: 100% !important;
    }
    .theme-background-layer {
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
    .theme-background-layer::after {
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
    .student-face-portrait {
      position: absolute !important;
      top: 5.5% !important;
      left: 8.5% !important;
      width: 83% !important;
      height: 50.5% !important;
      border-radius: 20px !important;
      object-fit: cover !important;
      border: none !important;
      box-shadow: none !important;
      overflow: hidden !important;
      z-index: 10 !important;
    }
    .student-face-portrait img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      display: block !important;
    }
    .text-container {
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
      gap: 12px !important;
      padding: 24px 32px 40px 32px !important;
      border: none !important;
      box-shadow: none !important;
      background: linear-gradient(to top, rgba(10, 25, 47, 0.95) 0%, rgba(10, 25, 47, 0.6) 40%, rgba(10, 25, 47, 0) 100%) !important;
    }
    .job-title-box {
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
    .job-title-text {
      font-size: 2.2rem !important;
      font-weight: 800 !important;
      letter-spacing: -0.03em !important;
      color: #ffffff !important;
      text-align: center !important;
      text-shadow: 0 0 8px #00f3ff, 0 0 15px #00f3ff, 0 0 25px #00f3ff !important;
      word-break: keep-all !important;
      overflow-wrap: break-word !important;
      line-height: 1.2 !important;
    }
    .user-name-box {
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
      margin-top: 0px !important;
      margin-bottom: 0px !important;
    }
    .user-name-text {
      font-size: 1.6rem !important;
      font-weight: 600 !important;
      color: #ffffff !important;
      margin: 8px 0 !important;
      text-align: center !important;
      text-shadow: none !important;
      line-height: 1.2 !important;
    }
    .photocard-hashtags {
      all: unset !important;
      position: relative !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      gap: 12px !important;
      white-space: nowrap !important;
      letter-spacing: 0.5px !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      z-index: 999 !important;
    }
    .photocard-hashtags span {
      font-size: 1.2rem !important;
      font-weight: 400 !important;
      color: #cccccc !important;
      text-shadow: none !important;
    }
    
    /* [두 번째 카드] 뒷면: 시크릿 미래 진로 분석 카드 */
    .back-card, .photocard-back {
      width: 100%;
      max-width: 380px;
      aspect-ratio: 9/16;
      background: #0a192f !important;
      background-image: 
        radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
        radial-gradient(circle at 80% 25%, rgba(0, 243, 255, 0.8) 1.5px, transparent 1.5px),
        radial-gradient(circle at 85% 65%, rgba(255, 215, 0, 0.6) 1px, transparent 1px),
        radial-gradient(circle at 25% 75%, rgba(255, 255, 255, 0.7) 1.5px, transparent 1.5px),
        linear-gradient(to bottom, #0d0a1a, #1b0a2e) !important;
      background-size: 100% 100%, 120px 120px, 200px 200px, 150px 150px, 100% 100% !important;
      border: 1px solid rgba(168, 85, 247, 0.3) !important;
      border-radius: 20px !important;
      padding: 24px 16px 16px 16px !important;
      box-shadow: inset 0 0 15px rgba(0, 243, 255, 0.1), 0 12px 35px rgba(0, 0, 0, 0.8) !important;
      position: relative !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 20px !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
    }

    .back-card, .back-card *, .photocard-back, .photocard-back * {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      letter-spacing: -0.02em !important;
      line-height: 1.4 !important;
    }
    
    .back-card::before, .back-card::after {
      display: none !important;
    }

    .back-card .card-logo {
      font-size: 0.85rem !important;
      font-weight: 950 !important;
      color: #00f3ff !important;
      letter-spacing: 0.15em !important;
      text-transform: uppercase !important;
      z-index: 10 !important;
      margin-bottom: 2px !important;
      text-shadow: 0 0 4px rgba(0, 243, 255, 0.4) !important;
    }

    .back-card .card-title {
      font-size: 1.35rem !important;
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
      margin-bottom: 2px !important;
    }

    .back-card .card-subtitle {
      font-size: 1.05rem !important;
      font-weight: 700 !important;
      color: #e0e7ff !important;
      z-index: 10 !important;
      margin-top: 3px !important;
    }

    .back-card .card-divider {
      width: 45% !important;
      height: 1px !important;
      background: linear-gradient(to right, transparent, #a855f7, transparent) !important;
      margin: 4px 0 !important;
      z-index: 10 !important;
    }

    .back-card .card-message-box {
      width: 100% !important;
      padding: 10px 16px !important;
      background: rgba(15, 23, 42, 0.75) !important;
      border: 1px solid rgba(168, 85, 247, 0.25) !important;
      border-radius: 8px !important;
      z-index: 10 !important;
      font-size: 1.15rem !important;
      line-height: 1.5 !important;
      color: #ffffff !important;
      text-align: center !important;
      word-break: keep-all !important;
      overflow-wrap: break-word !important;
      box-sizing: border-box !important;
      font-weight: 600 !important;
      margin-top: 12px !important;
      margin-bottom: 2px !important;
    }

    .back-card .card-description-box {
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

    @media (max-width: 768px) {
      .back-card .card-message-box {
        font-size: 1.15rem !important;
        line-height: 1.5 !important;
        padding: 10px 16px !important;
        margin-top: 12px !important;
        margin-bottom: 2px !important;
      }
    }

    .back-card .card-qr-container {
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

    .back-card .card-footer-text {
      font-size: 0.65rem !important;
      color: #cbd5e1 !important;
      z-index: 10 !important;
      margin-top: 4px !important;
      font-weight: 700 !important;
    }

    .back-card .tag-chip {
      background: rgba(24, 18, 43, 0.7) !important;
      border: 1px solid rgba(168, 85, 247, 0.35) !important;
      color: #d8b4fe !important;
      border-radius: 6px !important;
      padding: 4px 10px !important;
      font-size: 0.72rem !important;
      font-weight: 800 !important;
      text-shadow: none !important;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2) !important;
    }
 
    /* 최하단 원터치 모바일 저장 기능 */
    .btn-download {
      width: 92% !important;
      background: linear-gradient(135deg, #00f2fe, #4facfe) !important;
      color: white !important;
      font-size: 1.15rem !important;
      font-weight: 800 !important;
      padding: 16px 20px !important;
      border-radius: 14px !important;
      text-decoration: none !important;
      box-shadow: 0 8px 25px rgba(0, 242, 254, 0.4) !important;
      transition: all 0.2s ease-in-out;
      border: none !important;
      cursor: pointer !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 10px !important;
      box-sizing: border-box !important;
      margin: 15px auto 10px auto !important;
    }
    .btn-download:active {
      transform: scale(0.97);
      box-shadow: 0 4px 12px rgba(0, 242, 254, 0.2);
    }
    
    .info-text {
      font-size: 0.8rem;
      color: #475569;
      line-height: 1.6;
      font-weight: 600;
      word-break: keep-all;
      margin-top: -10px;
    }
    .accent {
      color: #00f2fe;
      font-weight: 700;
    }
    .accent-amber {
      color: #f59e0b;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header-section">
      <h1 class="card-title">✨ 나의 미래 AI 포토카드 ✨</h1>
      <p class="card-subtitle">AI Future Lab Career Report</p>
    </div>

    <!-- [첫 번째 카드] 앞면: 오리지널 포토카드 디스플레이 -->
    <div class="front-card">
      ${rawFacePhoto && resolvedBg ? `
        <!-- 강사님 업로드 배경 레이어 최우선 적용 -->
        <div class="theme-background-layer photocard-bg" style="background-image: ${resolvedBgValue};"></div>

        <!-- [상단] 액자 프레임 형태의 인물 사진 영역 (.student-face-portrait) -->
        <div class="student-face-portrait">
          <img src="${rawFacePhoto}" alt="Student Face Portrait" />
        </div>

        <!-- [하단 영역 글래스모피즘 텍스트 컨테이너] -->
        <div class="text-container">
          <!-- [박스 1] 직업명 전용 패널 (.job-title-box) -->
          <div class="job-title-box">
            <div class="job-title-text">${jobTitle}</div>
          </div>

          <!-- [박스 2] 이름 전용 패널 (.user-name-box) -->
          <div class="user-name-box">
            <div class="user-name-text">${studentName}</div>
          </div>

          <!-- [하단] 해시태그 키워드 바닥글 (.photocard-hashtags) -->
          <div class="photocard-hashtags">
            <span>${hash1}</span>&nbsp;&nbsp;&nbsp;&nbsp;<span>${hash2}</span>
          </div>
        </div>
      ` : `
        <!-- 폴백: 기존 완벽 합성된 포토카드 이미지 -->
        <img src="/api/card/raw/${id.toUpperCase()}" alt="AI Future Card" style="width: 100%; height: 100%; object-fit: cover;" />
      `}
    </div>

    <!-- [두 번째 카드] 뒷면: 시크릿 미래 진로 분석 카드 -->
    <div class="back-card photocard-back">
      <div style="display: flex; flex-direction: column; align-items: center; width: 100%; justify-content: flex-start; z-index: 10; margin-top: 10px;">
        <div class="card-logo">Youth Future Lab</div>
        <div class="card-title">${jobTitle}</div>
        <div class="card-subtitle">${studentName || "미래인"}</div>
        <div class="card-divider"></div>
      </div>

      <div class="card-message-box z-10">
        "${message || "미래 Society를 설계하고 변화를 이끌어갈 멋진 활약을 응원합니다."}"
      </div>

      <div class="card-description-box z-10">
        ${jobDesc || "진로를 설계하고 꿈을 향해 나아갈 멋진 미래를 응원합니다."}
      </div>

      <div style="display: flex; flex-direction: column; align-items: center; width: 100%; justify-content: flex-end; z-index: 10; gap: 10px; margin-top: auto !important; margin-bottom: 5px;">
        <!-- 해시태그 칩 세트 (첫 번째 장과 어우러지게 추가) -->
        <div style="display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; z-index: 10;">
          ${tagsHtml}
        </div>

        <div class="card-qr-container">
          <div style="display: flex; align-items: center; justify-content: center; background: rgba(168, 85, 247, 0.15); border: 1px solid rgba(168, 85, 247, 0.4); border-radius: 50%; width: 40px; height: 40px;">
            <svg style="width: 20px; height: 20px; color: #c084fc;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 21l-.813-5.096L3 15l5.187-.813L9 9l.813 5.187L15 15l-5.187.813zM18 10.5l-.5 3-.5-3-3-.5 3-.5.5-3 .5 3 3 .5-3 .5zM19.5 3l-.25 1.5-.25-1.5-1.5-.25 1.5-.25.25-1.5.25 1.5 1.5.25-1.5.25z"></path>
            </svg>
          </div>
        </div>
        <div class="card-footer-text">YOUTH FUTURE LAB CERTIFIED</div>
      </div>
    </div>

    <!-- 최하단 원터치 모바일 저장 버튼 -->
    <button onclick="downloadCard('.front-card', '${studentName}_미래포토카드_앞면.png', this)" class="btn-download" style="background: linear-gradient(135deg, #00f2fe, #4facfe) !important;">
      <span>💾 앞면 포토카드 저장</span>
    </button>
    <button onclick="downloadCard('.back-card', '${studentName}_미래리포트카드_뒷면.png', this)" class="btn-download" style="background: linear-gradient(135deg, #a855f7, #7c3aed) !important; margin-top: 5px !important;">
      <span>💾 뒷면 리포트카드 저장</span>
    </button>
    
    <div class="info-text">
      📸 <span class="accent">아이폰(Safari)</span> 또는 <span class="accent">갤럭시</span>에서 바로 저장되지 않을 시,<br>
      상단 포토카드를 <span class="accent-amber">손가락으로 꾹 누르거나 화면 캡처</span>하여 사진첩에 소장해 보세요!
    </div>
  </div>

  <script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>
  <script>
    async function downloadCard(selector, filename, btnElement) {
      const element = document.querySelector(selector);
      if (!element) {
        alert("해당 카드를 찾을 수 없습니다.");
        return;
      }
      
      const origText = btnElement.innerHTML;
      btnElement.innerHTML = "<span>⏳ 1초 완성 이미지 만드는 중...</span>";
      btnElement.style.opacity = "0.7";
      btnElement.disabled = true;
      
      try {
        // html2canvas로 모바일 화면의 스타일링이 완벽 적용된 DOM을 1:1 고해상도로 캡처
        const canvas = await html2canvas(element, {
          useCORS: true,
          allowTaint: true,
          scale: 3, // 고화질 저장 보장
          backgroundColor: null,
          logging: false
        });
        
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.download = filename;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error("Download Error:", error);
        alert("포토카드 저장에 실패했습니다. 화면 캡처(스크린샷)를 이용해 소장해 주세요!");
      } finally {
        btnElement.innerHTML = origText;
        btnElement.style.opacity = "1";
        btnElement.disabled = false;
      }
    }
  </script>
</body>
</html>
  `;
  res.send(html);
});

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is not defined. AI consulting features will fallback to predefined templates.");
}

// 1:1 AI 맞춤 진로 컨설팅 API
app.post("/api/consult", async (req, res) => {
  const { name, grade, scoreInfo, jobTitle, jobDesc } = req.body;

  if (!name || !grade || !jobTitle) {
    return res.status(400).json({ error: "Missing required fields (name, grade, jobTitle)" });
  }

  // Gemini API Key가 없는 경우 폴백 처리
  if (!ai) {
    return res.json({
      personalizedFeedback: `반가워요, ${name} 학생! 정말 훌륭한 탐구 능력을 갖추고 있군요! 🌟 여러분의 선택을 분석해보니 미래를 선도할 멋진 성향을 아주 풍부하게 가지고 있어요. 지금처럼 좋아하는 분야에 꾸준히 관심을 기울인다면 머지않아 빛나는 결실을 맺을 거예요. 화이팅! 😊`,
      jobReason: `${jobTitle}은(는) 앞으로의 하이테크 미래 사회에서 절대 빼놓을 수 없는 핵심적인 직업이에요. ${name} 학생의 호기심과 남다른 몰입도가 이 직업과 완벽한 시너지를 이뤄 더 넓은 세상을 무대로 삼게 될 것입니다!`,
      actionPlan: [
        "관련 도서나 유튜브 채널을 구독하고 주 1회 가볍게 탐색해보기",
        "학교 축제나 동아리 활동에서 아주 작은 역할이라도 주도적으로 맡아보기",
        "관심 있는 최신 미래 기술 뉴스나 트렌드를 한 줄씩 다이어리에 기록해보기"
      ]
    });
  }

  try {
    const prompt = `
      너는 청소년 진로 박람회 현장에서 중고등학생을 대상으로 1:1 맞춤형 진로 컨설팅을 제공하는 전문 AI 진로 상담사야.
      친근하고 다정한 어조(~해요, ~했군요!)를 사용하고, 학생들의 흥미를 유발할 수 있게 이모티콘을 적절히 섞어서 대화해 줘.

      [학생 정보]
      - 이름: ${name} (${grade}학생)
      - 성향 점수 요약: ${JSON.stringify(scoreInfo)} (분석형, 외교형, 관리형, 탐험형의 점수 분포)
      - 매칭된 미래 유망 직업: [${jobTitle}] - ${jobDesc}

      위 학생 정보를 바탕으로 1:1 맞춤 진로 컨설팅 피드백을 제공해줘. 아래 3가지 항목을 형식에 맞춰 JSON으로 작성해야 해:
      1. personalizedFeedback: 학생의 흥미와 성향을 세심하게 짚어주며 격려해주는 따뜻하고 다정하며 흥미진진한 1:1 멘토 코멘트 (박람회 상담사 말투, 이모티콘 듬뿍 포함, 공백 포함 150~200자 내외).
      2. jobReason: 이 직업이 왜 학생에게 찰떡궁합이고, 미래에 왜 촉망받는지 중고등학생 눈높이에 맞춘 다정하고 직관적인 설명 (2~3줄).
      3. actionPlan: 이 꿈을 실현하기 위해 지금 중고등학교 생활에서 즉시 도전해볼 수 있는 아주 현실적이고 구체적인 액션 플랜 3가지 (각각 20~30자 정도의 리스트).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            personalizedFeedback: {
              type: Type.STRING,
              description: "다정하고 따뜻한 어조의 1:1 진로 격려 피드백",
            },
            jobReason: {
              type: Type.STRING,
              description: "추천 직업이 이 학생에게 어울리는 이유와 직업 전망 설명",
            },
            actionPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: "지금 바로 시작할 수 있는 행동 강령 3가지",
            },
          },
          required: ["personalizedFeedback", "jobReason", "actionPlan"],
        },
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text.trim());
      res.json(data);
    } else {
      throw new Error("Empty response from Gemini API");
    }
  } catch (error) {
    console.error("Gemini API consulting error:", error);
    res.status(500).json({ error: "Failed to generate consulting feedback" });
  }
});

// Vite middleware setup for full-stack application
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 [Full-Stack Server] running on http://localhost:${PORT}`);
  });
}

setupServer();
