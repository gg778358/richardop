import { useState } from "react";

interface SubStat {
  value: number | string;
  label: string;
}

export default function DynamicTabs() {
  const [activeTab, setActiveTab] = useState<"bots" | "products" | "skills">("bots");

  const botsData: SubStat[] = [
    { value: 25, label: "total" },
    { value: 10, label: "music" },
    { value: 5, label: "rule" },
    { value: 3, label: "system" },
    { value: 1, label: "automod" },
    { value: 1, label: "nsfw" },
  ];

  const productsData: SubStat[] = [
    { value: 50, label: "total" },
    { value: 12, label: "templates" },
    { value: 18, label: "scripts" },
    { value: 8, label: "bot codes" },
    { value: 12, label: "assets" },
  ];

  const skillsData: SubStat[] = [
    { value: "expert", label: "next.js" },
    { value: "expert", label: "typescript" },
    { value: "advanced", label: "python" },
    { value: "expert", label: "tailwind" },
    { value: "advanced", label: "web dev" },
    { value: "expert", label: "databases" },
  ];

  const renderData = () => {
    switch (activeTab) {
      case "bots":
        return botsData;
      case "products":
        return productsData;
      case "skills":
        return skillsData;
    }
  };

  return (
    <div className="w-full flex flex-col gap-4" id="dynamic-tabs-container">
      {/* Segmented Control */}
      <div className="flex bg-cyber-card/60 border border-cyber-border rounded-xl p-1 gap-1" id="tab-buttons">
        <button
          onClick={() => setActiveTab("bots")}
          className={`flex-1 text-center py-2 text-xs font-mono font-medium tracking-wider uppercase rounded-lg transition-all duration-300 ${
            activeTab === "bots"
              ? "bg-[#202126] text-white shadow-sm border border-white/5"
              : "text-white/40 hover:text-white/80"
          }`}
          id="tab-btn-bots"
        >
          bots
        </button>
        <button
          onClick={() => setActiveTab("products")}
          className={`flex-1 text-center py-2 text-xs font-mono font-medium tracking-wider uppercase rounded-lg transition-all duration-300 ${
            activeTab === "products"
              ? "bg-[#202126] text-white shadow-sm border border-white/5"
              : "text-white/40 hover:text-white/80"
          }`}
          id="tab-btn-products"
        >
          products
        </button>
        <button
          onClick={() => setActiveTab("skills")}
          className={`flex-1 text-center py-2 text-xs font-mono font-medium tracking-wider uppercase rounded-lg transition-all duration-300 ${
            activeTab === "skills"
              ? "bg-[#202126] text-white shadow-sm border border-white/5"
              : "text-white/40 hover:text-white/80"
          }`}
          id="tab-btn-skills"
        >
          skills
        </button>
      </div>

      {/* Stats row */}
      <div
        className="grid grid-cols-3 sm:grid-cols-6 gap-2 bg-cyber-card border border-cyber-border rounded-xl p-4 transition-all duration-300"
        id="sub-stats-grid"
      >
        {renderData().map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center p-2 group hover:bg-white/2 rounded-lg transition-all duration-200"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <span className="font-display font-semibold text-white text-base md:text-lg group-hover:scale-105 transition-transform duration-300">
              {item.value}
            </span>
            <span className="text-[9px] md:text-[10px] font-mono font-medium text-white/30 tracking-wider uppercase mt-1">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
