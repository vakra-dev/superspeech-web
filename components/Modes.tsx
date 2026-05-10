"use client";

import { useEffect, useRef } from "react";

const modes = [
  { name: "Flash",   cls: "mode-flash",   latency: "Under 200ms", fill: 0.28,
    desc: "Instant results for quick messages, search queries, and casual dictation. As fast as your thoughts." },
  { name: "Smart",   cls: "mode-smart",   latency: "Under 400ms", fill: 0.55,
    desc: "The everyday default. Balanced speed and accuracy for emails, docs, and everything in between." },
  { name: "Precise", cls: "mode-precise", latency: "Under 800ms", fill: 1,
    desc: "Maximum accuracy when every word matters. Client emails, legal notes, formal writing." },
];

function ModeCard({ mode }: { mode: typeof modes[0] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.unobserve(el); }
    }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`mode-card ${mode.cls}`} style={{
      position: "relative", borderRadius: 16, overflow: "hidden",
      background: "var(--surface-raised)", border: "1px solid var(--border)",
      padding: "28px 26px", transition: "transform 220ms ease, box-shadow 220ms ease",
      "--fill": mode.fill,
    } as React.CSSProperties}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "var(--mode-fg)" }} />
      <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.3, lineHeight: 1, color: "var(--text)" }}>{mode.name}</div>
      <div style={{
        marginTop: 10, fontFamily: "var(--mono)", fontSize: 12,
        color: "var(--mode-fg)", fontWeight: 500, letterSpacing: 0.3,
      }}>{mode.latency}</div>
      <div style={{ marginTop: 18, height: 4, borderRadius: 999, background: "var(--border)", overflow: "hidden" }}>
        <div className="bar-fill" style={{
          height: "100%", borderRadius: 999, background: "var(--mode-fg)",
          transformOrigin: "left center", transform: "scaleX(0)",
          transition: "transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        }} />
      </div>
      <p style={{ marginTop: 22, fontSize: 14.5, lineHeight: 1.6, color: "var(--text-muted)" }}>{mode.desc}</p>
    </div>
  );
}

export default function Modes() {
  return (
    <section id="modes" style={{ padding: "120px 0" }}>
      <div className="ss-container">
        <div style={{ maxWidth: 720, margin: "0 auto 60px", textAlign: "center" }}>
          <div className="eyebrow">Choose your speed</div>
          <h2 style={{
            margin: "12px 0 14px",
            fontFamily: "var(--display-font)", fontWeight: 400, fontStyle: "italic",
            fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: -0.6,
          }}>Three modes for every moment</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {modes.map(m => <ModeCard key={m.name} mode={m} />)}
        </div>
      </div>

      <style>{`
        .mode-flash   { --mode-fg: var(--ss-mode-flash-dot); }
        .mode-smart   { --mode-fg: var(--ss-mode-smart-dot); }
        .mode-precise { --mode-fg: var(--ss-mode-precise-dot); }
        .mode-card:hover { transform: translateY(-3px); box-shadow: 0 18px 40px rgba(60,30,15,0.10); }
        .mode-card.in .bar-fill { transform: scaleX(var(--fill, 1)) !important; }
      `}</style>
    </section>
  );
}
