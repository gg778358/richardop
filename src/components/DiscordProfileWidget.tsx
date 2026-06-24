import { useState, FormEvent } from "react";
import { Plus, User, Check } from "lucide-react";

interface DiscordProfileWidgetProps {
  avatarUrl: string;
  isOnline: boolean;
  onToggleStatus: () => void;
}

export default function DiscordProfileWidget({ avatarUrl, isOnline, onToggleStatus }: DiscordProfileWidgetProps) {
  const [tags, setTags] = useState<string[]>([
    "Full developer",
    "Web Creator",
    "Hacker",
    "Code. Create. Solve."
  ]);
  const [newTag, setNewTag] = useState("");
  const [isAddingTag, setIsAddingTag] = useState(false);

  const handleAddTag = (e: FormEvent) => {
    e.preventDefault();
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
      setIsAddingTag(false);
    }
  };

  return (
    <div
      className="bg-[#0e0f12] border border-cyber-border rounded-2xl overflow-hidden w-full max-w-sm shadow-xl transition-all duration-300 hover:border-white/10"
      id="discord-widget-container"
    >
      {/* Profile Header Banner */}
      <div className="h-24 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 relative p-4 flex justify-between items-start">
        <div className="font-mono text-[10px] text-white/40 font-semibold tracking-wider uppercase">
          # 1234XYZ
        </div>
        
        {/* Toggle Status Pill */}
        <button
          onClick={onToggleStatus}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[9px] font-mono font-bold tracking-wider transition-all duration-300 ${
            isOnline
              ? "bg-cyber-green/10 border-cyber-green/20 text-cyber-green"
              : "bg-white/5 border-white/10 text-white/40"
          }`}
          title="Click to toggle status"
          id="status-toggle-pill"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-cyber-green" : "bg-white/25"}`}></span>
          {isOnline ? "ONLINE" : "OFFLINE"}
        </button>
      </div>

      {/* Profile Info Area */}
      <div className="px-5 pb-5 relative">
        {/* Overlapping Avatar */}
        <div className="relative -mt-10 mb-4 inline-block">
          <img
            src={avatarUrl}
            alt="Richard profile avatar"
            className="w-20 h-20 rounded-full border-4 border-[#0e0f12] object-cover bg-cyber-card"
            referrerPolicy="no-referrer"
            id="discord-avatar-img"
          />
          {/* Status Indicator circle */}
          <span
            className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-4 border-[#0e0f12] transition-colors duration-300 ${
              isOnline ? "bg-[#23a55a]" : "bg-[#f23f43]"
            }`}
          />
        </div>

        {/* Name and customizable trigger */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display font-bold text-white text-lg tracking-tight flex items-center gap-1.5">
              RYOX____?? !
              <span className="text-[#5865f2] font-light text-sm">✧</span>
            </h3>
            <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
              richmanaura
            </p>
          </div>

          {/* Add custom tag button */}
          <button
            onClick={() => setIsAddingTag(!isAddingTag)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all duration-200 text-xs font-mono font-medium"
            id="add-tag-btn"
          >
            <Plus size={11} /> Add Tag
          </button>
        </div>

        {/* Inline form to add tags */}
        {isAddingTag && (
          <form onSubmit={handleAddTag} className="mb-4 flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="Enter tag or bio detail..."
              maxLength={40}
              className="flex-grow bg-cyber-card border border-white/10 rounded-lg px-3 py-1 text-xs text-white focus:outline-none focus:border-white/25 font-mono"
              autoFocus
            />
            <button
              type="submit"
              className="p-1 rounded-lg bg-cyber-green/20 text-cyber-green border border-cyber-green/20 hover:bg-cyber-green/30"
            >
              <Check size={14} />
            </button>
          </form>
        )}

        {/* About me static sections mapped dynamically from state */}
        <div className="border-t border-white/5 pt-4">
          <div className="text-[10px] font-mono font-semibold tracking-wider text-white/30 uppercase mb-2">
            About Me
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-[#16171d] border border-white/5 text-[11px] text-white/70 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
