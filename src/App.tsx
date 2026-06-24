import { useState, useEffect, useRef } from "react";
import { Check, Plus, MessageSquare, Instagram, ExternalLink, Globe, Sparkles, Folder, Music, Play, Pause, Heart, UserPlus, MoreHorizontal } from "lucide-react";
import BackgroundGrid from "./components/BackgroundGrid";
import StatsGrid from "./components/StatsGrid";
import MusicPlayer from "./components/MusicPlayer";
import DynamicTabs from "./components/DynamicTabs";
import DiscordProfileWidget from "./components/DiscordProfileWidget";
import WorksModal from "./components/WorksModal";
import GiftsModal from "./components/GiftsModal";
import ThreeDTilt from "./components/ThreeDTilt";

export default function App() {
  // Global States
  const [isFollowing, setIsFollowing] = useState(true);
  const [followerCount, setFollowerCount] = useState(10);
  const [likesCount, setLikesCount] = useState(22);
  const [isOnline, setIsOnline] = useState(false); // starts offline as in image
  const [currentToast, setCurrentToast] = useState<string | null>(null);

  // Audio/Music player coordination
  const [isMainPlayerPlaying, setIsMainPlayerPlaying] = useState(false);
  const [isBottomPlayerPlaying, setIsBottomPlayerPlaying] = useState(false);

  // Modals state
  const [isWorksOpen, setIsWorksOpen] = useState(false);
  const [isGiftsOpen, setIsGiftsOpen] = useState(false);

  // Bottom player audio synthesis
  const bottomAudioCtxRef = useRef<AudioContext | null>(null);
  const bottomStepRef = useRef<number | null>(null);

  // Auto-clear toast
  useEffect(() => {
    if (currentToast) {
      const timer = setTimeout(() => setCurrentToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [currentToast]);

  // Handle Following state toggles (affects follower stats in real-time)
  const handleFollowingToggle = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowerCount((prev) => prev - 1);
      triggerToast("Unfollowed Richard.");
    } else {
      setIsFollowing(true);
      setFollowerCount((prev) => prev + 1);
      setLikesCount((prev) => prev + 1); // trigger a like animation
      triggerToast("Following Richard! Followers +1, Likes +1.");
    }
  };

  const triggerToast = (message: string) => {
    setCurrentToast(message);
  };

  // Synchronize music: when bottom player starts, stop main player
  const handleBottomPlayerToggle = () => {
    if (isBottomPlayerPlaying) {
      setIsBottomPlayerPlaying(false);
      stopBottomSynth();
    } else {
      setIsMainPlayerPlaying(false); // pause Kendrick Lamar
      setIsBottomPlayerPlaying(true);
      startBottomSynth();
      triggerToast("Playing: you broke my heart - Tate McRae (synthetic synth preview)");
    }
  };

  const handleMainPlayerPlay = () => {
    setIsMainPlayerPlaying(!isMainPlayerPlaying);
  };

  const forceStopBottomPlayer = () => {
    setIsBottomPlayerPlaying(false);
    stopBottomSynth();
  };

  // Synthesize moody secondary track
  const startBottomSynth = () => {
    try {
      if (!bottomAudioCtxRef.current) {
        bottomAudioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = bottomAudioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const notes = [196.00, 220.00, 246.94, 293.66, 329.63]; // G3, A3, B3, D4, E4 (moody)
      let step = 0;

      const playStep = () => {
        if (!ctx || ctx.state === "suspended") return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle"; // softer triangle wave for moody vibe
        osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);

        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.9);
        step++;
      };

      playStep();
      bottomStepRef.current = window.setInterval(playStep, 650);
    } catch (e) {
      console.warn("Bottom synth failed:", e);
    }
  };

  const stopBottomSynth = () => {
    if (bottomStepRef.current) {
      clearInterval(bottomStepRef.current);
      bottomStepRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopBottomSynth();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-cyber-dark text-slate-100 flex flex-col justify-between overflow-x-hidden p-4 md:p-8 selection:bg-cyber-green/20 selection:text-cyber-green">
      {/* Interactive Constellation Network Background */}
      <BackgroundGrid />

      {/* Floating System Success Notification Toast */}
      {currentToast && (
        <div
          className="fixed top-6 right-6 z-50 bg-[#16171d]/90 border border-cyber-green/30 px-4 py-3 rounded-xl flex items-center gap-3 text-xs font-mono shadow-lg shadow-cyber-green/5 animate-in slide-in-from-top-4 duration-300 backdrop-blur-md"
          id="system-notification-toast"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-ping" />
          <span className="text-white/40 font-bold uppercase">System:</span>
          <span className="text-white font-medium">{currentToast}</span>
        </div>
      )}

      {/* Main Content Layout Container */}
      <div className="w-full max-w-5xl mx-auto flex-grow flex flex-col justify-center">
        {/* Top Mini Metadata Bar */}
        <div
          className="flex items-center justify-between text-[10px] md:text-xs font-mono text-white/30 tracking-widest border-b border-white/5 pb-3 mb-6"
          id="top-metadata-bar"
        >
          <div className="hover:text-white transition-colors duration-200">
            RICHARD.2XY
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-cyber-green/90 font-semibold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-ping" />
              Selected
            </span>
            <span>2.4K VIEWS</span>
            <span className="transition-all duration-300">
              {followerCount} FOLLOWERS
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => triggerToast("Add action clicked. Formulating dynamic bio...")}
              className="hover:text-white transition-colors duration-200"
            >
              + ADD
            </button>
            <button
              onClick={() => triggerToast("Bio settings triggered.")}
              className="hover:text-white transition-colors duration-200"
            >
              + BIO
            </button>
          </div>
        </div>

        {/* Outer Layout Flex */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start" id="main-content-grid">
          
          {/* LEFT COLUMN: Main Profile Identity & Actions (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-5" id="left-column">
            
            {/* Header / Avatar Name Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 mb-2" id="profile-identity-section">
              {/* Profile Avatar Image Box */}
              <div className="relative flex-shrink-0">
                <ThreeDTilt maxTilt={20} scale={1.08} className="relative group">
                  {/* Glowing aura */}
                  <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl group-hover:bg-cyan-500/45 transition-all duration-500 opacity-80" />
                  
                  {/* Outer circle frame matching the screenshot's swirling cyber ring */}
                  <div className="relative w-28 h-28 rounded-full p-1.5 bg-gradient-to-tr from-cyan-500 via-teal-400 to-blue-500 animate-[spin_12s_linear_infinite] group-hover:scale-105 transition-transform duration-500 z-10 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                    <div className="w-full h-full rounded-full bg-[#0e0f12]" />
                  </div>

                  {/* Actual Avatar Image inside the swirling ring */}
                  <img
                    src="/src/assets/images/regenerated_image_1782311908590.png"
                    alt="Ryox Profile Avatar"
                    className="absolute inset-2 w-[100px] h-[100px] rounded-full object-cover z-20 transition-all duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                    id="main-profile-avatar"
                  />

                  {/* Do Not Disturb (DND) Red Status Indicator Circle */}
                  <span className="absolute bottom-1 right-1 w-7 h-7 rounded-full bg-[#f23f43] border-4 border-[#0e0f12] z-30 flex items-center justify-center shadow-lg" title="Do Not Disturb">
                    <span className="w-2.5 h-0.5 bg-[#0e0f12] rounded-full" />
                  </span>
                </ThreeDTilt>


              </div>

              {/* Text Details & Badges */}
              <div className="flex-grow pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 justify-center sm:justify-start">
                  <h1 className="font-display font-extrabold text-white text-3xl md:text-4xl tracking-tight uppercase leading-none">
                    RYOX____?? !
                  </h1>
                  
                  {/* Action row in the handle */}
                  <div className="flex items-center justify-center gap-1.5 bg-[#1e1f22]/60 px-2.5 py-1 rounded-lg border border-white/5">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold tracking-widest animate-pulse">SYSTEM_ACTIVE</span>
                  </div>
                </div>

                <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                  <p className="text-xs md:text-sm font-mono text-white/40 tracking-wider">
                    richmanaura • (RICHARD)
                  </p>
                  
                  {/* Discord Badge Icons resembling screenshot */}
                  <div className="flex items-center gap-1.5 ml-2 bg-[#1e1f22]/90 px-1.5 py-0.5 rounded border border-white/5" id="discord-badges">
                    {/* Active Developer Badge */}
                    <svg className="w-4.5 h-4.5 text-[#5865f2] fill-current" viewBox="0 0 24 24" title="Active Developer">
                      <path d="M12 2L4 6v6c0 5.25 3.42 10.16 8 11.5 4.58-1.34 8-6.25 8-11.5V6l-8-4zm0 14.5c-2.48 0-4.5-2.02-4.5-4.5s2.02-4.5 4.5-4.5 4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5z"/>
                    </svg>
                    {/* Server Booster / Nitro Badge */}
                    <svg className="w-4.5 h-4.5 text-[#ff73fa] fill-current" viewBox="0 0 24 24" title="Active Booster">
                      <path d="M12 2L2 9l10 13 10-13L12 2zm0 3.27L18.47 9 12 17.5 5.53 9 12 5.27z"/>
                    </svg>
                  </div>
                </div>

                {/* Add Friend, message and option action row like screenshot */}
                <div className="flex items-center justify-center sm:justify-start gap-2 mt-4" id="discord-actions-row">
                  <button
                    onClick={() => triggerToast("Add Friend Request sent to richmanaura (RYOX____?? !)")}
                    className="bg-[#5865f2] hover:bg-[#4752c4] active:bg-[#3c45a5] text-white font-medium text-xs px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 cursor-pointer shadow-md hover:shadow-indigo-500/10 hover:scale-[1.02]"
                    id="add-friend-action"
                  >
                    <UserPlus size={14} className="stroke-[2.5]" /> Add Friend
                  </button>

                  <button
                    onClick={() => triggerToast("Message session initialized with richmanaura...")}
                    className="bg-[#313338] hover:bg-[#3b3e45] text-white px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer border border-white/5 hover:border-white/10"
                    title="Send Direct Message"
                    id="dm-action-btn"
                  >
                    <MessageSquare size={14} />
                  </button>

                  <button
                    onClick={() => triggerToast("Options panel opened.")}
                    className="bg-[#313338] hover:bg-[#3b3e45] text-white px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer border border-white/5 hover:border-white/10"
                    title="More Options"
                    id="more-options-btn"
                  >
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Counter Statistics Row */}
            <StatsGrid likesCount={likesCount} />

            {/* Following Button & Quick Social Links bar */}
            <div className="flex gap-2.5 w-full items-center" id="following-bar-row">
              {/* Main toggleable Follow Button */}
              <button
                onClick={handleFollowingToggle}
                className={`flex-grow py-3 px-5 rounded-xl border text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  isFollowing
                    ? "bg-[#0b1c13] border-cyber-green/20 text-cyber-green hover:bg-[#0f291c] hover:border-cyber-green/40 shadow-[0_0_15px_rgba(0,255,102,0.05)]"
                    : "bg-white text-cyber-dark hover:bg-white/90 border-transparent shadow-md"
                }`}
                id="follow-toggle-btn"
              >
                {isFollowing ? (
                  <>
                    <Check size={13} className="stroke-[3px]" /> Following
                  </>
                ) : (
                  <>
                    <Plus size={13} className="stroke-[3px]" /> Follow Richard
                  </>
                )}
              </button>

              {/* Discord Quick Action */}
              <button
                onClick={() => {
                  setIsOnline(true);
                  triggerToast("Connected Discord. System status: ONLINE!");
                }}
                className="p-3 bg-cyber-card border border-cyber-border rounded-xl text-[#5865F2] hover:text-white hover:bg-[#5865F2] hover:border-transparent transition-all duration-300 cursor-pointer"
                title="Connect Discord Status"
                id="quick-discord-connect"
              >
                <MessageSquare size={16} />
              </button>

              {/* Instagram Quick Action */}
              <button
                onClick={() => triggerToast("Opening Instagram: @richard.webdev")}
                className="p-3 bg-cyber-card border border-cyber-border rounded-xl text-[#ec4899] hover:text-white hover:bg-[#ec4899] hover:border-transparent transition-all duration-300 cursor-pointer"
                title="View Instagram Portfolio"
                id="quick-instagram-view"
              >
                <Instagram size={16} />
              </button>
            </div>

            {/* Kendrick Lamar music player */}
            <ThreeDTilt maxTilt={6} scale={1.01} className="w-full">
              <MusicPlayer
                isPlaying={isMainPlayerPlaying}
                onPlayPauseToggle={handleMainPlayerPlay}
                otherPlayerPause={forceStopBottomPlayer}
              />
            </ThreeDTilt>

            {/* Interactive segmented selector for BOTS/PRODUCTS/SKILLS */}
            <ThreeDTilt maxTilt={5} scale={1.01} className="w-full">
              <DynamicTabs />
            </ThreeDTilt>

          </div>

          {/* RIGHT COLUMN: Discord Profile card */}
          <div className="flex flex-col gap-5" id="right-column">
            
            {/* Discord Widget component */}
            <ThreeDTilt maxTilt={10} scale={1.02} className="w-full">
              <DiscordProfileWidget
                avatarUrl="/src/assets/images/regenerated_image_1782311908590.png"
                isOnline={isOnline}
                onToggleStatus={() => {
                  const targetState = !isOnline;
                  setIsOnline(targetState);
                  triggerToast(`Ryox Discord status changed to: ${targetState ? "ONLINE" : "DND"}`);
                }}
              />
            </ThreeDTilt>

          </div>

        </div>

        {/* Centered Actions / Links at the bottom */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-white/5 pt-6" id="bottom-links-area">
          {/* MY WORKS action button */}
          <button
            onClick={() => setIsWorksOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-cyber-card/80 border border-cyber-border text-white/70 hover:text-white hover:border-white/20 hover:scale-[1.02] active:scale-[0.99] text-xs font-mono font-medium tracking-wider uppercase transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm"
            id="my-works-trigger"
          >
            <Folder size={13} className="text-white/40" /> My Works
          </button>

          {/* GIFTS FOR YOU ALL action button */}
          <button
            onClick={() => setIsGiftsOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-700/5 hover:from-amber-500/20 hover:to-amber-700/10 border border-amber-500/30 hover:border-amber-500/50 hover:scale-[1.02] active:scale-[0.99] text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 cursor-pointer text-amber-500 shadow-sm"
            id="gifts-trigger"
          >
            <Sparkles size={13} className="animate-pulse" /> Gifts for You All
          </button>
        </div>

      </div>



      {/* Works Bento Grid Popup Modal */}
      <WorksModal isOpen={isWorksOpen} onClose={() => setIsWorksOpen(false)} />

      {/* Digital Rewards Preset Gift Modal */}
      <GiftsModal isOpen={isGiftsOpen} onClose={() => setIsGiftsOpen(false)} />

    </main>
  );
}
