import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Voice Templates: Text Expansion by Voice",
  description:
    "superspeech voice templates let you speak a trigger and expand a full block of text at your cursor. Email signatures, addresses, standard replies.",
  alternates: { canonical: "/features/templates" },
};

export default function Page() {
  return (
    <>
      <PageHero        title="Voice templates: text expansion, triggered by voice."
        subtitle="A voice template is a saved block of text tied to a spoken trigger. Say the trigger while dictating, and the full text expands at your cursor. It is text expansion for your voice."
      />

      <section style={{ padding: "64px 0" }}>
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            What voice templates do.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: "0 0 16px",
            }}
          >
            You save a block of text once. You assign it a spoken trigger word or phrase. From then on, whenever you say that trigger during dictation, the saved text appears at your cursor instead of the trigger word.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            This is useful for any text you type repeatedly: email signatures, mailing addresses, standard replies, meeting agenda formats, code boilerplate, legal disclaimers, or scheduling links.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            How to create a voice template.
          </h2>
          <ol
            style={{
              paddingLeft: 22,
              margin: 0,
              fontSize: 15,
              lineHeight: 1.65,
              color: "var(--text-muted)",
            }}
          >
            <li style={{ marginBottom: 12 }}>Open superspeech settings.</li>
            <li style={{ marginBottom: 12 }}>Go to Templates.</li>
            <li style={{ marginBottom: 12 }}>Type or paste the text you want to save.</li>
            <li style={{ marginBottom: 12 }}>Assign a spoken trigger (a word or short phrase).</li>
            <li style={{ marginBottom: 12 }}>Save.</li>
          </ol>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              marginTop: 16,
            }}
          >
            From now on, saying the trigger during any dictation inserts the saved text.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            Examples.
          </h2>
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              You say <strong>&ldquo;email&rdquo;</strong> — superspeech inserts yourname@company.com
            </li>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              You say <strong>&ldquo;address&rdquo;</strong> — superspeech inserts 123 Main Street, City, State 12345
            </li>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              You say <strong>&ldquo;signature&rdquo;</strong> — superspeech inserts Best regards, [your full name] [your title] [your phone number]
            </li>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              You say <strong>&ldquo;meeting&rdquo;</strong> — superspeech inserts your standard meeting agenda format
            </li>
            <li
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--text-muted)",
                marginBottom: 8,
              }}
            >
              You say <strong>&ldquo;intro&rdquo;</strong> — superspeech inserts your standard email opening paragraph
            </li>
          </ul>
        </div>
      </section>

      <section
        style={{
          padding: "64px 0",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 16px",
            }}
          >
            Free vs Pro.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            The free plan includes 3 voice templates. Pro includes unlimited templates. See{" "}
            <a href="/pricing" style={{ color: "var(--accent)" }}>pricing</a> for details.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "How many templates can I have?",
            answer:
              "3 on the free plan. Unlimited on Pro ($4/month).",
          },
          {
            question: "Can templates include multiple lines?",
            answer:
              "Yes. Templates can contain any length of text, including line breaks and formatting.",
          },
          {
            question: "Do templates work in every app?",
            answer:
              "Yes. Templates expand wherever superspeech dictates, which is every app with a text field.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}
