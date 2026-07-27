import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Lawyers on Mac",
  description:
    "Dictate memos, client emails, and case notes accurately. superspeech voice to text for legal professionals. Audio discarded, never stored.",
  alternates: { canonical: "/use-cases/lawyers" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for lawyers."
        subtitle="Lawyers write constantly: emails, memos, case notes, time entries, correspondence, briefs. superspeech lets you dictate all of it by voice, directly into whatever app you are working in."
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
            What lawyers dictate.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Client emails.</strong> <a href="/features/modes" style={{ color: "var(--accent)" }}>Precise mode</a> (778ms) handles names, case references, and legal terms. Hold fn, speak the reply, release. The text appears in your email client.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Memos and case notes.</strong> Dictate your analysis after a call or meeting while the details are fresh. <a href="/features/notes" style={{ color: "var(--accent)" }}>Voice notes</a> appends to a running note so nothing is lost between sessions.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Time entries and billing narratives.</strong> Dictating a time entry takes seconds. Save a <a href="/features/templates" style={{ color: "var(--accent)" }}>template</a> for your standard billing format and speak a trigger to expand it.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Correspondence.</strong> First drafts of letters and formal replies go faster by voice. Edit on keyboard after.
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
            Precise mode for legal vocabulary.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Legal writing has specific terms, case names, statutes, and Latin phrases that general dictation tools get wrong. Precise mode (778ms) takes the extra fraction of a second to handle these accurately.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            For terms you use daily (client names, firm name, court names, standard clauses), save them as <a href="/features/templates" style={{ color: "var(--accent)" }}>voice templates</a>. Say the trigger, and the exact text appears without relying on the transcription model.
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
            A note on privacy.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            superspeech processes audio on cloud servers and discards it immediately after transcription. No audio recordings are stored. The transcribed text is saved to your account.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            superspeech processes audio and immediately discards it — nothing is stored. For work subject to specific confidentiality requirements, review your obligations before using any cloud based dictation tool.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "How accurate is it on legal terms?",
            answer:
              "Precise mode is designed for specialized vocabulary. For terms the model does not know, save them as voice templates for exact reproduction.",
          },
          {
            question: "Is my dictation stored?",
            answer:
              "Audio is discarded immediately. Only the transcribed text is saved to your account. You can delete it at any time.",
          },
          {
            question: "Can I use it in my practice management software?",
            answer:
              "Yes. superspeech works in any app with a text field, including Clio, MyCase, PracticePanther, and browser based tools.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
