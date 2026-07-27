"use client";

import { FAQPageSchema } from "./JsonLd";

type FAQItem = {
  question: string;
  answer: string;
};

const PlusIcon = () => (
  <svg
    className="plus"
    viewBox="0 0 22 22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    style={{
      width: 22,
      height: 22,
      flexShrink: 0,
      color: "var(--text-muted)",
      transition: "transform 220ms ease, color 150ms",
    }}
  >
    <path d="M11 5v12M5 11h12" />
  </svg>
);

export default function FAQBlock({
  title = "FAQ",
  faqs,
}: {
  title?: string;
  faqs: FAQItem[];
}) {
  return (
    <section style={{ padding: "80px 0" }}>
      <FAQPageSchema faqs={faqs} />
      <div className="ss-container">
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
              fontWeight: 400,
             
              fontSize: "clamp(28px, 3.5vw, 40px)",
              lineHeight: 1.1,
              letterSpacing: -0.4,
              marginBottom: 40,
            }}
          >
            {title}
          </h2>
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="faq-item"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <summary
                style={{
                  listStyle: "none",
                  cursor: "pointer",
                  padding: "16px 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  fontWeight: 500,
                  fontSize: 16,
                  lineHeight: 1.4,
                  color: "var(--text)",
                  transition: "color 150ms",
                }}
              >
                {faq.question}
                <PlusIcon />
              </summary>
              <div
                style={{
                  padding: "0 0 16px",
                  fontSize: 14.5,
                  color: "var(--text-muted)",
                  lineHeight: 1.65,
                  maxWidth: 620,
                }}
              >
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
