import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "superspeech: Voice to Text Dictation for Mac",
    template: "%s | superspeech",
  },
  description:
    "superspeech is voice to text for Mac. Hold the fn key, speak, and text appears in any app. Three speed modes, free to start.",
  metadataBase: new URL("https://superspeech.ai"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "superspeech: Voice to Text Dictation for Mac",
    description:
      "superspeech is voice to text for Mac. Hold the fn key, speak, and text appears in any app. Three speed modes, free to start.",
    url: "https://superspeech.ai",
    siteName: "superspeech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "superspeech: Voice to Text Dictation for Mac",
    description:
      "superspeech is voice to text for Mac. Hold the fn key, speak, and text appears in any app. Three speed modes, free to start.",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
