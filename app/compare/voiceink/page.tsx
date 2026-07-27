import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs VoiceInk: Setup, Price, Open Source",
  description:
    "Compare superspeech and VoiceInk. $4/mo cloud dictation vs $25 to $49 open source on device Mac app. Different tradeoffs.",
  alternates: { canonical: "/compare/voiceink" },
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

export default function Page() {
  return (
    <>
      <PageHero        title="superspeech vs VoiceInk."
        subtitle="Both are Mac dictation apps. VoiceInk is open source and runs on device. superspeech is a managed cloud app with voice templates, voice notes, and three speed modes."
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
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Side by side comparison.</h2>
          <div style={{ overflowX: "auto" }}>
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
                  <th style={thStyle}></th>
                  <th style={thStyle}>superspeech</th>
                  <th style={thStyle}>VoiceInk</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>Platforms</td>
                  <td style={tdStyle}>Mac (macOS 13+, Intel and Apple Silicon)</td>
                  <td style={tdStyle}>Mac (Apple Silicon only, macOS 14.4+)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Price</td>
                  <td style={tdStyle}>Free / $4/mo ($3 annual)</td>
                  <td style={tdStyle}>$25 (1 Mac) / $39 (2 Macs) / $49 (3 Macs) lifetime, or build free from source</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Open source</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes (GPLv3, 4,700+ GitHub stars)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Processing</td>
                  <td style={tdStyle}>Cloud (audio discarded)</td>
                  <td style={tdStyle}>On device (local Whisper via whisper.cpp)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speed modes</td>
                  <td style={tdStyle}>Flash 174ms, Smart 366ms, Precise 778ms</td>
                  <td style={tdStyle}>Depends on chosen Whisper model</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>AI cleanup</td>
                  <td style={tdStyle}>Built in</td>
                  <td style={tdStyle}>Via BYOK API keys (OpenAI, Anthropic, Groq)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voice templates</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No (has Power Mode for per app settings)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voice notes</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Transcription history</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Intel Mac support</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No (Apple Silicon only)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Custom dictionary</td>
                  <td style={tdStyle}>Via templates</td>
                  <td style={tdStyle}>Yes (personal dictionary)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 12 }}>
            Pricing from official website, July 2026. Verify before purchasing.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where they differ.</h2>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Open source.</strong> VoiceInk&apos;s code is public on GitHub under GPLv3. You can audit it, build it from source for free, or buy a license ($25 to $49). superspeech is closed source.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Processing.</strong> VoiceInk runs Whisper locally on Apple Silicon. Audio never leaves your Mac. superspeech processes in the cloud and discards audio.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Hardware.</strong> VoiceInk requires Apple Silicon and macOS 14.4 or later. superspeech works on Intel and Apple Silicon Macs running macOS 13 or later.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Features.</strong> superspeech includes voice templates, voice notes, and searchable transcription history. VoiceInk has Power Mode (per app settings that switch automatically based on active app and URL) and a personal dictionary.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>AI cleanup.</strong> superspeech&apos;s cleanup is built in. VoiceInk requires you to bring your own API keys from OpenAI, Anthropic, or Groq for AI enhancement, billed separately by the provider.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where VoiceInk does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            VoiceInk is open source and runs entirely on device. At $25 for a single Mac license, it is the cheapest commercial dictation app available. Power Mode auto switches settings based on the active app and URL. The personal dictionary handles custom terminology. For privacy focused users and developers who want to audit the code, VoiceInk is a strong fit.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            superspeech runs on Intel Macs (macOS 13+), which VoiceInk does not support. It includes voice templates, voice notes, and searchable history without BYOK API keys. Three managed speed modes remove the need to choose Whisper model sizes manually.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Keep comparing.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <Link href="/compare/superwhisper">superspeech vs Superwhisper</Link>
            {" | "}
            <Link href="/compare/macwhisper">superspeech vs MacWhisper</Link>
            {" | "}
            <Link href="/compare">All comparisons</Link>
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is VoiceInk free?",
            answer:
              "You can build it from source for free (GPLv3). The notarized app with auto updates and support costs $25 (1 Mac), $39 (2 Macs), or $49 (3 Macs).",
          },
          {
            question: "Does VoiceInk work on Intel Macs?",
            answer:
              "No. VoiceInk requires Apple Silicon and macOS 14.4 or later. superspeech works on both Intel and Apple Silicon.",
          },
          {
            question: "Which is more private?",
            answer:
              "VoiceInk processes audio entirely on device. superspeech processes in the cloud and discards audio.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
