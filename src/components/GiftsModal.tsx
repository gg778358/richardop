import { useState } from "react";
import { X, Gift, Sparkles, Check, Copy } from "lucide-react";

interface GiftsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GiftsModal({ isOpen, onClose }: GiftsModalProps) {
  const [isUnwrapped, setIsUnwrapped] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const giftCode = `// Richard's Premium Cyber-Glow Tailwind Extension Preset
module.exports = {
  theme: {
    extend: {
      boxShadow: {
        'neon-green': '0 0 15px rgba(0, 255, 102, 0.4)',
        'neon-blue': '0 0 15px rgba(0, 112, 243, 0.4)',
        'cyber-glow': '0 0 25px rgba(245, 158, 11, 0.25)',
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px)",
      }
    }
  }
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(giftCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUnwrap = () => {
    setIsUnwrapped(true);
  };

  const handleCloseReset = () => {
    onClose();
    // Keep unwrapped state or reset it? Let's reset it after a small delay so they can enjoy the unwrap again!
    setTimeout(() => setIsUnwrapped(false), 300);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      id="gifts-modal-overlay"
    >
      {/* Dark background overlay */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
        onClick={handleCloseReset}
      />

      {/* Modal content container */}
      <div
        className="relative bg-[#100f0a] border border-amber-500/20 rounded-2xl w-full max-w-md overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.15)] flex flex-col animate-in fade-in zoom-in-95 duration-200"
        id="gifts-modal-container"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-amber-500/10 bg-amber-500/5">
          <div className="flex items-center gap-2">
            <Gift className="text-amber-500 animate-pulse" size={18} />
            <span className="font-display font-bold text-amber-500 text-sm tracking-wider uppercase">
              Digital Developer Reward
            </span>
          </div>
          <button
            onClick={handleCloseReset}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors duration-200"
            id="gifts-modal-close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Gift Body */}
        <div className="p-6 text-center flex flex-col items-center justify-center min-h-[300px]">
          {!isUnwrapped ? (
            <div className="flex flex-col items-center gap-6 py-6" id="unwrapped-state">
              <div className="relative">
                {/* Ring glows */}
                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full scale-110 animate-pulse" />
                <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <Gift size={44} className="text-[#100f0a] animate-bounce" />
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-white text-lg tracking-tight">
                  You received a special gift!
                </h3>
                <p className="text-xs text-white/50 max-w-xs mt-2 leading-relaxed">
                  Click below to unwrap a premium Tailwind CSS theme config preset for glowing cyberpunk dashboards.
                </p>
              </div>

              <button
                onClick={handleUnwrap}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#100f0a] font-display font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(245,158,11,0.3)] hover:shadow-[0_4px_25px_rgba(245,158,11,0.5)] cursor-pointer flex items-center gap-2"
                id="unwrap-gift-btn"
              >
                <Sparkles size={14} /> Unwrap Digital Gift
              </button>
            </div>
          ) : (
            <div className="w-full text-left flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300" id="wrapped-reveal-state">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Sparkles size={18} className="animate-spin" style={{ animationDuration: "3s" }} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">
                    Tailwind Glow Extension Code
                  </h3>
                  <p className="text-[10px] font-mono text-white/40">Inject into tailwind.config.js</p>
                </div>
              </div>

              {/* Code block box */}
              <div className="relative bg-black rounded-xl border border-white/5 p-4 font-mono text-[10px] md:text-xs text-amber-500/90 overflow-x-auto max-h-[180px] leading-relaxed">
                <pre>{giftCode}</pre>
                
                {/* Copy Button */}
                <button
                  onClick={handleCopy}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors duration-200"
                  title="Copy code"
                  id="gift-copy-btn"
                >
                  {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                </button>
              </div>

              <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-3 flex items-start gap-2.5">
                <span className="text-amber-500 text-xs font-mono">⚡</span>
                <p className="text-[10px] md:text-xs text-white/50 leading-relaxed">
                  These glow shadows give UI elements a perfect cyber energy. Combine with hover:scale animations for high-contrast impact.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
