import React from "react";
import { notFound } from "next/navigation";
import { TechnologyView } from "@/components/TechnologyView";
import type { Metadata } from "next";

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

const techDb: Record<string, TechData> = {
  "substation-installation": {
    title: "Substation Engineering & Transformer Installation",
    tagline: "High-Voltage Power Stations, GSU Transformer Mounting, & Structural Steel Yards",
    desc: "Turnkey planning and implementation of medium and high-voltage substations up to 345kV. We construct containment yards, mount massive Generator Step-Up (GSU) transformers, construct steel gantries, deploy rigid busbars, and construct grounding systems to withstand enormous fault currents.",
    animationType: "ups",
    img1: "/images/high-voltage/substation_gantry.webp", // reusing existing placeholder renders
    img2: "/images/high-voltage/substation_transformer.webp",
    features: [
      "Heavy foundation design and containment pits for large transformer fluids.",
      "Rigid busbar structures and aluminum/copper conductor alignments.",
      "GSU transformer installation, vacuum filling, and oil purification testing.",
      "Control building wiring, DC battery banks, and auxiliary transformer setup."
    ],
    specs: [
      { label: "Voltage Classes", value: "15kV / 34kV / 69kV / 138kV / 345kV" },
      { label: "Transformer Ratings", value: "5 MVA up to 500 MVA GSU Units" },
      { label: "Grounding Specs", value: "IEEE 80 Grid Design with copper clad steel" },
      { label: "DC Control Loop", value: "125VDC Station Battery banks (VRLA/NiCad)" }
    ],
    compliance: ["IEEE 80 Substation Grounding", "ANSI C57 Transformer Standards", "NEC Article 450 Transformers"],
    architectureSummary: "Grid voltage is stepped down or stepped up through GSU transformers with high-efficiency cooling, monitored by intelligent electronic devices (IEDs) feeding back to utility control grids."
  },
  "transformer-maintenance": {
    title: "Transformer Testing & Preventive Maintenance",
    tagline: "Dissolved Gas Analysis (DGA), Insulation Resistance, & Oil Filtration",
    desc: "Protect utility and industrial substation transformers from catastrophic faults. Our testing technicians carry out diagnostic sweeps, execute oil sampling, measure winding ratios, and perform online filtration loops to scrub carbon and moisture from dielectric fluids.",
    animationType: "electronics",
    img1: "/images/high-voltage/transformer_dga_test.webp",
    img2: "/images/high-voltage/transformer_oil_filtration.webp",
    features: [
      "Insulation Power Factor testing and turns-ratio verification (TTR).",
      "Dissolved Gas Analysis (DGA) for tracking internal arc indicators.",
      "Transformer oil filtration, dehydration, and degassing.",
      "Winding resistance and sweep frequency response analysis (SFRA)."
    ],
    specs: [
      { label: "Test Equipment", value: "Doble M4100 / Megger TTR / Kelman DGA" },
      { label: "Insulation Limits", value: "Up to 10kV insulation resistance testing" },
      { label: "Oil Standards", value: "ASTM D877 / D1816 dielectric breakdown checks" },
      { label: "Analysis Period", value: "Annual diagnostic sweeps & continuous DGA logs" }
    ],
    compliance: ["IEEE C57.104 Gas Analysis", "NETA MTS Maintenance Testing", "ASTM D3612 Oil Gas Chromatography"],
    architectureSummary: "Diagnostic instruments sweep frequency responses and analyze fluid compositions, comparing baseline curves to detect winding displacement or insulation deterioration before faults trigger."
  },
  "switchgear-systems": {
    title: "HV Switchgear Systems & Metal-Clad Breakers",
    tagline: "Gas Insulated Switchgear (GIS), Vacuum Breakers, & Protection Lineups",
    desc: "Secure high-voltage distribution networks with metal-clad switchgear architectures. We construct Gas Insulated Switchgear (GIS) units utilizing sulfur hexafluoride (SF6) insulation, mount vacuum circuit breakers, and assemble protection panels to isolate faults in milliseconds.",
    animationType: "alarm",
    img1: "/images/high-voltage/switchgear_gis_panel.webp",
    img2: "/images/high-voltage/switchgear_vacuum_breaker.webp",
    features: [
      "SF6 Gas Insulated Switchgear (GIS) installation and density tracking.",
      "Vacuum and Air Circuit Breakers (VCB/ACB) mounting and alignment.",
      "Metal-clad switchgear assemblies with mechanical safety shutters.",
      "Current Transformer (CT) and Potential Transformer (PT) calibrations."
    ],
    specs: [
      { label: "Rated Voltage", value: "4.16kV / 13.8kV / 38kV / 72.5kV" },
      { label: "Short-Circuit Rating", value: "Up to 50kA symmetrical interrupting capacity" },
      { label: "Insulation Medium", value: "SF6 Gas / Air / Solid Dielectric Shielding" },
      { label: "Breaker Mechanism", value: "Spring charged / Magnetic actuator drives" }
    ],
    compliance: ["IEEE C37.20.2 Metal-Clad Switchgear", "IEC 62271 High-Voltage Switchgear", "UL 1558 Metal-Enclosed Power"],
    architectureSummary: "Current and potential sensors stream grid values to protective relays, which trigger mechanical trip coils in vacuum breakers within 3 cycles of a detected fault condition."
  },
  "overhead-distribution": {
    title: "Overhead Distribution Line Construction",
    tagline: "Pole Line Engineering, Conductor Sagging, & Utility Crossarms",
    desc: "Design and installation of medium-voltage overhead distribution lines for utility networks and private campuses. We install wood, concrete, and steel poles, tension aluminum conductors (ACSR), mount line reclosers, and install overhead fuses.",
    animationType: "network",
    img1: "/images/high-voltage/overhead_pole_line.webp",
    img2: "/images/high-voltage/overhead_conductor_sagging.webp",
    features: [
      "Class wood pole sizing, concrete pole erection, and steel pole anchors.",
      "Conductor stringing, sagging tensioning, and vibration dampening.",
      "Pole-mounted step-down transformers and automatic line reclosers.",
      "Lightning arresters, disconnect switches, and wildlife guards."
    ],
    specs: [
      { label: "Conductor Alloys", value: "ACSR (Aluminum Conductor Steel Reinforced)" },
      { label: "Span Capabilities", value: "Up to 300ft ruling span layouts" },
      { label: "Line Hardware", value: "Hot-dip galvanized steel / ANSI class insulators" },
      { label: "Safety Grounding", value: "Pole butt grounds / Driven copper rods" }
    ],
    compliance: ["NESC C2 National Electrical Safety Code", "IEEE 1313 Insulation Coordination", "ANSI O5.1 Wood Utility Poles"],
    architectureSummary: "Suspended aluminum conductors carry bulk distribution power, supported by high-strength polymer or porcelain insulators and isolated using crossarm geometries."
  },
  "underground-trenching": {
    title: "Underground Cabling, Splicing & Trenching",
    tagline: "Direct-Buried Cables, Duct Bank Infrastructure, & Medium-Voltage Splices",
    desc: "Secure electrical distribution pathways by routing lines underground. We excavate concrete-encased duct banks, pull heavy medium-voltage shielded cables, construct high-voltage splices, and build utility manholes for reliable routing.",
    animationType: "iot",
    img1: "/images/high-voltage/underground_duct_bank.webp",
    img2: "/images/high-voltage/underground_cable_splice.webp",
    features: [
      "Concrete-encased PVC duct bank arrays with reinforced steel rebars.",
      "High-tension cable pulling using digital tension log monitoring.",
      "Cold-shrink and heat-shrink medium-voltage terminations and inline splices.",
      "Partial discharge testing of completed cable runs."
    ],
    specs: [
      { label: "Cable Insulation", value: "EPR (Ethylene Propylene Rubber) / TR-XLPE" },
      { label: "Conductor Sizes", value: "4/0 AWG up to 1000 kcmil Copper/Aluminum" },
      { label: "Shielding Type", value: "Copper tape shield / Concentric neutral wire" },
      { label: "Trench Depth", value: "NEC table 300.5 depth specifications (36-inch minimum)" }
    ],
    compliance: ["IEEE 404 Cable Splices", "IEEE 48 Cable Terminations", "NEC Article 300 Wiring Methods"],
    architectureSummary: "Cables run inside buried conduits wrapped in concrete, shielding the insulation from soil stress while conducting high currents securely away from surface hazards."
  },
  "backup-generators": {
    title: "Backup Generators & High-Capacity ATS",
    tagline: "Mega-Watt Diesel Generators, Auxiliary Fuel Loops, & Synchronizing Paralleling",
    desc: "Ensure continuous facility operations during utility outages. We deploy multi-megawatt diesel power plants, install automated fuel filtration and replenishment loops, and configure paralleling switchgear with closed-transition transfer loops.",
    animationType: "bms",
    img1: "/images/high-voltage/backup_generator_diesel.webp",
    img2: "/images/high-voltage/backup_generator_paralleling.webp",
    features: [
      "Industrial diesel and natural gas engine generator sets (100kW - 3MW+).",
      "Closed-transition Automatic Transfer Switches (ATS) for zero-flash utility transfers.",
      "Paralleling control switchgear with automatic load-shedding priority routing.",
      "Sub-base fuel tanks, day tanks, and auxiliary fuel pumps wiring."
    ],
    specs: [
      { label: "Engine Classes", value: "Tier 4 Final EPA Certified Clean Diesel / Gas Engines" },
      { label: "Start Response", value: "Under 10-second emergency power acceptance" },
      { label: "Cooling Design", value: "Unit-mounted radiators / Remote cooling towers" },
      { label: "ATS Transitions", value: "Open / Delayed / Closed Transition (Overlap)" }
    ],
    compliance: ["NFPA 110 Emergency Power Systems", "UL 2200 Stationary Engine Generators", "NEC Article 700 Emergency Systems"],
    architectureSummary: "Upon utility voltage loss, automatic transfer controllers fire up generator blocks, monitor frequency stabilization, and execute closed-transition load connections."
  },
  "capacitor-banks": {
    title: "Capacitor Banks & Power Factor Correction",
    tagline: "Medium-Voltage Power Factor Tuning, Harmonic Filters, & Detuned Reactors",
    desc: "Improve utility distribution efficiency and eliminate reactive power surcharge fees. We engineer automatic capacitor step banks, integrate detuned reactors to block harmonic resonance, and wire vacuum switches to cycle capacitors dynamically.",
    animationType: "api",
    img1: "/images/high-voltage/capacitor_step_bank.webp",
    img2: "/images/high-voltage/capacitor_detuned_reactor.webp",
    features: [
      "Metal-enclosed automatic capacitor banks with multi-step controllers.",
      "Detuned reactors preventing resonance between capacitors and grid transformers.",
      "Vacuum switches and current-limiting reactive inrush reactors.",
      "Overcurrent, overvoltage, and unbalance protection relays."
    ],
    specs: [
      { label: "Bank Capacity", value: "100 kVAR up to 50,000 kVAR systems" },
      { label: "Tuning Frequencies", value: "4.2th / 4.7th / 5th harmonic notch filter blocks" },
      { label: "Controller Type", value: "Microprocessor-based automatic var controllers" },
      { label: "Discharge Design", value: "Internal discharge resistors (under 50V in 5 mins)" }
    ],
    compliance: ["IEEE 18 Shunt Power Capacitors", "IEEE 519 Harmonic Control", "NEC Article 460 Capacitors"],
    architectureSummary: "Automatic controllers evaluate the phase angle difference between current and voltage waves, switching on capacitor steps in response to reactive load shifts."
  },
  "protective-relays": {
    title: "Protective Relays & System Coordination",
    tagline: "Microprocessor Relays, Fault Coordination Studies, & SCADA Links",
    desc: "Build the defense grid for electrical substations. We install advanced digital protective relays, perform complete fault current coordination studies using SKM/ETAP software, and wire communication networks that log breaker status to SCADA control rooms.",
    animationType: "access",
    img1: "/images/high-voltage/relay_sel_panel.webp",
    img2: "/images/high-voltage/relay_fault_coordination.webp",
    features: [
      "Microprocessor protection relays (Schweitzer SEL / GE Multilin).",
      "Overcurrent (50/51), differential (87), and distance (21) protection tuning.",
      "ETAP / SKM software coordinate curves for upstream/downstream breakers.",
      "IEC 61850 fiber optic network integration for peer-to-peer tripping."
    ],
    specs: [
      { label: "Protection Schemes", value: "Bus Differential / Winding Diff / Directional Overcurrent" },
      { label: "Relay Protocol", value: "IEC 61850 GOOSE / Modbus TCP / DNP3" },
      { label: "Interface Hardware", value: "Fiber optic transceivers / EIA-485 serial loops" },
      { label: "Precision Timing", value: "IRIG-B / PTP IEEE 1588 GPS time synchronization" }
    ],
    compliance: ["IEEE 242 Protection System Coordination", "NERC PRC Protection Standards", "UL 508 Relays"],
    architectureSummary: "Digital protective relays constantly ingest current and voltage waveforms, evaluating them against trip algorithms to command breaker separation under milliseconds."
  },
  "grounding-systems": {
    title: "Grounding Systems & Lightning Protection",
    tagline: "Substation Grounding Grids, Soil Resistivity Testing, & Faraday Shields",
    desc: "Direct lightning strikes and fault currents harmlessly into the earth. We perform soil resistivity testing using Wenner method, engineer comprehensive grid conductors (copper grids), install chemical ground rods, and build air terminal protection loops.",
    animationType: "fire",
    img1: "/images/high-voltage/grounding_grid_mesh.webp",
    img2: "/images/high-voltage/grounding_lightning_rod.webp",
    features: [
      "Wenner 4-Point soil resistivity testing and data interpolation modeling.",
      "Exothermic welding (Cadweld) of copper conductors in subterranean grids.",
      "Chemical grounding electrodes and bentonite clay backfill systems.",
      "Lightning rods, structural steel bonds, and surge protection devices (SPDs)."
    ],
    specs: [
      { label: "Grid Materials", value: "2/0 AWG to 500 kcmil Bare Copper wire / Copper-bonded rods" },
      { label: "Target Impedance", value: "Under 1.0 Ohm substation target resistance" },
      { label: "Test Methods", value: "Fall-of-Potential testing / Clamp-on loop diagnostics" },
      { label: "Welding Standard", value: "IEEE 837 permanent grounding connections" }
    ],
    compliance: ["IEEE 81 Ground Impedance Testing", "NFPA 780 Lightning Protection", "NEC Article 250 Grounding"],
    architectureSummary: "Enormous fault currents bypass sensitive systems via a mesh of underground copper conductors, distributing the potential rise safely throughout the soil."
  },
  "motor-control-centers": {
    title: "Motor Control Centers (MCC) & VFD Racks",
    tagline: "High-Power Motor Control Lineups, Solid State Starters, & PLC Links",
    desc: "Centralize your industrial motor controls. We assemble modular motor control centers, integrate variable frequency drives (VFDs) up to 1000HP, wire soft starters to avoid mechanical inrush shocks, and connect MCC assemblies to PLC pipelines.",
    animationType: "cctv",
    img1: "/images/high-voltage/mcc_voltage_lineup.webp",
    img2: "/images/high-voltage/mcc_solid_state_starter.webp",
    features: [
      "Modular NEMA Class II MCC assemblies with draw-out starter units.",
      "Heavy-duty Variable Frequency Drives (VFD) and harmonic line filters.",
      "Solid-state soft starters for torque surge control on heavy pumps.",
      "Devicenet, Profibus, or Ethernet/IP communication module drops."
    ],
    specs: [
      { label: "Busbar Ratings", value: "600A to 3000A Horizontal copper power buses" },
      { label: "Starter Classes", value: "NEMA Size 1 to Size 6 Combination Starters" },
      { label: "VFD Harmonics", value: "18-Pulse VFD topologies / Active Front End rectifiers" },
      { label: "Control Voltage", value: "120VAC isolated control loops / 24VDC PLC loops" }
    ],
    compliance: ["UL 845 Motor Control Centers", "NEMA ICS 18 MCC Guidelines", "NEC Article 430 Motors & Controllers"],
    architectureSummary: "Power buses feed modular starter drawers, where contacts, thermal overloads, and VFD modules regulate speed and current spikes during mechanical loads."
  }
};

interface PageProps {
  params: Promise<{
    tech: string;
  }>;
}

export async function generateStaticParams() {
  return [
    { tech: "substation-installation" },
    { tech: "transformer-maintenance" },
    { tech: "switchgear-systems" },
    { tech: "overhead-distribution" },
    { tech: "underground-trenching" },
    { tech: "backup-generators" },
    { tech: "capacitor-banks" },
    { tech: "protective-relays" },
    { tech: "grounding-systems" },
    { tech: "motor-control-centers" }
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const data = techDb[resolvedParams.tech];
  if (!data) return {};

  return {
    title: `${data.title} | VoltEdge Engineering`,
    description: `${data.tagline}. ${data.desc.slice(0, 150)}...`,
    keywords: `high-voltage, ${resolvedParams.tech.replace(/-/g, ", ")}, substation design, transformer testing, grid protection`,
    openGraph: {
      title: `${data.title} | VoltEdge Engineering`,
      description: data.tagline,
      type: "website",
    },
  };
}

export default async function HighVoltageTechnologyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const data = techDb[resolvedParams.tech];

  if (!data) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": data.title,
    "description": data.desc,
    "provider": {
      "@type": "LocalBusiness",
      "name": "VoltEdge Engineering",
      "image": "https://iot.hsini.dev/images/hero-bg.jpg",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Houston",
        "addressRegion": "TX",
        "postalCode": "77001",
        "addressCountry": "US"
      },
      "telephone": "+1-800-555-VOLT",
      "priceRange": "$$$"
    },
    "areaServed": [
      {
        "@type": "State",
        "name": "Texas"
      },
      {
        "@type": "State",
        "name": "Louisiana"
      },
      {
        "@type": "State",
        "name": "Oklahoma"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "High-Voltage Power Engineering",
      "itemListElement": data.features.map((feat) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": feat
        }
      }))
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TechnologyView data={data} tech={resolvedParams.tech} division="high-voltage" />
    </>
  );
}
