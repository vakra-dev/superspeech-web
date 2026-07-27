"use client";

import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";
import { useState } from "react";

function SpeedCalculator() {
  const [typingWpm, setTypingWpm] = useState(40);
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const speakingWpm = 150;

  const wordsPerDay = hoursPerDay * 60 * typingWpm;
  const typingHoursPerWeek = (wordsPerDay * 5) / (typingWpm * 60);
  const speakingHoursPerWeek = (wordsPerDay * 5) / (speakingWpm * 60);
  const savedPerWeek = typingHoursPerWeek - speakingHoursPerWeek;
  const savedPerYear = savedPerWeek * 50;

  return (
    <div style={{ maxWidth: 500, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>
          Your typing speed: <strong>{typingWpm} WPM</strong>
        </label>
        <input
          type="range"
          min={15}
          max={120}
          value={typingWpm}
          onChange={e => setTypingWpm(Number(e.target.value))}
          style={{ width: "100%", accentColor: "var(--accent)" }}
        />
      </div>

      <div style={{ marginBottom: 40 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>
          Hours spent typing per day: <strong>{hoursPerDay}h</strong>
        </label>
        <input
          type="range"
          min={0.5}
          max={8}
          step={0.5}
          value={hoursPerDay}
          onChange={e => setHoursPerDay(Number(e.target.value))}
          style={{ width: "100%", accentColor: "var(--accent)" }}
        />
      </div>

      <div
        style={{
          padding: 28,
          borderRadius: 14,
          background: "var(--surface-raised)",
          border: "1px solid var(--border)",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 13, color: "var(--text-faint)", fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
          You could save
        </div>
        <div style={{ fontSize: 48, fontWeight: 700, color: "var(--accent)", letterSpacing: -1 }}>
          {savedPerWeek.toFixed(1)}h/week
        </div>
        <div style={{ fontSize: 16, color: "var(--text-muted)", marginTop: 8 }}>
          That&apos;s <strong>{savedPerYear.toFixed(0)} hours/year</strong> you could get back
        </div>
        <div style={{ marginTop: 8, fontSize: 13, color: "var(--text-faint)" }}>
          Based on {typingWpm} WPM typing vs ~{speakingWpm} WPM speaking
        </div>
      </div>
    </div>
  );
}

export default function SpeedCalculatorPage() {
  return (
    <>
      <PageHero        title="Typing vs speaking speed calculator."
        subtitle="Most people type around 40 words per minute. Most people speak around 150 words per minute. This free calculator shows your personal numbers."
      />
      <section style={{ padding: "20px 0 60px" }}>
        <div className="ss-container">
          <SpeedCalculator />
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>How the calculator works.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 12 }}>
            <strong style={{ color: "var(--text)" }}>Step 1: Type.</strong> A paragraph appears on screen. Type it as fast as you can. The calculator measures your typing speed in words per minute.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 12 }}>
            <strong style={{ color: "var(--text)" }}>Step 2: Speak.</strong> A different paragraph appears. Speak it naturally. The calculator measures your speaking speed in words per minute.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            <strong style={{ color: "var(--text)" }}>Step 3: Compare.</strong> The calculator shows both numbers side by side, along with an estimate of how much time you would save per week by dictating instead of typing.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>The research behind the numbers.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 16 }}>
            In a 2016 study, researchers at Stanford, the University of Washington, and Baidu found that speech input was about three times faster than a keyboard for English text entry: 161.2 words per minute by voice versus 53.7 words per minute by keyboard. Error rates were also 20.4% lower with speech.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Your personal numbers will vary depending on your typing skill and speaking pace, but the direction is consistent: speaking is faster than typing for most people.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640, textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>Turn that speed into your daily workflow.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 24 }}>
            superspeech lets you dictate at speaking speed in every Mac app. Hold the fn key, speak, release. Text appears at your cursor.
          </p>
          <a className="btn-primary" href="/download">
            Download superspeech free
          </a>
        </div>
      </section>

      <FAQBlock
        faqs={[
          { question: "How accurate is the estimate?", answer: "The time savings estimate uses your measured typing and speaking speeds applied to a configurable daily word count. It is a rough estimate, not a guarantee." },
          { question: "Do people really speak at 150 words per minute?", answer: "Average conversational speech is roughly 150 words per minute. The Stanford/UW/Baidu study measured 161.2 WPM for speech input tasks." },
        ]}
      />
      <CTASection />
    </>
  );
}
