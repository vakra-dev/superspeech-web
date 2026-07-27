import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech vs MacWhisper: Live Dictation vs Files",
  description:
    "Compare superspeech and MacWhisper. Live voice to text dictation vs audio file transcription for Mac. Different tools for different jobs.",
  alternates: { canonical: "/compare/macwhisper" },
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
      <PageHero        title="superspeech vs MacWhisper."
        subtitle="superspeech and MacWhisper solve different problems. superspeech is live dictation: you speak and text appears at your cursor. MacWhisper is file transcription: you feed it audio files and it produces transcripts. Many people use both."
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
                  <th style={thStyle}>MacWhisper</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabelStyle}>Primary use</td>
                  <td style={tdStyle}>Live dictation</td>
                  <td style={tdStyle}>File transcription</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Price</td>
                  <td style={tdStyle}>Free / $4/mo ($3 annual)</td>
                  <td style={tdStyle}>Free / ~$69 (&euro;59) lifetime on Gumroad / App Store: $6.99/mo or $99.99 lifetime</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Live dictation speed</td>
                  <td style={tdStyle}>174ms to 778ms</td>
                  <td style={tdStyle}>Included but secondary; reviewers report high latency</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>File transcription</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes (batch, YouTube URLs, subtitle export)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Meeting recording</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Speaker identification</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes (beta)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Processing</td>
                  <td style={tdStyle}>Cloud (audio discarded)</td>
                  <td style={tdStyle}>On device (local Whisper models)</td>
                </tr>
                <tr>
                  <td style={tdLabelStyle}>Platforms</td>
                  <td style={tdStyle}>Mac</td>
                  <td style={tdStyle}>Mac (iOS via separate Whisper Transcription app)</td>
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
            <strong>Core job.</strong> MacWhisper is built for transcribing audio and video files: drag in files, process in batch, export as SRT/VTT subtitles, transcribe YouTube URLs. Live dictation is included in the Gumroad version but is a secondary feature. superspeech is built entirely for live dictation.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Processing.</strong> MacWhisper runs Whisper models on device. Audio never leaves your Mac. superspeech processes in the cloud and discards audio.
          </p>

          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong>Price model.</strong> MacWhisper is a one time purchase (&euro;59 on Gumroad). superspeech is $4/month subscription.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where MacWhisper does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            MacWhisper is the best Mac app for transcribing files. Batch folder processing, YouTube URL transcription, subtitle export (SRT/VTT), speaker diarization (beta), meeting recording, and AI chat with transcripts. All on device with no cloud uploads. Built by indie developer Jordi Bruin. One time price of &euro;59 on Gumroad.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Where superspeech does well.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            superspeech is built for live dictation. Flash mode returns text in 174ms. It includes voice templates, voice notes, and searchable transcription history. For the specific job of typing by voice into any Mac app, superspeech is purpose built for that workflow in a way MacWhisper is not.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <h2 style={h2Style}>Keep comparing.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <Link href="/compare/superwhisper">superspeech vs Superwhisper</Link>
            {" | "}
            <Link href="/compare/voiceink">superspeech vs VoiceInk</Link>
            {" | "}
            <Link href="/compare">All comparisons</Link>
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Can MacWhisper do live dictation?",
            answer:
              "Yes, but it is a secondary feature. The Gumroad version includes system wide dictation. Reviewers note higher latency compared to dedicated dictation apps.",
          },
          {
            question: "Should I use both?",
            answer:
              "Many people do. MacWhisper for transcribing recordings. superspeech for live dictation into apps.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
