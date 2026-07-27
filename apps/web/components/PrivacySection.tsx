export default function PrivacySection() {
  return (
    <section style={{ padding: "100px 0" }}>
      <div className="ss-container" style={{ maxWidth: 640, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "var(--accent-soft)",
              color: "var(--accent)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 2L4 5v5c0 4 2.5 6.5 6 8 3.5-1.5 6-4 6-8V5l-6-3z" />
            </svg>
          </div>
        </div>
        <h2
          style={{
            fontFamily: "var(--display-font)",
           
            fontWeight: 400,
            fontSize: "clamp(36px, 4.5vw, 56px)",
            lineHeight: 1.05,
            letterSpacing: -0.6,
            color: "var(--text)",
            margin: "0 0 16px",
            textAlign: "center",
          }}
        >
          Your voice is processed and discarded.
        </h2>
        <p style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.6 }}>
          Audio is sent to cloud servers, transcribed, and immediately discarded.
          No recordings are stored. The transcribed text is saved to your account
          history, which you can delete at any time.
        </p>
      </div>
    </section>
  );
}