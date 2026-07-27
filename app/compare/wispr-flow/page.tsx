import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Wispr Flow: Pricing, Speed, Privacy",
  description:
    "Compare superspeech and Wispr Flow. $4/mo vs $15/mo, three speed modes vs AI cleanup, audio discarded vs cloud processed.",
  alternates: { canonical: "/compare/wispr-flow" },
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
  ["Platforms", "Mac", "Mac, Windows, iPhone, Android"],
  ["Price", "Free / $4/mo ($3 annual)", "Free / $15/mo ($12 annual)"],
  ["Free tier", "100 transcriptions/day", "2,000 words/week on Mac"],
  [
    "Speed modes",
    "Flash 174ms, Smart 366ms, Precise 778ms",
    "Single auto mode",
  ],
  [
    "AI cleanup",
    "Punctuation, filler removal",
    "Punctuation, filler removal, tone adaptation, Command Mode",
  ],
  ["Voice templates", "Yes (3 free, unlimited Pro)", "Snippets"],
  ["Voice notes", "Yes (append mode)", "No"],
  ["Transcription history", "Yes (7 days free, unlimited Pro)", "No"],
  [
    "Privacy",
    "Audio discarded after processing",
    "Cloud; Privacy Mode opt in on Pro",
  ],
  ["Offline", "No", "No"],
  ["Languages", "N/A", "100+"],
  ["Compliance", "N/A", "SOC 2 Type II, ISO 27001, HIPAA BAA"],
];

export default function Page() {
  return (
    <>
      <PageHero        title="superspeech vs Wispr Flow."
        subtitle="Both are voice to text apps that work system wide. They differ most on price, speed control, and what happens to your audio. superspeech is our product."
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
                  <th style={thStyle}>Wispr Flow</th>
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
            Pricing from official websites, July 2026. Verify before purchasing.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where they differ.</h2>
          <p style={pStyle}>
            <strong>Price.</strong> superspeech Pro is $4/month ($36/year). Wispr
            Flow Pro is $15/month ($144/year). Over three years, the difference
            is $324 per person on annual plans.
          </p>
          <p style={pStyle}>
            <strong>Speed control.</strong> superspeech has three modes you
            choose between. Flash at 174ms is instant. Precise at 778ms is under
            one second but more accurate on hard words. Wispr Flow uses a single
            automatic mode. Baseten, which hosts Wispr Flow&apos;s inference,
            reports end to end latency under 700ms at the 99th percentile.
            Independent reviewers report real world latency closer to 1 to 2
            seconds.
          </p>
          <p style={pStyle}>
            <strong>AI cleanup.</strong> Wispr Flow includes tone adaptation that
            adjusts formatting per app (more casual in Slack, more formal in
            email) and Command Mode for voice editing of highlighted text.
            superspeech focuses on clean, accurate transcription with automatic punctuation and filler removal.
          </p>
          <p style={pStyle}>
            <strong>Privacy.</strong> Both process audio in the cloud.
            superspeech discards audio after processing. Wispr Flow&apos;s policy
            states that without Privacy Mode enabled, dictation data &ldquo;may
            be used to evaluate, train and improve Flow&apos;s features and AI
            models.&rdquo; Privacy Mode is opt in on Pro
            and default on Enterprise.
          </p>
          <p style={pStyle}>
            <strong>Platforms.</strong> Wispr Flow works on Mac, Windows, iPhone,
            and Android. superspeech is Mac today, with Windows, iOS, and Android coming soon.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Wispr Flow does well.</h2>
          <p style={pStyle}>
            Wispr Flow runs on four platforms. Its AI cleanup layer adapts tone
            per app and includes Command Mode for voice editing. Team features
            include shared dictionaries, shared Snippets, and admin dashboards.
            SOC 2 Type II, ISO 27001, and HIPAA BAA are available on all plans.
            For organizations that need cross platform coverage and compliance
            certifications, these are real features.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={pStyle}>
            superspeech costs $4/month versus $15/month. It offers three user
            controlled speed modes rather than a single automatic one. It
            includes voice notes (persistent append mode notepad), searchable
            transcription history, and voice templates. Audio is discarded by
            default without requiring a privacy mode toggle.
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
              { name: "Superwhisper", href: "/compare/superwhisper" },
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
            question: "Is superspeech a good Wispr Flow alternative?",
            answer:
              "For Mac users who want lower pricing, faster dictation options, and audio discarded by default, yes. Windows, iOS, and Android support is coming soon.",
          },
          {
            question: "Which has a better free plan?",
            answer:
              "superspeech: 100 transcriptions/day, resets daily. Wispr Flow: 2,000 words/week, resets weekly (roughly 13 minutes of speech per week).",
          },
          {
            question: "Which is more private?",
            answer:
              "Both use cloud processing. superspeech discards audio by default. Wispr Flow requires Privacy Mode to be enabled for zero data retention.",
          },
          {
            question: "Can I switch from Wispr Flow?",
            answer:
              "Yes. Download superspeech and start dictating. No data migration needed.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
