const features = [
  { title: "Works everywhere", icon: <><rect x="3" y="3" width="14" height="14" rx="3"/><path d="M7 10h6M10 7v6"/></>,
    desc: "Superspeech works in every app: emails, Slack, VS Code, Chrome, Notes, Terminal. If it has a text field, Superspeech works there." },
  { title: "History", icon: <><circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2.5"/></>,
    desc: "Every transcription is saved. Search through your history, click to copy, and never lose what you said." },
  { title: "Templates", icon: <><path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h7"/></>,
    desc: "Create shortcuts for phrases you use often. Say 'email' and have your full email address pasted." },
  { title: "Notes", icon: <><path d="M5 3h10a1 1 0 0 1 1 1v13l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1z"/></>,
    desc: "A built-in voice notepad. Dictate your thoughts and build notes over time with dictate-to-append." },
  { title: "Private by design", icon: <><path d="M10 2L4 5v5c0 4 2.5 6.5 6 8 3.5-1.5 6-4 6-8V5l-6-3z"/></>,
    desc: "Your audio is processed and immediately discarded. No recordings stored. Your voice stays yours." },
  { title: "One key shortcut", icon: <><rect x="2" y="6" width="16" height="9" rx="1.5"/><path d="M6 10h.01M9 10h.01M12 10h.01M14 13H6"/></>,
    desc: "Hold the fn key from any app to start recording, release to stop. No menus, no clicks, no interruptions." },
];

export default function Features() {
  return (
    <section style={{
      padding: "120px 0", background: "var(--surface)",
      borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
    }}>
      <div className="ss-container">
        <div style={{ maxWidth: 720, margin: "0 auto 60px", textAlign: "center" }}>
          <div className="eyebrow">Built for power users</div>
          <h2 style={{
            margin: "12px 0 14px",
            fontFamily: "var(--display-font)", fontWeight: 400, fontStyle: "italic",
            fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          }}>Everything you need</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {features.map((f, i) => (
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
                  {f.icon}
                </svg>
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 600, color: "var(--text)" }}>{f.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-muted)", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
