type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: PageHeroProps) {
  return (
    <section
      style={{
        padding: "96px 0 60px",
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, color-mix(in oklab, var(--accent-soft) 50%, transparent) 0%, transparent 60%), var(--bg)",
      }}
    >
      <div className="ss-container" style={{ maxWidth: 800, margin: "0 auto" }}>
        {eyebrow && (
          <div className="eyebrow" style={{ textAlign: "center" }}>
            {eyebrow}
          </div>
        )}
        <h1
          style={{
            margin: "14px 0 20px",
            fontFamily: "var(--display-font)",
           
            fontWeight: 400,
            fontSize: "clamp(36px, 5vw, 56px)",
            lineHeight: 1.05,
            letterSpacing: -0.8,
            color: "var(--text)",
            textAlign: "center",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: "var(--text-muted)",
            maxWidth: 640,
            margin: 0,
          }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}