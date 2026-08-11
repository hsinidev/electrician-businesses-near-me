import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://iot.hsini.dev";

  const lvSlugs = [
    "iot-internet-of-things",
    "cctv-surveillance",
    "fire-systems",
    "intrusion-alarms",
    "network-switching",
    "industrial-electronics",
    "automatic-access-control",
    "industrial-api-scada",
    "building-management-systems",
    "uninterruptible-backup-power"
  ];

  const hvSlugs = [
    "substation-installation",
    "transformer-maintenance",
    "switchgear-systems",
    "overhead-distribution",
    "underground-trenching",
    "backup-generators",
    "capacitor-banks",
    "protective-relays",
    "grounding-systems",
    "motor-control-centers"
  ];

  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/sitemap`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    },
    ...lvSlugs.map((slug) => ({
      url: `${baseUrl}/low-voltage/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...hvSlugs.map((slug) => ({
      url: `${baseUrl}/high-voltage/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return routes;
}
