export default function ProblemSection() {
  return (
    <section style={{ padding: "120px 0" }}>
      <div className="ss-container" style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "var(--display-font)",
           
            fontWeight: 400,
            fontSize: "clamp(36px, 4.5vw, 56px)",
            lineHeight: 1.05,
            letterSpacing: -0.6,
            color: "var(--text)",
            margin: "0 0 24px",
          }}
        >
          Your hands can&apos;t keep up with your head.
        </h2>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.7,
            color: "var(--text-muted)",
            maxWidth: 640,
          }}
        >
          You think in full sentences, then slow down to type them one key at a
          time. In a Stanford, University of Washington and Baidu study, speech
          input was about three times faster than a keyboard (161.2 vs 53.7
          words per minute for English) — and made 20% fewer errors. superspeech
          closes that gap: speak at the speed of thought, and polished text
          lands right at your cursor.
        </p>
      </div>
    </section>
  );
}
