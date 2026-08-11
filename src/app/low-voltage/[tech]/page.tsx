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
  "iot-internet-of-things": {
    title: "Industrial Internet of Things (IIoT)",
    tagline: "Ultra-Reliable Sensor Arrays & Edge Intelligence Telemetry",
    desc: "Connect physical factory floors and building facilities to centralized telemetry pipelines. We deploy robust industrial sensors and low-latency edge gateways that parse Modbus, BACnet, and MQTT protocols to feed predictive maintenance models and real-time visualization suites.",
    animationType: "iot",
    img1: "/images/low-voltage/iot_sensor_gateway.webp",
    img2: "/images/low-voltage/iot_predictive_dashboard.webp",
    features: [
      "Vibration, heat, and humidity telemetry sensors for industrial machinery.",
      "Multi-protocol edge gateway bridges (MQTT, Modbus, OPC UA).",
      "Predictive anomaly detection modeling with alert dispatch integration.",
      "Power-over-Ethernet (PoE) low-power sensor mesh routing."
    ],
    specs: [
      { label: "Data Protocols", value: "MQTT / CoAP / OPC UA / Modbus TCP" },
      { label: "Hardware Standards", value: "IEEE 802.15.4 / IP67 NEMA Enclosures" },
      { label: "Data Frequency", value: "Sub-10ms edge processing rate" },
      { label: "Wireless Failover", value: "LTE-M / NB-IoT Cellular backup paths" }
    ],
    compliance: ["FCC Part 15 B", "UL 60950-1 Information Tech", "ISO/IEC 27001 Security Standard"],
    architectureSummary: "Decentralized sensor nodes transmit encrypted edge data through gateway clusters, processed locally using micro-telemetry nodes before uploading to centralized dashboards."
  },
  "cctv-surveillance": {
    title: "AI-Integrated Surveillance & CCTV",
    tagline: "Optical & Thermal Intelligence for High-Security Facility Perimeters",
    desc: "Deploy enterprise-grade optical IP camera matrices linked to video analytics networks. Our security installations utilize thermal imaging to guard dark perimeters, machine vision to read license plates, and localized NVR clustering to prevent data loss.",
    animationType: "cctv",
    img1: "/images/low-voltage/cctv_thermal_camera.webp",
    img2: "/images/low-voltage/cctv_control_room.webp",
    features: [
      "AI-driven object classification (differentiates vehicle, human, or shadow).",
      "FLIR thermal cameras for complete low-light facility perimeter defense.",
      "Automated License Plate Recognition (LPR) gates.",
      "Decentralized Network Video Recorder (NVR) backup arrays."
    ],
    specs: [
      { label: "Resolution", value: "4K UHD / 8MP Active Optical & Radiometric Thermal" },
      { label: "Analytics Latency", value: "Under 150ms target categorization" },
      { label: "Storage Architecture", value: "RAID 6 hot-swappable NVR aggregates" },
      { label: "Cabling Standard", value: "Shielded Cat6A STP / Single-Mode Fiber Backhauls" }
    ],
    compliance: ["NDAAA Compliant Hardware", "UL 2044 Surveillance Systems", "ONVIF Profile S/G/T Standard"],
    architectureSummary: "High-throughput camera feeds run through isolated gigabit subnets to locally-hosted analytical servers, processing live video streams with zero cloud dependency."
  },
  "fire-systems": {
    title: "Addressable Fire Detection & Alarms",
    tagline: "Life Safety & Early Warning Smoke Aspiration Systems",
    desc: "Complete engineering of life safety loops utilizing intelligent addressable fire control panels. We integrate VESDA air sampling for computer server rooms, high-decibel mass notification horns, and magnetic door releases connected directly to facility control units.",
    animationType: "fire",
    img1: "/images/low-voltage/fire_alarm_panel.webp",
    img2: "/images/low-voltage/fire_vesda_sensor.webp",
    features: [
      "Addressable Fire Alarm Control Panels (FACP) with pinpoint zone reporting.",
      "VESDA (Very Early Warning Aspirating Smoke Detection) for high-value rooms.",
      "Elevator recall interfaces and magnetic door release interlocks.",
      "Automated facility HVAC damper shutdown controls."
    ],
    specs: [
      { label: "Panel Class", value: "NFPA Class A / Style 7 Signaling Line Circuits" },
      { label: "Sensor Sensitivity", value: "0.005% to 20% obscuration/ft (VESDA)" },
      { label: "Backup Runtime", value: "24-hour standby + 30-minute alarm batteries" },
      { label: "Wiring Integrity", value: "CI 2-Hour fire-rated survivable cables" }
    ],
    compliance: ["NFPA 72 National Fire Alarm Code", "UL 864 Control Units", "ADA Compliant Strobes"],
    architectureSummary: "Loop lines monitor smoke obscuration and thermal indicators in real-time. Upon threshold breach, panels execute automatic fire containment actions (damper drop, elevator recall)."
  },
  "intrusion-alarms": {
    title: "Intrusion Alarms & Perimeter Security",
    tagline: "Multilayered Intrusion Defenses & 24/7 Security Operations Monitoring",
    desc: "Secure physical structures using microwave barriers, motion sensors, and high-security contacts. We build centralized monitoring cabinets that interface with regional security networks, triggering instant alarm logs.",
    animationType: "alarm",
    img1: "/images/low-voltage/alarm_motion_sensor.webp",
    img2: "/images/low-voltage/alarm_monitoring_center.webp",
    features: [
      "Microwave and photo-beam perimeter barriers for open campus yards.",
      "Seismic glass break and vault vibration sensors.",
      "Dual-technology PIR/Microwave motion detectors.",
      "Encrypted cellular/IP alarm transmitters."
    ],
    specs: [
      { label: "Detection Range", value: "Up to 500ft per photo-beam barrier" },
      { label: "Transmission encryption", value: "AES-256 IP/Cellular dual-path reporting" },
      { label: "Monitoring Grade", value: "UL Listed Central Station integration" },
      { label: "Contacts Rating", value: "NEMA High-Security magnetic switches" }
    ],
    compliance: ["UL 681 Installation of Burglar Alarms", "UL 1610 Central-Station", "SIA CP-01 False Alarm Prevention"],
    architectureSummary: "Digital security consoles process analog signal alterations from dual-tech sensors, evaluating signals over neural grids to prevent false alarm triggers."
  },
  "network-switching": {
    title: "Structured Fiber Networks & Switching",
    tagline: "Enterprise Layer 3 Managed Networks & High-Density Fiber Backbones",
    desc: "Engineered high-performance networking infrastructures for corporate and industrial networks. We design high-density fiber optics systems, manage Layer 3 network switch configurations, and execute OTDR certification sweeps.",
    animationType: "network",
    img1: "/images/low-voltage/network_switch_rack.webp",
    img2: "/images/low-voltage/network_fiber_otdr.webp",
    features: [
      "Single-mode (OS2) and Multi-mode (OM4) optical backbone pathways.",
      "Layer 3 switch stacks with multi-gigabit PoE capabilities.",
      "Structured rack design, neat patch cabling, and ladder routing.",
      "Optical Time-Domain Reflectometer (OTDR) fiber testing with db loss sheets."
    ],
    specs: [
      { label: "Backbone Bandwidth", value: "10GbE / 40GbE / 100GbE Optical pathways" },
      { label: "Cabling Category", value: "Category 6A F/UTP / Single-mode OS2" },
      { label: "PoE Standards", value: "IEEE 802.3bt Type 4 (Up to 90W per port)" },
      { label: "Rack Standard", value: "EIA-310-D 19-inch equipment racks" }
    ],
    compliance: ["ANSI/TIA-568.3-D Optical Cabling", "BICSI TDMM Guidelines", "UL 1863 Communications Accessories"],
    architectureSummary: "Redundant ring topology connects multiple switch chassis, distributing packets with low latency while powering devices using high-capacity PoE circuits."
  },
  "industrial-electronics": {
    title: "Industrial Electronics & PLCs",
    tagline: "Automation Controllers, PCB Engineering, & Motor Controls",
    desc: "Deploy programmable automation setups for heavy industrial operations. We install logic control units, wire variable frequency drives, and maintain control components inside high-voltage motor control centers.",
    animationType: "electronics",
    img1: "/images/low-voltage/electronics_plc_unit.webp",
    img2: "/images/low-voltage/electronics_vfd_drive.webp",
    features: [
      "Programmable Logic Controller (PLC) cabinet layout and integration.",
      "Variable Frequency Drive (VFD) installation and tuning.",
      "Relay logic control panels and custom wiring terminal banks.",
      "Surge protection devices (SPD) for sensitive control circuits."
    ],
    specs: [
      { label: "Operating Voltage", value: "24VDC Control Loop / 120VAC Auxiliary" },
      { label: "Controller Speed", value: "Sub-millisecond instruction scan cycles" },
      { label: "Enclosure Type", value: "NEMA 4X Stainless Steel / IP66 dust-proof" },
      { label: "I/O Capacity", value: "Modular scaling from 16 to 1024 points" }
    ],
    compliance: ["UL 508A Industrial Control Panels", "IEC 61131-3 PLC Standards", "NEC Article 409 Control Panels"],
    architectureSummary: "Logic panels monitor process inputs, outputting control commands to solid-state relays and VFD controllers to adjust machinery performance variables."
  },
  "automatic-access-control": {
    title: "Biometric & Automatic Access Control",
    tagline: "High-Security RFID, Biometric Scanners, & Turnstile Systems",
    desc: "Control who enters your secure facilities. We integrate fast speed-gates, biometric scanners (fingerprint, iris, facial), and central controllers linked directly to active directory platforms.",
    animationType: "access",
    img1: "/images/low-voltage/access_biometric_gate.webp",
    img2: "/images/low-voltage/access_rfid_reader.webp",
    features: [
      "Fast speed-gate turnstiles and vehicle barrier arm loops.",
      "Multi-technology badge readers (RFID, BLE, NFC mobile credentials).",
      "Biometric iris and facial authentication terminals.",
      "Electromagnetic locks and hardware integrated with fire alarms."
    ],
    specs: [
      { label: "Reader Protocols", value: "OSDP v2 Secure Channel / Wiegand legacy fallback" },
      { label: "Lock Holding Force", value: "1200 lbs electromagnetic shear locks" },
      { label: "Database Sync", value: "Real-time LDAP / Active Directory API hooks" },
      { label: "Fire Override", value: "NFPA Fail-Safe physical relay drop path" }
    ],
    compliance: ["UL 294 Access Control Standard", "FCC Part 15 Certified Readers", "ADA Compliant Turnstiles"],
    architectureSummary: "Card readers speak secure OSDP protocols to controllers, validating credentials against directory assets to drop locks within milliseconds."
  },
  "industrial-api-scada": {
    title: "SCADA & Industrial API Integrations",
    tagline: "Real-Time Software Dashboards & OPC UA Data Pipelines",
    desc: "Connect machine PLC loops directly to software databases. We develop custom SCADA human-machine interfaces, set up local OPC UA servers, and code API middleware that parses hardware metrics into standard JSON formats.",
    animationType: "api",
    img1: "/images/low-voltage/api_scada_dashboard.webp",
    img2: "/images/low-voltage/api_integration_architecture.webp",
    features: [
      "Custom HMI (Human-Machine Interface) telemetry layouts.",
      "OPC UA database connector logs.",
      "Custom RESTful APIs and WebSocket streams for sensor data.",
      "High-fidelity industrial dashboard visualization screens."
    ],
    specs: [
      { label: "API Formats", value: "JSON / Protocol Buffers over gRPC / WebSockets" },
      { label: "Database Drivers", value: "Time-series database endpoints (InfluxDB/Timescale)" },
      { label: "Middleware Language", value: "Node.js TS / Python async pipelines" },
      { label: "Server OS", value: "RedHat Enterprise Linux / Secure Docker Clusters" }
    ],
    compliance: ["ISA-95 Enterprise Integration", "NIST SP 800-82 ICS Security", "IEC 62443 Cyber Security"],
    architectureSummary: "A SCADA HMI acts as a centralized dashboard, retrieving real-time metrics from PLC nodes via OPC UA and exposing them through secure APIs to management applications."
  },
  "building-management-systems": {
    title: "Building Management Systems (BMS)",
    tagline: "Centralized Building Automation, BACnet HVAC, & Energy Analytics",
    desc: "Automate temperature and lighting grids to reduce energy costs. We deploy BACnet thermostats, control dampers, and monitor electrical consumption using cloud dashboards.",
    animationType: "bms",
    img1: "/images/low-voltage/bms_hvac_controller.webp",
    img2: "/images/low-voltage/bms_energy_analytics.webp",
    features: [
      "BACnet/IP climate controls and air handling units integration.",
      "VAV (Variable Air Volume) box controllers and dampers automation.",
      "Sub-metering networks for detailed building energy analysis.",
      "Centralized facility management desktop dashboards."
    ],
    specs: [
      { label: "Automation Protocols", value: "BACnet MS/TP / BACnet IP / LonWorks" },
      { label: "Sensor Accuracy", value: "+/- 0.2 degrees F calibration scale" },
      { label: "Control Output", value: "0-10VDC proportional actuator drives" },
      { label: "Sub-metering Rate", value: "Modulo-15 power factor collection" }
    ],
    compliance: ["ASHRAE Standard 135 (BACnet)", "Title 24 Energy Efficiency", "UL 916 Energy Management Equipment"],
    architectureSummary: "Sensors communicate with HVAC controllers via BACnet loops. The controllers adjust air volume dampers and chilled water valves to optimize thermal comfort."
  },
  "uninterruptible-backup-power": {
    title: "Uninterruptible Backup Power (UPS)",
    tagline: "Double-Conversion Online UPS & Emergency Battery Cabinets",
    desc: "Protect critical server arrays and manufacturing controllers from grid voltage variations. We build online double-conversion UPS systems, configure backup battery racks, and integrate automatic transfer switches.",
    animationType: "ups",
    img1: "/images/low-voltage/ups_battery_string.webp",
    img2: "/images/low-voltage/ups_inverter_cabinet.webp",
    features: [
      "Double-conversion online UPS systems (continuous clean sine-wave output).",
      "Lead-acid (VRLA) or Lithium-Ion battery cabinets strings.",
      "Automatic Transfer Switches (ATS) linking backup generators.",
      "SNMP network cards for remote battery status diagnostics."
    ],
    specs: [
      { label: "Power Topology", value: "Online Double-Conversion (True Sine Wave)" },
      { label: "Battery Chemistry", value: "High-Discharge Lithium Iron Phosphate (LiFePO4) / VRLA" },
      { label: "Switchover Speed", value: "0ms (Zero interruption online topology)" },
      { label: "Monitoring Protocols", value: "SNMP v3 / Modbus TCP battery sensor metrics" }
    ],
    compliance: ["UL 1778 Uninterruptible Power Systems", "IEEE 1184 Battery Systems Guide", "NEC Article 702 Optional Standby"],
    architectureSummary: "AC grid input is immediately rectified to DC, keeping backup battery cells charged, then inverted back to clean AC power to isolate equipment from grid sags."
  }
};

interface PageProps {
  params: Promise<{
    tech: string;
  }>;
}

// Next.js static generation parameters
export async function generateStaticParams() {
  return [
    { tech: "iot-internet-of-things" },
    { tech: "cctv-surveillance" },
    { tech: "fire-systems" },
    { tech: "intrusion-alarms" },
    { tech: "network-switching" },
    { tech: "industrial-electronics" },
    { tech: "automatic-access-control" },
    { tech: "industrial-api-scada" },
    { tech: "building-management-systems" },
    { tech: "uninterruptible-backup-power" }
  ];
}

// Dynamic SEO metadata tags
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const data = techDb[resolvedParams.tech];
  if (!data) return {};

  return {
    title: `${data.title} | VoltEdge Engineering`,
    description: `${data.tagline}. ${data.desc.slice(0, 150)}...`,
    keywords: `low-voltage, ${resolvedParams.tech.replace(/-/g, ", ")}, enterprise networks, industrial controls, security systems`,
    openGraph: {
      title: `${data.title} | VoltEdge Engineering`,
      description: data.tagline,
      type: "website",
    },
  };
}

export default async function TechnologyPage({ params }: PageProps) {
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
      "name": "Low-Voltage Infrastructure Engineering",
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
      <TechnologyView data={data} tech={resolvedParams.tech} division="low-voltage" />
    </>
  );
}
