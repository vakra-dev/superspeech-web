import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Mac Dictation Commands Cheat Sheet: Free Reference",
  description:
    "Every Mac dictation punctuation and formatting command in one searchable page. Period, comma, new line, and more. Free, printable.",
  alternates: { canonical: "/tools/dictation-commands" },
};

const punctuationCommands = [
  ["period", "."],
  ["comma", ","],
  ["question mark", "?"],
  ["exclamation mark", "!"],
  ["colon", ":"],
  ["semicolon", ";"],
  ["open quote", "\u201C"],
  ["close quote", "\u201D"],
  ["open parenthesis", "("],
  ["close parenthesis", ")"],
  ["dash", "-"],
  ["ellipsis", "..."],
  ["ampersand", "&"],
  ["at sign", "@"],
  ["hashtag", "#"],
];

const formattingCommands = [
  ["new line", "Line break"],
  ["new paragraph", "Paragraph break"],
  ["tab key", "Tab character"],
  ["cap\u201D or \u201Ccapitalize", "Capitalize the next word"],
  ["all caps", "Capitalize the next word entirely"],
  ["no caps", "Lowercase the next word"],
];

const specialCharacters = [
  ["dollar sign", "$"],
  ["percent sign", "%"],
  ["copyright sign", "\u00A9"],
  ["degree sign", "\u00B0"],
  ["plus sign", "+"],
  ["minus sign", "-"],
  ["equals sign", "="],
  ["greater than sign", ">"],
  ["less than sign", "<"],
];

export default function DictationCommandsPage() {
  return (
    <>
      <PageHero        title="Mac dictation commands cheat sheet."
        subtitle="A free reference for the voice commands that control punctuation, formatting, and editing while you dictate on Mac. Bookmark this page."
      />

      <section style={{ padding: "20px 0 40px" }}>
        <div className="ss-container" style={{ maxWidth: 700 }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 24px",
            }}
          >
            Punctuation commands.
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14.5,
                lineHeight: 1.5,
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "12px 16px",
                      borderBottom: "2px solid var(--border-strong)",
                      fontWeight: 600,
                      fontSize: 13,
                      color: "var(--text)",
                    }}
                  >
                    You say
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "12px 16px",
                      borderBottom: "2px solid var(--border-strong)",
                      fontWeight: 600,
                      fontSize: 13,
                      color: "var(--text)",
                    }}
                  >
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {punctuationCommands.map(([say, get]) => (
                  <tr key={say}>
                    <td
                      style={{
                        padding: "10px 16px",
                        borderBottom: "1px solid var(--border)",
                        color: "var(--text)",
                        fontWeight: 500,
                      }}
                    >
                      &ldquo;{say}&rdquo;
                    </td>
                    <td
                      style={{
                        padding: "10px 16px",
                        borderBottom: "1px solid var(--border)",
                        color: "var(--text-muted)",
                        fontFamily: "var(--mono)",
                        fontSize: 14,
                      }}
                    >
                      {get}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "60px 0",
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 700 }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 24px",
            }}
          >
            Formatting commands.
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14.5,
              }}
            >
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 16px", borderBottom: "2px solid var(--border-strong)", fontWeight: 600, fontSize: 13, color: "var(--text)" }}>
                    You say
                  </th>
                  <th style={{ textAlign: "left", padding: "12px 16px", borderBottom: "2px solid var(--border-strong)", fontWeight: 600, fontSize: 13, color: "var(--text)" }}>
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {formattingCommands.map(([cmd, effect]) => (
                  <tr key={cmd}>
                    <td style={{ padding: "10px 16px", borderBottom: "1px solid var(--border)", color: "var(--text)", fontWeight: 500 }}>
                      &ldquo;{cmd}&rdquo;
                    </td>
                    <td style={{ padding: "10px 16px", borderBottom: "1px solid var(--border)", color: "var(--text-muted)" }}>
                      {effect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 700 }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 24px",
            }}
          >
            Special characters.
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14.5,
              }}
            >
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 16px", borderBottom: "2px solid var(--border-strong)", fontWeight: 600, fontSize: 13, color: "var(--text)" }}>
                    You say
                  </th>
                  <th style={{ textAlign: "left", padding: "12px 16px", borderBottom: "2px solid var(--border-strong)", fontWeight: 600, fontSize: 13, color: "var(--text)" }}>
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {specialCharacters.map(([say, get]) => (
                  <tr key={say}>
                    <td style={{ padding: "10px 16px", borderBottom: "1px solid var(--border)", color: "var(--text)", fontWeight: 500 }}>
                      &ldquo;{say}&rdquo;
                    </td>
                    <td style={{ padding: "10px 16px", borderBottom: "1px solid var(--border)", color: "var(--text-muted)", fontFamily: "var(--mono)", fontSize: 14 }}>
                      {get}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="ss-container" style={{ maxWidth: 700 }}>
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
            superspeech adds automatic punctuation.
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              marginBottom: 16,
            }}
          >
            With superspeech, you often do not need voice commands for punctuation at all. The app adds periods, commas, question marks, and capitalization automatically based on your speech patterns. Commands are available when you want precise control, but they are optional.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--text-muted)",
              marginBottom: 24,
            }}
          >
            superspeech also removes filler words (&ldquo;um,&rdquo; &ldquo;uh,&rdquo; false starts) automatically across all three modes.
          </p>
          <a className="btn-primary" href="/download">
            Download superspeech free
          </a>
        </div>
      </section>

      <FAQBlock
        faqs={[
          {
            question: "Do I have to memorize these commands?",
            answer:
              "No. superspeech handles punctuation automatically. These commands are for situations where you want manual control.",
          },
          {
            question: "Do these commands work in superspeech?",
            answer: "Yes. They also work with Apple's built in dictation.",
          },
          {
            question: "Can I print this page?",
            answer: "Yes. Use your browser's print function (Command + P) for a clean printable version.",
          },
        ]}
      />
      <CTASection />
    </>
  );
}
