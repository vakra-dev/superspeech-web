import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How It Works", href: "/features/how-it-works" },
      { label: "Three Modes", href: "/features/modes" },
      { label: "Voice Templates", href: "/features/templates" },
      { label: "Voice Notes", href: "/features/notes" },
      { label: "History", href: "/features/history" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Use Cases",
    links: [
      { label: "For Developers", href: "/use-cases/developers" },
      { label: "For Writers", href: "/use-cases/writers" },
      { label: "For Professionals", href: "/use-cases/professionals" },
      { label: "For Students", href: "/use-cases/students" },
      { label: "For Accessibility", href: "/use-cases/accessibility" },
      { label: "For Lawyers", href: "/use-cases/lawyers" },
      { label: "For Content Marketers", href: "/use-cases/content-marketers" },
    ],
  },
  {
    title: "Compare",
    links: [
      { label: "vs Wispr Flow", href: "/compare/wispr-flow" },
      { label: "vs Superwhisper", href: "/compare/superwhisper" },
      { label: "vs Apple Dictation", href: "/compare/apple-dictation" },
      { label: "All Comparisons", href: "/compare" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Help Center", href: "/help" },
      { label: "Contact", href: "mailto:support@superspeech.ai" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        padding: "60px 0 32px",
        borderTop: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      <div className="ss-container">
        {/* Link columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 32,
            marginBottom: 48,
          }}
        >
          {columns.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 1.2,
                  color: "var(--text-faint)",
                  marginBottom: 14,
                  fontFamily: "var(--mono)",
                }}
              >
                {col.title}
              </div>
              {col.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    display: "block",
                    padding: "5px 0",
                    fontSize: 13,
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 100ms",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              textDecoration: "none",
            }}
          >
            <img
              src="/logo.svg"
              alt="superspeech"
              width={22}
              height={22}
              style={{ borderRadius: 5 }}
            />
            <span className="wm" style={{ fontSize: 16 }}>superspeech</span>
          </Link>

          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: 11,
              color: "var(--text-faint)",
              letterSpacing: 0.4,
            }}
          >
            &copy; 2026 superspeech
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .ss-container > div:first-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </footer>
  );
}
