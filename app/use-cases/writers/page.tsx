import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Writers on Mac",
  description:
    "Speak your first draft instead of staring at a blank page. superspeech voice to text for writers, authors, and bloggers on Mac.",
  alternates: { canonical: "/use-cases/writers" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for writers."
        subtitle="The blank page is a typing problem, not a thinking problem. You know what you want to say. The bottleneck is getting it from your head to the screen at the speed you think it. superspeech removes that bottleneck."
      />

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800 }}>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            According to a 2016 study by Stanford, the University of Washington, and Baidu, speech input is about three times faster than a keyboard for English text entry. For first drafts, that speed difference changes how you write.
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
            How writers use superspeech.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>First drafts.</strong> Talk through the piece. Do not worry about structure or polish. Get the raw material down at speaking speed, then edit. A 1,000 word first draft takes about 7 minutes by voice versus 20 to 25 minutes by keyboard.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Capturing ideas.</strong> Open <a href="/features/notes" style={{ color: "var(--accent)" }}>voice notes</a>, hold fn, say the idea. It appends to your running note. No app to open, no context to break. When you sit down to write, the ideas are already there.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Reworking sentences.</strong> Sometimes you need to hear a sentence out loud to know if it works. Dictate the new version and compare.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Email and messages.</strong> Writers spend a lot of time on writing that is not their real work. Flash mode at 174ms clears email and Slack so you can get back to the draft.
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
            Voice notes for writers.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <a href="/features/notes" style={{ color: "var(--accent)" }}>Voice notes</a> is a persistent notepad you dictate into. Each new dictation appends to the end of your running note. Use it as a scratchpad for ideas, fragments, and observations that arrive between writing sessions.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            The value for writers specifically: ideas do not arrive on schedule. Voice notes catches them without breaking your flow.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Will superspeech change my voice?",
            answer:
              "No. It transcribes what you say. Your style, your word choices, your rhythm. The output sounds like you because it is you.",
          },
          {
            question: "Can I dictate into Google Docs?",
            answer:
              "Yes. And Notion, Word, Scrivener, iA Writer, Bear, Ulysses, and any other writing app on your Mac.",
          },
          {
            question: "Is dictation good for long form writing?",
            answer:
              "It is good for first drafts and idea capture. Most writers dictate the raw material, then edit on keyboard. The combination is faster than either alone.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
