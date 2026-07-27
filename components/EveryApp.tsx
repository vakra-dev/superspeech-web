const apps = [
  "Slack", "Gmail", "VS Code", "Cursor", "Notion", "Google Docs",
  "iMessage", "Terminal", "Word", "Linear", "web forms", "CRM fields",
];

export default function EveryApp() {
  return (
    <section style={{ padding: "120px 0" }}>
      <div className="ss-container" style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{
          fontFamily: "var(--display-font)", fontWeight: 400,
          fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          color: "var(--text)", margin: "0 0 24px",
        }}>One key. Every app.</h2>
        <p style={{
          fontSize: 17, lineHeight: 1.7, color: "var(--text-muted)", maxWidth: 640, margin: "0 auto 36px",
        }}>
          superspeech works in every app with a text field. {apps.join(", ")}.
        </p>
      </div>
    </section>
  );
}
