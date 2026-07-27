import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Accessibility on Mac",
  description:
    "superspeech is hands free voice to text for Mac. Reduce typing strain from RSI, carpal tunnel, arthritis, and motor impairment. One key, any app.",
  alternates: { canonical: "/features/accessibility" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for accessibility."
        subtitle="superspeech is a hands free dictation app for Mac. For anyone managing RSI, carpal tunnel, arthritis, motor impairment, or recovering from hand or wrist surgery, dictation is not a productivity shortcut. It is how work gets done."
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
            Who benefits from voice dictation.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            People with repetitive strain injury (RSI) who need to reduce keyboard use. People with carpal tunnel syndrome who experience pain or numbness when typing. People with arthritis or chronic joint pain in their hands or wrists. People with motor disabilities or limited hand mobility. People recovering from hand, wrist, or arm surgery. People with dyslexia who find speaking easier than typing. People with tendinitis from prolonged keyboard use.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Voice dictation does not cure these conditions. It reduces the amount of time you spend on a keyboard, which for many people is the single most effective way to manage symptoms and continue working.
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
            Why superspeech works for accessibility.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>One key activation.</strong> Hold the fn key to start. Release to stop. No complex key combinations, no mouse clicks, no menus to navigate. The fn key is in the bottom left corner of every Mac keyboard and requires minimal hand movement to reach.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>No session timeout.</strong> Apple Dictation stops listening after a period of silence. superspeech listens as long as you hold the key. You are never cut off mid thought.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Works in every app.</strong> You do not need to learn a different workflow per app. superspeech types at your cursor in Slack, Gmail, VS Code, Notion, Terminal, and everywhere else.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Three accuracy modes.</strong> <a href="/features/modes" style={{ color: "var(--accent)" }}>Precise mode</a> (778ms) handles medical, legal, and technical vocabulary. Flash mode (174ms) is fast enough for casual chat. You pick the mode that fits the task.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Voice templates.</strong> If you type the same phrases repeatedly (email signatures, standard replies, addresses), save them as <a href="/features/templates" style={{ color: "var(--accent)" }}>templates</a> and speak a trigger instead of typing them out. This reduces keyboard use further.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Voice notes.</strong> Capture thoughts, to-dos, and drafts by speaking into a persistent notepad. No need to open an app or find a document.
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
            superspeech vs Apple Dictation for accessibility.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Apple Dictation is free and built into macOS. It is a reasonable starting point. But it has limitations that affect accessibility users more than casual users.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Apple Dictation has a short session cap. If you pause to think, it stops listening and you have to reactivate it. For someone with limited hand mobility, reactivating dictation repeatedly throughout the day adds up.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Apple Dictation has no voice templates, no voice notes, and no transcription history. If you dictate the same phrases often (common in email, legal, and medical workflows), you have to speak them in full every time.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            superspeech removes these limitations. No timeout, templates for repeated text, a voice notepad for ongoing capture, and searchable history so you never lose what you said.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            For a full side by side, see{" "}
            <a href="/compare/apple-dictation" style={{ color: "var(--accent)" }}>
              superspeech vs Apple Dictation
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
            Getting started.
          </h2>
          <ol
            style={{
              paddingLeft: 22,
              margin: 0,
              fontSize: 15,
              lineHeight: 1.65,
              color: "var(--text-muted)",
            }}
          >
            <li style={{ marginBottom: 12 }}>Download superspeech from superspeech.ai.</li>
            <li style={{ marginBottom: 12 }}>Open any app where you want to type.</li>
            <li style={{ marginBottom: 12 }}>Hold the fn key and speak.</li>
            <li style={{ marginBottom: 12 }}>Release to insert the text.</li>
          </ol>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              marginTop: 16,
            }}
          >
            The free plan includes 100 transcriptions per day, all three modes, voice notes, and 3 voice templates. It does not expire. See{" "}
            <a href="/pricing" style={{ color: "var(--accent)" }}>pricing</a> for details.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is superspeech good for RSI?",
            answer:
              "Yes. It is designed to replace typing with voice input. The fn key activation requires minimal hand movement, and there is no session timeout.",
          },
          {
            question: "Does it need a special microphone?",
            answer:
              "No. Your Mac's built in microphone works. A headset or external microphone can improve accuracy in noisy environments.",
          },
          {
            question: "Can I control punctuation by voice?",
            answer:
              "Yes. superspeech also adds punctuation automatically.",
          },
          {
            question: "Does it work with VoiceOver?",
            answer:
              "superspeech types at the cursor position, which works alongside macOS accessibility features. For specific VoiceOver compatibility details, contact support.",
          },
          {
            question: "Is there a free plan?",
            answer:
              "Yes. 100 transcriptions per day, free forever, no credit card.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
