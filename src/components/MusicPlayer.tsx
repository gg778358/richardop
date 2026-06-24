import { useState, useEffect, useRef, ChangeEvent } from "react";
import { Play, Pause, Music, Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  onPlayPauseToggle: () => void;
  otherPlayerPause: () => void;
}

export default function MusicPlayer({ isPlaying, onPlayPauseToggle, otherPlayerPause }: MusicPlayerProps) {
  const [currentTime, setCurrentTime] = useState(49); // starts at 49s like image (0:49)
  const duration = 275; // 4:35 in seconds (275 seconds)
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  // Audio synthesis reference
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const stepIntervalRef = useRef<number | null>(null);

  // Progress Bar timer
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Audio synthesis loop (cyber melody)
  useEffect(() => {
    if (isPlaying) {
      otherPlayerPause();
      startSynthesis();
    } else {
      stopSynthesis();
    }
    return () => {
      stopSynthesis();
    };
  }, [isPlaying]);

  // Handle volume changes
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(isMuted ? 0 : volume * 0.05, audioCtxRef.current?.currentTime || 0);
    }
  }, [volume, isMuted]);

  const startSynthesis = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Create main output gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : volume * 0.05, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Cyber Synth sequence: simple arpeggio
      const notes = [220.00, 261.63, 293.66, 329.63, 392.00, 440.00]; // A3, C4, D4, E4, G4, A4
      let step = 0;

      const playStep = () => {
        if (!ctx || ctx.state === "suspended") return;
        
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        
        // Select wave type
        osc.type = "sine";
        // Simple ambient progression based on step
        const noteFreq = notes[step % notes.length];
        osc.frequency.setValueAtTime(noteFreq, ctx.currentTime);
        
        noteGain.gain.setValueAtTime(0.3, ctx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        
        osc.connect(noteGain);
        noteGain.connect(masterGain);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
        
        step++;
      };

      // Play immediate first step
      playStep();

      // Start step timer
      stepIntervalRef.current = window.setInterval(playStep, 500);

    } catch (err) {
      console.warn("Web Audio synthesis failed or blocked by policy:", err);
    }
  };

  const stopSynthesis = () => {
    if (stepIntervalRef.current) {
      clearInterval(stepIntervalRef.current);
      stepIntervalRef.current = null;
    }
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
      } catch (e) {}
      oscillatorRef.current = null;
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? "0" : ""}${remainingSecs}`;
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseInt(e.target.value));
  };

  return (
    <div
      className="bg-cyber-card border border-cyber-border rounded-xl p-5 flex flex-col md:flex-row items-center gap-4 transition-all duration-300 w-full hover:border-white/10"
      id="music-player-humble"
    >
      {/* Album cover / Art */}
      <div className="relative group flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-500/20 to-amber-700/10 border border-amber-500/30 rounded-xl flex items-center justify-center overflow-hidden">
        {/* Animated Visualizer bars inside cover when playing */}
        {isPlaying ? (
          <div className="absolute inset-0 flex items-end justify-center gap-0.5 px-3 py-2 bg-black/40">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-amber-500/80 rounded-t-sm animate-pulse"
                style={{
                  height: `${Math.random() * 80 + 20}%`,
                  animationDuration: `${0.6 + i * 0.1}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <Music className="text-amber-500 animate-pulse" size={24} />
        )}
        
        {/* Play Button Overlay */}
        <button
          onClick={onPlayPauseToggle}
          className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white"
          title={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} className="fill-white ml-0.5" />}
        </button>
      </div>

      {/* Track Details & Progress */}
      <div className="flex-grow w-full">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="text-[10px] font-mono font-medium tracking-wider text-amber-500 uppercase flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-amber-500 animate-ping' : 'bg-amber-500/40'}`}></span>
              Last Playing
            </div>
            <h3 className="font-display font-bold text-white text-base tracking-tight leading-none mt-1">
              HUMBLE.
            </h3>
            <p className="text-xs text-white/40 mt-1">Kendrick Lamar</p>
          </div>

          {/* Mini Play Action */}
          <button
            onClick={onPlayPauseToggle}
            className="w-9 h-9 rounded-full bg-cyber-green/10 border border-cyber-green/20 hover:bg-cyber-green/20 flex items-center justify-center text-cyber-green transition-all duration-300"
            id="play-pause-btn-humble"
          >
            {isPlaying ? (
              <Pause size={14} className="fill-cyber-green" />
            ) : (
              <Play size={14} className="fill-cyber-green ml-0.5" />
            )}
          </button>
        </div>

        {/* Progress Bar & Timers */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-[10px] font-mono text-white/30 w-7">
            {formatTime(currentTime)}
          </span>
          <div className="flex-grow relative flex items-center group">
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleProgressChange}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
              id="music-range-humble"
            />
            {/* Styled colored range bar below range element */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-amber-500 rounded-lg pointer-events-none"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-white/30 w-7 text-right">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Extra volume controller */}
      <div className="hidden lg:flex flex-col items-end gap-1 border-l border-white/5 pl-4">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-white/30 hover:text-white transition-colors duration-200"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-16 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white/40"
          title="Volume"
        />
      </div>
    </div>
  );
}
