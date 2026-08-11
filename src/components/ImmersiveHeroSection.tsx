"use client";
import React, { useState, useEffect, useRef } from "react";
import { SplitText } from "./SplitText";
import { Zap, Cpu, Shield, ArrowDown } from "lucide-react";
import gsap from "gsap";

interface ImmersiveHeroSectionProps {
  mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED";
  setMode: (mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED") => void;
}

export const ImmersiveHeroSection: React.FC<ImmersiveHeroSectionProps> = ({ mode, setMode }) => {
  const [hoveredZone, setHoveredZone] = useState<"HV" | "LV" | null>(null);
  const hvCanvasRef = useRef<HTMLCanvasElement>(null);
  const lvCanvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hvColRef = useRef<HTMLDivElement>(null);
  const lvColRef = useRef<HTMLDivElement>(null);

  // Determine active visual layout widths
  const activeFocus = hoveredZone || (mode === "HIGH_VOLTAGE" ? "HV" : mode === "LOW_VOLTAGE" ? "LV" : null);
  
  // GSAP split-screen column width animation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        gsap.killTweensOf([hvColRef.current, lvColRef.current]);
        gsap.set([hvColRef.current, lvColRef.current], { clearProps: "width" });
      } else {
        triggerWidthAnimation();
      }
    };

    const triggerWidthAnimation = () => {
      if (window.innerWidth < 768) return;
      let targetHV = 50;
      let targetLV = 50;

      if (activeFocus === "HV") {
        targetHV = 65;
        targetLV = 35;
      } else if (activeFocus === "LV") {
        targetHV = 35;
        targetLV = 65;
      }

      gsap.to(hvColRef.current, {
        width: `${targetHV}%`,
        duration: 0.8,
        ease: "power4.out",
        overwrite: "auto"
      });

      gsap.to(lvColRef.current, {
        width: `${targetLV}%`,
        duration: 0.8,
        ease: "power4.out",
        overwrite: "auto"
      });
    };

    triggerWidthAnimation();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [activeFocus]);

  // High Voltage Spark background animation
  useEffect(() => {
    const canvas = hvCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Sparks array
    const sparks: Array<{
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;
    }> = [];

    const createSpark = () => {
      sparks.push({
        x: Math.random() * width,
        y: height + 20,
        length: Math.random() * 40 + 10,
        speed: Math.random() * 4 + 2,
        opacity: Math.random() * 0.8 + 0.2,
        angle: (Math.random() * 20 - 10) * (Math.PI / 180) - Math.PI / 2, // upwards with slight sway
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid
      ctx.strokeStyle = "rgba(255, 107, 0, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw sparks
      if (Math.random() < 0.15) createSpark();
      
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 107, 0, ${s.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.moveTo(s.x, s.y);
        
        // Calculate endpoint based on angle and length
        const endX = s.x + Math.cos(s.angle) * s.length;
        const endY = s.y + Math.sin(s.angle) * s.length;
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Update position
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        
        // Spark fading and flickering
        s.opacity -= 0.005;
        if (Math.random() < 0.1) s.opacity = Math.random(); // flicker

        // Remove dead sparks
        if (s.y < -50 || s.opacity <= 0) {
          sparks.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Low Voltage Cyber Mesh background animation
  useEffect(() => {
    const canvas = lvCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Nodes array
    const nodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    // Initialize nodes
    const nodeCount = 45;
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = "rgba(0, 229, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw lines between nearby nodes
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 100) {
            const alpha = (1 - dist / 100) * 0.15;
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = "rgba(0, 229, 255, 0.6)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        // Update positions
        n.x += n.vx;
        n.y += n.vy;

        // Bounce off walls
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // GSAP entry animations for buttons and description panel
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-desc-panel",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.4 }
      );
      gsap.fromTo(
        ".hero-cta-btn",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)", stagger: 0.1, delay: 0.6 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Determine landing page headers
  const getHeadline = () => {
    if (mode === "HIGH_VOLTAGE") return "Wired for Raw Power.";
    if (mode === "LOW_VOLTAGE") return "Wired for Smart Intelligence.";
    return "Synchronized Electrical Engineering.";
  };

  const getSubheadline = () => {
    if (mode === "HIGH_VOLTAGE") {
      return "Heavy grid distribution, transformer substations, and industrial switchgear compliance.";
    }
    if (mode === "LOW_VOLTAGE") {
      return "Enterprise cybersecurity surveillance grids, biometric locks, and optical fiber backbones.";
    }
    return "Consolidating raw electrical infrastructure and network-embedded control systems under one unified contract.";
  };

  const handleInspectScroll = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("3d-visualizer");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[95vh] flex flex-col md:flex-row overflow-hidden border-b border-white/5 pt-[77px] md:pt-[72px]"
    >
      {/* Dynamic Grid split panels */}
      
      {/* High-Voltage Left Half */}
      <div 
        ref={hvColRef}
        onMouseEnter={() => setHoveredZone("HV")}
        onMouseLeave={() => setHoveredZone(null)}
        onClick={() => setMode("HIGH_VOLTAGE")}
        className="relative w-full md:w-1/2 h-1/2 md:h-full border-b md:border-b-0 md:border-r border-white/5 overflow-hidden cursor-pointer flex flex-col justify-end p-8 md:p-16"
      >
        <canvas ref={hvCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        
        {/* Shadow Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 ${
          activeFocus === "LV" ? "opacity-90" : "opacity-50"
        }`} />

        {/* Content specific to HV */}
        <div className="relative z-10 select-none">
          <div className="flex items-center gap-2 mb-3">
            <Zap className={`w-5 h-5 transition-colors duration-300 ${activeFocus === "HV" ? "text-[#FF6B00]" : "text-white/50"}`} />
            <span className="font-mono text-xs tracking-[0.2em] text-[#FF6B00] font-bold uppercase">Industrial Grid Power</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-mono uppercase">
            High-Voltage
          </h2>
          <p className="text-xs text-white/50 max-w-xs mt-1 font-mono">
            34.5kV distribution, backup generators & ATS integration.
          </p>
        </div>
      </div>

      {/* Low-Voltage Right Half */}
      <div 
        ref={lvColRef}
        onMouseEnter={() => setHoveredZone("LV")}
        onMouseLeave={() => setHoveredZone(null)}
        onClick={() => setMode("LOW_VOLTAGE")}
        className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-hidden cursor-pointer flex flex-col justify-end p-8 md:p-16"
      >
        <canvas ref={lvCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        
        {/* Shadow Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 ${
          activeFocus === "HV" ? "opacity-90" : "opacity-50"
        }`} />

        {/* Content specific to LV */}
        <div className="relative z-10 select-none">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className={`w-5 h-5 transition-colors duration-300 ${activeFocus === "LV" ? "text-[#00E5FF]" : "text-white/50"}`} />
            <span className="font-mono text-xs tracking-[0.2em] text-[#00E5FF] font-bold uppercase">Cyber Smart Networks</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-mono uppercase">
            Low-Voltage
          </h2>
          <p className="text-xs text-white/50 max-w-xs mt-1 font-mono">
            AI-based CCTV, biometrics, and structured fiber optic.
          </p>
        </div>
      </div>

      {/* Center Flying Cockpit UI Display panel (Fixed layout over split panels) */}
      <div className="absolute inset-x-0 bottom-[10%] md:bottom-[15%] mx-auto max-w-2xl px-6 pointer-events-none z-20 flex flex-col items-center text-center">
        {/* Floating text display wrapper */}
        <div className="hero-desc-panel glass-panel border border-white/10 rounded-2xl p-6 md:p-8 w-full shadow-2xl relative">
          {/* Top aesthetic corner marks */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent transition-colors duration-300 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent transition-colors duration-300 rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent transition-colors duration-300 rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent transition-colors duration-300 rounded-br-lg" />

          {/* Headline with key remounting on text update */}
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight font-mono text-white mb-3">
            <SplitText 
              key={getHeadline()} 
              text={getHeadline()} 
              className="text-white"
              charClassName="text-white select-text"
            />
          </h1>

          {/* Subheadline description */}
          <p className="text-xs md:text-sm text-white/70 font-mono tracking-wide max-w-md mx-auto mb-6 select-text">
            {getSubheadline()}
          </p>

          {/* Interactive CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pointer-events-auto">
            <a 
              href="#estimator" 
              className="hero-cta-btn flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-xs font-mono font-bold tracking-widest text-black bg-accent border border-transparent shadow-[0_0_15px_var(--accent-glow-strong)] transition-all duration-300 hover:scale-105"
            >
              <Shield className="w-4 h-4 fill-black" />
              Deploy Taskforce
            </a>
            
            <a 
              href="#3d-visualizer" 
              onClick={handleInspectScroll}
              className="hero-cta-btn flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-xs font-mono font-bold tracking-widest text-white border border-white/20 bg-white/5 backdrop-blur hover:bg-white/10 hover:border-accent transition-all duration-300"
            >
              <ArrowDown className="w-4 h-4 animate-bounce" />
              Inspect Architecture
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
