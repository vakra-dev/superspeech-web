import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Students on Mac",
  description:
    "Draft essays, capture lecture notes, and study faster. superspeech voice to text for students. Free plan with 100 transcriptions per day.",
  alternates: { canonical: "/use-cases/students" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for students."
        subtitle="superspeech helps students get ideas on the page faster. Dictate essay drafts, capture lecture notes, brainstorm study material, and write emails to professors, all by voice."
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
            How students use superspeech.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Essay first drafts.</strong> Talk through your argument before you write it. A dictated first draft is rough, but it gives you material to edit. That is faster than starting from a blinking cursor.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Lecture notes.</strong> After class, hold fn and dictate your summary into <a href="/features/notes" style={{ color: "var(--accent)" }}>voice notes</a> while the material is fresh. The text appends to a running note that grows through the semester.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Discussion posts.</strong> Speaking a response is faster than typing one. Flash mode (174ms) makes short forum replies almost instant.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Emails to professors.</strong> <a href="/features/modes" style={{ color: "var(--accent)" }}>Precise mode</a> (778ms) handles names and course titles accurately.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Study notes.</strong> Dictate summaries of readings and textbook chapters. Speaking a concept out loud is also an effective way to test whether you understand it.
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
            The free plan is built for students.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            100 transcriptions per day, free, forever. All three speed modes. Voice notes. 3 voice templates. 7 days of transcription history. No credit card required.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            For most students, the free plan is enough. If you need unlimited transcriptions and full history, Pro costs $4 per month ($3 billed annually). See{" "}
            <a href="/pricing" style={{ color: "var(--accent)" }}>pricing</a> for details.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Is there a free version?",
            answer:
              "Yes. 100 transcriptions per day, free forever.",
          },
          {
            question: "Does it help with dyslexia?",
            answer:
              "Many people who find typing harder than speaking use superspeech daily. See the accessibility page for more detail.",
          },
          {
            question: "Can I dictate into Google Docs?",
            answer:
              "Yes. And Word, Notion, Pages, and any other app.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
