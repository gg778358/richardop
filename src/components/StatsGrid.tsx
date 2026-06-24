import { useEffect, useState, ReactNode } from "react";
import { Eye, FolderGit2, GitFork, Package, Heart } from "lucide-react";
import ThreeDTilt from "./ThreeDTilt";

interface StatProps {
  label: string;
  value: number;
  icon: ReactNode;
  format?: (v: number) => string;
}

function StatCard({ label, value, icon, format }: StatProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // 1.2s animation
    const increment = Math.ceil(value / (duration / 16)); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  const formatted = format ? format(displayValue) : displayValue.toString();

  return (
    <ThreeDTilt className="flex-1 min-w-[90px] md:min-w-0" maxTilt={15} scale={1.05}>
      <div
        className="h-full bg-cyber-card border border-cyber-border rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-white/15 card-glow shadow-3d-ambient"
        id={`stat-card-${label.toLowerCase()}`}
      >
        <div className="text-white/40 mb-2 transition-transform duration-300 hover:scale-110">
          {icon}
        </div>
        <div className="font-display font-bold text-lg md:text-xl text-white tracking-tight">
          {formatted}
        </div>
        <div className="text-[10px] md:text-xs font-mono font-medium text-white/30 tracking-wider uppercase mt-1">
          {label}
        </div>
      </div>
    </ThreeDTilt>
  );
}

interface StatsGridProps {
  likesCount: number;
}

export default function StatsGrid({ likesCount }: StatsGridProps) {
  return (
    <div className="grid grid-cols-5 gap-2 md:gap-3 w-full" id="stats-grid">
      <StatCard
        label="views"
        value={1461}
        icon={<Eye size={18} />}
        format={(v) => v.toLocaleString()}
      />
      <StatCard
        label="projects"
        value={50}
        icon={<FolderGit2 size={18} />}
      />
      <StatCard
        label="repos"
        value={45}
        icon={<GitFork size={18} />}
      />
      <StatCard
        label="products"
        value={50}
        icon={<Package size={18} />}
      />
      <StatCard
        label="likes"
        value={likesCount}
        icon={<Heart size={18} className={likesCount > 22 ? "text-red-500 fill-red-500" : ""} />}
      />
    </div>
  );
}
