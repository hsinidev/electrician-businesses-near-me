"use client";
import React, { useState, useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Edges } from "@react-three/drei";
import * as THREE from "three";
import { X, ShieldAlert, Cpu, Zap, Activity } from "lucide-react";

export interface Hotspot {
  id: string;
  label: string;
  details: string;
  coordinates: [number, number, number];
  discipline: "HV" | "LV";
  status: string;
  metrics: string;
}

interface Interactive3DDigitalTwinProps {
  mode: "HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED";
  activeHotspotId: string | null;
  setActiveHotspotId: (id: string | null) => void;
}

const hotspotsData: Hotspot[] = [
  {
    id: "substation_a",
    label: "Primary Substation A",
    details: "Liquid-immersed utility grid interconnect. High-voltage switchgear installations handling incoming 34.5kV distribution loops.",
    coordinates: [-2.5, -1.5, 2.5],
    discipline: "HV",
    status: "34.5kV Active Inflow",
    metrics: "Arc Flash Category 4 | NFPA 70E"
  },
  {
    id: "switchgear_b",
    label: "Motor Control Switchgear B",
    details: "Balancing three-phase distribution networks for heavy machinery. Real-time phase monitoring with automatic harmonic correction arrays.",
    coordinates: [0, -0.5, 0.5],
    discipline: "HV",
    status: "Phase Balance: 99.8%",
    metrics: "ANSI/IEEE Standard Certified"
  },
  {
    id: "server_rack_c",
    label: "Structured Server Core C",
    details: "Fiber optic backbone terminal racks. Single-mode network distribution panel supporting Multi-Gig enterprise servers with OTDR test certs.",
    coordinates: [1.8, 0.8, -1.8],
    discipline: "LV",
    status: "Light Loss: -0.12dB (Pass)",
    metrics: "BICSI RCDD Architected"
  },
  {
    id: "surveillance_d",
    label: "Surveillance Array D",
    details: "Active perimeter AI-integrated thermal camera cluster. Linked to high-throughput secure access control system via encrypted local link.",
    coordinates: [-2, 1.2, -2],
    discipline: "LV",
    status: "AES-256 Stream Active",
    metrics: "NDAA Section 889 Compliant"
  }
];

// Camera controller component to lerp position and controls target
const CameraController: React.FC<{ activeHotspot: Hotspot | null }> = ({ activeHotspot }) => {
  const { camera, controls } = useThree();

  useFrame(() => {
    if (activeHotspot) {
      const [hx, hy, hz] = activeHotspot.coordinates;
      // Position camera close to the hotspot
      const targetCamPos = new THREE.Vector3(hx + 3, hy + 2.5, hz + 3);
      camera.position.lerp(targetCamPos, 0.05);

      if (controls) {
        const ctrl = controls as any;
        const targetLook = new THREE.Vector3(hx, hy, hz);
        ctrl.target.lerp(targetLook, 0.05);
        ctrl.update();
      }
    } else {
      // Reset view
      const defaultCamPos = new THREE.Vector3(8, 6, 8);
      camera.position.lerp(defaultCamPos, 0.05);

      if (controls) {
        const ctrl = controls as any;
        const defaultLook = new THREE.Vector3(0, 0, 0);
        ctrl.target.lerp(defaultLook, 0.05);
        ctrl.update();
      }
    }
  });

  return null;
};

// Moving flow particles along HV conduits
const ConduitParticles: React.FC<{ start: [number, number, number]; mid: [number, number, number]; end: [number, number, number]; speed?: number; delay?: number }> = ({ 
  start, mid, end, speed = 0.4, delay = 0 
}) => {
  const particleRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(delay);
  const pStart = new THREE.Vector3(...start);
  const pMid = new THREE.Vector3(...mid);
  const pEnd = new THREE.Vector3(...end);

  useFrame((state, delta) => {
    if (!particleRef.current) return;
    
    // Accumulate progress based on delta and speed to avoid jumps when speed changes dynamically
    progressRef.current = (progressRef.current + delta * speed) % 1;
    const progress = progressRef.current;

    if (progress < 0.5) {
      const alpha = progress * 2;
      particleRef.current.position.lerpVectors(pStart, pMid, alpha);
    } else {
      const alpha = (progress - 0.5) * 2;
      particleRef.current.position.lerpVectors(pMid, pEnd, alpha);
    }
  });

  return (
    <mesh ref={particleRef}>
      <sphereGeometry args={[0.07, 8, 8]} />
      <meshBasicMaterial color="#FF6B00" toneMapped={false} />
    </mesh>
  );
};

// Volumetric scanning Spotlight for the camera array
const VolumetricCameraSpotlight: React.FC<{ position: [number, number, number]; speedMultiplier: number }> = ({ position, speedMultiplier }) => {
  const coneRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(0);

  useFrame((state, delta) => {
    if (!coneRef.current) return;
    // Sweep spotlight back and forth smoothly by accumulating delta
    angleRef.current += delta * 1.2 * speedMultiplier;
    const sweep = Math.sin(angleRef.current) * 0.35;
    coneRef.current.rotation.z = sweep;
  });

  return (
    <group position={position}>
      {/* Faint blue camera indicator */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.2, 0.15, 0.3]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>
      
      {/* Pivot point at top of spotlight cone */}
      <mesh ref={coneRef} position={[0, -1.2, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.5, 2.4, 16, 1, true]} />
        <meshBasicMaterial 
          color="#00E5FF" 
          transparent 
          opacity={0.15} 
          side={THREE.DoubleSide} 
          depthWrite={false}
        />
      </mesh>
      
      <spotLight 
        position={[0, 0, 0]} 
        angle={0.25} 
        penumbra={0.6} 
        intensity={6} 
        color="#00E5FF" 
        distance={6}
      />
    </group>
  );
};

// Pulsing Hotspot component
const HotspotNode: React.FC<{ hotspot: Hotspot; isActive: boolean; onClick: () => void }> = ({ hotspot, isActive, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const baseScale = isActive ? 1.6 : hovered ? 1.3 : 1.0;
    const pulse = Math.sin(clock.getElapsedTime() * 4.5) * 0.15;
    meshRef.current.scale.setScalar(baseScale + pulse);
  });

  const nodeColor = hotspot.discipline === "HV" ? "#FF6B00" : "#00E5FF";

  return (
    <group position={hotspot.coordinates}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial 
          color={nodeColor} 
          toneMapped={false}
        />
      </mesh>

      {/* Outer halo ring */}
      <mesh scale={[1.5, 1.5, 1.5]}>
        <ringGeometry args={[0.16, 0.2, 16]} />
        <meshBasicMaterial color={nodeColor} side={THREE.DoubleSide} transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

export const Interactive3DDigitalTwin: React.FC<Interactive3DDigitalTwinProps> = ({ mode, activeHotspotId, setActiveHotspotId }) => {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeHotspot = hotspotsData.find((h) => h.id === activeHotspotId) || null;
  const speedMultiplier = isHovered ? 2.5 : 1.0;

  return (
    <section 
      id="3d-visualizer" 
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-[650px] relative bg-[#05070c] border-b border-white/5 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Top dashboard style HUD labels */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none font-mono">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-accent animate-pulse" />
          <span className="text-[10px] text-white/50 tracking-[0.2em] uppercase">Digital Twin Visualizer</span>
        </div>
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mt-1">Facility Grid Wireframe</h3>
      </div>

      <div className="absolute top-6 right-6 z-10 pointer-events-none font-mono text-right text-[10px] text-white/40 hidden md:block">
        <p>ORBIT_CONTROLS: LEFT-MOUSE + DRAG</p>
        <p>ZOOM: MOUSE_SCROLL</p>
        <p>HOTSPOT: CLICK NODE TO INSPECT</p>
      </div>

      {/* Render 3D Scene */}
      <div className="w-full h-full absolute inset-0">
        {mounted ? (
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-white/50 bg-[#05070c] cockpit-dot-grid">
              Initializing WebGL Context...
            </div>
          }>
            <Canvas
              camera={{ position: [8, 6, 8], fov: 40 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: false, preserveDrawingBuffer: false }}
            >
              <color attach="background" args={["#05070c"]} />
              <fog attach="fog" args={["#05070c", 10, 20]} />
              
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={1.5} />
              
              {/* Dynamic camera control system */}
              <CameraController activeHotspot={activeHotspot} />

              {/* Controls */}
              <OrbitControls 
                makeDefault 
                maxPolarAngle={Math.PI / 2.1} 
                minDistance={4} 
                maxDistance={15} 
              />

              {/* Double-story Warehouse Building Base Wireframe */}
              <group position={[0, 0, 0]}>
                <mesh>
                  <boxGeometry args={[5.5, 3.5, 5.5]} />
                  <meshBasicMaterial 
                    color="#111827" 
                    transparent 
                    opacity={0.4} 
                    side={THREE.DoubleSide} 
                  />
                  {/* Glowing edges outline */}
                  <Edges threshold={15} color="#2b354d" scale={1} />
                </mesh>
                
                {/* Simulated Floor Split (Grid representation) */}
                <mesh position={[0, -1.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[5.5, 5.5]} />
                  <meshBasicMaterial color="#1a202c" transparent opacity={0.6} wireframe />
                </mesh>

                {/* Simulated Second Floor Mezzanine Grid */}
                <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[5.5, 5.5]} />
                  <meshBasicMaterial color="#1a202c" transparent opacity={0.3} wireframe />
                </mesh>
              </group>

              {/* High Voltage Systems (Substations, Switchgear, and flowing power conduits) */}
              {(mode === "HIGH_VOLTAGE" || mode === "SYNCHRONIZED_COMBINED") && (
                <group>
                  {/* Simulated main external utility transformer box */}
                  <mesh position={[-3.5, -1.5, 3.5]}>
                    <boxGeometry args={[0.6, 0.6, 0.6]} />
                    <meshBasicMaterial color="#b34a00" wireframe />
                  </mesh>

                  {/* High Voltage Thick Conduit pathways (Orange) */}
                  {/* Segment 1: main transformer to Substation A */}
                  <mesh position={[-3.0, -1.5, 3.0]} rotation={[0, 0, 0]}>
                    <boxGeometry args={[0.04, 0.04, 0.8]} />
                    <meshBasicMaterial color="#FF6B00" transparent opacity={0.6} />
                  </mesh>

                  {/* Segment 2: Substation A snaking to switchgear center B */}
                  <mesh position={[-1.25, -1.5, 1.5]} rotation={[0, Math.PI / 4, 0]}>
                    <boxGeometry args={[0.04, 0.04, 3.2]} />
                    <meshBasicMaterial color="#FF6B00" transparent opacity={0.4} />
                  </mesh>
                  <mesh position={[0, -1.0, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.04, 0.04, 1.0]} />
                    <meshBasicMaterial color="#FF6B00" transparent opacity={0.4} />
                  </mesh>

                  {/* Active flowing particles */}
                  <ConduitParticles start={[-2.5, -1.5, 2.5]} mid={[-1.25, -1.5, 1.5]} end={[0, -0.5, 0.5]} speed={0.8 * speedMultiplier} delay={0} />
                  <ConduitParticles start={[-2.5, -1.5, 2.5]} mid={[-1.25, -1.5, 1.5]} end={[0, -0.5, 0.5]} speed={0.8 * speedMultiplier} delay={0.3} />
                  <ConduitParticles start={[-2.5, -1.5, 2.5]} mid={[-1.25, -1.5, 1.5]} end={[0, -0.5, 0.5]} speed={0.8 * speedMultiplier} delay={0.6} />
                </group>
              )}

              {/* Low Voltage Systems (Structured networks, server racks, surveillance cones) */}
              {(mode === "LOW_VOLTAGE" || mode === "SYNCHRONIZED_COMBINED") && (
                <group>
                  {/* Thin low-voltage conduits (Cyan) from server room C to camera array D */}
                  <mesh position={[-0.1, 0.8, -1.9]} rotation={[0, Math.PI / 2, 0]}>
                    <boxGeometry args={[0.02, 0.02, 3.8]} />
                    <meshBasicMaterial color="#00E5FF" transparent opacity={0.4} />
                  </mesh>
                  <mesh position={[-2, 1.0, -1.95]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.02, 0.02, 0.4]} />
                    <meshBasicMaterial color="#00E5FF" transparent opacity={0.4} />
                  </mesh>

                  {/* Camera Array sweeping cones */}
                  <VolumetricCameraSpotlight position={[-2, 1.2, -2]} speedMultiplier={speedMultiplier} />
                </group>
              )}

              {/* Hotspots Render */}
              {hotspotsData.map((hotspot) => {
                // Render hotspots depending on theme mode filter
                if (mode !== "SYNCHRONIZED_COMBINED" && hotspot.discipline !== (mode === "HIGH_VOLTAGE" ? "HV" : "LV")) return null;

                return (
                  <HotspotNode
                    key={hotspot.id}
                    hotspot={hotspot}
                    isActive={activeHotspotId === hotspot.id}
                    onClick={() => setActiveHotspotId(hotspot.id)}
                  />
                );
              })}
            </Canvas>
          </Suspense>
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-white/50 bg-[#05070c]">
            Loading Graphics...
          </div>
        )}
      </div>

      {/* Clicked Hotspot Detail Panel Overlay */}
      {activeHotspot && (
        <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-20 glass-panel border border-accent/30 rounded-xl p-5 shadow-2xl relative select-none animate-in fade-in slide-in-from-bottom-5 duration-300">
          <button 
            onClick={() => setActiveHotspotId(null)}
            className="absolute top-4 right-4 text-white/40 hover:text-white cursor-pointer"
            aria-label="Close parameters panel"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-2 mb-3">
            {activeHotspot.discipline === "HV" ? (
              <Zap className="w-4 h-4 text-[#FF6B00]" />
            ) : (
              <Cpu className="w-4 h-4 text-[#00E5FF]" />
            )}
            <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-accent">
              {activeHotspot.discipline === "HV" ? "High-Voltage Parametric Node" : "Low-Voltage Cybernetic Node"}
            </span>
          </div>

          <h4 className="font-mono font-bold text-white text-base uppercase mb-1">
            {activeHotspot.label}
          </h4>
          <p className="text-[11px] font-mono text-white/50 mb-3 leading-none">
            COORDS: [{activeHotspot.coordinates.join(", ")}]
          </p>

          <p className="text-xs text-white/70 font-mono leading-relaxed mb-4">
            {activeHotspot.details}
          </p>

          <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-3">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-white/40 uppercase">Live State</span>
              <span className="text-xs font-mono font-bold text-emerald-400 mt-0.5">
                {activeHotspot.status}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-white/40 uppercase">Audit Std</span>
              <span className="text-xs font-mono font-bold text-white/80 mt-0.5 truncate" title={activeHotspot.metrics}>
                {activeHotspot.metrics}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
