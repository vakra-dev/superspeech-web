"use client";

import { useState } from "react";
import Link from "next/link";

const sections = [
  { id: "getting-started", title: "Getting Started" },
  { id: "permissions", title: "Permissions" },
  { id: "troubleshooting", title: "Troubleshooting" },
  { id: "shortcut", title: "Keyboard Shortcut" },
  { id: "templates", title: "Templates" },
  { id: "contact", title: "Contact Us" },
];

// Article content components — exact from help.html
function GettingStarted() {
  return (
    <>
      <section>
        <h2>Getting Started</h2>
        <h3>Download and install</h3>
        <p>Download superspeech from <Link href="/">superspeech.ai</Link> and drag it to your Applications folder.</p>
      </section>
      <section>
        <h3>Create your account</h3>
        <p>On first launch, you&apos;ll go through a quick onboarding flow. Create an account with your email and password.</p>
      </section>
      <section>
        <h3>Your first transcription</h3>
        <ol>
          <li>Hold the <kbd>fn</kbd> key on your keyboard</li>
          <li>Speak naturally</li>
          <li>Release <kbd>fn</kbd> and your words appear at your cursor</li>
        </ol>
      </section>
      <section>
        <h3>Understanding modes</h3>
        <ul>
          <li><strong>Flash:</strong> fastest, for quick messages and casual dictation</li>
          <li><strong>Smart:</strong> balanced speed and accuracy, the default for everyday use</li>
          <li><strong>Precise:</strong> maximum accuracy for important content</li>
        </ul>
      </section>
    </>
  );
}

function Permissions() {
  return (
    <>
      <section>
        <h2>Permissions</h2>
        <p>superspeech needs three permissions to work:</p>
      </section>
      <section>
        <h3>Microphone</h3>
        <p>Required to hear your voice. The app will prompt you automatically on first use.</p>
      </section>
      <section>
        <h3>Accessibility</h3>
        <p>Required to paste text at your cursor in other apps. Go to <strong>System Settings &gt; Privacy &amp; Security &gt; Accessibility</strong> and toggle superspeech on.</p>
      </section>
      <section>
        <h3>Input Monitoring</h3>
        <p>Required to detect the <kbd>fn</kbd> key globally. Go to <strong>System Settings &gt; Privacy &amp; Security &gt; Input Monitoring</strong> and toggle superspeech on.</p>
      </section>
      <section>
        <h3>Permission not working?</h3>
        <ol>
          <li>Quit superspeech completely (use the menu bar &gt; Quit)</li>
          <li>Toggle the permission off and back on in System Settings</li>
          <li>Relaunch superspeech</li>
        </ol>
      </section>
    </>
  );
}

function Troubleshooting() {
  return (
    <>
      <section>
        <h2>Troubleshooting</h2>
        <h3>The fn key isn&apos;t working</h3>
        <ul>
          <li>Check Accessibility and Input Monitoring permissions in System Settings</li>
          <li>Make sure superspeech is running (check the menu bar icon)</li>
          <li>Try restarting the app</li>
        </ul>
      </section>
      <section>
        <h3>No text appears after I speak</h3>
        <ul>
          <li>Check your internet connection</li>
          <li>Check Microphone permission in System Settings</li>
          <li>Try switching modes. Flash mode is fastest</li>
        </ul>
      </section>
      <section>
        <h3>Transcription is inaccurate</h3>
        <ul>
          <li>Try Precise mode for important content</li>
          <li>Speak closer to your microphone</li>
          <li>Reduce background noise</li>
        </ul>
      </section>
    </>
  );
}

function Shortcut() {
  return (
    <section>
      <h2>Keyboard Shortcut</h2>
      <p>The <kbd>fn</kbd> key (Globe key) is your trigger.</p>
      <ul>
        <li>Hold to start recording</li>
        <li>Release to stop and transcribe</li>
        <li>Works in every app, every text field</li>
      </ul>
      <div className="callout">The <kbd>fn</kbd> key is in the bottom-left corner of your Mac keyboard. On newer Macs it has a globe icon on it.</div>
    </section>
  );
}

function Templates() {
  return (
    <>
      <section>
        <h2>Templates</h2>
        <p>Templates let you create shortcuts for phrases you use often.</p>
      </section>
      <section>
        <h3>Examples</h3>
        <ul>
          <li>Say &quot;email&quot; and it pastes your full email address</li>
          <li>Say &quot;linkedin&quot; and it pastes your LinkedIn profile URL</li>
          <li>Say &quot;address&quot; and it pastes your street address</li>
        </ul>
      </section>
      <section>
        <h3>Creating templates</h3>
        <ol>
          <li>Go to the Templates tab in the app</li>
          <li>Click <strong>+ New Template</strong></li>
          <li>Enter a trigger word and the expansion text</li>
          <li>Click <strong>Create</strong></li>
        </ol>
        <div className="callout">Templates match exact words only. Saying &quot;my email&quot; won&apos;t trigger a template called &quot;email&quot;.</div>
      </section>
    </>
  );
}

function Contact() {
  return (
    <section>
      <h2>Contact Us</h2>
      <p>Need help? Reach out to us:</p>
      <p><strong>Email:</strong> <a href="mailto:support@superspeech.ai">support@superspeech.ai</a></p>
      <p>We typically respond within 24 hours.</p>
    </section>
  );
}

const articleMap: Record<string, React.FC> = {
  "getting-started": GettingStarted,
  "permissions": Permissions,
  "troubleshooting": Troubleshooting,
  "shortcut": Shortcut,
  "templates": Templates,
  "contact": Contact,
};

export default function HelpPage() {
  const [active, setActive] = useState("getting-started");
  const Article = articleMap[active];

  return (
    <div style={{ paddingTop: 56, paddingBottom: 96, background: "var(--bg)", minHeight: "100vh" }}>
      <div className="ss-container">
        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 56, alignItems: "start" }}>
          {/* Sidebar */}
          <aside style={{ position: "sticky", top: 96, display: "flex", flexDirection: "column", gap: 2 }}>
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                style={{
                  display: "block", padding: "9px 14px", borderRadius: 8, border: "none",
                  fontSize: 13.5, fontWeight: 500, textAlign: "left", width: "100%",
                  cursor: "pointer", transition: "background 150ms, color 150ms",
                  color: active === s.id ? "var(--accent)" : "var(--text-muted)",
                  background: active === s.id ? "var(--accent-soft)" : "transparent",
                }}
              >{s.title}</button>
            ))}
          </aside>

          {/* Article */}
          <div>
            <article key={active} style={{
              background: "var(--surface-raised)", border: "1px solid var(--border)",
              borderRadius: 14, padding: "56px 44px",
            }}>
              {Article && <Article />}
            </article>
          </div>
        </div>
      </div>

      <style>{`
        article section + section { margin-top: 40px; padding-top: 40px; border-top: 1px solid var(--border); }
        article h2 {
          font-family: var(--display-font); font-weight: 400;
          font-size: 30px; letter-spacing: -0.4px; line-height: 1.1;
          margin: 0 0 22px; color: var(--text);
        }
        article h3 {
          font-family: var(--ui-font); font-weight: 600;
          font-size: 16px; letter-spacing: -0.2px;
          margin: 24px 0 8px; color: var(--text);
        }
        article h3:first-child { margin-top: 0; }
        article p, article li {
          font-family: var(--ui-font); font-size: 14.5px;
          color: var(--text-muted); line-height: 1.65;
        }
        article ul, article ol { padding-left: 22px; margin: 6px 0 0; }
        article li { margin: 6px 0; }
        article li strong, article p strong { color: var(--text); font-weight: 600; }
        article a { color: var(--accent); }
        article a:hover { text-decoration: underline; }
        .callout {
          margin-top: 14px; padding: 14px 16px; border-radius: 10px;
          background: var(--accent-soft);
          border-left: 2px solid var(--accent);
          font-size: 13.5px; line-height: 1.6; color: var(--text);
        }
      `}</style>
    </div>
  );
}
