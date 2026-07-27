import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Apple Dictation: Is Built In Enough?",
  description:
    "Compare superspeech and Apple Dictation. No timeout, three speed modes, templates, and history vs free and built in on Mac.",
  alternates: { canonical: "/compare/apple-dictation" },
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
  ["Price", "Free (100/day) / Pro $4/mo", "Free (built in)"],
  ["Session limit", "None", "Short session cap"],
  ["Activation", "Hold fn", "Double tap fn"],
  ["Speed modes", "Flash, Smart, Precise", "One"],
  ["AI cleanup", "Punctuation, filler removal", "Basic punctuation"],
  ["Voice templates", "Yes", "No"],
  ["Voice notes", "Yes", "No"],
  ["Transcription history", "Yes", "No"],
  [
    "Processing",
    "Cloud (audio discarded)",
    "On device (Apple Silicon)",
  ],
  ["macOS support", "macOS 13+, Intel and Apple Silicon", "Varies"],
];

export default function Page() {
  return (
    <>
      <PageHero        title="superspeech vs Apple Dictation."
        subtitle="Apple Dictation is free and built into macOS. superspeech removes the session timeout and adds three speed modes, voice templates, a voice notepad, and searchable transcription history. superspeech is our product."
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
                  <th style={thStyle}>Apple Dictation</th>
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
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where they differ.</h2>
          <p style={pStyle}>
            <strong>Session timeout.</strong> Apple Dictation stops listening
            after a period of silence, commonly reported around 30 seconds.
            superspeech listens as long as you hold the fn key and stops when you
            release.
          </p>
          <p style={pStyle}>
            <strong>History.</strong> Apple Dictation does not save what you have
            dictated. superspeech keeps a searchable log (7 days free, unlimited
            Pro).
          </p>
          <p style={pStyle}>
            <strong>Templates.</strong> Apple Dictation has no saved text
            triggers. superspeech lets you speak a trigger to expand a saved
            block of text.
          </p>
          <p style={pStyle}>
            <strong>Speed modes.</strong> Apple Dictation has one speed.
            superspeech has three (Flash 174ms, Smart 366ms, Precise 778ms).
          </p>
          <p style={pStyle}>
            <strong>Processing.</strong> Apple Dictation runs on device on Apple
            Silicon. superspeech processes in the cloud and discards audio. Apple
            Dictation is more private if on device processing matters to you.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>What is changing in macOS 27 Golden Gate.</h2>
          <p style={pStyle}>
            Apple announced macOS 27 at WWDC 2026 (June 8) with improved
            dictation:
          </p>
          <ul
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              paddingLeft: 20,
              margin: "8px 0",
            }}
          >
            <li>
              Better speech recognition with automatic punctuation,
              capitalization, and formatting.
            </li>
            <li>
              Requires M3 or later with 12 GB of memory for the advanced
              features. M1 and M2 Macs can run macOS 27
              but do not get the improved dictation. Intel Macs cannot run macOS
              27 at all.
            </li>
            <li>
              English only at launch. Other languages to follow.
            </li>
            <li>Expected September 2026.</li>
          </ul>
          <p style={pStyle}>
            These changes improve accuracy and formatting on newer hardware. They
            do not add voice templates, voice notes, transcription history, or
            speed modes. superspeech works on any Mac running macOS 13 or later,
            including Intel and M1/M2 machines that will not receive the macOS 27
            dictation upgrades.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Apple Dictation does well.</h2>
          <p style={pStyle}>
            Free, built in, no download required. On device processing on Apple
            Silicon. For short, casual dictation (quick messages, search
            queries), it works with no setup or cost.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={pStyle}>
            No session timeout. Three speed modes. Voice templates for repeated
            text. A persistent voice notepad. Searchable transcription history.
            Works on Intel and all Apple Silicon Macs running macOS 13+,
            including machines that will not get macOS 27 dictation improvements.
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
              { name: "Superwhisper", href: "/compare/superwhisper" },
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
            question: "Is Apple Dictation good enough?",
            answer:
              "For occasional short dictation, yes. For sustained daily dictation, the session timeout, lack of history, and absence of templates become limiting.",
          },
          {
            question:
              "Will macOS 27 make Apple Dictation good enough?",
            answer:
              "It improves accuracy and formatting, but only on M3+ Macs with 12 GB of memory. It does not add templates, notes, history, or speed modes.",
          },
          {
            question: "Is Apple Dictation more private?",
            answer:
              "On Apple Silicon, Apple Dictation processes on device, which is more private than cloud processing. superspeech processes in the cloud and discards audio immediately.",
          },
          {
            question: "Does superspeech use the same fn key?",
            answer:
              "Both use the fn key. Apple Dictation uses a double tap. superspeech uses a hold: dictation runs while you hold, stops when you release.",
          },
          {
            question: "Can I use superspeech on an Intel Mac?",
            answer:
              "Yes. macOS 13 or later, Intel and Apple Silicon. macOS 27 dictation improvements do not support Intel Macs.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
