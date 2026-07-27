import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://superspeech.ai";
  const now = new Date();

  const pages: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    // Core
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/download", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" },
    { path: "/help", priority: 0.5, changeFrequency: "monthly" },

    // Features
    { path: "/features/how-it-works", priority: 0.8, changeFrequency: "monthly" },
    { path: "/features/modes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/features/templates", priority: 0.8, changeFrequency: "monthly" },
    { path: "/features/notes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/features/history", priority: 0.8, changeFrequency: "monthly" },
    { path: "/features/accessibility", priority: 0.8, changeFrequency: "monthly" },

    // Use cases
    { path: "/use-cases/developers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/use-cases/writers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/use-cases/professionals", priority: 0.7, changeFrequency: "monthly" },
    { path: "/use-cases/students", priority: 0.7, changeFrequency: "monthly" },
    { path: "/use-cases/accessibility", priority: 0.7, changeFrequency: "monthly" },
    { path: "/use-cases/lawyers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/use-cases/content-marketers", priority: 0.7, changeFrequency: "monthly" },

    // Compare
    { path: "/compare", priority: 0.8, changeFrequency: "monthly" },
    { path: "/compare/wispr-flow", priority: 0.8, changeFrequency: "monthly" },
    { path: "/compare/superwhisper", priority: 0.8, changeFrequency: "monthly" },
    { path: "/compare/apple-dictation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/compare/willow-voice", priority: 0.7, changeFrequency: "monthly" },
    { path: "/compare/aqua-voice", priority: 0.7, changeFrequency: "monthly" },
    { path: "/compare/voicy", priority: 0.7, changeFrequency: "monthly" },
    { path: "/compare/speechify", priority: 0.7, changeFrequency: "monthly" },
    { path: "/compare/macwhisper", priority: 0.7, changeFrequency: "monthly" },
    { path: "/compare/voiceink", priority: 0.7, changeFrequency: "monthly" },

    // Tools
    { path: "/tools/voice-to-text", priority: 0.8, changeFrequency: "monthly" },
    { path: "/tools/speed-calculator", priority: 0.6, changeFrequency: "monthly" },
    { path: "/tools/mic-test", priority: 0.6, changeFrequency: "monthly" },
    { path: "/tools/time-calculator", priority: 0.6, changeFrequency: "monthly" },
    { path: "/tools/dictation-commands", priority: 0.6, changeFrequency: "monthly" },
  ];

  return pages.map((page) => ({
    url: `${base}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
