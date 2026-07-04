"use client";

import React, { useState } from "react";
import { Shield, X } from "lucide-react";

interface SpoilerProtectionProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (seconds: number) => void;
  currentBuffer?: number;
}

export default function SpoilerProtection({
  isOpen,
  onClose,
  onApply,
  currentBuffer = 0
}: SpoilerProtectionProps) {
  const [buffer, setBuffer] = useState(currentBuffer);
  const [prevCurrentBuffer, setPrevCurrentBuffer] = useState(currentBuffer);

  if (currentBuffer !== prevCurrentBuffer) {
    setBuffer(currentBuffer);
    setPrevCurrentBuffer(currentBuffer);
  }

  if (!isOpen) return null;

  const handleApply = () => {
    onApply(buffer);
    onClose();
  };

  const handleReset = () => {
    setBuffer(0);
    onApply(0);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col justify-between p-6 md:p-12 overflow-y-auto">
      {/* Top Header Row with Close button */}
      <div className="w-full flex justify-end">
        <button 
          onClick={onClose} 
          className="p-2 rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Area: Generous Spacing */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-md w-full mx-auto my-8 space-y-12">
        
        {/* Top Header: Shield with Glow */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-[#00F2FE]/10 border border-[#00F2FE]/30 shadow-[0_0_50px_rgba(0,242,254,0.15)]">
            {/* Halo Glow effect */}
            <div className="absolute inset-0 rounded-full bg-[#00F2FE]/20 blur-[20px] opacity-60 animate-pulse" />
            <Shield className="relative z-10 w-10 h-10 text-[#00F2FE]" />
          </div>
          
          <h1 className="text-2xl font-black uppercase tracking-widest text-foreground mt-4">
            SPOILER PROTECTION
          </h1>
          <p className="text-xs text-muted-foreground tracking-wide max-w-xs leading-relaxed uppercase font-mono">
            SYNC THE APP WITH YOUR LIVE STREAM DELAY TO PREVENT LIVE COMMENTARY SPOILERS
          </p>
        </div>

        {/* Central Card */}
        <div className="w-full bg-[#121212] border border-white/5 rounded-[2rem] p-8 md:p-10 flex flex-col items-center space-y-8 shadow-2xl relative overflow-hidden">
          {/* Subtle top edge glow */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00F2FE]/20 to-transparent" />
          
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground uppercase">
              CURRENT BUFFER
            </span>
            <div className="text-6xl font-black text-[#00F2FE] tracking-tighter drop-shadow-[0_0_15px_rgba(0,242,254,0.3)] select-none">
              {buffer}s
            </div>
            <div className="inline-block bg-[#00F2FE]/10 border border-[#00F2FE]/20 rounded-full px-4 py-1.5 text-[8px] font-mono font-black text-[#00F2FE] tracking-widest uppercase">
              [ LIVE SYNC ACTIVE ]
            </div>
          </div>

          {/* Custom Range Slider Container */}
          <div className="w-full space-y-2">
            <input
              type="range"
              min="0"
              max="90"
              value={buffer}
              onChange={(e) => setBuffer(parseInt(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00F2FE] focus:outline-none"
              style={{
                background: `linear-gradient(to right, #00F2FE 0%, #00F2FE ${(buffer / 90) * 100}%, rgba(255, 255, 255, 0.1) ${(buffer / 90) * 100}%, rgba(255, 255, 255, 0.1) 100%)`
              }}
            />
            <div className="flex justify-between text-[9px] font-mono text-muted-foreground uppercase tracking-widest pt-1">
              <span>0s</span>
              <span>45s</span>
              <span>90s</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Action buttons */}
      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6 pt-4 pb-8">
        <button
          onClick={handleApply}
          className="w-full py-5 rounded-2xl bg-[#FF4500] hover:bg-[#FF4500]/95 hover:scale-[1.02] text-black font-black uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_30px_rgba(255,69,0,0.25)] cursor-pointer text-center"
        >
          [ ✓ APPLY SYNC ]
        </button>
        <button
          onClick={handleReset}
          className="text-[10px] font-mono font-black uppercase tracking-widest text-muted-foreground hover:text-white transition-colors cursor-pointer"
        >
          RESET TO DEFAULT
        </button>
      </div>
    </div>
  );
}
