import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Willow Voice: Price, Platforms, Privacy",
  description:
    "Compare superspeech and Willow Voice. $4/mo vs $15/mo, three speed modes vs style memory, audio discarded vs cloud first.",
  alternates: { canonical: "/compare/willow-voice" },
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
      <PageHero        title="superspeech vs Willow Voice."
        subtitle="Both are system wide dictation apps. They differ most on price, platform coverage, and how they handle audio."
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
                  <th style={thStyle}>Willow Voice</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>Platforms</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>Mac, Windows, iPhone</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Price</td>
                  <td style={tdStyle}>Free / $4/mo ($3 annual)</td>
                  <td style={tdStyle}>Free / $15/mo ($12 annual)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Free tier</td>
                  <td style={tdStyle}>100 transcriptions/day</td>
                  <td style={tdStyle}>2,000 words/week</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speed modes</td>
                  <td style={tdStyle}>Flash 174ms, Smart 366ms, Precise 778ms</td>
                  <td style={tdStyle}>Single mode, ~200ms claimed (willowvoice.com)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>AI features</td>
                  <td style={tdStyle}>Punctuation, filler removal</td>
                  <td style={tdStyle}>Style memory, AI Mode (notes to polished text), context aware formatting</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voice templates</td>
                  <td style={tdStyle}>Yes (3 free, unlimited Pro)</td>
                  <td style={tdStyle}>Shared shortcuts (Teams)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voice notes</td>
                  <td style={tdStyle}>Yes (append mode)</td>
                  <td style={tdStyle}>No</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Transcription history</td>
                  <td style={tdStyle}>Yes (7 days free, unlimited Pro)</td>
                  <td style={tdStyle}>Transcript history</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Privacy</td>
                  <td style={tdStyle}>Audio discarded</td>
                  <td style={tdStyle}>Cloud first; optional offline mode on Mac and iOS</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Compliance</td>
                  <td style={tdStyle}>N/A</td>
                  <td style={tdStyle}>SOC 2 Type II, HIPAA (marketed)</td>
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
            <strong>Price.</strong> superspeech Pro is $4/month ($36/year). Willow Voice Individual is $15/month ($144/year). Over one year, superspeech costs $108 less per person.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>AI features.</strong> Willow Voice includes style memory that learns how you write per app, and an AI Mode that turns rough notes into polished messages. superspeech focuses on clean, accurate transcription with automatic punctuation and filler removal.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Platforms.</strong> Willow Voice runs on Mac, Windows, and iPhone. superspeech is Mac today, with other platforms coming soon.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Privacy.</strong> Willow Voice is cloud first by default. It offers an optional offline mode on Mac and iOS, but offline is not the default setting. superspeech processes audio in the cloud and discards it after transcription.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Willow Voice does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Willow Voice runs on three platforms (Mac, Windows, iPhone). Its style memory adapts formatting per app. AI Mode transforms rough voice notes into polished text. Team plans include shared dictionaries, shared shortcuts, and centralized billing. SOC 2 Type II and HIPAA compliance are marketed on pricing and homepage.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            superspeech costs $4/month versus $15/month. It has three user controlled speed modes. It includes voice templates and a persistent voice notepad. Its free tier resets daily (100 transcriptions/day) rather than weekly (Willow&apos;s 2,000 words/week). Audio is discarded after processing without requiring a settings change.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Keep comparing.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <Link href="/compare/wispr-flow">superspeech vs Wispr Flow</Link>
            {" | "}
            <Link href="/compare/superwhisper">superspeech vs Superwhisper</Link>
            {" | "}
            <Link href="/compare">All comparisons</Link>
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is superspeech a good Willow Voice alternative?",
            answer:
              "For Mac users who want lower pricing and built in voice templates and notes, yes. Windows, iOS, and Android support is coming soon.",
          },
          {
            question: "Which is cheaper?",
            answer:
              "superspeech at $4/month ($36/year) versus Willow Voice at $15/month ($144/year).",
          },
          {
            question: "Which is more private?",
            answer:
              "Both use cloud processing. Willow Voice offers an optional offline mode on Mac and iOS. superspeech discards audio after processing.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
