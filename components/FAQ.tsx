const faqs = [
  { q: "Is Superspeech free?",
    a: "Superspeech is free to get started with 100 transcriptions per day. We'll offer a Pro plan in the future with unlimited transcriptions and additional features." },
  { q: "Does Superspeech work offline?",
    a: "Superspeech currently requires an internet connection for transcription as audio is processed on our cloud servers. We're exploring local processing for a future update." },
  { q: "Is my voice data stored?",
    a: "No. Your audio is processed in real-time and immediately discarded after transcription. We never store voice recordings. Only the transcribed text is saved to your history, which you can delete at any time." },
  { q: "What Mac do I need?",
    a: "Superspeech works on any Mac running macOS 13 (Ventura) or later. It works on both Apple Silicon (M1, M2, M3, M4) and Intel Macs." },
  { q: "What about Windows, iOS, and Android?",
    a: "Superspeech is currently macOS only. iOS, Android, and Windows versions are coming soon." },
  { q: <span>What&apos;s the <kbd>fn</kbd> key?</span>,
    a: "The fn key (also called the Globe key) is in the bottom-left corner of your Mac keyboard. On newer Macs it has a globe icon on it. Hold it to start recording, release to stop." },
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
      <div className="ss-container">
        <div style={{ maxWidth: 720, margin: "0 auto 60px", textAlign: "center" }}>
          <h2 style={{
            margin: "12px 0 14px",
            fontFamily: "var(--display-font)", fontWeight: 400, fontStyle: "italic",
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
                {faq.q}
                <PlusIcon />
              </summary>
              <div style={{
                padding: "0 0 16px", fontSize: 14.5, color: "var(--text-muted)", lineHeight: 1.65, maxWidth: 620,
              }}>{faq.a}</div>
            </details>
          ))}
        </div>
      </div>

      <style>{`
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item summary:hover { color: var(--accent); }
        .faq-item[open] summary .plus { transform: rotate(45deg); color: var(--accent); }
      `}</style>
    </section>
  );
}
