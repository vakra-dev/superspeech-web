"use client";

import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";
import { useState } from "react";

function TimeCalculator() {
  const [emails, setEmails] = useState(20);
  const [slackMsgs, setSlackMsgs] = useState(30);
  const [longformHours, setLongformHours] = useState(1);

  const typingWpm = 40;
  const speakingWpm = 150;
  const avgEmailWords = 80;
  const avgSlackWords = 20;

  const emailWordsPerDay = emails * avgEmailWords;
  const slackWordsPerDay = slackMsgs * avgSlackWords;
  const longformWordsPerDay = longformHours * 60 * typingWpm;
  const totalWordsPerDay = emailWordsPerDay + slackWordsPerDay + longformWordsPerDay;

  const typingMinsPerDay = totalWordsPerDay / typingWpm;
  const speakingMinsPerDay = totalWordsPerDay / speakingWpm;
  const savedMinsPerDay = typingMinsPerDay - speakingMinsPerDay;
  const savedHoursPerWeek = (savedMinsPerDay * 5) / 60;
  const savedHoursPerYear = savedHoursPerWeek * 50;

  return (
    <div style={{ maxWidth: 500, margin: "0 auto" }}>
      <div style={{ marginBottom: 24 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>
          Emails per day: <strong>{emails}</strong>
        </label>
        <input type="range" min={1} max={80} value={emails} onChange={e => setEmails(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--accent)" }} />
      </div>
      <div style={{ marginBottom: 24 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>
          Slack/chat messages per day: <strong>{slackMsgs}</strong>
        </label>
        <input type="range" min={0} max={100} value={slackMsgs} onChange={e => setSlackMsgs(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--accent)" }} />
      </div>
      <div style={{ marginBottom: 40 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>
          Hours of long-form writing per day: <strong>{longformHours}h</strong>
        </label>
        <input type="range" min={0} max={6} step={0.5} value={longformHours} onChange={e => setLongformHours(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--accent)" }} />
      </div>

      <div style={{
        padding: 28, borderRadius: 14,
        background: "var(--surface-raised)", border: "1px solid var(--border)", textAlign: "center",
      }}>
        <div style={{ fontSize: 13, color: "var(--text-faint)", fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
          Estimated time saved
        </div>
        <div style={{ fontSize: 48, fontWeight: 700, color: "var(--accent)", letterSpacing: -1 }}>
          {savedHoursPerYear.toFixed(0)} hours/year
        </div>
        <div style={{ fontSize: 16, color: "var(--text-muted)", marginTop: 8 }}>
          About <strong>{savedHoursPerWeek.toFixed(1)} hours/week</strong> or{" "}
          <strong>{savedMinsPerDay.toFixed(0)} minutes/day</strong>
        </div>
      </div>
    </div>
  );
}

export default function TimeCalculatorPage() {
  return (
    <>
      <PageHero        title="Dictation time savings calculator."
        subtitle="Estimate how much time you would save each year by dictating instead of typing. Enter how much you write per day, and the calculator does the math."
      />
      <section style={{ padding: "20px 0 60px" }}>
        <div className="ss-container">
          <TimeCalculator />
        </div>
      </section>
      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>How the calculator works.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 16 }}>
            Enter three numbers:
          </p>
          <ol style={{ margin: "16px 0", paddingLeft: 20 }}>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>How many emails you write per day.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>How many chat messages (Slack, Teams, etc.) you send per day.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>How many minutes you spend writing documents, notes, or other long form text per day.</li>
          </ol>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 16 }}>
            The calculator estimates your weekly and annual time savings based on the difference between typical typing speed (approximately 40 WPM, commonly cited across typing studies) and typical speaking speed (approximately 150 WPM).
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            The result is an estimate, not a guarantee. Your actual savings depend on your personal typing and speaking speeds, how much editing you do after dictating, and how often you dictate versus type.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>What the numbers mean.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 16 }}>
            A professional who writes 2 hours per day at 40 WPM could dictate the same volume in roughly 40 minutes at 150 WPM. That is approximately 1 hour and 20 minutes saved per day, or around 6 to 7 hours per week.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Even with time spent editing dictated text (most people edit lightly after dictating), the net savings are significant for anyone who writes more than an hour per day.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640, textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>Start saving that time.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 24 }}>
            superspeech lets you dictate at speaking speed in every Mac app. Free with 100 transcriptions per day.
          </p>
          <a className="btn-primary" href="/download">
            Download superspeech free
          </a>
        </div>
      </section>

      <FAQBlock
        faqs={[
          { question: "How is the estimate calculated?", answer: "Words per day divided by typing speed versus divided by speaking speed. The difference is your time savings." },
          { question: "Does it account for editing time?", answer: "No. Most people edit lightly after dictating, which reduces the raw savings by 10 to 20%. The calculator shows the gross difference." },
        ]}
      />
      <CTASection />
    </>
  );
}
