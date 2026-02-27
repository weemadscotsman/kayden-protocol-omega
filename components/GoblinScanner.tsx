
import React, { useRef, useState, useCallback } from 'react';
import { detectGoblin } from '../services/geminiService';
import { ScanResult } from '../types';

const GoblinScanner: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scanning, setScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  const captureAndScan = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setScanning(true);
    const context = canvasRef.current.getContext('2d');
    if (!context) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);
    
    const imageData = canvasRef.current.toDataURL('image/jpeg');
    const scanResult = await detectGoblin(imageData);
    setResult(scanResult);
    setScanning(false);
  };

  return (
    <section className="p-4 md:p-6 bg-black/40 border-y border-yellow-500/20">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          <h2 className="font-orbitron font-bold text-xl text-yellow-500 border-l-4 border-yellow-500 pl-3">VISUAL RECON</h2>
          <div className="relative aspect-video bg-gray-900 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden">
            {!cameraActive ? (
              <button 
                onClick={startCamera}
                className="bg-yellow-500 text-black px-6 py-3 font-bold uppercase tracking-tighter hover:bg-yellow-400 transition-colors"
              >
                ENGAGE OPTICAL SENSORS
              </button>
            ) : (
              <>
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none border-[20px] border-black/20">
                    <div className="w-full h-full border border-yellow-500/50 relative">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-yellow-500"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-yellow-500"></div>
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-yellow-500"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-yellow-500"></div>
                    </div>
                </div>
                <button 
                  onClick={captureAndScan}
                  disabled={scanning}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-8 py-2 rounded-full font-bold uppercase text-xs shadow-lg hover:bg-red-500 disabled:opacity-50"
                >
                  {scanning ? 'ANALYZING...' : 'INITIATE SCAN'}
                </button>
              </>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-orbitron text-sm font-bold text-white/60">SCAN RESULTS</h3>
          {result ? (
            <div className="border border-yellow-500 bg-yellow-500/10 p-4 space-y-4 animate-in zoom-in duration-300">
              <div className="flex justify-between border-b border-yellow-500/30 pb-2">
                <span className="text-xs text-yellow-500 font-bold uppercase">Target Status:</span>
                <span className={`text-xs font-black uppercase ${result.detected ? 'text-red-500' : 'text-green-500'}`}>
                    {result.detected ? 'GOBLIN DETECTED' : 'CLEAR'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase">G-Level</p>
                  <p className="text-xl font-bold text-yellow-500">{result.gLevel}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase">Current Form</p>
                  <p className="text-sm font-bold text-white uppercase">{result.form}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase mb-1">Recommended Response</p>
                <p className="text-xs bg-black p-2 border border-white/10 text-white font-mono">{result.recommendedProtocol}</p>
              </div>
              <div className="bg-black/40 p-3 italic text-xs text-gray-300 border-l-2 border-yellow-500">
                "{result.aiCommentary}"
              </div>
            </div>
          ) : (
            <div className="h-[240px] border border-white/5 bg-white/5 flex flex-col items-center justify-center text-gray-600 italic text-sm text-center p-8">
              Waiting for visual confirmation... <br/>Scan the premises for shark-like protrusions.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GoblinScanner;
