import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "How superspeech Works: Voice to Text on Mac",
  description:
    "Hold the fn key, speak, and text appears at your cursor in any Mac app. See how superspeech voice dictation works, step by step.",
  alternates: { canonical: "/features/how-it-works" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="How superspeech works."
        subtitle="superspeech is a voice to text dictation app for Mac. You hold one key, speak, and text appears wherever your cursor is. It works in every app. There is nothing to configure and no learning curve."
      />

      <section style={{ padding: "64px 0" }}>
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            Voice to text in three steps.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>1. Hold the fn key.</strong> The fn key is in the bottom left corner of every Mac keyboard. On newer models it has a globe icon. Hold it down from any app. superspeech starts listening immediately.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>2. Speak naturally.</strong> Talk the way you normally talk. You do not need to say &ldquo;period&rdquo; or &ldquo;new paragraph.&rdquo; superspeech adds punctuation, removes filler words like &ldquo;um&rdquo; and &ldquo;uh,&rdquo; and cleans up the text as it transcribes.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>3. Release the key.</strong> superspeech transcribes your speech and places the text at your cursor. It types directly into whatever app you are using. There is no separate window, no copy and paste step, and no app to switch to.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            That is the entire workflow. Hold, speak, release. The text is where you need it.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            Works in every app on your Mac.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            superspeech types at your cursor. Any app with a text field works: Slack, Gmail, VS Code, Cursor, Notion, Google Docs, iMessage, Notes, Terminal, Word, Pages, Linear, Figma comments, web forms, CRM fields, and anything else where you can place a cursor.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            There is no list of &ldquo;supported apps&rdquo; to check. If you can type in it, superspeech can dictate into it.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            Three speed modes.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            superspeech offers three modes so you can trade speed for accuracy depending on the task.
          </p>
          <ul style={{ paddingLeft: 20, margin: "0 0 16px" }}>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              <strong>Flash</strong> — 174ms. Quick messages, chat, search queries.
            </li>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              <strong>Smart</strong> — 366ms. Email, documents, everyday writing.
            </li>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              <strong>Precise</strong> — 778ms. Proper nouns, technical terms, formal text.
            </li>
          </ul>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            All three are under one second. All three are included on the free plan. You can switch modes at any time from the menu bar.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            For a detailed explanation of each mode, see{" "}
            <a href="/features/modes" style={{ color: "var(--accent)" }}>
              Three dictation modes
            </a>
            .
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            What happens to your audio.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            superspeech processes audio on cloud servers and discards it immediately after transcription. No audio recordings are stored. The transcribed text is saved to your transcription history, which you can search, copy from, or delete.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            System requirements.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            superspeech runs on any Mac with macOS 13 (Ventura) or later. It works on both Apple Silicon (M1, M2, M3, M4) and Intel Macs. An internet connection is required for transcription.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Do I need to train superspeech?",
            answer:
              "No. It works immediately after installation.",
          },
          {
            question: "Can I change the activation key?",
            answer:
              "Yes. The default is the fn key. You can change it in settings.",
          },
          {
            question: "Does it replace Apple Dictation?",
            answer:
              "superspeech works alongside Apple Dictation. You can use both. Most users find that superspeech becomes their default because it has no session timeout and includes templates, notes, and history.",
          },
          {
            question: "Does superspeech work offline?",
            answer:
              "No. An internet connection is required. Audio is processed in the cloud and discarded immediately.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
