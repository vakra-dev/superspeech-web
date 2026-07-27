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
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          }}>Hold. Speak. Done.</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 980, margin: "0 auto" }}>
          {[
            { num: "01", title: <>Hold the <kbd>fn</kbd> key</>, body: "Bottom left of your keyboard. superspeech starts listening from any app." },
            { num: "02", title: "Speak naturally", body: "No special commands. Talk the way you talk." },
            { num: "03", title: "Release", body: "Text appears at your cursor. No copy and paste." },
          ].map((step, i) => (
            <div key={i}>
              <div style={{
                fontFamily: "var(--display-font)",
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
