import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { QrCode } from "lucide-react";
import { FutureJob } from "../types";

interface QRCodeModuleProps {
  studentName: string;
  grade: "중학생" | "고등학생";
  scores: Record<string, number>;
  job: FutureJob;
  cardId?: string | null;
  minimal?: boolean;
}

export default function QRCodeModule({ studentName, grade, scores, job, cardId, minimal }: QRCodeModuleProps) {
  const [qrUrl, setQrUrl] = useState<string>("");

  useEffect(() => {
    generateQR();
  }, [studentName, grade, scores, job, cardId]);

  const generateQR = async () => {
    try {
      const scoreStr = `${scores.ANALYTIC || 0},${scores.DIPLOMATIC || 0},${scores.ADMINISTRATIVE || 0},${scores.EXPLORATORY || 0}`;
      const params = new URLSearchParams();
      params.set("m", "true");
      params.set("n", studentName);
      params.set("g", grade === "중학생" ? "중" : "고");
      params.set("j", job.id);
      params.set("s", scoreStr);
      if (cardId) {
        params.set("p", cardId);
      }

      const origin = window.location.origin;
      let targetUrl = `${origin}?${params.toString()}`;
      if (cardId) {
        targetUrl = `${origin}/api/card/view/${cardId.toUpperCase()}`;
      }

      const dataUrl = await QRCode.toDataURL(targetUrl, {
        width: 180,
        margin: 1,
        color: {
          dark: "#0f172a",
          light: "#ffffff",
        },
      });
      setQrUrl(dataUrl);
    } catch (err) {
      console.error("QR Code generation error:", err);
    }
  };

  if (minimal) {
    return qrUrl ? (
      <img
        src={qrUrl}
        alt="Result QR Code"
        className="w-full h-full object-contain"
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center text-slate-500 font-mono text-[10px]">
        LOADING...
      </div>
    );
  }

  return (
    <div 
      className="flex flex-row items-center justify-between bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3 w-full shrink-0 gap-3" 
      id="qrcode-module"
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <QrCode className="w-5 h-5 text-yellow-400 animate-pulse shrink-0" />
          <h4 className="text-sm md:text-base font-black text-yellow-400 tracking-tight">QR코드로 내폰에 저장</h4>
        </div>
        <p className="text-[10px] text-slate-300 mt-1 max-w-[190px] font-bold leading-tight" style={{ wordBreak: "keep-all" }}>
          스캔 한 번으로 소장용 고화질 카드가 즉시 열립니다! 📱
        </p>
      </div>

      {/* QR코드 프레임 */}
      <div className="p-1 bg-white rounded-lg shrink-0 shadow-[0_0_12px_rgba(234,179,8,0.2)]">
        <div className="overflow-hidden rounded bg-white">
          {qrUrl ? (
            <img
              src={qrUrl}
              alt="Result QR Code"
              className="w-12 h-12 object-contain"
            />
          ) : (
            <div className="w-12 h-12 flex items-center justify-center text-slate-500 font-mono text-[8px]">
              LOADING
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
