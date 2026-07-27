const features = [
  { title: "Voice templates", icon: <><path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h7"/></>,
    desc: "A saved block of text tied to a spoken trigger. Say the trigger, and the text expands at your cursor. Email signatures, addresses, standard replies. Free includes 3. Pro includes unlimited." },
  { title: "Voice notes", icon: <><path d="M5 3h10a1 1 0 0 1 1 1v13l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1z"/></>,
    desc: "A persistent notepad you dictate into. Each dictation appends to a running note. Ideas, to-dos, and drafts accumulate throughout the day." },
  { title: "Transcription history", icon: <><circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2.5"/></>,
    desc: "Every dictation saved to a searchable log. Free keeps 7 days. Pro keeps everything." },
];

export default function Features() {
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
          }}>Voice to text features beyond dictation.</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, maxWidth: 980, margin: "0 auto" }}>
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
