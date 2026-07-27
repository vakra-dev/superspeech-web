import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Transcription History: Search What You Dictated",
  description:
    "superspeech saves every dictation to a searchable log. Find, copy, and reuse anything you have spoken. 7 days free, unlimited on Pro.",
  alternates: { canonical: "/features/history" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Transcription history: everything you said, searchable."
        subtitle="superspeech saves a searchable log of every dictation you make. You can find a phrase you said this morning, copy a paragraph you dictated last week, or recover text you forgot to paste."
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
            How transcription history works.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Every time you dictate with superspeech, the transcribed text is saved to your history. You can search through it by keyword, browse by date, and copy any entry with one click.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            This is useful when you dictated something and forgot to paste it, when you want to reuse a paragraph you spoke earlier, when you need to check what you said in a message or email, or when you want a record of your dictated output over time.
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
            What is stored and what is not.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Only the transcribed text is saved. Audio is processed and discarded immediately. No voice recordings are kept.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Only the transcribed text is saved — audio is discarded immediately. You can delete individual entries or clear your entire history at any time.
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
            Free vs Pro.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            The free plan keeps 7 days of transcription history. Pro keeps your full history with no time limit. See{" "}
            <a href="/pricing" style={{ color: "var(--accent)" }}>pricing</a> for details.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is my history stored in the cloud?",
            answer:
              "Your transcription history is stored in your superspeech account. You can delete it at any time.",
          },
          {
            question: "Can I delete my history?",
            answer:
              "Yes. Delete individual entries or clear everything at any time.",
          },
          {
            question: "How long is history kept?",
            answer:
              "7 days on the free plan. Unlimited on Pro ($4/month).",
          },
          {
            question: "Is my audio stored in history?",
            answer:
              "No. Only the transcribed text is saved. Audio is discarded after processing.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
