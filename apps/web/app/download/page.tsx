import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download superspeech for Mac — Free Voice Dictation",
  description:
    "Download superspeech free for macOS 13+. Voice-to-text dictation in any app. Apple Silicon and Intel. 100 transcriptions/day, no credit card.",
  alternates: { canonical: "/download" },
};

const AppleLogo = () => (
  <svg style={{ width: 20, height: 20 }} viewBox="0 0 24 24">
    <path
      fill="#ffffff"
      d="M17.05 12.04c0-2.6 2.13-3.85 2.22-3.91-1.21-1.77-3.1-2.01-3.77-2.04-1.6-.16-3.13.94-3.94.94-.83 0-2.07-.92-3.41-.89-1.75.02-3.38 1.02-4.28 2.59-1.83 3.16-.46 7.83 1.31 10.4.86 1.26 1.89 2.67 3.24 2.62 1.31-.05 1.81-.85 3.39-.85 1.58 0 2.04.85 3.43.82 1.42-.02 2.31-1.27 3.17-2.54.99-1.45 1.40-2.86 1.43-2.94-.03-.01-2.74-1.06-2.79-4.20zm-2.6-7.71c.71-.85 1.18-2.05 1.05-3.24-1.02.04-2.24.68-2.97 1.53-.66.75-1.23 1.95-1.08 3.12 1.13.09 2.29-.57 3-1.41z"
    />
  </svg>
);

export default function DownloadPage() {
  return (
    <section
      style={{
        padding: "140px 0",
        textAlign: "center",
        background:
          "radial-gradient(ellipse 60% 70% at 50% 0%, color-mix(in oklab, var(--accent-soft) 80%, transparent) 0%, transparent 60%), var(--bg)",
      }}
    >
      <div className="ss-container" style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ marginBottom: 32 }}>
          <img
            src="/logo.svg"
            alt="superspeech"
            width={80}
            height={80}
            style={{ borderRadius: 18 }}
          />
        </div>
        <h1
          style={{
            fontFamily: "var(--display-font)",
           
            fontWeight: 400,
            fontSize: "clamp(40px, 6vw, 64px)",
            lineHeight: 1,
            letterSpacing: -0.8,
            color: "var(--text)",
            margin: "0 0 16px",
          }}
        >
          Download superspeech
        </h1>
        <p
          style={{
            fontSize: 17,
            color: "var(--text-muted)",
            lineHeight: 1.6,
            margin: "0 0 40px",
          }}
        >
          Voice-to-text dictation for Mac. Hold one key, speak, and clean text
          appears in any app.
        </p>
        <a className="btn-primary btn-large" href="#" style={{ gap: 10 }}>
          <AppleLogo />
          Download for macOS
        </a>
        <div
          style={{
            marginTop: 20,
            fontFamily: "var(--mono)",
            fontSize: 11.5,
            color: "var(--text-faint)",
            letterSpacing: 0.4,
          }}
        >
          <p style={{ margin: "4px 0" }}>
            macOS 13 (Ventura) or later. Apple Silicon and Intel.
          </p>
          <p style={{ margin: "4px 0" }}>
            Free forever plan. No credit card required.
          </p>
        </div>

        <div
          style={{
            marginTop: 60,
            padding: "28px 24px",
            background: "var(--surface-raised)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            textAlign: "left",
          }}
        >
          <h2
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            Getting started
          </h2>
          <ol
            style={{
              margin: 0,
              paddingLeft: 20,
              fontSize: 14,
              color: "var(--text-muted)",
              lineHeight: 1.8,
            }}
          >
            <li>Download and open the .dmg file</li>
            <li>Drag superspeech to your Applications folder</li>
            <li>Open superspeech and create a free account</li>
            <li>
              Grant Microphone, Accessibility, and Input Monitoring permissions
            </li>
            <li>
              Hold the <kbd>fn</kbd> key and start speaking
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
