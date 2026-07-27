const AppleLogo = () => (
  <svg style={{ width: 14, height: 14 }} viewBox="0 0 24 24">
    <path
      fill="#ffffff"
      d="M17.05 12.04c0-2.6 2.13-3.85 2.22-3.91-1.21-1.77-3.1-2.01-3.77-2.04-1.6-.16-3.13.94-3.94.94-.83 0-2.07-.92-3.41-.89-1.75.02-3.38 1.02-4.28 2.59-1.83 3.16-.46 7.83 1.31 10.4.86 1.26 1.89 2.67 3.24 2.62 1.31-.05 1.81-.85 3.39-.85 1.58 0 2.04.85 3.43.82 1.42-.02 2.31-1.27 3.17-2.54.99-1.45 1.40-2.86 1.43-2.94-.03-.01-2.74-1.06-2.79-4.20zm-2.6-7.71c.71-.85 1.18-2.05 1.05-3.24-1.02.04-2.24.68-2.97 1.53-.66.75-1.23 1.95-1.08 3.12 1.13.09 2.29-.57 3-1.41z"
    />
  </svg>
);

export default function CTASection() {
  return (
    <section
      style={{
        padding: "100px 0",
        textAlign: "center",
        background:
          "radial-gradient(ellipse 60% 70% at 50% 0%, color-mix(in oklab, var(--accent-soft) 80%, transparent) 0%, transparent 60%), var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="ss-container">
        <h2
          style={{
            fontFamily: "var(--display-font)",
           
            fontWeight: 400,
            fontSize: "clamp(36px, 5vw, 56px)",
            lineHeight: 1.05,
            letterSpacing: -0.6,
            color: "var(--text)",
            margin: "0 0 18px",
          }}
        >
          Stop typing. Start talking.
        </h2>
        <p
          style={{
            fontSize: 17,
            color: "var(--text-muted)",
            margin: "0 0 32px",
          }}
        >
          Download superspeech and start speaking.
        </p>
        <a className="btn-primary btn-large" href="/download">
          <AppleLogo />
          Download superspeech free
        </a>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            alignItems: "center",
            marginTop: 24,
            fontFamily: "var(--mono)",
            fontSize: 11.5,
            color: "var(--text-faint)",
            letterSpacing: 0.4,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "var(--success)",
              }}
            />
            macOS 13+ required.
          </span>
          <span>iOS, Android, and Windows coming soon.</span>
        </div>
      </div>
    </section>
  );
}
