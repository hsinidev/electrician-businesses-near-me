"use client";
import React, { useState } from "react";
import { Zap, Mail, Phone, MapPin, Copy, Check, ShieldAlert, Cpu } from "lucide-react";
import Link from "next/link";

export const EnterpriseFooter: React.FC = () => {
  const [copiedLicense, setCopiedLicense] = useState<string | null>(null);

  const copyLicense = (licenseCode: string) => {
    navigator.clipboard.writeText(licenseCode);
    setCopiedLicense(licenseCode);
    setTimeout(() => setCopiedLicense(null), 2000);
  };

  return (
    <footer className="w-full bg-[#05070c] border-t border-white/5 py-16 px-6 md:px-12 relative cockpit-dot-grid">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Info and Brand */}
          <div className="md:col-span-1 select-none font-mono">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <Zap className="w-5 h-5 text-accent animate-pulse" />
                <div className="absolute inset-0 bg-accent/20 blur-sm rounded-full" />
              </div>
              <span className="font-bold text-white text-sm uppercase tracking-widest">VoltEdge Engineering</span>
            </div>
            
            <p className="text-[10px] text-white/50 leading-relaxed uppercase">
              Principal industrial contractor powering heavy manufacturing, grid operations, and enterprise cybernetic infrastructure.
            </p>

            <div className="flex flex-col gap-2 mt-6">
              <span className="text-[10px] text-white/30 uppercase tracking-widest block">System Diagnostics</span>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span>GRID: CONNECTED / STANDBY_ON</span>
              </div>
            </div>
          </div>

          {/* Column 2: HV Divisions */}
          <div className="font-mono text-xs">
            <h4 className="font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-[#FF6B00]" />
              HV Infrastructure
            </h4>
            <ul className="flex flex-col gap-2.5 text-white/50 uppercase text-[10px]">
              <li><Link href="/high-voltage/substation-installation" className="hover:text-white transition-colors cursor-pointer block">Utility Grid Substation Connect</Link></li>
              <li><Link href="/high-voltage/motor-control-centers" className="hover:text-white transition-colors cursor-pointer block">Three-Phase Motor Balancing</Link></li>
              <li><Link href="/high-voltage/backup-generators" className="hover:text-white transition-colors cursor-pointer block">Megawatt ATS Generator Arrays</Link></li>
              <li><Link href="/high-voltage/transformer-maintenance" className="hover:text-white transition-colors cursor-pointer block">Transformer Oil & Thermal Diagnostics</Link></li>
            </ul>
          </div>

          {/* Column 3: LV Divisions */}
          <div className="font-mono text-xs">
            <h4 className="font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
              LV Tech Systems
            </h4>
            <ul className="flex flex-col gap-2.5 text-white/50 uppercase text-[10px]">
              <li><Link href="/low-voltage/network-switching" className="hover:text-white transition-colors cursor-pointer block">Structured OTDR Fiber Backbones</Link></li>
              <li><Link href="/low-voltage/cctv-surveillance" className="hover:text-white transition-colors cursor-pointer block">Perimeter AI Thermal Surveillance</Link></li>
              <li><Link href="/low-voltage/automatic-access-control" className="hover:text-white transition-colors cursor-pointer block">Biometric Access Gate Loops</Link></li>
              <li><Link href="/low-voltage/industrial-api-scada" className="hover:text-white transition-colors cursor-pointer block">Enterprise LAN Routing Matrix</Link></li>
            </ul>
          </div>

          {/* Column 4: Contractor Credentials & Copy license */}
          <div className="font-mono text-xs">
            <h4 className="font-bold text-white uppercase tracking-widest mb-4">
              Contractor Licensing
            </h4>
            <div className="flex flex-col gap-3">
              {/* License 1 */}
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] text-white/40 uppercase block leading-none">HV Grid Operator Lic</span>
                  <span className="text-xs font-bold text-white font-mono uppercase block mt-1">
                    HV-10023-A
                  </span>
                </div>
                <button
                  onClick={() => copyLicense("HV-10023-A")}
                  className="w-7 h-7 rounded bg-white/5 flex items-center justify-center text-white/50 hover:text-white cursor-pointer hover:bg-white/10 transition-all"
                  title="Copy Licence Code"
                >
                  {copiedLicense === "HV-10023-A" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* License 2 */}
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] text-white/40 uppercase block leading-none">LV Security Operator Lic</span>
                  <span className="text-xs font-bold text-white font-mono uppercase block mt-1">
                    LV-98242-S
                  </span>
                </div>
                <button
                  onClick={() => copyLicense("LV-98242-S")}
                  className="w-7 h-7 rounded bg-white/5 flex items-center justify-center text-white/50 hover:text-white cursor-pointer hover:bg-white/10 transition-all"
                  title="Copy Licence Code"
                >
                  {copiedLicense === "LV-98242-S" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Standards Grid */}
        <div className="border-t border-white/5 pt-10 pb-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <ShieldAlert className="w-4 h-4 text-accent animate-pulse" />
            <span className="font-mono text-xs text-white/50 tracking-[0.2em] uppercase">Compliance & Auditing Standards</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
            {/* Standard 1 */}
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[10px] text-accent font-bold block mb-1 uppercase">NFPA 70E Compliant</span>
              <span className="text-[9px] text-white/40 leading-relaxed uppercase block">
                Electrical Safety in the Workplace. Enforced live-line procedures, PPE Category 4 compliance, and boundary calculations.
              </span>
            </div>

            {/* Standard 2 */}
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[10px] text-accent font-bold block mb-1 uppercase">OSHA Part 1910</span>
              <span className="text-[9px] text-white/40 leading-relaxed uppercase block">
                Occupational Safety standards for general industry. Lockout/Tagout (LOTO) protocols, hazard communications, and machine guard audits.
              </span>
            </div>

            {/* Standard 3 */}
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[10px] text-accent font-bold block mb-1 uppercase">BICSI Standards</span>
              <span className="text-[9px] text-white/40 leading-relaxed uppercase block">
                Telecommunications design and integration standards. Certified RCDD pathway routing, cabling distribution, and rack layouts.
              </span>
            </div>

            {/* Standard 4 */}
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[10px] text-accent font-bold block mb-1 uppercase">NDAA Section 889</span>
              <span className="text-[9px] text-white/40 leading-relaxed uppercase block">
                Federal procurement compliance. 100% clean-chain surveillance hardware, non-blacklist microprocessors, and secure firmware bounds.
              </span>
            </div>
          </div>
        </div>

        {/* Developer Signature Block */}
        <div className="border-t border-white/5 pt-10 pb-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-zinc-950 to-zinc-900/20 p-6 rounded-xl border border-accent/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-accent/30 shadow-[0_0_15px_var(--accent-glow-strong)] flex-shrink-0 bg-zinc-900">
              <img
                src="/HSINI.jfif"
                alt="HSINI MOHAMED"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-accent/5" />
            </div>
            <div>
              <span className="text-[9px] text-accent uppercase tracking-widest font-bold block mb-0.5">Lead Systems Architect & Developer</span>
              <h4 className="text-sm font-bold text-white tracking-wider font-mono">HSINI MOHAMED</h4>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 text-[10px] text-white/50 relative z-10 font-mono">
            <a href="https://iot.hsini.dev" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all duration-200 flex items-center gap-1.5 cursor-pointer">
              <Cpu className="w-3.5 h-3.5 text-accent" /> iot.hsini.dev
            </a>
            <a href="mailto:contact@hsini.dev" className="hover:text-accent transition-all duration-200 flex items-center gap-1.5 cursor-pointer">
              <Mail className="w-3.5 h-3.5 text-accent" /> contact@hsini.dev
            </a>
            <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all duration-200 flex items-center gap-1.5 cursor-pointer">
              <svg className="w-3.5 h-3.5 fill-current text-accent" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/hsinidev/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all duration-200 flex items-center gap-1.5 cursor-pointer">
              <svg className="w-3.5 h-3.5 fill-current text-accent" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        {/* Bottom Contacts & copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase text-white/40">
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> 848 Grid Interconnect Blvd, Dallas TX</span>
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> +1 (800) 555-VOLT</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> dispatch@hsini.dev</span>
          </div>

          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} VoltEdge Engineering. All rights reserved.</p>
            <p className="text-[9px] text-white/20 mt-1">NFPA 70E / OSHA Certified Contractor Group</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
