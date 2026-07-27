"use client";

import { useState } from "react";
import Link from "next/link";

const AppleLogo = () => (
  <svg style={{ width: 14, height: 14 }} viewBox="0 0 24 24">
    <path fill="#ffffff" d="M17.05 12.04c0-2.6 2.13-3.85 2.22-3.91-1.21-1.77-3.1-2.01-3.77-2.04-1.6-.16-3.13.94-3.94.94-.83 0-2.07-.92-3.41-.89-1.75.02-3.38 1.02-4.28 2.59-1.83 3.16-.46 7.83 1.31 10.4.86 1.26 1.89 2.67 3.24 2.62 1.31-.05 1.81-.85 3.39-.85 1.58 0 2.04.85 3.43.82 1.42-.02 2.31-1.27 3.17-2.54.99-1.45 1.40-2.86 1.43-2.94-.03-.01-2.74-1.06-2.79-4.20zm-2.6-7.71c.71-.85 1.18-2.05 1.05-3.24-1.02.04-2.24.68-2.97 1.53-.66.75-1.23 1.95-1.08 3.12 1.13.09 2.29-.57 3-1.41z"/>
  </svg>
);

const BrandMark = () => (
  <img src="/logo.svg" alt="superspeech" width={28} height={28} style={{ borderRadius: 7 }} />
);

const ChevronDown = () => (
  <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 6l4 4 4-4" />
  </svg>
);

type DropdownItem = { label: string; href: string };

const featuresLinks: DropdownItem[] = [
  { label: "How It Works", href: "/features/how-it-works" },
  { label: "Three Modes", href: "/features/modes" },
  { label: "Voice Templates", href: "/features/templates" },
  { label: "Voice Notes", href: "/features/notes" },
  { label: "Transcription History", href: "/features/history" },
  { label: "Accessibility", href: "/features/accessibility" },
];

const useCasesLinks: DropdownItem[] = [
  { label: "For Developers", href: "/use-cases/developers" },
  { label: "For Writers & Creators", href: "/use-cases/writers" },
  { label: "For Professionals", href: "/use-cases/professionals" },
  { label: "For Students", href: "/use-cases/students" },
  { label: "For Accessibility", href: "/use-cases/accessibility" },
  { label: "For Lawyers", href: "/use-cases/lawyers" },
  { label: "For Content Marketers", href: "/use-cases/content-marketers" },
];

const compareLinks: DropdownItem[] = [
  { label: "vs Wispr Flow", href: "/compare/wispr-flow" },
  { label: "vs Superwhisper", href: "/compare/superwhisper" },
  { label: "vs Apple Dictation", href: "/compare/apple-dictation" },
  { label: "All Comparisons \u2192", href: "/compare" },
];

function Dropdown({ label, items }: { label: string; items: DropdownItem[] }) {
  return (
    <div className="nav-dropdown" style={{ position: "relative" }}>
      <button style={{
        display: "inline-flex", alignItems: "center", gap: 4,
        padding: "8px 14px", fontSize: 13.5, fontWeight: 500,
        color: "var(--text-muted)", borderRadius: 8,
        background: "none", border: "none", cursor: "pointer",
        fontFamily: "inherit",
      }}>
        {label}
        <ChevronDown />
      </button>
      <div className="nav-dropdown-menu" style={{
        position: "absolute", top: "100%", left: 0, paddingTop: 4,
        opacity: 0, pointerEvents: "none", transform: "translateY(-4px)",
        transition: "opacity 150ms, transform 150ms",
        zIndex: 100,
      }}>
        <div style={{
          background: "var(--surface-raised)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "8px 0",
          minWidth: 200,
          boxShadow: "0 12px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
        }}>
          {items.map(item => (
            <a key={item.href} href={item.href} style={{
              display: "block", padding: "8px 16px",
              fontSize: 13.5, color: "var(--text-muted)",
              textDecoration: "none", transition: "background 100ms, color 100ms",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-sunk)"; e.currentTarget.style.color = "var(--text)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; }}
            >{item.label}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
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
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
            <BrandMark />
            <span className="wm" style={{ fontSize: 20 }}>superspeech</span>
          </Link>

          {/* Desktop nav */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Dropdown label="Features" items={featuresLinks} />
            <Dropdown label="Use Cases" items={useCasesLinks} />
            <Dropdown label="Compare" items={compareLinks} />
            <a href="/blog" style={{
              padding: "8px 14px", fontSize: 13.5, fontWeight: 500,
              color: "var(--text-muted)", borderRadius: 8,
              textDecoration: "none",
            }}>Blog</a>
            <a href="/pricing" style={{
              padding: "8px 14px", fontSize: 13.5, fontWeight: 500,
              color: "var(--text-muted)", borderRadius: 8,
              textDecoration: "none",
            }}>Pricing</a>
            <a className="btn-primary" href="/download" style={{ marginLeft: 8 }}>
              <AppleLogo />
              Download Free for Mac
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            style={{
              display: "none", background: "none", border: "none", cursor: "pointer",
              padding: 8, color: "var(--text)",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen
                ? <><path d="M6 6l12 12" /><path d="M6 18L18 6" /></>
                : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>
              }
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="nav-mobile-menu" style={{
          position: "fixed", top: 64, left: 0, right: 0, bottom: 0, zIndex: 49,
          background: "var(--bg)", overflowY: "auto", padding: "16px 0",
          borderTop: "1px solid var(--border)",
        }}>
          <div className="ss-container">
            {[
              { title: "Features", items: featuresLinks },
              { title: "Use Cases", items: useCasesLinks },
              { title: "Compare", items: compareLinks },
            ].map(group => (
              <div key={group.title} style={{ marginBottom: 24 }}>
                <div style={{
                  fontSize: 11, fontWeight: 600, textTransform: "uppercase" as const,
                  letterSpacing: 1.2, color: "var(--text-faint)", marginBottom: 8,
                  fontFamily: "var(--mono)",
                }}>{group.title}</div>
                {group.items.map(item => (
                  <a key={item.href} href={item.href} style={{
                    display: "block", padding: "10px 0",
                    fontSize: 15, color: "var(--text-muted)", textDecoration: "none",
                    borderBottom: "1px solid var(--border)",
                  }}>{item.label}</a>
                ))}
              </div>
            ))}
            <a href="/blog" style={{ display: "block", padding: "10px 0", fontSize: 15, color: "var(--text-muted)", textDecoration: "none" }}>Blog</a>
            <a href="/pricing" style={{ display: "block", padding: "10px 0", fontSize: 15, color: "var(--text-muted)", textDecoration: "none", marginBottom: 24 }}>Pricing</a>
            <a className="btn-primary btn-large" href="/download" style={{ width: "100%", justifyContent: "center" }}>
              <AppleLogo />
              Download Free for Mac
            </a>
          </div>
        </div>
      )}

      <style>{`
        .nav-dropdown:hover .nav-dropdown-menu {
          opacity: 1 !important;
          pointer-events: auto !important;
          transform: translateY(0) !important;
        }
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
        @media (min-width: 901px) {
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  );
}
