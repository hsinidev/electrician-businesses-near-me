import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VoltEdge Engineering | Industrial High-Voltage & Enterprise Tech Systems",
  description: "VoltEdge Engineering is a premier contractor specializing in heavy industrial high-voltage power grids and low-voltage cybersecurity, access control, and structured networks.",
  keywords: "high-voltage contractor, low-voltage systems, industrial electrician, access control, CCTV surveillance, fiber optic network, substation installation, NFPA 70E, BICSI",
  openGraph: {
    title: "VoltEdge Engineering | Industrial High-Voltage & Enterprise Tech Systems",
    description: "Cinematic, high-performance contractor bridging raw electrical power and smart cybernetic systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Electrician",
        "@id": "https://voltedge.engineering/#electrician",
        "name": "VoltEdge Engineering - Industrial Power Systems",
        "telephone": "+1-800-555-VOLT",
        "url": "https://voltedge.engineering",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "100 Power Grid Way, Suite 400",
          "addressLocality": "Silicon Corridor Metro",
          "addressRegion": "CA",
          "postalCode": "94016",
          "addressCountry": "US"
        },
        "areaServed": [
          { "@type": "AdministrativeArea", "name": "Industrial Park Districts" },
          { "@type": "AdministrativeArea", "name": "Corporate Tech Corridors" },
          { "@type": "AdministrativeArea", "name": "Metropolitan Commerce Hubs" },
          { "@type": "AdministrativeArea", "name": "Free Zone Logistic Hubs" }
        ],
        "license": "State Contractor License #EC-940021-HV",
        "hasCertification": [
          "NFPA 70E Arc Flash Certified",
          "OSHA-30 Certified Personnel",
          "UL Listed Installers"
        ]
      },
      {
        "@type": "SecuritySystemProvider",
        "@id": "https://voltedge.engineering/#security",
        "name": "VoltEdge Engineering - Cyber Systems & Access Control",
        "telephone": "+1-800-555-VOLT",
        "url": "https://voltedge.engineering",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "100 Power Grid Way, Suite 400",
          "addressLocality": "Silicon Corridor Metro",
          "addressRegion": "CA",
          "postalCode": "94016",
          "addressCountry": "US"
        },
        "areaServed": [
          { "@type": "AdministrativeArea", "name": "Industrial Park Districts" },
          { "@type": "AdministrativeArea", "name": "Corporate Tech Corridors" },
          { "@type": "AdministrativeArea", "name": "Metropolitan Commerce Hubs" },
          { "@type": "AdministrativeArea", "name": "Free Zone Logistic Hubs" }
        ],
        "license": "Security System Provider License #SP-940021-LV",
        "hasCertification": [
          "BICSI RCDD Certified Network Designers",
          "AES-256 Encryption Compliant"
        ]
      }
    ]
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${spaceMono.variable} antialiased selection:bg-accent selection:text-black bg-bg-base text-text-main`}>
        {children}
      </body>
    </html>
  );
}
