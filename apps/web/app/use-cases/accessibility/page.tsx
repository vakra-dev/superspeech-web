import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Hands Free Voice Dictation for Accessibility",
  description:
    "superspeech is hands free voice to text for Mac. Type without typing for RSI, carpal tunnel, arthritis, and motor impairment. No session timeout.",
  alternates: { canonical: "/use-cases/accessibility" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Hands free dictation for accessibility."
        subtitle="superspeech is a voice to text app for Mac that lets you work without typing. If typing causes pain or is not an option, you can hold one key and speak your way through email, documents, code, and chat in any app."
      />

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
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
            Type without your hands.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Whether you are managing RSI, carpal tunnel, arthritis, tendinitis, a motor disability, or recovering from surgery, superspeech replaces the keyboard for text input. You hold the fn key, speak, and release. The text appears at your cursor.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            There is no session timeout. Apple Dictation stops listening after a period of silence. superspeech listens for as long as you hold the key. You are never cut off mid sentence.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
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
            Features that reduce keyboard use further.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Voice templates.</strong> Save phrases you type often (email signatures, standard replies, addresses) and speak a trigger instead. Every template is a block of text you no longer need to type.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Voice notes.</strong> Capture thoughts, tasks, and drafts by speaking into a persistent notepad. No need to open an app or navigate to a document.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Three modes.</strong> <a href="/features/modes" style={{ color: "var(--accent)" }}>Precise mode</a> (778ms) handles medical, legal, and technical vocabulary so you do not need to correct errors by keyboard.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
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
            A better fit than built in dictation.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Apple Dictation is free and built in. It is a reasonable starting point. But its short session cap and lack of templates, notes, and history create friction for people who rely on dictation as their primary input method.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            superspeech removes the timeout, adds <a href="/features/templates" style={{ color: "var(--accent)" }}>templates</a> to reduce repeated typing, keeps a searchable history so you never lose what you said, and works identically across every app. For a full comparison, see{" "}
            <a href="/compare/apple-dictation" style={{ color: "var(--accent)" }}>
              superspeech vs Apple Dictation
            </a>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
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
            <li style={{ marginBottom: 12 }}>Hold the fn key in any app.</li>
            <li style={{ marginBottom: 12 }}>Speak. Release. The text is at your cursor.</li>
          </ol>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              marginTop: 16,
            }}
          >
            Free plan: 100 transcriptions per day, all three modes, voice notes, 3 templates. No credit card, no expiration. See{" "}
            <a href="/pricing" style={{ color: "var(--accent)" }}>pricing</a> for details.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Can I use superspeech all day?",
            answer:
              "Yes. There is no session cap or daily time limit. The free plan allows 100 separate transcription sessions per day.",
          },
          {
            question: "Does it need a special microphone?",
            answer:
              "No. Your Mac's built in microphone works. A headset improves accuracy in noisy environments.",
          },
          {
            question: "Does it support spoken punctuation?",
            answer:
              "Yes. superspeech also adds punctuation automatically.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
