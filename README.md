# ⚡ VoltEdge Engineering Group — Dual-Voltage Cybernetic & Infrastructure Platform

[![Live Demo](https://img.shields.io/badge/Live_Demo-voltedge.hsini.dev-2ea44f?style=for-the-badge&logo=googlechrome&logoColor=white)](https://voltedge.hsini.dev)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> An ultra-premium, hardware-accelerated single-page web application engineered for a master contractor bridging **High-Voltage Industrial Utility Infrastructure** (up to 34.5kV Substation Loops, Megawatt Backups) and **Low-Voltage Cybernetic Systems** (AI Surveillance, Biometric Access, Structured Fiber Optics). Features a procedural 3D facility wireframe digital twin, dynamic 3-way voltage mode shift, and real-time B2B proposal calculation engine.

🔗 **Live Demo:** [https://voltedge.hsini.dev](https://voltedge.hsini.dev)  
🌐 **Developer Website:** [https://hsini.dev](https://hsini.dev)  
👤 **Maintained by:** [Mohamed Hsini](https://hsini.dev) (`contact@hsini.dev`)

---

## 🌟 Key Features & Capabilities

- ⚡ **Dual-Voltage Industrial Scope Architecture**:
  - **High-Voltage Division (HV)**: 34.5kV Pad-Mounted Substations, Three-Phase Motor Control Centers (MCC), and Megawatt Diesel/Gas Emergency Generators with ATS integration.
  - **Low-Voltage Division (LV)**: AI Thermal CCTV IP arrays with automated license plate recognition, Biometric Turnstiles, and OTDR-certified Single/Multi-mode Fiber Backbone networks.
- 🎨 **3-Way Dynamic Voltage Mode Shift**:
  - Interactive theme switcher (`HV` Industrial Orange, `LV` Cybernetic Cyan, `BOTH/SYNC` Emerald Green).
  - Dynamically updates CSS custom properties, neon box shadows, indicator accents, and active 3D particle color channels in real time.
- 🏢 **Procedural 3D Facility Digital Twin**:
  - Built with **Three.js**, **React Three Fiber (`@react-three/fiber`)**, and **React Three Drei (`@react-three/drei`)**.
  - Renders a procedural WebGL warehouse wireframe with flowing power particles along conduit runs and volumetric camera spotlight sweeps.
  - Interactive camera hotspot targets with HUD telemetry popups showing live facility diagnostics.
- 🧮 **Interactive B2B Quick Quote Cost Estimator**:
  - A 4-step proposal calculator evaluating commercial footprint (sq. ft.), timeline urgency, and custom security/power add-ons.
  - Computes live estimates alongside key resource sizing: estimated labor hours, copper cable tonnage, and fiber optic routing mileage.
- 📜 **Instant License Credential Utility**:
  - Quick copy-to-clipboard functionality for master contractor licenses (`Lic #HV-10023-A` and `Lic #LV-98242-S`) with visual confirmation toasts.
- 🛡️ **Industrial Safety & Compliance Enforcement**:
  - Built-in compliance documentation for NFPA 70E Arc Flash safety, OSHA 10/30 certification, BICSI RCDD network design, and UL installer benchmarks.

---

## 🛠️ Technology Stack

| Category | Technology / Library | Description |
| :--- | :--- | :--- |
| **Core Framework** | Next.js 16.2.6 (App Router) | React Server & Client Components, Dynamic Routing, Metadata API |
| **UI & Styling** | React 19.2.4, Tailwind CSS v4, Lucide React | Cybernetic dark mode UI with CSS-first custom tokens & glassmorphism |
| **3D Rendering** | Three.js, React Three Fiber, Drei | WebGL facility wireframe, procedural lighting, volumetric spotlight cones |
| **Animations** | GSAP 3.15.0, Custom SplitText Utility | Smooth scroll triggers, split-character typography, micro-interactions |
| **Type Safety** | TypeScript 5.x | Strict type definitions across props, 3D mesh vectors, & estimation state |
| **SEO & Performance**| Structured JSON-LD | Local Business & Engineering Service schema markup for Google Search |

---

## 📁 Project Directory Structure

```
electrician-businesses-near-me/
├── 📁 src/
│   ├── 📁 app/                          # Next.js App Router root
│   │   ├── 📁 high-voltage/            # High-voltage discipline landing route
│   │   ├── 📁 low-voltage/             # Low-voltage discipline landing route
│   │   ├── 📁 sitemap/                 # Dynamic XML sitemap generator
│   │   ├── 📄 favicon.ico              # Platform favicon icon asset
│   │   ├── 📄 globals.css              # Cyber grid utilities, keyframes & CSS custom variables
│   │   ├── 📄 layout.tsx               # Root layout, Google Fonts, JSON-LD Schema
│   │   ├── 📄 page.tsx                 # Master single-page portfolio orchestrator
│   │   ├── 📄 robots.ts                # Search crawler rules definition
│   │   └── 📄 sitemap.ts               # Automated sitemap generator helper
│   └── 📁 components/                   # Production React components
│       ├── 📄 B2BQuickQuoteEstimator.tsx   # 4-Step pricing calculator & resource sizer
│       ├── 📄 EnterpriseFooter.tsx         # Corporate credentials, DUNS/CAGE codes & license copy button
│       ├── 📄 ImmersiveHeroSection.tsx     # Dual-pane split hero with GSAP character animations
│       ├── 📄 Interactive3DDigitalTwin.tsx # Three.js / R3F 3D facility model & HUD telemetry
│       ├── 📄 LiveGridServiceDashboard.tsx # Bento-grid service matrix with cursor-radial gradient
│       ├── 📄 NavigationHeader.tsx         # Sticky header navigation & 3-way voltage mode toggle
│       ├── 📄 SplitText.tsx                # Text character splitting utility for GSAP
│       ├── 📄 TechnologyView.tsx           # Technical architecture specifications breakdown
│       └── 📄 WebGLAnimation.tsx           # Fallback WebGL particle mesh background
├── 📄 company_profile.md               # VoltEdge corporate capability statement
├── 📄 company_resume.md                # Senior engineering executive CV & licenses
├── 📄 eslint.config.mjs                # ESLint code quality configuration
├── 📄 next.config.ts                   # Next.js build setup & compiler flags
├── 📄 package.json                     # Dependencies and script declarations
├── 📄 postcss.config.mjs               # PostCSS tailwind compiler setup
├── 📄 README.md                        # Master repository documentation
└── 📄 tsconfig.json                    # TypeScript compiler configuration
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Ensure you have the following tools installed:
- **Node.js**: `v20.x` or higher
- **Package Manager**: `npm` (v10+) or `pnpm` / `yarn`

### 2. Clone the Repository
```bash
git clone https://github.com/hsinidev/electrician-businesses-near-me.git
cd electrician-businesses-near-me
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

To specify a custom port:
```bash
npx next dev -p 3025
```

### 5. Build for Production
```bash
npm run build
```
Boots the optimized production bundle with zero hydration errors.

---

## 📦 Scripts Reference

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts local development server at `http://localhost:3000` |
| `npm run build` | Compiles optimized Next.js production build |
| `npm run start` | Serves compiled production build |
| `npm run lint` | Runs ESLint analysis for code quality & formatting |

---

## 🛡️ Industrial Safety & Compliance

- **NFPA 70E Arc Flash Safety**: Guaranteed compliant operations up to 34.5kV.
- **OSHA Certified Field Workforce**: 100% OSHA-10 and OSHA-30 certified technicians.
- **BICSI RCDD Network Engineering**: Registered Communications Distribution Designers.
- **UL Certified Installation**: Underwriters Laboratories certified quality assurance.

---

## ✒️ Author & Credits

Designed, developed, and maintained by **Hsini Web Development**.

- 🌐 **Website**: [https://hsini.dev](https://hsini.dev)
- 📧 **Email**: [contact@hsini.dev](mailto:contact@hsini.dev)
- 🐙 **GitHub Account**: [@hsinidev](https://github.com/hsinidev)

---

## 📜 License

This project is open source and released under the terms of the [MIT License](LICENSE).
