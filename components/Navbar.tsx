"use client";

// Apple logo SVG (from design)
const AppleLogo = () => (
  <svg style={{ width: 14, height: 14 }} viewBox="0 0 24 24">
    <path fill="#ffffff" d="M17.05 12.04c0-2.6 2.13-3.85 2.22-3.91-1.21-1.77-3.1-2.01-3.77-2.04-1.6-.16-3.13.94-3.94.94-.83 0-2.07-.92-3.41-.89-1.75.02-3.38 1.02-4.28 2.59-1.83 3.16-.46 7.83 1.31 10.4.86 1.26 1.89 2.67 3.24 2.62 1.31-.05 1.81-.85 3.39-.85 1.58 0 2.04.85 3.43.82 1.42-.02 2.31-1.27 3.17-2.54.99-1.45 1.40-2.86 1.43-2.94-.03-.01-2.74-1.06-2.79-4.20zm-2.6-7.71c.71-.85 1.18-2.05 1.05-3.24-1.02.04-2.24.68-2.97 1.53-.66.75-1.23 1.95-1.08 3.12 1.13.09 2.29-.57 3-1.41z"/>
  </svg>
);

// Brand mark — uses the official Superspeech logo
const BrandMark = () => (
  <img src="/logo.svg" alt="Superspeech" width={28} height={28} style={{ borderRadius: 7 }} />
);

export default function Navbar() {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "color-mix(in oklab, var(--bg) 88%, transparent)",
      backdropFilter: "saturate(140%) blur(10px)",
      WebkitBackdropFilter: "saturate(140%) blur(10px)",
      borderBottom: "1px solid color-mix(in oklab, var(--border) 60%, transparent)",
    }}>
      <div className="ss-container" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <BrandMark />
          <span className="wm wm-22">
            <span className="wm-super">Super</span>
            <span className="wm-speech">speech</span>
          </span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {[
            { href: "#how", label: "Features" },
            { href: "#faq", label: "FAQ" },
            { href: "/help", label: "Help" },
          ].map(link => (
            <a key={link.href} href={link.href} style={{
              padding: "8px 14px", fontSize: 13.5, fontWeight: 500,
              color: "var(--text-muted)", borderRadius: 8,
              transition: "background 150ms", textDecoration: "none",
            }}>{link.label}</a>
          ))}
          <a className="btn-primary" href="#download">
            <AppleLogo />
            Download for Mac
          </a>
        </div>
      </div>
    </nav>
  );
}
