import { FAQPageSchema } from "./JsonLd";

const faqs = [
  { question: "Is superspeech free?",
    answer: "Yes. 100 transcriptions per day, free forever, no credit card." },
  { question: "Does superspeech work offline?",
    answer: "No. Audio is processed in the cloud and discarded immediately." },
  { question: "Is my voice data stored?",
    answer: "No. Audio is discarded after transcription. Only the transcribed text is saved to your account." },
  { question: "What Mac do I need?",
    answer: "macOS 13 or later. Apple Silicon and Intel." },
  { question: "How is superspeech different from Apple Dictation?",
    answer: (<>No session timeout, three speed modes, voice templates, voice notes, and searchable history. <a href="/compare/apple-dictation" style={{ color: "var(--accent)", textDecoration: "underline" }}>Full comparison here.</a></>) as unknown as string },
];

const PlusIcon = () => (
  <svg className="plus" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
       style={{ width: 22, height: 22, flexShrink: 0, color: "var(--text-muted)", transition: "transform 220ms ease, color 150ms" }}>
    <path d="M11 5v12M5 11h12"/>
  </svg>
);

export default function FAQ() {
  return (
    <section id="faq" style={{ padding: "120px 0" }}>
      <FAQPageSchema faqs={faqs.map(f => ({ question: f.question, answer: typeof f.answer === "string" ? f.answer : "No session timeout, three speed modes, voice templates, voice notes, and searchable history. Full comparison here." }))} />
      <div className="ss-container">
        <div style={{ maxWidth: 720, margin: "0 auto 60px", textAlign: "center" }}>
          <h2 style={{
            margin: "12px 0 14px",
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          }}>Questions</h2>
        </div>

        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {faqs.map((faq, i) => (
            <details key={i} className="faq-item" style={{ borderBottom: "1px solid var(--border)" }}>
              <summary style={{
                listStyle: "none", cursor: "pointer", padding: "16px 0",
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
                fontWeight: 500, fontSize: 16, lineHeight: 1.4, color: "var(--text)",
                transition: "color 150ms",
              }}>
                {faq.question}
                <PlusIcon />
              </summary>
              <div style={{
                padding: "0 0 16px", fontSize: 14.5, color: "var(--text-muted)", lineHeight: 1.65, maxWidth: 620,
              }}>{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
