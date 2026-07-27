import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About superspeech — Voice Dictation for Mac",
  description:
    "superspeech is a voice-to-text dictation app for Mac. Learn about our mission to make typing optional.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero        title="About superspeech"
        subtitle="We're building the fastest, most private voice-to-text experience on Mac — because your voice should be the fastest way to get words on screen."
      />
      <section style={{ padding: "40px 0 80px" }}>
        <div className="ss-container" style={{ maxWidth: 700 }}>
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
            Why we built superspeech
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: "var(--text-muted)",
              marginBottom: 20,
            }}
          >
            We type thousands of words a day — emails, Slack messages,
            documents, code comments, prompts to AI. But typing is slow. You
            think in full sentences and slow down to peck them out one key at a
            time.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: "var(--text-muted)",
              marginBottom: 20,
            }}
          >
            Speech is three times faster than a keyboard. superspeech makes that
            speed available everywhere on your Mac — hold one key, speak, and
            clean text appears where your cursor is. No windows. No app
            switching. No training.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: "var(--text-muted)",
              marginBottom: 20,
            }}
          >
            We built superspeech as a native Mac app because we believe voice
            input should be fast, private, and lightweight — not a 400MB
            Electron app that drains your battery. Your audio is processed and
            immediately discarded, never stored.
          </p>

          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "48px 0 16px",
            }}
          >
            Our principles
          </h2>
          <ul
            style={{
              margin: "16px 0",
              paddingLeft: 20,
            }}
          >
            {[
              "Privacy first — audio is discarded, never stored.",
              "Speed over everything — every millisecond matters.",
              "Native Mac — no Electron, no bloat, no battery drain.",
              "Simple by default — three modes, one key, zero setup.",
              "Honest pricing — free forever plan, no surprise charges.",
            ].map((item) => (
              <li
                key={item}
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "var(--text-muted)",
                  marginBottom: 8,
                }}
              >
                {item}
              </li>
            ))}
          </ul>

          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "48px 0 16px",
            }}
          >
            Get in touch
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: "var(--text-muted)",
            }}
          >
            Questions, feedback, or partnership inquiries:{" "}
            <a
              href="mailto:support@superspeech.ai"
              style={{ color: "var(--accent)" }}
            >
              support@superspeech.ai
            </a>
          </p>
        </div>
      </section>
      <CTASection />
    </>
  );
}
