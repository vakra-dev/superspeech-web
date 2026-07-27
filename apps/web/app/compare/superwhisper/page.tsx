import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Superwhisper: Price, Setup, Offline",
  description:
    "Compare superspeech and Superwhisper. $4/mo simple setup vs $8.49/mo configurable power tool with offline mode.",
  alternates: { canonical: "/compare/superwhisper" },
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

const pStyle: React.CSSProperties = {
  fontSize: 16,
  lineHeight: 1.65,
  color: "var(--text-muted)",
};

const rows = [
  ["Platforms", "Mac", "Mac, Windows, iOS"],
  [
    "Price",
    "Free / $4/mo ($3 annual)",
    "Free / $8.49/mo ($84.99/yr) / $249.99 lifetime",
  ],
  [
    "Free tier",
    "100 transcriptions/day",
    "Unlimited small local models, 3 custom modes",
  ],
  [
    "Speed modes",
    "3 managed (Flash, Smart, Precise)",
    "20+ user selectable models, custom modes",
  ],
  ["Offline", "No", "Yes (local models on Apple Silicon)"],
  [
    "Privacy",
    "Audio discarded",
    "On device (local mode) or cloud (BYOK)",
  ],
  ["AI cleanup", "Built in", "Via BYOK API keys (Pro only)"],
  ["Voice templates", "Yes", "No"],
  ["Voice notes", "Yes", "No"],
  ["File transcription", "No", "Yes"],
  ["Meeting recording", "No", "Yes"],
  ["Compliance", "N/A", "SOC 2 Type II, HIPAA, GDPR"],
];

export default function Page() {
  return (
    <>
      <PageHero        title="superspeech vs Superwhisper."
        subtitle="Both are Mac dictation apps. They differ most on setup complexity, offline support, and price. superspeech is our product."
      />

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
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
                  <th style={thStyle}></th>
                  <th style={thStyle}>superspeech</th>
                  <th style={thStyle}>Superwhisper</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <td style={tdLabelStyle}>{row[0]}</td>
                    <td style={tdStyle}>{row[1]}</td>
                    <td style={tdStyle}>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p
            style={{
              fontSize: 12,
              color: "var(--text-faint)",
              margin: "8px 0 0",
            }}
          >
            Pricing from official website, June 2026. Verify before purchasing.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where they differ.</h2>
          <p style={pStyle}>
            <strong>Setup.</strong> superspeech has three modes (Flash, Smart,
            Precise) and works seconds after downloading. Superwhisper offers
            20+ models, per app custom modes with AI prompts, and auto
            activation rules. That depth is its strength and its learning curve
.
          </p>
          <p style={pStyle}>
            <strong>Offline.</strong> Superwhisper runs local Whisper and
            Parakeet models on Apple Silicon. Audio never leaves your Mac.
            superspeech processes audio in the cloud and discards it. If you need
            offline dictation, Superwhisper is the better fit.
          </p>
          <p style={pStyle}>
            <strong>Price.</strong> superspeech Pro is $4/month ($36/year).
            Superwhisper Pro is $8.49/month ($84.99/year). Superwhisper also
            offers a lifetime license at $249.99 (multiple sources report it
            rose to $849 in 2026; verify on superwhisper.com).
            Superwhisper&apos;s BYOK API keys for cloud AI cleanup are an
            additional cost billed by the provider.
          </p>
          <p style={pStyle}>
            <strong>Extra features.</strong> Superwhisper includes file
            transcription (drag in audio or video files) and meeting recording
            with AI summaries. superspeech includes voice templates and voice
            notes, which Superwhisper does not have.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Superwhisper does well.</h2>
          <p style={pStyle}>
            Superwhisper runs offline on Apple Silicon, offers 20+ model
            choices, has per app custom modes, file transcription, meeting
            recording, and SOC 2 Type II / HIPAA certifications. It also works
            on Windows and iOS. For users who want model level control and
            offline processing, Superwhisper covers more ground.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={pStyle}>
            superspeech costs $4/month versus $8.49/month with no BYOK API
            costs. Setup takes seconds instead of configuring models and modes.
            It includes voice templates and voice notes built in. It runs on
            Intel Macs (macOS 13+), while Superwhisper&apos;s local models are
            limited to Apple Silicon.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Keep comparing.</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 12,
              marginTop: 24,
            }}
          >
            {[
              { name: "Wispr Flow", href: "/compare/wispr-flow" },
              { name: "Apple Dictation", href: "/compare/apple-dictation" },
              { name: "All comparisons", href: "/compare" },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                style={{
                  display: "block",
                  padding: "14px 18px",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  fontSize: 15,
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "border-color 150ms, background 150ms",
                }}
              >
                {c.name === "All comparisons"
                  ? "All comparisons"
                  : `superspeech vs ${c.name}`}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is superspeech a good Superwhisper alternative?",
            answer:
              "For users who want simpler setup, lower cost, and built in templates and notes, yes.",
          },
          {
            question: "Does Superwhisper work offline?",
            answer:
              "Yes. Local models on Apple Silicon. Intel performance is limited.",
          },
          {
            question: "Does superspeech work offline?",
            answer:
              "No. Audio is processed in the cloud and discarded.",
          },
          {
            question: "Which costs less?",
            answer:
              "superspeech at $4/month ($36/year) versus Superwhisper at $8.49/month ($84.99/year).",
          },
          {
            question: "Which is easier to set up?",
            answer:
              "superspeech. Three modes, one key, no model configuration.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
