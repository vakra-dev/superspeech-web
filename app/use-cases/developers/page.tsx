import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Developers on Mac",
  description:
    "Dictate prompts to Cursor, Claude Code, and Copilot. Speak documentation, commits, and comments. superspeech voice to text for developers.",
  alternates: { canonical: "/use-cases/developers" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for developers."
        subtitle="Most of what developers type in 2026 is English, not syntax. Prompts to AI coding tools, documentation, commit messages, PR descriptions, code comments, Slack updates. superspeech handles all of it by voice, so you can keep your hands on the code that actually needs a keyboard."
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
            What developers dictate with superspeech.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>AI prompts.</strong> Cursor, Claude Code, Copilot, and ChatGPT all take natural language input. Speaking a prompt is faster than typing one, and longer prompts tend to produce better results. Hold fn, describe what you want the agent to build, release.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Code comments and docstrings.</strong> Explaining what code does is a writing task, not a coding task. Speak the explanation instead of typing it.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Commit messages and PR descriptions.</strong> Dictate a clear summary of what changed and why. <a href="/features/modes" style={{ color: "var(--accent)" }}>Precise mode</a> handles technical vocabulary.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Slack and email.</strong> The nontechnical writing that fills a developer&apos;s day. Flash mode at 174ms keeps up with chat speed.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>Documentation and READMEs.</strong> First drafts of technical docs go faster when you talk through the explanation instead of typing it word by word.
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
            Precise mode for technical vocabulary.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            Framework names, CLI commands, API endpoints, and product names trip up most dictation tools. Precise mode (778ms) prioritizes accuracy over speed. It is built for the words that general dictation gets wrong.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            For common terms you use daily, save them as <a href="/features/templates" style={{ color: "var(--accent)" }}>voice templates</a>. Say the trigger, and the exact text appears without relying on the transcription model to get it right.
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
            Where superspeech works.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            superspeech types at your cursor. It works in VS Code, Cursor, Terminal, iTerm, Warp, Xcode, IntelliJ, any JetBrains IDE, any browser based editor, and every other app on your Mac. There is no plugin or extension to install.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Does it work in Terminal?",
            answer:
              "Yes. superspeech works in any app with a text field, including Terminal, iTerm, and Warp.",
          },
          {
            question: "Does it handle code syntax?",
            answer:
              "superspeech is designed for natural language input, not raw syntax. Use it for prompts, comments, docs, and messages. Use your keyboard for brackets and indentation.",
          },
          {
            question: "Does it work with Claude Code?",
            answer:
              "Yes. Hold fn, speak your prompt, release. The text appears at your cursor in whatever tool Claude Code is running in.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
