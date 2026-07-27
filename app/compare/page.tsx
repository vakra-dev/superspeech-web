import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Other Dictation Apps: Compare",
  description:
    "Compare superspeech to Wispr Flow, Superwhisper, Apple Dictation, Willow Voice, Aqua Voice, Voicy, Speechify, MacWhisper, and VoiceInk.",
  alternates: { canonical: "/compare" },
};

const h2Style: React.CSSProperties = {
  fontFamily: "var(--display-font)",
 
  fontWeight: 400,
  fontSize: "clamp(24px, 3vw, 36px)",
  lineHeight: 1.15,
  letterSpacing: -0.4,
  color: "var(--text)",
  margin: "0 0 16px",
};

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "12px 16px",
  borderBottom: "2px solid var(--border-strong)",
  fontWeight: 600,
  fontSize: 13,
  color: "var(--text)",
  whiteSpace: "nowrap",
};

const tdStyle: React.CSSProperties = {
  padding: "10px 16px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-muted)",
  fontSize: 14.5,
  lineHeight: 1.5,
};

const tdLabelStyle: React.CSSProperties = {
  ...tdStyle,
  color: "var(--text)",
  fontWeight: 500,
};

const comparisons = [
  {
    name: "Wispr Flow",
    href: "/compare/wispr-flow",
    description:
      "$4/mo vs $15/mo. Three speed modes vs AI tone adaptation. Audio discarded vs cloud with opt in privacy mode.",
  },
  {
    name: "Superwhisper",
    href: "/compare/superwhisper",
    description:
      "$4/mo simple setup vs $8.49/mo configurable power tool with offline mode and 20+ model choices.",
  },
  {
    name: "Apple Dictation",
    href: "/compare/apple-dictation",
    description:
      "No session timeout, three modes, templates, and history vs free and built in. Plus what macOS 27 changes.",
  },
  {
    name: "Willow Voice",
    href: "/compare/willow-voice",
    description:
      "$4/mo vs $15/mo. Three speed modes vs style memory and AI Mode. Mac only vs Mac, Windows, iPhone.",
  },
  {
    name: "Aqua Voice",
    href: "/compare/aqua-voice",
    description:
      "$4/mo vs $8/mo. Three speed modes vs the Avalon model for technical vocabulary. 100/day free tier vs 1,000 word lifetime cap.",
  },
  {
    name: "Voicy",
    href: "/compare/voicy",
    description:
      "$4/mo vs $8.49/mo. Free forever plan vs 30 minute trial. Mac only vs Mac, Windows, Linux, Chrome extension.",
  },
  {
    name: "Speechify Voice Typing",
    href: "/compare/speechify",
    description:
      "Dedicated Mac dictation app vs free voice typing bundled with a text to speech platform.",
  },
  {
    name: "MacWhisper",
    href: "/compare/macwhisper",
    description:
      "Live dictation vs file transcription. Different tools for different jobs. Many people use both.",
  },
  {
    name: "VoiceInk",
    href: "/compare/voiceink",
    description:
      "$4/mo cloud dictation vs $25 to $49 open source on device Mac app.",
  },
];

export default function Page() {
  return (
    <>
      <PageHero        title="How superspeech compares."
        subtitle="Choosing a dictation app comes down to price, speed, privacy, and platform. Below we compare superspeech to every major Mac dictation app, including where each competitor does well."
      />

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <div className="callout">
            <p style={{ margin: 0, fontSize: 12, color: "var(--text-faint)" }}>
              superspeech is our product.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 960 }}>
          <h2 style={h2Style}>Quick comparison of Mac dictation apps.</h2>
          <div style={{ overflowX: "auto", margin: "32px 0" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14.5,
                lineHeight: 1.5,
              }}
            >
              <thead>
                <tr>
                  <th style={thStyle}>App</th>
                  <th style={thStyle}>Price</th>
                  <th style={thStyle}>Platforms</th>
                  <th style={thStyle}>Offline</th>
                  <th style={thStyle}>Activation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>superspeech</td>
                  <td style={tdStyle}>Free / $4/mo</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>No (audio discarded)</td>
                  <td style={tdStyle}>Hold fn</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Wispr Flow</td>
                  <td style={tdStyle}>$15/mo ($12 annual)</td>
                  <td style={tdStyle}>Mac, Win, iOS, Android</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Superwhisper</td>
                  <td style={tdStyle}>$8.49/mo ($84.99/yr)</td>
                  <td style={tdStyle}>Mac, Win, iOS</td>
                  <td style={tdStyle}>Yes (local models)</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Apple Dictation</td>
                  <td style={tdStyle}>Free</td>
                  <td style={tdStyle}>Mac, iOS</td>
                  <td style={tdStyle}>Yes (Apple Silicon)</td>
                  <td style={tdStyle}>Double tap fn</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Willow Voice</td>
                  <td style={tdStyle}>$15/mo ($12 annual)</td>
                  <td style={tdStyle}>Mac, Win, iOS</td>
                  <td style={tdStyle}>Optional</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Aqua Voice</td>
                  <td style={tdStyle}>$8/mo ($96/yr)</td>
                  <td style={tdStyle}>Mac, Win, iOS</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voicy</td>
                  <td style={tdStyle}>$8.49/mo ($82/yr)</td>
                  <td style={tdStyle}>Mac, Win, Linux, Chrome</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speechify</td>
                  <td style={tdStyle}>Free (voice typing)</td>
                  <td style={tdStyle}>Chrome, Mac, iOS, Android</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>fn+space</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>MacWhisper</td>
                  <td style={tdStyle}>~$69 lifetime</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>Yes (local models)</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>VoiceInk</td>
                  <td style={tdStyle}>$25 to $49 lifetime</td>
                  <td style={tdStyle}>Mac (Apple Silicon only)</td>
                  <td style={tdStyle}>Yes (local models)</td>
                  <td style={tdStyle}>Hotkey</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 12 }}>
            Pricing from official websites, July 2026. Verify before purchasing.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0 80px" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Detailed comparisons.</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 16,
              marginTop: 24,
            }}
          >
            {comparisons.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                style={{
                  display: "block",
                  padding: "18px 20px",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  textDecoration: "none",
                  transition: "border-color 150ms, background 150ms",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: 15,
                    fontWeight: 500,
                    marginBottom: 6,
                  }}
                >
                  superspeech vs {c.name}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: 13,
                    lineHeight: 1.5,
                    color: "var(--text-muted)",
                  }}
                >
                  {c.description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Which dictation app is cheapest?",
            answer:
              "On a monthly subscription, superspeech at $4/month. As a one time purchase, VoiceInk at $25. As a free product, Apple Dictation (built in) and Speechify Voice Typing (free, no limits).",
          },
          {
            question: "Which dictation app works offline?",
            answer:
              "Superwhisper, MacWhisper, and VoiceInk run local models on device. Apple Dictation runs on device on Apple Silicon. superspeech, Wispr Flow, Aqua Voice, and Voicy require an internet connection.",
          },
          {
            question: "Which dictation app is most private?",
            answer:
              "Apps that process on device (Superwhisper, MacWhisper, VoiceInk, Apple Dictation on Apple Silicon) keep audio on your Mac. superspeech processes in the cloud and discards audio immediately. Wispr Flow, Aqua Voice, and Voicy process in the cloud with varying retention policies.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
