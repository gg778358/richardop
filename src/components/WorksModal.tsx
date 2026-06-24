import { X, ExternalLink, Star, Code, Cpu } from "lucide-react";

interface WorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  stars: number;
  views: string;
}

export default function WorksModal({ isOpen, onClose }: WorksModalProps) {
  if (!isOpen) return null;

  const projects: Project[] = [
    {
      title: "Hades-Bot v4.0",
      category: "Discord Bots",
      description: "A highly resilient modular moderation & music bot supporting multi-guild shard caching.",
      tech: ["Python", "discord.py", "Redis", "Lavalink"],
      stars: 124,
      views: "1.2k"
    },
    {
      title: "Neon-Shell IDE",
      category: "Web App",
      description: "An elegant, interactive in-browser developer code sandbox with sandboxed execution.",
      tech: ["React", "Typescript", "WebAssembly", "Tailwind"],
      stars: 342,
      views: "4.5k"
    },
    {
      title: "zel.py Compiler",
      category: "Libraries",
      description: "Speed-focused Python pre-processor creating ultra-fast microservices configurations.",
      tech: ["Rust", "Python", "C++"],
      stars: 88,
      views: "890"
    },
    {
      title: "Apollo Dashboard",
      category: "Fullstack",
      description: "A high-frequency cryptocurrency metrics monitor and orderbook visualization hub.",
      tech: ["Next.js", "GraphQL", "D3.js", "PostgreSQL"],
      stars: 215,
      views: "3.1k"
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      id="works-modal-overlay"
    >
      {/* Dark background overlay */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      />

      {/* Modal content container */}
      <div
        className="relative bg-cyber-dark border border-white/10 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200"
        id="works-modal-container"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5 bg-cyber-card/50">
          <div>
            <h2 className="font-display font-bold text-white text-lg tracking-tight flex items-center gap-2">
              <Cpu className="text-cyber-green animate-pulse" size={18} />
              Featured Works
            </h2>
            <p className="text-xs text-white/40 mt-1">Explore some of my popular modules, bots, and websites.</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors duration-200"
            id="works-modal-close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Project Grid */}
        <div className="p-6 overflow-y-auto flex-grow grid grid-cols-1 md:grid-cols-2 gap-4" id="projects-bento-grid">
          {projects.map((p, idx) => (
            <div
              key={idx}
              className="bg-cyber-card border border-white/5 rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-cyber-green/30 hover:shadow-[0_0_15px_rgba(0,255,102,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-mono font-semibold tracking-wider text-cyber-green bg-cyber-green/10 border border-cyber-green/10 px-2 py-0.5 rounded-md uppercase">
                    {p.category}
                  </span>
                  <div className="flex items-center gap-3 text-white/30 text-xs font-mono">
                    <span className="flex items-center gap-1">
                      <Star size={11} className="text-amber-500 fill-amber-500" />
                      {p.stars}
                    </span>
                    <span>{p.views} views</span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-white text-base tracking-tight mb-2">
                  {p.title}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed mb-4">
                  {p.description}
                </p>
              </div>

              <div>
                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {p.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-mono text-white/40 bg-white/2 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <button
                  onClick={() => alert(`Simulating connection to ${p.title} repositories...`)}
                  className="w-full py-2 bg-white/5 hover:bg-cyber-green/10 hover:text-cyber-green hover:border-cyber-green/20 border border-white/5 rounded-lg text-xs font-mono font-medium text-white/70 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Code size={13} /> View Repository <ExternalLink size={11} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info line */}
        <div className="p-4 bg-cyber-card/30 border-t border-white/5 text-center text-[10px] font-mono text-white/30">
          Source code is compiled securely via node container environment.
        </div>
      </div>
    </div>
  );
}
