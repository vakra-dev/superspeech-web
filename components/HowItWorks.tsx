export default function HowItWorks() {
  return (
    <section id="how" style={{
      padding: "120px 0", background: "var(--surface)",
      borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
    }}>
      <div className="ss-container">
        <div style={{ maxWidth: 720, margin: "0 auto 60px", textAlign: "center" }}>
          <div className="eyebrow">Simple by design</div>
          <h2 style={{
            margin: "12px 0 14px",
            fontFamily: "var(--display-font)", fontWeight: 400, fontStyle: "italic",
            fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          }}>How it works</h2>
          <p style={{ fontSize: 17, color: "var(--text-muted)", margin: 0 }}>Three steps. Zero learning curve.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 980, margin: "0 auto" }}>
          {[
            { num: "01", title: <>Hold <kbd>fn</kbd></>, body: "Hold the fn key on your keyboard from any app. Superspeech starts listening instantly." },
            { num: "02", title: "Speak naturally", body: "Talk like you normally would. No special commands, no punctuation cues. Just speak." },
            { num: "03", title: "Text appears", body: "Your words are transcribed and pasted right where your cursor is. In any app, any text field." },
          ].map((step, i) => (
            <div key={i}>
              <div style={{
                fontFamily: "var(--display-font)", fontStyle: "italic",
                fontSize: 56, lineHeight: 1, color: "var(--accent)", letterSpacing: -1,
              }}>{step.num}</div>
              <div style={{ fontSize: 17, fontWeight: 600, color: "var(--text)", marginTop: 14 }}>{step.title}</div>
              <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 8, lineHeight: 1.6 }}>{step.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
