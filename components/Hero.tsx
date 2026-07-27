"use client";

import { useEffect, useRef, useState } from "react";

const AppleLogo = () => (
  <svg style={{ width: 14, height: 14 }} viewBox="0 0 24 24">
    <path fill="#ffffff" d="M17.05 12.04c0-2.6 2.13-3.85 2.22-3.91-1.21-1.77-3.1-2.01-3.77-2.04-1.6-.16-3.13.94-3.94.94-.83 0-2.07-.92-3.41-.89-1.75.02-3.38 1.02-4.28 2.59-1.83 3.16-.46 7.83 1.31 10.4.86 1.26 1.89 2.67 3.24 2.62 1.31-.05 1.81-.85 3.39-.85 1.58 0 2.04.85 3.43.82 1.42-.02 2.31-1.27 3.17-2.54.99-1.45 1.40-2.86 1.43-2.94-.03-.01-2.74-1.06-2.79-4.20zm-2.6-7.71c.71-.85 1.18-2.05 1.05-3.24-1.02.04-2.24.68-2.97 1.53-.66.75-1.23 1.95-1.08 3.12 1.13.09 2.29-.57 3-1.41z"/>
  </svg>
);

function DemoCard() {
  const [text, setText] = useState("");
  const idxRef = useRef(0);
  const phrases = [
    "I'll send the deck on Friday and the audit closes Q3 FY26.",
    "Add a 12 pixel gap between the cards and bump the heading to 28.",
    "Reframe the opening so it leads with the feeling, then arrives at the problem.",
    "Let's prototype two variants of the sidebar density by Thursday.",
  ];

  useEffect(() => {
    const TYPE_MS = 32, HOLD_MS = 2200, ERASE_MS = 14;
    let cancelled = false;

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const typeOnce = async () => {
      if (cancelled) return;
      const phrase = phrases[idxRef.current % phrases.length];
      for (let i = 0; i <= phrase.length && !cancelled; i++) {
        setText(phrase.slice(0, i));
        await sleep(TYPE_MS + (Math.random() * 18 - 9));
      }
      await sleep(HOLD_MS);
      for (let i = phrase.length; i >= 0 && !cancelled; i--) {
        setText(phrase.slice(0, i));
        await sleep(ERASE_MS);
      }
      idxRef.current++;
      if (!cancelled) typeOnce();
    };

    setTimeout(() => typeOnce(), 600);
    return () => { cancelled = true; };
  }, []);

  return (
    <div style={{
      position: "relative", borderRadius: 14, overflow: "hidden",
      background: "var(--bg)",
      border: "0.5px solid color-mix(in oklab, var(--text) 14%, transparent)",
      boxShadow: "0 30px 80px rgba(60,30,15,0.20), 0 10px 28px rgba(60,30,15,0.08), 0 1px 0 rgba(255,255,255,0.6) inset",
    }}>
      <div style={{
        height: 32, background: "var(--surface)", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", padding: "0 12px", position: "relative",
      }}>
        <div style={{ display: "flex", gap: 7 }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
        </div>
        <div style={{
          position: "absolute", left: 0, right: 0, textAlign: "center",
          fontSize: 11.5, fontWeight: 550, color: "var(--text-muted)", pointerEvents: "none",
        }}>Untitled — Notes</div>
      </div>

      <div style={{ padding: "28px 32px 96px", minHeight: 360, background: "var(--bg)", position: "relative" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-faint)",
          letterSpacing: 0.6, textTransform: "uppercase" as const, marginBottom: 14,
        }}>
          <span style={{
            width: 16, height: 16, borderRadius: 4, background: "var(--accent-soft)",
            display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--accent)",
          }}>
            <svg width="9" height="9" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 3h10v10H3z"/></svg>
          </span>
          Anywhere you can type
        </div>

        <div style={{
          fontFamily: "var(--ui-font)", fontSize: 19, lineHeight: 1.55, color: "var(--text)", minHeight: 132,
        }}>
          {text}<span style={{
            display: "inline-block", width: 2, height: 22, background: "var(--accent)",
            verticalAlign: "text-bottom", marginLeft: 1,
            animation: "caret-blink 900ms steps(2, jump-none) infinite",
          }} />
        </div>

        <div style={{
          position: "absolute", left: "50%", bottom: 22, transform: "translateX(-50%)",
          display: "inline-flex", alignItems: "center", gap: 10,
          height: 44, padding: "0 16px 0 12px", borderRadius: 999,
          background: "#1f1612", color: "#f4ede3",
          boxShadow: "0 16px 36px rgba(0,0,0,0.18), 0 0 0 0.5px rgba(0,0,0,0.2)",
          fontFamily: "var(--ui-font)", fontSize: 12.5, fontWeight: 500,
        }}>
          <span style={{
            fontFamily: "var(--mono)", fontSize: 11,
            padding: "2px 7px", borderRadius: 5,
            background: "rgba(255,255,255,0.10)", color: "#f4ede3",
            border: "1px solid rgba(255,255,255,0.14)",
          }}>fn</span>
          <span style={{ display: "inline-flex", gap: 3, alignItems: "center" }}>
            {[8, 14, 22, 14, 8].map((h, i) => (
              <span key={i} style={{
                display: "inline-block", width: 3, height: h, borderRadius: 2,
                background: "var(--accent)",
                animation: `wave-bar 900ms ease-in-out infinite`,
                animationDelay: `${i * 80}ms`,
              }} />
            ))}
          </span>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ss-mode-smart-dot)" }} />
          <span>Listening · <span style={{ opacity: 0.7 }}>smart</span></span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" style={{
      position: "relative", overflow: "hidden", padding: "96px 0 28px",
      background: "radial-gradient(ellipse 80% 60% at 50% 0%, color-mix(in oklab, var(--accent-soft) 70%, transparent) 0%, transparent 60%), var(--bg)",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)",
        backgroundSize: "22px 22px",
        maskImage: "radial-gradient(ellipse 80% 70% at 50% 38%, transparent 20%, black 40%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 38%, transparent 20%, black 40%, transparent 80%)",
        opacity: 0.8,
      }} />

      <div className="ss-container" style={{
        position: "relative",
        display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 60, alignItems: "center",
      }}>
        <div>
          <span className="eyebrow">Voice to text for Mac.</span>
          <h1 style={{
            margin: "18px 0 22px",
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(54px, 7.6vw, 96px)", lineHeight: 0.98, letterSpacing: -1.2,
            color: "var(--text)",
          }}>
            Type without<br/>
            <span style={{ color: "var(--accent)" }}>typing.</span>
          </h1>
          <p className="lede">
            Hold the fn key, speak, and your words appear wherever your cursor is. Slack, Gmail, VS Code, Notion, Terminal. No commands. No app to switch to. Three times faster than typing.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30, alignItems: "center" }}>
            <a id="download" className="btn-primary btn-large" href="/download">
              <AppleLogo />
              Download free for Mac
            </a>
            <a className="btn-ghost" href="#how">See how it works</a>
          </div>
        </div>

        <DemoCard />
      </div>

      <div className="ss-container" style={{ position: "relative", marginTop: 24 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          fontFamily: "var(--mono)", fontSize: 11.5,
          color: "var(--text-faint)", letterSpacing: 0.4,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--success)" }} />
          Free forever. macOS 13 or later. Apple Silicon and Intel.
        </div>
      </div>

      {/* Social proof strip */}
      <div className="ss-container" style={{
        marginTop: 48,
        position: "relative",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          flexWrap: "wrap",
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: 0.5,
          color: "var(--text-faint)",
          textTransform: "uppercase",
        }}>
          <span style={{ opacity: 0.6 }}>Works everywhere you already work:</span>
          {["Slack", "Gmail", "VS Code", "Cursor", "Notion", "Google Docs", "iMessage", "Terminal"].map(app => (
            <span key={app} style={{ opacity: 0.8 }}>{app}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
