"use client";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Download } from "lucide-react";

export default function QRManager() {
  const [sessionId, setSessionId] = useState("session-123"); // Default mock
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  
  const qrValue = `${baseUrl}/attendance/${sessionId}`;

  const downloadQR = () => {
    const svg = document.getElementById("qr-code");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `QR-${sessionId}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-syne font-bold mb-8">QR Code Manager</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Generate for Session</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Select Session</label>
              <select 
                className="w-full bg-black border border-white/20 rounded-lg p-2.5 text-white focus:outline-none focus:border-primary"
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
              >
                <option value="session-123">Intro to React (session-123)</option>
                <option value="session-456">AI Hackathon (session-456)</option>
              </select>
            </div>
            <p className="text-sm text-gray-500">
              Students scanning this QR code will be redirected to the attendance portal for the selected session.
            </p>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center text-center">
          <div className="bg-white p-4 rounded-xl mb-6">
            <QRCodeSVG 
              id="qr-code"
              value={qrValue} 
              size={200}
              level="H"
              fgColor="#000000"
              bgColor="#FFFFFF"
            />
          </div>
          <p className="text-sm text-gray-400 mb-4 break-all px-4">{qrValue}</p>
          <button 
            onClick={downloadQR}
            className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-orange-600 transition-colors w-full justify-center"
          >
            <Download size={18} /> Download QR Code
          </button>
        </div>
      </div>
    </div>
  );
}
