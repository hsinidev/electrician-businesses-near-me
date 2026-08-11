"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { NavigationHeader } from "@/components/NavigationHeader";
import { EnterpriseFooter } from "@/components/EnterpriseFooter";
import { WebGLAnimation } from "@/components/WebGLAnimation";
import { ShieldCheck, Cpu, ArrowRight, Zap, Info, Shield } from "lucide-react";

interface TechData {
  title: string;
  tagline: string;
  desc: string;
  animationType: "iot" | "cctv" | "fire" | "alarm" | "network" | "electronics" | "access" | "api" | "bms" | "ups";
  img1: string;
  img2: string;
  features: string[];
  specs: { label: string; value: string }[];
  compliance: string[];
  architectureSummary: string;
}

interface TechnologyViewProps {
  data: TechData;
  tech: string;
  division?: "high-voltage" | "low-voltage";
}

export const TechnologyView: React.FC<TechnologyViewProps> = ({ data, tech, division = "low-voltage" }) => {
  const [mode, setMode] = useState<"HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED">(
    division === "high-voltage" ? "HIGH_VOLTAGE" : "LOW_VOLTAGE"
  );

  // Set the global theme matching the division
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", division === "high-voltage" ? "HIGH_VOLTAGE" : "LOW_VOLTAGE");
  }, [division]);

  return (
    <div className="min-h-screen bg-[#05070c] text-white flex flex-col font-mono selection:bg-accent selection:text-black">
      {/* Navigation Header */}
      <NavigationHeader mode={mode} setMode={setMode} />

      {/* Hero section with WebGL Background */}
      <main className="flex-1 pt-28 pb-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-white/40 mb-6">
          <Link href="/" className="hover:text-accent transition-colors duration-200">VOLTEDGE</Link>
          <span>/</span>
          <span className="text-white/60 uppercase">{division === "high-voltage" ? "HIGH-VOLTAGE" : "LOW-VOLTAGE"}</span>
          <span>/</span>
          <span className="text-accent uppercase font-bold">{tech.replace(/-/g, " ")}</span>
        </div>

        {/* Hero Banner Grid */}
        <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-zinc-950/80 p-8 md:p-12 mb-12 shadow-[0_0_30px_var(--accent-glow)]">
          {/* Animated Canvas */}
          <WebGLAnimation type={data.animationType} />

          {/* HUD Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/30" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/30" />

          {/* Grid visual overlay */}
          <div className="absolute top-4 right-4 flex items-center gap-3 bg-black/40 border border-white/5 px-4 py-2 rounded-md">
            <span className="w-2 h-2 bg-accent rounded-full diagnostic-pulse" />
            <span className="text-[10px] text-white/50 tracking-widest uppercase">SYSTEM: ONLINE</span>
          </div>

          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-accent/10 border border-accent/30 text-accent text-[10px] uppercase font-bold tracking-widest mb-6">
              {division === "high-voltage" ? (
                <>
                  <Zap className="w-3 h-3 animate-pulse" /> High-Voltage Division
                </>
              ) : (
                <>
                  <Cpu className="w-3 h-3" /> Low-Voltage Division
                </>
              )}
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight uppercase leading-tight mb-4">
              {data.title}
            </h1>
            <p className="text-md md:text-lg text-accent font-semibold mb-6 tracking-wide">
              {data.tagline}
            </p>
            <p className="text-sm md:text-md text-white/70 leading-relaxed font-mono">
              {data.desc}
            </p>
          </div>
        </div>

        {/* Dynamic Bento Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Column 1: Core capabilities list */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="rounded-xl border border-white/5 bg-zinc-950/40 p-6 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-white tracking-wider uppercase mb-6 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-accent" /> Core Capabilities
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data.features.map((feature, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs font-bold mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-xs text-white/70 leading-relaxed">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Internal Architecture Callout */}
              <div className="mt-8 pt-6 border-t border-white/5 flex gap-4 items-start bg-black/20 p-4 rounded-lg border border-accent/10">
                <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider block mb-1">Architecture Summary</span>
                  <p className="text-[11px] text-white/50 leading-relaxed">{data.architectureSummary}</p>
                </div>
              </div>
            </div>
            
            {/* Asset Images Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Concept render card */}
              <div className="group rounded-xl border border-white/5 bg-zinc-950/40 p-6 flex flex-col gap-4">
                <span className="text-[9px] text-accent/60 uppercase tracking-widest font-bold">Asset // Conceptual 3D Model</span>
                <div className="relative aspect-video rounded-lg overflow-hidden border border-white/5 bg-black">
                  <Image 
                    src={data.img1} 
                    alt={`${data.title} concept render`} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[9px] text-white/60">
                    {division === "high-voltage" ? (
                      <Zap className="w-2.5 h-2.5 text-accent animate-pulse" />
                    ) : (
                      <Shield className="w-2.5 h-2.5 text-accent" />
                    )} Model R-019
                  </div>
                </div>
                <h3 className="text-xs font-bold text-white uppercase mt-2">Industrial Schematic Blueprint</h3>
                <p className="text-[10px] text-white/40 leading-relaxed">
                  Generated CAD-grade conceptual mapping showing spatial tolerances and sensor grid alignment.
                </p>
              </div>

              {/* Implementation dashboard card */}
              <div className="group rounded-xl border border-white/5 bg-zinc-950/40 p-6 flex flex-col gap-4">
                <span className="text-[9px] text-accent/60 uppercase tracking-widest font-bold">Asset // Software Interface</span>
                <div className="relative aspect-video rounded-lg overflow-hidden border border-white/5 bg-black">
                  <Image 
                    src={data.img2} 
                    alt={`${data.title} dashboard interface`} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[9px] text-white/60">
                    <Zap className="w-2.5 h-2.5 text-accent" /> Active Feed
                  </div>
                </div>
                <h3 className="text-xs font-bold text-white uppercase mt-2">HMI Operations Dashboard</h3>
                <p className="text-[10px] text-white/40 leading-relaxed">
                  High-fidelity software mock interface rendering continuous log outputs and warning logic.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Tech specs & standards */}
          <div className="flex flex-col gap-8">
            {/* Tech spec panel */}
            <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-white tracking-wider uppercase mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
                  {division === "high-voltage" ? (
                    <Zap className="w-4 h-4 text-accent" />
                  ) : (
                    <Cpu className="w-4 h-4 text-accent" />
                  )} Tech Specifications
                </h2>
                
                <div className="flex flex-col gap-4">
                  {data.specs.map((spec, i) => (
                    <div key={i} className="flex justify-between border-b border-white/5 pb-2 text-[11px]">
                      <span className="text-white/40 uppercase">{spec.label}</span>
                      <span className="text-accent font-semibold text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compliance grid inside specs */}
              <div className="mt-8">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-4">Division Certifications</span>
                <div className="flex flex-wrap gap-2">
                  {data.compliance.map((comp, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-accent/5 border border-accent/20 text-[9px] text-accent font-semibold uppercase">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote Action Panel */}
            <div className="rounded-xl border border-accent/20 bg-gradient-to-br from-zinc-950 to-zinc-900/60 p-6 md:p-8 flex-1 flex flex-col justify-between relative overflow-hidden group">
              {/* background vector */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-300" />
              
              <div>
                <h2 className="text-md font-bold text-white tracking-wider uppercase mb-4">
                  Estimate Project Scope
                </h2>
                <p className="text-xs text-white/60 leading-relaxed font-mono mb-6">
                  Ready to calculate budget bounds, square footage factors, and deployment urgency timelines for this scope?
                </p>
              </div>

              <Link 
                href={division === "high-voltage" ? "/?mode=HIGH_VOLTAGE#estimator" : "/?mode=LOW_VOLTAGE#estimator"}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-accent text-black font-bold uppercase text-xs rounded hover:bg-white transition-colors duration-300 shadow-[0_0_15px_var(--accent-glow-strong)] hover:shadow-none"
              >
                Launch Scope Estimator <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>

      </main>

      {/* Enterprise Footer */}
      <EnterpriseFooter />
    </div>
  );
};
