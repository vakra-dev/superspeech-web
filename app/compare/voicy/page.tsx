import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Voicy: Price, Platforms, Features",
  description:
    "Compare superspeech and Voicy. $4/mo Mac dictation vs $8.49/mo cross platform with Chrome extension and lifetime option.",
  alternates: { canonical: "/compare/voicy" },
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
      <PageHero        title="superspeech vs Voicy."
        subtitle="Both convert speech to text in any app. Voicy has broader platform coverage including a Chrome extension and Linux support. superspeech is a Mac only app with three speed modes and a lower price."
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
                  <th style={thStyle}>Voicy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>Platforms</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>Mac, Windows, Linux, Chrome/Brave/Edge extension</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Price</td>
                  <td style={tdStyle}>Free / $4/mo ($3 annual)</td>
                  <td style={tdStyle}>30 min trial / $8.49/mo / $82/yr / $220 lifetime</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Free tier</td>
                  <td style={tdStyle}>100 transcriptions/day</td>
                  <td style={tdStyle}>30 minute trial (not a free plan)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speed modes</td>
                  <td style={tdStyle}>Flash 174ms, Smart 366ms, Precise 778ms</td>
                  <td style={tdStyle}>Single mode</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Processing</td>
                  <td style={tdStyle}>Cloud (audio discarded)</td>
                  <td style={tdStyle}>Cloud (Groq hosted Whisper V3, audio deleted after processing)</td>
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
                  <td style={tdLabelStyle}>Chrome extension</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Linux</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes (Ubuntu, Debian, Fedora)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Lifetime option</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>$220</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Languages</td>
                  <td style={tdStyle}>N/A</td>
                  <td style={tdStyle}>50+</td>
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
            <strong>Platforms.</strong> Voicy runs on Mac, Windows, Linux, and as a Chrome/Brave/Edge extension. Linux and browser extension support are rare in this category. superspeech is Mac today, with other platforms coming soon.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Pricing model.</strong> Voicy offers a $220 lifetime option. superspeech is subscription only at $4/month.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Free tier.</strong> superspeech has a free forever plan (100 transcriptions/day). Voicy has a 30 minute trial, then paid plans only. No free forever tier.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Features.</strong> superspeech includes three speed modes, voice templates, and voice notes. Voicy includes AI rephrasing commands (&ldquo;make this more professional,&rdquo; &ldquo;turn this into bullet points&rdquo;) and a Chrome extension for browser dictation.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Voicy does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Voicy covers Mac, Windows, Linux, and browser extensions. Linux support is unique among mainstream dictation apps. The Chrome extension adds dictation to any text field on the web, which is useful for browser heavy workflows. AI rephrasing commands let you transform dictated text by voice. Built by solo developer Kourosh Ghaffari; 4.7/5 on the Chrome Web Store with 10,000+ users.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            superspeech costs $4/month versus $8.49/month. It has a free forever plan versus Voicy&apos;s 30 minute trial. Three speed modes give you control over the speed and accuracy tradeoff. Voice templates and voice notes are built in.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Keep comparing.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <Link href="/compare/wispr-flow">superspeech vs Wispr Flow</Link>
            {" | "}
            <Link href="/compare/apple-dictation">superspeech vs Apple Dictation</Link>
            {" | "}
            <Link href="/compare">All comparisons</Link>
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Does Voicy have a free plan?",
            answer:
              "No. Voicy has a 30 minute trial, then paid plans at $8.49/month, $82/year, or $220 lifetime.",
          },
          {
            question: "Which has a Chrome extension?",
            answer:
              "Voicy has a Chrome extension. superspeech works system wide on Mac via the fn key.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
