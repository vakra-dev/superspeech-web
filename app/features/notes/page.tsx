import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Notes: A Persistent Notepad You Talk To",
  description:
    "superspeech voice notes is a persistent notepad you dictate into. Each dictation appends to a running note. Capture ideas hands free all day.",
  alternates: { canonical: "/features/notes" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice notes: a notepad you talk to."
        subtitle="Voice notes is a persistent notepad built into superspeech. You hold the fn key, speak, and your words append to a running note. There is no app to open, no document to find, and no context to switch. Ideas, tasks, and drafts accumulate throughout the day."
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
            How voice notes works.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Every time you dictate into voice notes, the new text is added to the end of your existing note. This is called dictate to append. Your note grows over time as you add to it, and nothing is overwritten.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            You can use voice notes as a running scratchpad for thoughts that arrive at the wrong time, a daily to-do list you speak into between tasks, a place to dump meeting takeaways before you forget them, a first draft workspace where you talk through ideas before organizing them, or a voice journal you add to morning and evening.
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
            Why append mode matters.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Most dictation tools create a new text block each time you speak. Voice notes is different because it adds to what is already there. This means you do not need to manage multiple files or figure out where your last note went. You talk, and the note grows.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is the note saved between sessions?",
            answer:
              "Yes. Voice notes persists between sessions on your Mac.",
          },
          {
            question: "Can I export my notes?",
            answer: "Yes.",
          },
          {
            question: "Can I have multiple notes?",
            answer:
              "Check the app for current support. The core design is a single persistent note you append to throughout the day.",
          },
          {
            question: "Is voice notes available on the free plan?",
            answer:
              "Yes. Voice notes is included on all plans.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
