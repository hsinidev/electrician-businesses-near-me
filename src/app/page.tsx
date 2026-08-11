"use client";
import React, { useState, useEffect } from "react";
import { NavigationHeader } from "@/components/NavigationHeader";
import { ImmersiveHeroSection } from "@/components/ImmersiveHeroSection";
import { LiveGridServiceDashboard } from "@/components/LiveGridServiceDashboard";
import { Interactive3DDigitalTwin } from "@/components/Interactive3DDigitalTwin";
import { B2BQuickQuoteEstimator } from "@/components/B2BQuickQuoteEstimator";
import { EnterpriseFooter } from "@/components/EnterpriseFooter";

export default function Home() {
  const [mode, setMode] = useState<"HIGH_VOLTAGE" | "LOW_VOLTAGE" | "SYNCHRONIZED_COMBINED">("SYNCHRONIZED_COMBINED");
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  // Sync url param theme mode
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const queryMode = searchParams.get("mode");
      if (
        queryMode === "HIGH_VOLTAGE" ||
        queryMode === "LOW_VOLTAGE" ||
        queryMode === "SYNCHRONIZED_COMBINED"
      ) {
        setMode(queryMode);
      }
    }
  }, []);

  // Sync dataset variable theme state with HTML body
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
  }, [mode]);

  return (
    <div className="min-h-screen bg-[#05070c] text-white flex flex-col font-mono selection:bg-accent selection:text-black">
      {/* 1. Global Navigation Header */}
      <NavigationHeader mode={mode} setMode={setMode} />

      {/* 2. Main Page Sections */}
      <main className="flex-1 flex flex-col">
        {/* Immersive Hero Section */}
        <ImmersiveHeroSection mode={mode} setMode={setMode} />

        {/* Live Grid Specialties Bento Dashboard */}
        <LiveGridServiceDashboard mode={mode} />

        {/* 3D Facility Digital Twin Wireframe */}
        <Interactive3DDigitalTwin 
          mode={mode} 
          activeHotspotId={activeHotspotId} 
          setActiveHotspotId={setActiveHotspotId} 
        />

        {/* B2B Cost and Sizing Estimator */}
        <B2BQuickQuoteEstimator mode={mode} />
      </main>

      {/* 3. Legal Disclosures, Certifications, and License Copying */}
      <EnterpriseFooter />
    </div>
  );
}
