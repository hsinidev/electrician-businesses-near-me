"use client";
import React, { useState, useEffect } from "react";
import { Zap, Cpu, Activity, ArrowRight, ArrowLeft, BarChart3, CheckSquare, Sparkles, Building } from "lucide-react";

interface EstimatorState {
  discipline: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED";
  facilityType: "manufacturing" | "warehouse" | "data_center" | "enterprise_office" | "healthcare";
  sqFootage: number;
  systems: string[];
  urgency: "immediate" | "planning_phase" | "maintenance_contract";
}

interface B2BQuickQuoteEstimatorProps {
  mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED";
}

const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    let startTimestamp: number | null = null;
    const startVal = displayValue;
    const endVal = value;
    const duration = 800; // ms
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.floor(easeProgress * (endVal - startVal) + startVal);
      setDisplayValue(current);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [value]);

  return (
    <span className="font-mono text-3xl md:text-5xl font-bold tracking-tight text-accent transition-all duration-300">
      {displayValue.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
    </span>
  );
};

export const B2BQuickQuoteEstimator: React.FC<B2BQuickQuoteEstimatorProps> = ({ mode }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<EstimatorState>({
    discipline: "SYNCHRONIZED_COMBINED",
    facilityType: "warehouse",
    sqFootage: 50000,
    systems: [],
    urgency: "planning_phase",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Synchronize initial discipline with header mode
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      discipline: mode,
    }));
  }, [mode]);

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  // Pricing constants
  const baseFacilityCosts = {
    manufacturing: 25000,
    warehouse: 15000,
    data_center: 45000,
    enterprise_office: 20000,
    healthcare: 35000,
  };

  const facilityLabels = {
    manufacturing: "Heavy Manufacturing",
    warehouse: "Distribution Warehouse",
    data_center: "Data Center Matrix",
    enterprise_office: "Enterprise Corporate HQ",
    healthcare: "Medical Campus / Biotech Lab",
  };

  const addOnSystemCosts: Record<string, number> = {
    hv_utility: 12000,
    hv_ats: 28000,
    hv_phase: 8500,
    lv_cctv: 14000,
    lv_biometrics: 9500,
    lv_otdr: 4000,
  };

  const addOnLabels: Record<string, string> = {
    hv_utility: "Utility Interconnect Array (34.5kV)",
    hv_ats: "ATS Megawatt Generator Backup",
    hv_phase: "Phase Balancer Power Array",
    lv_cctv: "AI Thermal Camera Surveillance Grid",
    lv_biometrics: "Biometric Control Access Loops",
    lv_otdr: "Structured OTDR Fiber Backbone",
  };

  const urgencyModifiers = {
    immediate: 1.25,
    planning_phase: 1.0,
    maintenance_contract: 0.9,
  };

  // Math Calculations
  const base = baseFacilityCosts[formData.facilityType];
  const sqFootageCost = formData.sqFootage * 12.5;
  const systemsCost = formData.systems.reduce((acc, curr) => acc + (addOnSystemCosts[curr] || 0), 0);
  const totalRaw = base + sqFootageCost + systemsCost;
  const modifier = urgencyModifiers[formData.urgency];
  const estimatedCost = Math.round(totalRaw * modifier);

  // Secondary metrics
  const engineeringHours = Math.round((formData.sqFootage / 450) + (formData.systems.length * 24));
  
  const getCopperWeight = () => {
    let baseWeight = formData.sqFootage * 0.004; // tons
    if (formData.discipline === "HIGH_VOLTAGE" || formData.discipline === "SYNCHRONIZED_COMBINED") baseWeight += 1.8;
    return Number(baseWeight.toFixed(2));
  };

  const getFiberDistance = () => {
    if (formData.discipline === "HIGH_VOLTAGE") return 0;
    let distance = formData.sqFootage * 0.008; // miles
    if (formData.discipline === "SYNCHRONIZED_COMBINED") distance *= 0.6; // fused routing reduction
    return Number((distance + 0.3).toFixed(2));
  };

  const handleSystemToggle = (systemId: string) => {
    setFormData((prev) => {
      const active = prev.systems.includes(systemId);
      const newSystems = active
        ? prev.systems.filter((id) => id !== systemId)
        : [...prev.systems, systemId];
      return { ...prev, systems: newSystems };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="estimator" className="w-full py-24 px-6 md:px-12 bg-black/60 relative cockpit-grid">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12 select-none">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-accent transition-colors duration-300" />
            <span className="font-mono text-xs text-white/50 tracking-[0.2em] uppercase">B2B Quote Matrix</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold font-mono text-white tracking-tight uppercase">
            Interactive Cost & Material Estimator
          </h2>
          <p className="text-xs text-white/50 font-mono mt-2 max-w-md">
            Outline your industrial project scope for real-time cost generation and technical material sizing.
          </p>
        </div>

        {/* Outer Estimator glass box */}
        <div className="glass-panel border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative">
          
          {/* Progress bar */}
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-8">
            <div 
              className="bg-accent h-full transition-all duration-500 ease-out" 
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          {!isSubmitted ? (
            <div>
              {/* STEP 1: Discipline selection */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">
                  <h3 className="font-mono font-bold text-white text-lg uppercase mb-6 flex items-center gap-2">
                    <span className="text-accent">01.</span> Select Engineering Domain
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, discipline: "HIGH_VOLTAGE" })}
                      className={`p-6 rounded-xl border flex flex-col items-center text-center gap-4 transition-all duration-300 hover:bg-white/5 cursor-pointer ${
                        formData.discipline === "HIGH_VOLTAGE" 
                          ? "border-[#FF6B00] bg-[#FF6B00]/5 text-white" 
                          : "border-white/5 bg-black/40 text-white/60"
                      }`}
                    >
                      <Zap className="w-8 h-8 text-[#FF6B00] animate-pulse" />
                      <div>
                        <span className="font-mono font-bold text-sm uppercase block">High-Voltage</span>
                        <span className="text-[10px] font-mono text-white/40 mt-1 block">Heavy grid power, switchgears, compliance</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, discipline: "LOW_VOLTAGE" })}
                      className={`p-6 rounded-xl border flex flex-col items-center text-center gap-4 transition-all duration-300 hover:bg-white/5 cursor-pointer ${
                        formData.discipline === "LOW_VOLTAGE" 
                          ? "border-[#00E5FF] bg-[#00E5FF]/5 text-white" 
                          : "border-white/5 bg-black/40 text-white/60"
                      }`}
                    >
                      <Cpu className="w-8 h-8 text-[#00E5FF] animate-pulse" />
                      <div>
                        <span className="font-mono font-bold text-sm uppercase block">Low-Voltage</span>
                        <span className="text-[10px] font-mono text-white/40 mt-1 block">Surveillance grids, access control, fiber</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, discipline: "SYNCHRONIZED_COMBINED" })}
                      className={`p-6 rounded-xl border flex flex-col items-center text-center gap-4 transition-all duration-300 hover:bg-white/5 cursor-pointer ${
                        formData.discipline === "SYNCHRONIZED_COMBINED" 
                          ? "border-[#10B981] bg-[#10B981]/5 text-white" 
                          : "border-white/5 bg-black/40 text-white/60"
                      }`}
                    >
                      <Activity className="w-8 h-8 text-[#10B981] animate-pulse" />
                      <div>
                        <span className="font-mono font-bold text-sm uppercase block">Combined Scope</span>
                        <span className="text-[10px] font-mono text-white/40 mt-1 block">Dual-grid synchronization and active optimization</span>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Facility classification and range slider */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">
                  <h3 className="font-mono font-bold text-white text-lg uppercase mb-6 flex items-center gap-2">
                    <span className="text-accent">02.</span> Facility Dimensions & Classification
                  </h3>
                  
                  <div className="flex flex-col gap-6">
                    {/* Facility dropdown */}
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs text-white/50 uppercase flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5" />
                        Facility Classification
                      </label>
                      <select
                        value={formData.facilityType}
                        onChange={(e) => setFormData({ ...formData, facilityType: e.target.value as any })}
                        className="bg-black/50 border border-white/10 rounded-lg h-11 px-4 text-xs font-mono text-white focus:outline-none focus:border-accent cursor-pointer transition-colors"
                      >
                        {Object.entries(facilityLabels).map(([key, label]) => (
                          <option key={key} value={key} className="bg-zinc-950 text-white">
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Square footage slider */}
                    <div className="flex flex-col gap-4 mt-2">
                      <div className="flex justify-between items-center font-mono">
                        <label className="text-xs text-white/50 uppercase">Total Covered Footprint</label>
                        <span className="text-sm font-bold text-accent">
                          {formData.sqFootage.toLocaleString()} Sq. Ft.
                        </span>
                      </div>
                      <div className="relative pb-2">
                        <input 
                          type="range" 
                          min="5000" 
                          max="500000" 
                          step="5000"
                          value={formData.sqFootage}
                          onChange={(e) => setFormData({ ...formData, sqFootage: Number(e.target.value) })}
                          className="w-full relative z-10"
                        />
                        {/* Cyber Tick Marks */}
                        <div className="absolute left-[3px] right-[3px] top-[14px] flex justify-between pointer-events-none px-[2px]">
                          {[...Array(11)].map((_, i) => {
                            const tickVal = 5000 + i * 49500;
                            return (
                              <span 
                                key={i} 
                                className={`w-[1px] h-1.5 transition-colors duration-300 ${
                                  formData.sqFootage >= tickVal ? "bg-accent/60" : "bg-white/10"
                                }`} 
                              />
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex justify-between text-[10px] font-mono text-white/30">
                        <span>5,000 SQ FT</span>
                        <span>250,000 SQ FT</span>
                        <span>500,000 SQ FT</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: System parameter checkboxes */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">
                  <h3 className="font-mono font-bold text-white text-lg uppercase mb-6 flex items-center gap-2">
                    <span className="text-accent">03.</span> Select System Parameters
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* HV Toggles (Orange theme) */}
                    {(formData.discipline === "HIGH_VOLTAGE" || formData.discipline === "SYNCHRONIZED_COMBINED") && (
                      <div className="flex flex-col gap-3">
                        <span className="font-mono text-xs font-bold text-[#FF6B00] tracking-wider uppercase border-b border-white/5 pb-2">
                          High-Voltage Deliverables
                        </span>
                        
                        <div className="flex flex-col gap-2">
                          {["hv_utility", "hv_ats", "hv_phase"].map((sysId) => (
                            <button
                              key={sysId}
                              type="button"
                              onClick={() => handleSystemToggle(sysId)}
                              className={`flex items-center gap-3 p-3 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                                formData.systems.includes(sysId)
                                  ? "border-[#FF6B00]/40 bg-[#FF6B00]/5 text-white"
                                  : "border-white/5 bg-black/40 text-white/50 hover:text-white"
                              }`}
                            >
                              <CheckSquare className={`w-4 h-4 transition-colors ${formData.systems.includes(sysId) ? "text-[#FF6B00]" : "text-white/20"}`} />
                              <span className="text-xs font-mono">{addOnLabels[sysId]}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* LV Toggles (Cyan theme) */}
                    {(formData.discipline === "LOW_VOLTAGE" || formData.discipline === "SYNCHRONIZED_COMBINED") && (
                      <div className="flex flex-col gap-3">
                        <span className="font-mono text-xs font-bold text-[#00E5FF] tracking-wider uppercase border-b border-white/5 pb-2">
                          Low-Voltage Deliverables
                        </span>
                        
                        <div className="flex flex-col gap-2">
                          {["lv_cctv", "lv_biometrics", "lv_otdr"].map((sysId) => (
                            <button
                              key={sysId}
                              type="button"
                              onClick={() => handleSystemToggle(sysId)}
                              className={`flex items-center gap-3 p-3 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                                formData.systems.includes(sysId)
                                  ? "border-[#00E5FF]/40 bg-[#00E5FF]/5 text-white"
                                  : "border-white/5 bg-black/40 text-white/50 hover:text-white"
                              }`}
                            >
                              <CheckSquare className={`w-4 h-4 transition-colors ${formData.systems.includes(sysId) ? "text-[#00E5FF]" : "text-white/20"}`} />
                              <span className="text-xs font-mono">{addOnLabels[sysId]}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Urgency selector dropdown */}
                  <div className="flex flex-col gap-2 mt-6">
                    <label className="font-mono text-xs text-white/50 uppercase">Deployment Timeline</label>
                    <select
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value as any })}
                      className="bg-black/50 border border-white/10 rounded-lg h-11 px-4 text-xs font-mono text-white focus:outline-none focus:border-accent cursor-pointer transition-colors"
                    >
                      <option value="immediate" className="bg-zinc-950 text-white">Immediate Dispatch (&lt; 30 Days)</option>
                      <option value="planning_phase" className="bg-zinc-950 text-white">Planning & Engineering Phase (1-6 Months)</option>
                      <option value="maintenance_contract" className="bg-zinc-950 text-white">Recurring Long-Term Service Agreement</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 4: Live estimation dashboard & Submission */}
              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">
                  <h3 className="font-mono font-bold text-white text-lg uppercase mb-6 flex items-center gap-2">
                    <span className="text-accent">04.</span> Budget & Material Spec Matrix
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Live animated cost counter display */}
                    <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-black/50 border border-white/5 text-center min-h-[180px]">
                      <span className="text-[10px] font-mono text-white/40 tracking-[0.2em] uppercase mb-2">Estimated Build Out Cost</span>
                      <AnimatedNumber value={estimatedCost} />
                      <span className="text-[9px] font-mono text-white/30 uppercase mt-4 block">
                        Based on local {facilityLabels[formData.facilityType]} indexes
                      </span>
                    </div>

                    {/* Technical resources breakdown */}
                    <div className="flex flex-col gap-3 font-mono">
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-xs text-white/50 uppercase">Engineering labor</span>
                        <span className="text-xs font-bold text-white uppercase">{engineeringHours} Hours</span>
                      </div>
                      
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-xs text-white/50 uppercase">Estimated copper weight</span>
                        <span className="text-xs font-bold text-white uppercase">{getCopperWeight()} Tons</span>
                      </div>

                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-xs text-white/50 uppercase">Fiber optic routing</span>
                        <span className="text-xs font-bold text-white uppercase">
                          {getFiberDistance() > 0 ? `${getFiberDistance()} Miles` : "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between pb-2">
                        <span className="text-xs text-white/50 uppercase">Timeline factor</span>
                        <span className="text-xs font-bold text-accent uppercase tracking-wider">
                          {formData.urgency.replace("_", " ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Submission form */}
                  <form onSubmit={handleSubmit} className="mt-8 border-t border-white/5 pt-6 flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder="Enterprise Contact Name" 
                        required 
                        className="bg-black/50 border border-white/10 rounded-lg h-11 px-4 text-xs font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-accent"
                      />
                      <input 
                        type="email" 
                        placeholder="Corporate Email Address" 
                        required 
                        className="bg-black/50 border border-white/10 rounded-lg h-11 px-4 text-xs font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="w-full flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-xs font-mono font-bold tracking-widest text-black bg-accent border border-transparent shadow-[0_0_10px_var(--accent-glow-strong)] transition-all duration-300 hover:scale-[1.01] cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 fill-black" />
                      Request Taskforce Proposal
                    </button>
                  </form>
                </div>
              )}

              {/* Navigation button controls */}
              <div className="flex justify-between items-center mt-8 border-t border-white/5 pt-6">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={step === 1}
                  className={`flex items-center gap-2 font-mono text-xs tracking-widest text-white/70 uppercase hover:text-white transition-colors cursor-pointer ${
                    step === 1 ? "opacity-30 cursor-not-allowed" : ""
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase hover:text-white transition-colors cursor-pointer"
                  >
                    Next Step
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            // Success State display
            <div className="flex flex-col items-center text-center py-12 animate-in fade-in zoom-in-95 duration-300 font-mono">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6">
                <Activity className="w-8 h-8 text-emerald-400 diagnostic-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Scope Dispatched Successfully</h3>
              <p className="text-xs text-white/50 max-w-sm leading-relaxed mb-6">
                Our principal industrial estimators have queued your parameters. A contractor taskforce will coordinate deployment parameters inside 4 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setStep(1);
                }}
                className="flex items-center justify-center gap-2 h-10 px-6 rounded-lg text-xs font-mono font-bold tracking-widest text-white border border-white/10 hover:border-accent transition-colors duration-300 cursor-pointer"
              >
                Recalculate Estimate
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
