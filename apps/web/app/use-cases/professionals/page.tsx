import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Dictation for Professionals on Mac",
  description:
    "Clear your inbox by talking. Dictate emails, Slack messages, meeting notes, and reports. superspeech voice to text for busy professionals.",
  alternates: { canonical: "/use-cases/professionals" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice dictation for professionals."
        subtitle="If you write for a living but writing is not your job, you spend hours every day on email, Slack, meeting notes, and reports. superspeech gives you those hours back."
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
            What professionals dictate.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Email replies.</strong> Hold fn, speak the reply, release. A three paragraph email takes about 30 seconds by voice versus 2 to 3 minutes by keyboard.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Slack and Teams messages.</strong> Flash mode at 174ms keeps up with chat speed. Say it, and the message is ready to send.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Meeting notes and follow ups.</strong> After a meeting, hold fn and dictate your takeaways into <a href="/features/notes" style={{ color: "var(--accent)" }}>voice notes</a>. The text appends to a running note so you do not lose it.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            <strong>Reports and proposals.</strong> Smart mode (366ms) handles everyday business writing. Switch to Precise (778ms) for anything with client names, product names, or financial terms.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            <strong>CRM notes.</strong> Dictate call notes directly into Salesforce, HubSpot, or whatever CRM field you are in. No copy and paste.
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
            Templates for the messages you send every day.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            Professionals repeat themselves constantly. Meeting confirmations, introduction emails, scheduling requests, status update formats. Save them as <a href="/features/templates" style={{ color: "var(--accent)" }}>voice templates</a> and speak a trigger instead of typing the same block of text for the fifth time today.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Does it work in Outlook and Gmail?",
            answer:
              "Yes. superspeech works in every app with a text field, including browser based email.",
          },
          {
            question: "Can my team use it?",
            answer:
              "Yes. See Teams pricing.",
          },
          {
            question: "Is my dictation private?",
            answer:
              "Audio is processed and discarded immediately. No recordings are stored. Transcribed text is saved to your account.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
