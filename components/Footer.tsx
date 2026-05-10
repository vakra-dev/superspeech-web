export default function Footer() {
  return (
    <footer style={{ padding: "20px 0", borderTop: "1px solid var(--border)", background: "var(--bg)" }}>
      <div className="ss-container" style={{
        display: "flex", flexWrap: "wrap", gap: 22,
        justifyContent: "space-between", alignItems: "center",
      }}>
        <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <img src="/logo.svg" alt="Superspeech" width={28} height={28} style={{ borderRadius: 7 }} />
          <span className="wm wm-22">
            <span className="wm-super">Super</span>
            <span className="wm-speech">speech</span>
          </span>
        </a>

        <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-faint)", letterSpacing: 0.4 }}>
          © 2026 Superspeech
        </div>

        <div style={{ display: "flex", gap: 22, fontSize: 13, color: "var(--text-muted)" }}>
          <a href="/help" style={{ textDecoration: "none", color: "inherit" }}>Help</a>
          <a href="mailto:support@superspeech.ai" style={{ textDecoration: "none", color: "inherit" }}>Contact</a>
        </div>
      </div>
    </footer>
  );
}