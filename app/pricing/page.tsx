import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "superspeech Pricing: Free, Pro $4/mo, Teams",
  description:
    "superspeech pricing: free with 100 transcriptions per day. Pro at $4 per person per month, or $3 annual. Teams: contact us.",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      "100 transcriptions/day",
      "All 3 modes",
      "Voice notes",
      "3 templates",
      "7-day history",
    ],
    cta: "Download free",
    href: "/download",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$4",
    period: "/person/month",
    annual: "$3/mo billed annually ($36/yr)",
    features: [
      "Unlimited transcriptions",
      "All 3 modes",
      "Voice notes",
      "Unlimited templates",
      "Unlimited history",
      "Priority support",
    ],
    cta: "Get Pro",
    href: "/download",
    highlight: true,
  },
  {
    name: "Teams",
    price: "Contact us",
    period: "",
    features: [
      "Unlimited transcriptions",
      "All 3 modes",
      "Voice notes",
      "Unlimited templates",
      "Unlimited history",
      "Priority support",
      "Admin controls",
    ],
    cta: "Contact us",
    href: "mailto:support@superspeech.ai",
    highlight: false,
  },
];

const featureRows = [
  { label: "Price", free: "$0", pro: "$4/person/mo ($3 annual)", teams: "Contact us" },
  { label: "Transcriptions", free: "100/day", pro: "Unlimited", teams: "Unlimited" },
  { label: "Modes", free: "All three", pro: "All three", teams: "All three" },
  { label: "Voice notes", free: "Yes", pro: "Yes", teams: "Yes" },
  { label: "Templates", free: "3", pro: "Unlimited", teams: "Unlimited" },
  { label: "History", free: "7 days", pro: "Unlimited", teams: "Unlimited" },
  { label: "Priority support", free: "No", pro: "Yes", teams: "Yes" },
  { label: "Admin controls", free: "No", pro: "No", teams: "Yes" },
];

const competitors = [
  { app: "superspeech", monthly: "$4", annualPerMonth: "$3", annualTotal: "$36/yr" },
  { app: "Wispr Flow", monthly: "$15", annualPerMonth: "$12", annualTotal: "$144/yr" },
  { app: "Superwhisper", monthly: "$8.49", annualPerMonth: "~$7.08", annualTotal: "$84.99/yr" },
  { app: "Aqua Voice", monthly: "$8", annualPerMonth: "$8", annualTotal: "$96/yr" },
  { app: "Willow Voice", monthly: "$15", annualPerMonth: "$12", annualTotal: "$144/yr" },
];

const thStyle: React.CSSProperties = {
  padding: "12px 16px",
  fontSize: 12,
  fontWeight: 600,
  fontFamily: "var(--mono)",
  letterSpacing: 0.5,
  textTransform: "uppercase",
  color: "var(--text-muted)",
  textAlign: "left",
  borderBottom: "2px solid var(--border)",
};

const tdStyle: React.CSSProperties = {
  padding: "10px 16px",
  fontSize: 14,
  color: "var(--text-muted)",
  borderBottom: "1px solid var(--border)",
};

export default function PricingPage() {
  return (
    <>
      <PageHero        title="superspeech pricing."
        subtitle="Start free. Go Pro when you need unlimited."
      />

      <section style={{ padding: "40px 0 80px" }}>
        <div
          className="ss-container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
            maxWidth: 960,
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: "var(--surface-raised)",
                border: plan.highlight
                  ? "2px solid var(--accent)"
                  : "1px solid var(--border)",
                borderRadius: 16,
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  color: plan.highlight ? "var(--accent)" : "var(--text-muted)",
                  marginBottom: 8,
                  fontFamily: "var(--mono)",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  fontSize: 11,
                }}
              >
                {plan.name}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 4,
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 40,
                    fontWeight: 700,
                    letterSpacing: -1,
                    color: "var(--text)",
                  }}
                >
                  {plan.price}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    color: "var(--text-muted)",
                  }}
                >
                  {plan.period}
                </span>
              </div>
              {plan.annual && (
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--text-faint)",
                    marginBottom: 4,
                  }}
                >
                  {plan.annual}
                </div>
              )}
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "24px 0",
                  flex: 1,
                }}
              >
                {plan.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "6px 0",
                      fontSize: 14,
                      color: "var(--text-muted)",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M3 8l3 3 7-7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className={plan.highlight ? "btn-primary" : "btn-ghost"}
                style={{
                  justifyContent: "center",
                  width: "100%",
                  textAlign: "center",
                }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Plan details */}
      <section style={{ padding: "60px 0 80px" }}>
        <div className="ss-container" style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "grid", gap: 40 }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--text)", margin: "0 0 8px" }}>Free</h3>
              <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.65, margin: 0 }}>
                100 transcriptions per day. All three modes. Voice notes. 3 templates. 7 days of history. No credit card. No expiration.
              </p>
              <p style={{ fontSize: 14, color: "var(--text-faint)", lineHeight: 1.65, margin: "8px 0 0" }}>
                One transcription = one hold and release of the fn key, whether two words or two paragraphs. Resets at midnight.
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--text)", margin: "0 0 8px" }}>Pro</h3>
              <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.65, margin: 0 }}>
                Unlimited transcriptions, templates, and history. $4 monthly or $3 billed annually ($36/yr).
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--text)", margin: "0 0 8px" }}>Teams</h3>
              <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.65, margin: 0 }}>
                Flat discounted pricing for teams with admin controls. Contact{" "}
                <a href="mailto:support@superspeech.ai" style={{ color: "var(--accent)", textDecoration: "underline" }}>support@superspeech.ai</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature comparison table */}
      <section style={{
        padding: "80px 0", background: "var(--surface)",
        borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
      }}>
        <div className="ss-container" style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}></th>
                  <th style={thStyle}>Free</th>
                  <th style={thStyle}>Pro</th>
                  <th style={thStyle}>Teams</th>
                </tr>
              </thead>
              <tbody>
                {featureRows.map((row) => (
                  <tr key={row.label}>
                    <td style={{ ...tdStyle, fontWeight: 500, color: "var(--text)" }}>{row.label}</td>
                    <td style={tdStyle}>{row.free}</td>
                    <td style={tdStyle}>{row.pro}</td>
                    <td style={tdStyle}>{row.teams}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Competitor comparison */}
      <section style={{ padding: "80px 0" }}>
        <div className="ss-container" style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(28px, 3.5vw, 40px)", lineHeight: 1.1, letterSpacing: -0.4,
            marginBottom: 12,
          }}>How superspeech pricing compares.</h2>
          <p style={{ fontSize: 13, color: "var(--text-faint)", margin: "0 0 32px", lineHeight: 1.5 }}>
            Pricing from official websites, July 2026. Verify before purchasing.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}>App</th>
                  <th style={thStyle}>Monthly</th>
                  <th style={thStyle}>Annual (per month)</th>
                  <th style={thStyle}>Annual total</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c) => (
                  <tr key={c.app}>
                    <td style={{
                      ...tdStyle,
                      fontWeight: c.app === "superspeech" ? 600 : 500,
                      color: c.app === "superspeech" ? "var(--accent)" : "var(--text)",
                    }}>{c.app}</td>
                    <td style={tdStyle}>{c.monthly}</td>
                    <td style={tdStyle}>{c.annualPerMonth}</td>
                    <td style={tdStyle}>{c.annualTotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FAQBlock
        title="Pricing FAQ"
        faqs={[
          {
            question: "How much does superspeech Pro cost?",
            answer:
              "$4/person/month, or $3/person/month billed annually ($36/yr).",
          },
          {
            question: "What counts as one transcription?",
            answer:
              "One hold and release of the fn key. Counts as one whether it is two words or two paragraphs.",
          },
          {
            question: "Is there a lifetime plan?",
            answer:
              "No. Subscription only.",
          },
          {
            question: "Can I cancel anytime?",
            answer: "Yes. No contracts, no fees.",
          },
          {
            question: "How does the free plan compare to competitors?",
            answer:
              "superspeech: 100 transcriptions/day, resets daily. Wispr Flow: 2,000 words/week, resets weekly (roughly 13 minutes of speech at average speaking rate). Aqua Voice: 1,000 words total on the free tier.",
          },
        ]}
      />
      <CTASection />
    </>
  );
}
