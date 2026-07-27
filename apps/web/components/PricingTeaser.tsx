export default function PricingTeaser() {
  return (
    <section
      style={{
        padding: "80px 0",
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="ss-container" style={{ maxWidth: 640, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "var(--display-font)",
           
            fontWeight: 400,
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.1,
            letterSpacing: -0.5,
            color: "var(--text)",
            margin: "0 0 20px",
            textAlign: "center",
          }}
        >
          Free to start. $4 to go unlimited.
        </h2>
        <div style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.65, marginBottom: 24 }}>
          <p style={{ margin: "0 0 12px" }}>
            <strong style={{ color: "var(--text)" }}>Free:</strong> 100 transcriptions per day, all three modes, 3 templates, voice notes, 7 days of history.
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: "var(--text)" }}>Pro:</strong> $4 per person per month ($3 billed annually). Unlimited everything.
          </p>
        </div>
        <div style={{ textAlign: "center" }}>
          <a
            href="/pricing"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "var(--ui-font)",
              fontSize: 14,
              fontWeight: 600,
              color: "var(--accent)",
              textDecoration: "none",
            }}
          >
            See pricing
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}