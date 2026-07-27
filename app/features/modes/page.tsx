import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";
import ComparisonTable from "@/components/ComparisonTable";

export const metadata: Metadata = {
  title: "Flash, Smart, Precise: Three Dictation Modes",
  description:
    "superspeech has three dictation modes. Flash at 174ms for speed. Smart at 366ms for everyday use. Precise at 778ms for accuracy. All under one second.",
  alternates: { canonical: "/features/modes" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Three dictation modes: Flash, Smart, and Precise."
        subtitle="Not every dictation task needs the same level of accuracy. A quick Slack reply can tolerate a small error. A client email cannot. superspeech gives you three modes so you can choose the right tradeoff for each task."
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
            superspeech dictation modes at a glance.
          </h2>
          <ComparisonTable
            headers={["Mode", "Speed", "Use when"]}
            rows={[
              ["Flash", "174ms", "You want instant text. Chat, search, quick replies."],
              ["Smart", "366ms", "Your everyday default. Email, docs, notes."],
              ["Precise", "778ms", "Every word matters. Names, technical terms, formal writing."],
            ]}
          />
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
            Flash: 174 milliseconds.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Flash is the fastest mode. Text appears before your finger lifts off the fn key. It prioritizes speed over accuracy, which means it may occasionally miss a tricky word or proper noun. That tradeoff is worth it when you are firing off Slack messages, typing a search query, or dashing off a quick reply where speed matters more than polish.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            174 milliseconds is fast enough that dictation feels like an extension of your thought. There is no perceptible pause between speaking and seeing text.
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
            Smart: 366 milliseconds.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Smart is the default mode, and where most people stay. It balances speed and accuracy. 366 milliseconds is fast enough to feel instant but slow enough to catch most errors in punctuation, capitalization, and common words.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Use Smart for email, documents, meeting notes, and any writing you would normally type with moderate care. It handles everyday vocabulary well and rarely requires corrections.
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
            Precise: 778 milliseconds.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Precise is the most accurate mode. It takes the extra fraction of a second to get proper nouns, technical vocabulary, legal terms, medical terms, and unusual words right. 778 milliseconds is still under one second, so the delay is barely noticeable.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Use Precise when the cost of a mistake is high: client emails, contract language, formal proposals, documentation with specific terminology, or anything you would normally proofread twice.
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
            How to switch modes.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Set a default mode in superspeech settings. Change it anytime from the menu bar icon. Many people keep Smart as their default and switch to Flash for chat or Precise for important writing.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            All three modes are included on the free plan.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Which mode should I use?",
            answer:
              "Start with Smart. It covers most tasks well. Switch to Flash for speed or Precise for accuracy as needed.",
          },
          {
            question: "Is Precise slow?",
            answer:
              "No. 778 milliseconds is under one second. The delay is barely perceptible.",
          },
          {
            question: "Do other dictation apps have speed modes?",
            answer:
              "Most competitors offer a single automatic mode with no user control over the speed and accuracy tradeoff. superspeech's three mode system is a differentiator.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
