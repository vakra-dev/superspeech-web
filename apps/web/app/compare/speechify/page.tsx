import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs Speechify Voice Typing Compared",
  description:
    "Compare superspeech and Speechify Voice Typing. Dedicated Mac dictation vs free voice typing bundled with a text to speech app.",
  alternates: { canonical: "/compare/speechify" },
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
      <PageHero        title="superspeech vs Speechify Voice Typing."
        subtitle="Speechify is a text to speech app used by over 50 million people. It added free voice typing in late 2025. superspeech is a dedicated Mac dictation app. They overlap on voice to text, but they are different products built for different jobs."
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
                  <th style={thStyle}>Speechify Voice Typing</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>Primary product</td>
                  <td style={tdStyle}>Dictation (voice to text)</td>
                  <td style={tdStyle}>Text to speech (with dictation added)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Price for dictation</td>
                  <td style={tdStyle}>Free / $4/mo ($3 annual)</td>
                  <td style={tdStyle}>Free (no usage limits on voice typing)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Platforms</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>Chrome, Mac, iOS, Android, Web</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speed modes</td>
                  <td style={tdStyle}>Flash 174ms, Smart 366ms, Precise 778ms</td>
                  <td style={tdStyle}>Single mode</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>AI cleanup</td>
                  <td style={tdStyle}>Punctuation, filler removal</td>
                  <td style={tdStyle}>Punctuation, filler removal, grammar cleanup</td>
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
                  <td style={tdLabelStyle}>Transcription history</td>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No dedicated history</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>System wide</td>
                  <td style={tdStyle}>Yes (any app)</td>
                  <td style={tdStyle}>Chrome extension + Mac app; independent reviewers found inconsistencies on some websites</td>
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
            <strong>Price.</strong> Speechify Voice Typing is free with no usage limits. superspeech is free with 100 transcriptions/day, then $4/month for Pro. On price alone, Speechify wins.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Product focus.</strong> Speechify is a text to speech platform that added dictation as a secondary feature. superspeech is built entirely for dictation. The result is different feature depth: superspeech has three speed modes, voice templates, voice notes, and searchable transcription history. Speechify has none of these.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>System wide coverage.</strong> superspeech works in every Mac app via the fn key. Speechify&apos;s Mac app uses fn+space for activation. Independent reviewers found Speechify&apos;s system wide coverage inconsistent on some websites and apps.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where Speechify does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Speechify Voice Typing is free with no usage limits. It runs on Chrome, Mac, iOS, and Android. For users who already use Speechify for text to speech, adding voice typing costs nothing and requires no new download. The bidirectional workflow (speak to write, listen to review) is unique.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            superspeech is a dictation first product. Three speed modes, voice templates, voice notes, and searchable history are features Speechify&apos;s dictation does not have. System wide coverage works consistently across all Mac apps without the inconsistencies reviewers reported with Speechify.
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
            question: "Is Speechify Voice Typing free?",
            answer:
              "Yes. As of January 2026, Speechify Voice Typing is free for all users with no usage limits.",
          },
          {
            question: "Is Speechify a dedicated dictation app?",
            answer:
              "No. Speechify is primarily a text to speech app. Voice typing is a secondary feature added in late 2025.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
