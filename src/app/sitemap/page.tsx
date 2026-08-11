"use client";
import React, { useState, useEffect } from "react";
import { NavigationHeader } from "@/components/NavigationHeader";
import { EnterpriseFooter } from "@/components/EnterpriseFooter";
import { Zap, Cpu, Compass, FileCode, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function HTMLSitemap() {
  const [mode, setMode] = useState<"HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED">("SYNCHRONIZED_COMBINED");

  // Sync dataset variable theme state with HTML body
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
  }, [mode]);

  const lvTechPages = [
    { name: "Industrial IoT & Sensors", slug: "iot-internet-of-things", desc: "IIoT sensor networks, telemetry pipelines, and predictive machinery diagnostics." },
    { name: "AI Surveillance & CCTV", slug: "cctv-surveillance", desc: "Machine-vision camera matrices, thermal border guards, and RAID-6 NVR archives." },
    { name: "Addressable Fire Systems", slug: "fire-systems", desc: "Early warning VESDA aspiration loops and addressable panel zone configurations." },
    { name: "Intrusion Alarms & Security", slug: "intrusion-alarms", desc: "Perimeter microwave barriers, dual-tech PIR sensors, and AES-256 monitoring." },
    { name: "Structured Fiber Networks", slug: "network-switching", desc: "High-density single-mode/multimode fiber routing and layer-3 switches." },
    { name: "Industrial PLCs & Electronics", slug: "industrial-electronics", desc: "Programmable logic controllers, custom VFD drive panels, and motorMCC wiring." },
    { name: "Automatic Access Control", slug: "automatic-access-control", desc: "Secure OSDP badge readers, turnstiles, and biometric facial access points." },
    { name: "SCADA & Industrial APIs", slug: "industrial-api-scada", desc: "OPC UA middleware pipelines, HMI screens, and database logging architectures." },
    { name: "BMS Building Management", slug: "building-management-systems", desc: "BACnet HVAC energy efficiency grids and VAV air damper automation." },
    { name: "Uninterruptible Backup Power", slug: "uninterruptible-backup-power", desc: "Double-conversion online UPS systems and backup lithium cell configurations." },
  ];

  const hvTechPages = [
    { name: "Grid Substations Engineering", slug: "substation-installation", desc: "High-voltage containment yards, rigid busbar engineering, and GSU transformers." },
    { name: "Transformer Maintenance & DGA", slug: "transformer-maintenance", desc: "Dissolved gas chromatography, Doble power factor sweeps, and oil filtration." },
    { name: "HV Switchgear Systems", slug: "switchgear-systems", desc: "Metal-clad SF6 gas insulated switchgear and vacuum protective breakers." },
    { name: "Overhead Distribution Lines", slug: "overhead-distribution", desc: "Pole line structures, tension conductor sag calculations, and recloser setups." },
    { name: "Underground Cabling & Trenches", slug: "underground-trenching", desc: "Concrete duct bank arrays, medium-voltage cold-shrinks, and PD sweeps." },
    { name: "Backup Generators & ATS", slug: "backup-generators", desc: "Multi-megawatt diesel power stations and closed-transition transfer units." },
    { name: "Capacitor Banks & PF Correction", slug: "capacitor-banks", desc: "Automatic capacitor grids, detuned reactors, and harmonic filter blocks." },
    { name: "Protective Relaying & Studies", slug: "protective-relays", desc: "Schweitzer SEL microprocessors, coordination curves, and IEC 61850 logic." },
    { name: "Grounding Grids & Protection", slug: "grounding-systems", desc: "IEEE-80 copper grids, soil resistivity Wenner testing, and lighting rods." },
    { name: "Motor Control Centers (MCC)", slug: "motor-control-centers", desc: "draw-out starter units, harmonic line filters, and variable speed motors." },
  ];

  return (
    <div className="min-h-screen bg-[#05070c] text-white flex flex-col font-mono selection:bg-accent selection:text-black">
      {/* Dynamic Header */}
      <NavigationHeader mode={mode} setMode={setMode} />

      <main className="flex-1 pt-28 pb-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-white/40 mb-6">
          <Link href="/" className="hover:text-accent transition-colors duration-200">VOLTEDGE</Link>
          <span>/</span>
          <span className="text-white/60">INDEX</span>
          <span>/</span>
          <span className="text-accent uppercase font-bold">SITEMAP</span>
        </div>

        {/* Header HUD Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-950/80 p-8 md:p-12 mb-12 shadow-[0_0_30px_rgba(255,255,255,0.02)]">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/10" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/10" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/10" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/10" />

          <div className="absolute top-4 right-4 flex items-center gap-3 bg-black/40 border border-white/5 px-4 py-2 rounded-md">
            <span className="w-2 h-2 bg-emerald-500 rounded-full diagnostic-pulse" />
            <span className="text-[10px] text-white/50 tracking-widest uppercase">CRAWLER STATUS: INDEXED</span>
          </div>

          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 text-white/60 text-[10px] uppercase font-bold tracking-widest mb-6">
              <Compass className="w-3 h-3" /> Navigation Hub
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase leading-tight mb-4">
              SITE MAP DIRECTORY
            </h1>
            <p className="text-xs md:text-sm text-white/50 leading-relaxed max-w-xl">
              Centralized index mapping of high-voltage transmission divisions and low-voltage cybersecurity systems. Use the index nodes below to explore specific industrial engineering scopes.
            </p>
          </div>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* High Voltage Grid - Orange Color Accent */}
          <div className="rounded-xl border border-white/5 bg-zinc-950/30 p-6 md:p-8 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B00]/5 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-xl font-bold text-[#FF6B00] tracking-wider uppercase mb-6 flex items-center gap-2 pb-3 border-b border-white/10">
              <Zap className="w-5 h-5 animate-pulse" /> HIGH-VOLTAGE POWER DIVISION
            </h2>

            <div className="flex flex-col gap-4">
              {hvTechPages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/high-voltage/${page.slug}`}
                  className="group block p-4 rounded-lg bg-black/40 border border-white/5 hover:border-[#FF6B00]/30 hover:bg-[#FF6B00]/5 transition-all duration-300"
                >
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-sm font-bold text-white group-hover:text-[#FF6B00] transition-colors duration-200 uppercase tracking-wide">
                      {page.name}
                    </h3>
                    <span className="text-[9px] text-[#FF6B00]/60 bg-[#FF6B00]/10 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      HV-POWER
                    </span>
                  </div>
                  <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors duration-200 leading-relaxed font-mono">
                    {page.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Low Voltage Grid - Cyan Color Accent */}
          <div className="rounded-xl border border-white/5 bg-zinc-950/30 p-6 md:p-8 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-xl font-bold text-[#00E5FF] tracking-wider uppercase mb-6 flex items-center gap-2 pb-3 border-b border-white/10">
              <Cpu className="w-5 h-5" /> LOW-VOLTAGE CYBER DIVISION
            </h2>

            <div className="flex flex-col gap-4">
              {lvTechPages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/low-voltage/${page.slug}`}
                  className="group block p-4 rounded-lg bg-black/40 border border-white/5 hover:border-[#00E5FF]/30 hover:bg-[#00E5FF]/5 transition-all duration-300"
                >
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-sm font-bold text-white group-hover:text-[#00E5FF] transition-colors duration-200 uppercase tracking-wide">
                      {page.name}
                    </h3>
                    <span className="text-[9px] text-[#00E5FF]/60 bg-[#00E5FF]/10 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      LV-CYBER
                    </span>
                  </div>
                  <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors duration-200 leading-relaxed font-mono">
                    {page.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Global Utilities Box */}
        <div className="mt-12 rounded-xl border border-white/5 bg-zinc-950/20 p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-4 items-start">
            <FileCode className="w-6 h-6 text-white/40 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-1">System Files & Metadata</h3>
              <p className="text-xs text-white/40 leading-relaxed max-w-lg">
                VoltEdge outputs automated machine-readable sitemaps for diagnostic crawlers. Verify sitemap configurations directly at the XML endpoint.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Link 
              href="/sitemap.xml" 
              target="_blank"
              className="px-4 py-2 border border-white/10 rounded text-xs text-white/60 hover:text-white hover:border-white/30 transition-all duration-200 flex items-center gap-2"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> View XML Sitemap
            </Link>
            <Link 
              href="/"
              className="px-4 py-2 bg-accent text-black rounded text-xs font-bold uppercase hover:bg-white transition-all duration-200"
            >
              Return Home
            </Link>
          </div>
        </div>

      </main>

      {/* Footer */}
      <EnterpriseFooter />
    </div>
  );
}
