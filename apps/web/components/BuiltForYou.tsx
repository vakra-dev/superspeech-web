const useCases = [
  {
    title: "For developers.",
    desc: "Dictate prompts to Cursor, Claude Code, and Copilot. Precise mode handles technical vocabulary.",
    icon: <><path d="M4 7l4 4-4 4M12 15h4"/></>,
  },
  {
    title: "For writers.",
    desc: "Speak your first draft. Voice notes captures ideas between sessions.",
    icon: <><path d="M3 17.5V14l10-10 3.5 3.5L6.5 17.5H3zM11.5 5.5l3 3"/></>,
  },
  {
    title: "For professionals.",
    desc: "Emails, Slack, meeting notes. Templates for the messages you send every day.",
    icon: <><rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M3 7l7 4.5L17 7"/></>,
  },
  {
    title: "For accessibility.",
    desc: "For anyone who cannot type comfortably. RSI, carpal tunnel, arthritis, motor impairment. One key, no timeout, any app.",
    icon: <><circle cx="10" cy="5" r="2.5"/><path d="M6 18v-5a4 4 0 0 1 8 0v5"/></>,
  },
];

export default function BuiltForYou() {
  return (
    <section style={{
      padding: "120px 0", background: "var(--surface)",
      borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
    }}>
      <div className="ss-container">
        <div style={{ maxWidth: 720, margin: "0 auto 60px", textAlign: "center" }}>
          <h2 style={{
            margin: "12px 0 14px",
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          }}>Built for how you work.</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18, maxWidth: 800, margin: "0 auto" }}>
          {useCases.map((uc, i) => (
            <div key={i} style={{
              background: "var(--surface-raised)", border: "1px solid var(--border)",
              borderRadius: 14, padding: 26,
              transition: "border-color 220ms, transform 220ms",
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: "var(--accent-soft)", color: "var(--accent)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                marginBottom: 18,
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                     stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {uc.icon}
                </svg>
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 600, color: "var(--text)" }}>{uc.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-muted)", lineHeight: 1.6 }}>{uc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
