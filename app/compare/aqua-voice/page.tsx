import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Aqua Voice: Price, Accuracy, Privacy",
  description:
    "Compare superspeech and Aqua Voice. $4/mo vs $8/mo, three speed modes vs the Avalon model for technical vocabulary.",
  alternates: { canonical: "/compare/aqua-voice" },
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
      <PageHero        title="superspeech vs Aqua Voice."
        subtitle="Both are cloud based dictation apps for Mac. They differ most on accuracy focus, pricing, and free tier generosity."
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
                  <th style={thStyle}>Aqua Voice</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>Platforms</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>Mac, Windows, iOS</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Price</td>
                  <td style={tdStyle}>Free / $4/mo ($3 annual)</td>
                  <td style={tdStyle}>Free / $8/mo ($96/yr)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Free tier</td>
                  <td style={tdStyle}>100 transcriptions/day</td>
                  <td style={tdStyle}>1,000 words total (lifetime, not recurring)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speed modes</td>
                  <td style={tdStyle}>Flash 174ms, Smart 366ms, Precise 778ms</td>
                  <td style={tdStyle}>Single mode, streaming display</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Transcription model</td>
                  <td style={tdStyle}>Managed (3 modes)</td>
                  <td style={tdStyle}>Avalon (proprietary, optimized for technical vocabulary)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Custom dictionary</td>
                  <td style={tdStyle}>Via templates</td>
                  <td style={tdStyle}>Up to 800 entries on Pro</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Languages</td>
                  <td style={tdStyle}>N/A</td>
                  <td style={tdStyle}>49</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voice templates</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Voice notes</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Privacy</td>
                  <td style={tdStyle}>Audio discarded</td>
                  <td style={tdStyle}>Cloud; transcripts stored by default, Privacy Mode opt in</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Compliance</td>
                  <td style={tdStyle}>N/A</td>
                  <td style={tdStyle}>SOC 2 Type II</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Student discount</td>
                  <td style={tdStyle}>Contact support</td>
                  <td style={tdStyle}>70% off annual with .edu email</td>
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
            <strong>Accuracy focus.</strong> Aqua Voice built a proprietary model called Avalon, trained on developer and technical vocabulary. On Aqua&apos;s own AISpeak benchmark, Avalon scores 97.3% on coding and AI terms. superspeech&apos;s Precise mode prioritizes accuracy on technical vocabulary and proper nouns.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Free tier.</strong> superspeech&apos;s free tier provides 100 transcriptions per day, resetting daily. Aqua Voice&apos;s free tier is 1,000 words total for the lifetime of the account (roughly 8 minutes of speech), then it is gone.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Price.</strong> superspeech Pro is $4/month ($36/year). Aqua Voice Pro is $8/month ($96/year).
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Privacy.</strong> Both process audio in the cloud. Aqua Voice stores transcripts by default; Privacy Mode is opt in for individuals. superspeech discards audio after processing.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Aqua Voice does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Aqua Voice&apos;s Avalon model is built for developer and technical vocabulary. Independent reviewers confirm it handles terms like &ldquo;GraphQL endpoint,&rdquo; &ldquo;npm install,&rdquo; and &ldquo;OAuth2 token&rdquo; well. It supports custom dictionaries with up to 800 entries, real time streaming text display, and SOC 2 Type II certification. A 70% student discount is available with a .edu email.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            superspeech costs $4/month versus $8/month. Its free tier is usable long term (100 transcriptions/day, resetting daily) versus Aqua&apos;s 1,000 word lifetime cap. It includes voice templates and voice notes. Audio is discarded after processing rather than stored by default.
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
            question: "Is Aqua Voice better for developers?",
            answer:
              "Aqua Voice\u2019s Avalon model is specifically trained on technical vocabulary. superspeech\u2019s Precise mode also handles technical terms and proper nouns accurately.",
          },
          {
            question: "Which has a better free plan?",
            answer:
              "superspeech: 100 transcriptions/day, resets daily, no expiration. Aqua Voice: 1,000 words total for the lifetime of the account.",
          },
          {
            question: "Does Aqua Voice work offline?",
            answer: "No. It is cloud only.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
