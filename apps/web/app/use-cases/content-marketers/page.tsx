import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Content Marketers on Mac",
  description:
    "Draft posts, captions, briefs, and outreach faster. superspeech voice to text for content marketers. Templates for repeat copy.",
  alternates: { canonical: "/use-cases/content-marketers" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for content marketers."
        subtitle="Content marketers produce volume: blog drafts, social captions, email newsletters, content briefs, cold outreach, client updates. superspeech turns speaking speed into first draft speed, so you spend your time editing, not typing."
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
            What content marketers dictate.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Blog and newsletter first drafts.</strong> Talk through the article. A 1,000 word first draft takes about 7 minutes by voice. Edit it into shape on keyboard after.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Social captions and threads.</strong> Flash mode (174ms) is fast enough for short posts. Dictate a LinkedIn post, an Instagram caption, or a Twitter thread in one pass.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Content briefs and outlines.</strong> Speak the brief instead of typing it. Include the target audience, key points, tone, and structure. Dictating a brief often produces a more complete one because speaking is less filtered than typing.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Cold outreach and follow ups.</strong> Save your opening paragraph as a <a href="/features/templates" style={{ color: "var(--accent)" }}>voice template</a>. Speak the trigger, then dictate the personalized section. Two steps, one email.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Client updates.</strong> Status reports, project summaries, and recap emails. Smart mode (366ms) handles business writing well.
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
            Templates for repeat copy.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Content marketers send the same structures over and over: outreach openers, newsletter headers, standard CTAs, scheduling messages, social post formats. Save each one as a <a href="/features/templates" style={{ color: "var(--accent)" }}>voice template</a>. Speak the trigger during dictation, and the saved text expands at your cursor.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            The free plan includes 3 templates. Pro includes unlimited. See{" "}
            <a href="/pricing" style={{ color: "var(--accent)" }}>pricing</a> for details.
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
            Voice notes for idea capture.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Ideas for posts, hooks, and angles arrive between tasks. Open <a href="/features/notes" style={{ color: "var(--accent)" }}>voice notes</a>, hold fn, say it. The text appends to a running note. When you sit down to write, the raw material is already there.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Can I dictate into Notion and Google Docs?",
            answer:
              "Yes. And any other app on your Mac.",
          },
          {
            question: "Does it clean up filler words?",
            answer:
              "Yes. superspeech removes \"um,\" \"uh,\" and false starts automatically.",
          },
          {
            question: "How fast is it?",
            answer:
              "Flash mode returns text in 174ms. Smart mode in 366ms. Precise mode in 778ms. All under one second.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
