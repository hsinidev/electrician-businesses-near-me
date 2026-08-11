"use client";
import React, { useRef } from "react";
import { 
  ShieldAlert, 
  Layers, 
  Camera, 
  KeyRound, 
  Network, 
  Workflow, 
  ServerCrash 
} from "lucide-react";

import Link from "next/link";

interface ServiceCard {
  id: string;
  title: string;
  spec: string;
  metrics: string;
  discipline: "HV" | "LV";
  icon: React.ReactNode;
  spanClass: string;
  href?: string;
}

interface LiveGridServiceDashboardProps {
  mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED";
}

export const LiveGridServiceDashboard: React.FC<LiveGridServiceDashboardProps> = ({ mode }) => {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const services: ServiceCard[] = [
    {
      id: "hv_substation",
      title: "Substation & Transformer Installations",
      spec: "Up to 34.5kV distribution, high-voltage switchgear installations, and utility grid interconnects.",
      metrics: "NFPA 70E Standard Compliant",
      discipline: "HV",
      icon: <Layers className="w-6 h-6 text-[#FF6B00]" />,
      spanClass: "col-span-1 md:col-span-2",
      href: "/high-voltage/substation-installation",
    },
    {
      id: "lv_cctv",
      title: "AI-Integrated Surveillance Systems",
      spec: "High-density thermal IP camera arrays, computerized license plate recognition, and edge-AI alert structures.",
      metrics: "Zero-latency storage backbones",
      discipline: "LV",
      icon: <Camera className="w-6 h-6 text-[#00E5FF]" />,
      spanClass: "col-span-1",
      href: "/low-voltage/cctv-surveillance",
    },
    {
      id: "lv_access",
      title: "Biometric & Enterprise Access Control",
      spec: "Smart badge, RFID, facial recognition turnstiles, and remote cloud-based perimeter control dashboards.",
      metrics: "Encrypted AES-256 access loops",
      discipline: "LV",
      icon: <KeyRound className="w-6 h-6 text-[#00E5FF]" />,
      spanClass: "col-span-1",
      href: "/low-voltage/automatic-access-control",
    },
    {
      id: "hv_three_phase",
      title: "Three-Phase Power Distribution",
      spec: "Heavy machinery busway duct runs, industrial motor control centers, and phase balancing.",
      metrics: "Zero Phase-Sway Guarantee",
      discipline: "HV",
      icon: <Workflow className="w-6 h-6 text-[#FF6B00]" />,
      spanClass: "col-span-1 md:col-span-2",
      href: "/high-voltage/motor-control-centers",
    },
    {
      id: "hv_generators",
      title: "Emergency Generator Systems",
      spec: "Megawatt-class backup diesel/gas generators, automatic transfer switches (ATS), and UPS integration.",
      metrics: "Under-10-Second Transfer Speed",
      discipline: "HV",
      icon: <ServerCrash className="w-6 h-6 text-[#FF6B00]" />,
      spanClass: "col-span-1",
      href: "/high-voltage/backup-generators",
    },
    {
      id: "lv_networks",
      title: "Structured Fiber Optic Networks",
      spec: "Single-mode and multi-mode backbone installations, server room rack termination, and certified OTDR performance reports.",
      metrics: "Cat6A & Multi-Gig certified",
      discipline: "LV",
      icon: <Network className="w-6 h-6 text-[#00E5FF]" />,
      spanClass: "col-span-1 md:col-span-2",
      href: "/low-voltage/network-switching",
    },
  ];

  return (
    <section id="infrastructure" className="w-full py-20 px-6 md:px-12 bg-black/40 cockpit-dot-grid relative">
      <div id="tech-systems" className="absolute -top-[100px]" />
      {/* Visual background separation lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 bg-accent rounded-full transition-colors duration-300" />
              <span className="font-mono text-xs text-white/50 tracking-[0.2em] uppercase">Core Specialties</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold font-mono text-white tracking-tight uppercase">
              Grid Infrastructure & Cyber Systems
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-white/50">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#FF6B00]/20 border border-[#FF6B00]/40 rounded" /> HV Power</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#00E5FF]/20 border border-[#00E5FF]/40 rounded" /> LV Cyber</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#10B981]/20 border border-[#10B981]/40 rounded" /> Synchronized</span>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            // Determine dimming effect based on mode
            const isDimmed = 
              (mode === "HIGH_VOLTAGE" && service.discipline !== "HV") ||
              (mode === "LOW_VOLTAGE" && service.discipline !== "LV");

            const cardAccentColor = service.discipline === "HV" ? "rgba(255, 107, 0, 0.15)" : "rgba(0, 229, 255, 0.15)";
            const borderHoverColor = service.discipline === "HV" ? "group-hover:border-[#FF6B00]" : "group-hover:border-[#00E5FF]";

            const CardContent = (
              <>
                {/* Visual grid structure marks */}
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/10" />

                {/* Top: Icon + Title */}
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center relative">
                    {service.icon}
                    <div className="absolute inset-0 rounded-lg bg-current opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ color: service.discipline === "HV" ? "#FF6B00" : "#00E5FF" }} />
                  </div>
                  
                  <div>
                    <h3 className="font-mono font-bold text-lg md:text-xl text-white group-hover:text-accent transition-colors duration-300 uppercase">
                      {service.title}
                    </h3>
                    <p className="text-xs text-white/60 font-mono mt-2 leading-relaxed">
                      {service.spec}
                    </p>
                  </div>
                </div>

                {/* Bottom: Metrics / Specs */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-white/40 tracking-wider uppercase">Compliance Standard</span>
                  <div className="flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-white/50" />
                    <span className="text-[10px] font-mono text-white font-semibold uppercase tracking-wider">
                      {service.metrics}
                    </span>
                  </div>
                </div>

                {/* Subtle border highlight on card hover */}
                <div className={`absolute inset-0 border border-transparent rounded-xl transition-colors duration-500 pointer-events-none ${borderHoverColor}`} />
              </>
            );

            const cardClasses = `group relative overflow-hidden rounded-xl border border-white/5 bg-zinc-950/70 p-6 md:p-8 flex flex-col justify-between min-h-[220px] transition-all duration-500 ease-out-expo ${service.spanClass} ${
              isDimmed ? "opacity-30 blur-[0.5px] scale-[0.98] pointer-events-none" : "opacity-100 scale-100 cursor-pointer"
            }`;

            const cardStyle = {
              backgroundImage: "radial-gradient(250px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), " + cardAccentColor + ", transparent 80%)"
            };

            if (service.href && !isDimmed) {
              return (
                <Link
                  key={service.id}
                  href={service.href}
                  ref={(el) => {
                    if (el) cardsRef.current[index] = el as unknown as HTMLDivElement;
                  }}
                  onMouseMove={handleMouseMove}
                  className={cardClasses}
                  style={cardStyle}
                >
                  {CardContent}
                </Link>
              );
            }

            return (
              <div
                key={service.id}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                onMouseMove={handleMouseMove}
                className={cardClasses}
                style={cardStyle}
              >
                {CardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
