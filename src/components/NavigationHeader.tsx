"use client";
import React, { useState } from "react";
import { Zap, Cpu, Activity, ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

interface NavigationHeaderProps {
  mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED";
  setMode: (mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED") => void;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({ mode, setMode }) => {
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [isLvDropdownOpen, setIsLvDropdownOpen] = useState(false);
  const [isHvDropdownOpen, setIsHvDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const handleModeChange = (newMode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED") => {
    setMode(newMode);
    if (!isHome) {
      router.push(`/?mode=${newMode}`);
    }
  };

  const lvTechPages = [
    { name: "IoT & Sensors", slug: "iot-internet-of-things" },
    { name: "CCTV Surveillance", slug: "cctv-surveillance" },
    { name: "Fire & Safety", slug: "fire-systems" },
    { name: "Intrusion Alarms", slug: "intrusion-alarms" },
    { name: "Fiber Routing", slug: "network-switching" },
    { name: "PLC Electronics", slug: "industrial-electronics" },
    { name: "Biometric Access", slug: "automatic-access-control" },
    { name: "SCADA & APIs", slug: "industrial-api-scada" },
    { name: "BMS Automation", slug: "building-management-systems" },
    { name: "UPS Backup Power", slug: "uninterruptible-backup-power" },
  ];

  const hvTechPages = [
    { name: "Grid Substations", slug: "substation-installation" },
    { name: "Transformer Testing", slug: "transformer-maintenance" },
    { name: "HV Switchgear", slug: "switchgear-systems" },
    { name: "Overhead Distribution", slug: "overhead-distribution" },
    { name: "Underground Cabling", slug: "underground-trenching" },
    { name: "Backup Generators", slug: "backup-generators" },
    { name: "Capacitor Banks", slug: "capacitor-banks" },
    { name: "Protective Relays", slug: "protective-relays" },
    { name: "Grounding Grids", slug: "grounding-systems" },
    { name: "Motor Controls (MCC)", slug: "motor-control-centers" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
      {/* Left: SVG Logo with rotating elements */}
      <Link 
        href="/"
        className="flex items-center gap-3 cursor-pointer group"
        onMouseEnter={() => setIsLogoHovered(true)}
        onMouseLeave={() => setIsLogoHovered(false)}
        onClick={() => {
          if (isHome) {
            setMode("SYNCHRONIZED_COMBINED");
            window.history.pushState({}, "", "/");
          }
        }}
      >
        <div className="relative w-10 h-10 flex items-center justify-center">
          {/* Rotating outer shutter / tech circle */}
          <svg 
            viewBox="0 0 100 100" 
            className={`absolute w-full h-full text-accent transition-transform duration-1000 ${
              isLogoHovered ? "rotate-180 scale-110" : mode === "SYNCHRONIZED_COMBINED" ? "animate-spin" : "rotate-0"
            }`}
            style={{ animationDuration: "12s" }}
          >
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="30 15 10 15" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
          </svg>
          
          {/* Inner core changing shapes */}
          {mode === "HIGH_VOLTAGE" && <Zap className="w-5 h-5 text-accent animate-pulse relative z-10" />}
          {mode === "LOW_VOLTAGE" && <Cpu className="w-5 h-5 text-accent animate-pulse relative z-10" />}
          {mode === "SYNCHRONIZED_COMBINED" && <Activity className="w-5 h-5 text-accent animate-pulse relative z-10" />}
        </div>
        
        <div className="flex flex-col">
          <span className="font-mono font-bold text-lg tracking-wider text-white">
            VOLT<span className="text-accent transition-colors duration-300">EDGE</span>
          </span>
          <span className="text-[9px] text-white/50 tracking-[0.25em] font-mono leading-none -mt-1">
            ENGINEERING
          </span>
        </div>
      </Link>

      {/* Center: Anchor Links */}
      <nav className="flex items-center gap-6 md:gap-8 text-xs font-mono tracking-widest text-white/70 uppercase">
        <Link href={isHome ? "#infrastructure" : "/#infrastructure"} className="hover:text-accent transition-colors duration-300">
          Infrastructure
        </Link>
        <Link href={isHome ? "#tech-systems" : "/#tech-systems"} className="hover:text-accent transition-colors duration-300">
          Tech Systems
        </Link>

        {/* HV Power Dropdown */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHvDropdownOpen(true)}
          onMouseLeave={() => setIsHvDropdownOpen(false)}
        >
          <button 
            className="hover:text-accent transition-colors duration-300 flex items-center gap-1 focus:outline-none cursor-pointer"
            aria-expanded={isHvDropdownOpen}
          >
            HV Power <ChevronDown className="w-3 h-3" />
          </button>
          
          {isHvDropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 z-50">
              <div className="bg-[#05070c]/95 backdrop-blur-md border border-[#FF6B00]/20 shadow-[0_4px_20px_rgba(255,107,0,0.15)] rounded-md py-2 animate-fade-in">
                <div className="grid grid-cols-1 gap-0.5">
                  {hvTechPages.map((page) => (
                    <Link
                      key={page.slug}
                      href={`/high-voltage/${page.slug}`}
                      className="px-4 py-2 text-[10px] tracking-wide text-white/80 hover:text-[#FF6B00] hover:bg-[#FF6B00]/5 transition-all duration-150 border-l border-transparent hover:border-[#FF6B00] block"
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* LV Tech Dropdown */}
        <div 
          className="relative"
          onMouseEnter={() => setIsLvDropdownOpen(true)}
          onMouseLeave={() => setIsLvDropdownOpen(false)}
        >
          <button 
            className="hover:text-accent transition-colors duration-300 flex items-center gap-1 focus:outline-none cursor-pointer"
            aria-expanded={isLvDropdownOpen}
          >
            LV Cyber <ChevronDown className="w-3 h-3" />
          </button>
          
          {isLvDropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 z-50">
              <div className="bg-[#05070c]/95 backdrop-blur-md border border-[#00E5FF]/20 shadow-[0_4px_20px_rgba(0,229,255,0.15)] rounded-md py-2 animate-fade-in">
                <div className="grid grid-cols-1 gap-0.5">
                  {lvTechPages.map((page) => (
                    <Link
                      key={page.slug}
                      href={`/low-voltage/${page.slug}`}
                      className="px-4 py-2 text-[10px] tracking-wide text-white/80 hover:text-[#00E5FF] hover:bg-[#00E5FF]/5 transition-all duration-150 border-l border-transparent hover:border-[#00E5FF] block"
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <Link href={isHome ? "#3d-visualizer" : "/#3d-visualizer"} className="hover:text-accent transition-colors duration-300">
          3D Visualizer
        </Link>
        <Link href={isHome ? "#estimator" : "/#estimator"} className="hover:text-accent transition-colors duration-300">
          Estimator
        </Link>
      </nav>

      {/* Right: Diagnostic badge & Three-way toggle slider */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* Status Badge */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/30 border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 diagnostic-pulse" />
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
            Active Contracts Available
          </span>
        </div>

        {/* Three-position Slider */}
        <div 
          className="relative flex bg-black/50 p-1 rounded-full border border-white/10 w-72 h-9 select-none"
          role="radiogroup"
          aria-label="Select System Domain"
        >
          {/* Active selection sliding backdrop */}
          <div 
            className="absolute top-1 bottom-1 rounded-full bg-accent/20 border border-accent/30 shadow-[0_0_10px_var(--accent-glow)] transition-all duration-300 ease-out"
            style={{
              left: mode === "HIGH_VOLTAGE" ? "4px" : mode === "LOW_VOLTAGE" ? "98px" : "192px",
              width: "90px",
            }}
          />

          <button 
            role="radio"
            aria-checked={mode === "HIGH_VOLTAGE"}
            onClick={() => handleModeChange("HIGH_VOLTAGE")}
            className={`flex-1 flex items-center justify-center gap-1 text-[10px] font-mono font-bold tracking-wider z-10 transition-colors duration-300 uppercase ${
              mode === "HIGH_VOLTAGE" ? "text-accent" : "text-white/60 hover:text-white"
            }`}
          >
            <Zap className="w-3 h-3" />
            HV Power
          </button>

          <button 
            role="radio"
            aria-checked={mode === "LOW_VOLTAGE"}
            onClick={() => handleModeChange("LOW_VOLTAGE")}
            className={`flex-1 flex items-center justify-center gap-1 text-[10px] font-mono font-bold tracking-wider z-10 transition-colors duration-300 uppercase ${
              mode === "LOW_VOLTAGE" ? "text-accent" : "text-white/60 hover:text-white"
            }`}
          >
            <Cpu className="w-3 h-3" />
            LV Cyber
          </button>

          <button 
            role="radio"
            aria-checked={mode === "SYNCHRONIZED_COMBINED"}
            onClick={() => handleModeChange("SYNCHRONIZED_COMBINED")}
            className={`flex-1 flex items-center justify-center gap-1 text-[10px] font-mono font-bold tracking-wider z-10 transition-colors duration-300 uppercase ${
              mode === "SYNCHRONIZED_COMBINED" ? "text-accent" : "text-white/60 hover:text-white"
            }`}
          >
            <Activity className="w-3 h-3" />
            SYNC Grid
          </button>
        </div>
      </div>
    </header>
  );
};

