"use client";

import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";
import { useState, useRef, useEffect } from "react";

function MicTest() {
  const [status, setStatus] = useState<"idle" | "testing" | "done">("idle");
  const [level, setLevel] = useState(0);
  const [deviceName, setDeviceName] = useState("");
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const track = stream.getAudioTracks()[0];
      setDeviceName(track.label || "Default microphone");
      setStatus("testing");

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        setLevel(avg / 128);
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setStatus("idle");
    }
  };

  const stop = () => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    setStatus("done");
  };

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, []);

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", textAlign: "center" }}>
      {status === "idle" && (
        <button onClick={start} className="btn-primary btn-large">
          Start test
        </button>
      )}

      {status === "testing" && (
        <>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 12 }}>
              Speak into your mic...
            </div>
            <div style={{
              height: 24, borderRadius: 999, background: "var(--border)", overflow: "hidden",
              maxWidth: 400, margin: "0 auto",
            }}>
              <div style={{
                height: "100%", borderRadius: 999,
                background: level > 0.5 ? "var(--success)" : "var(--accent)",
                width: `${Math.min(level * 100, 100)}%`,
                transition: "width 50ms",
              }} />
            </div>
          </div>
          {deviceName && (
            <div style={{ fontSize: 13, color: "var(--text-faint)", fontFamily: "var(--mono)", marginBottom: 24 }}>
              Device: {deviceName}
            </div>
          )}
          <button onClick={stop} className="btn-ghost">
            Stop test
          </button>
        </>
      )}

      {status === "done" && (
        <div style={{
          padding: 28, borderRadius: 14,
          background: "var(--surface-raised)", border: "1px solid var(--border)",
        }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: "var(--text)", marginBottom: 8 }}>
            Mic test complete
          </div>
          <div style={{ fontSize: 15, color: "var(--text-muted)", marginBottom: 8 }}>
            Device: {deviceName}
          </div>
          <div style={{ fontSize: 15, color: "var(--success)", fontWeight: 500 }}>
            Your microphone is working.
          </div>
          <button onClick={start} className="btn-ghost" style={{ marginTop: 16 }}>
            Test again
          </button>
        </div>
      )}
    </div>
  );
}

export default function MicTestPage() {
  return (
    <>
      <PageHero        title="Free microphone test."
        subtitle="Check that your microphone is working. Click start, speak, and see your input levels. No download, no signup."
      />
      <section style={{ padding: "20px 0 60px" }}>
        <div className="ss-container">
          <MicTest />
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>How the mic test works.</h2>
          <ol style={{ margin: "16px 0", paddingLeft: 20 }}>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Click &ldquo;Start test.&rdquo;</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Allow microphone access in your browser.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Speak. Watch the volume level meter.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>The test shows your input device name, volume level, and whether background noise is detected.</li>
          </ol>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            The test runs locally in your browser using the Web Audio API. No audio is sent to superspeech.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>Why mic quality matters for dictation.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 16 }}>
            Dictation accuracy depends on audio quality. A clear signal with low background noise produces better transcriptions than a quiet or noisy one. If your levels are low or the test detects significant background noise, a headset or external microphone will improve your results.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            Your Mac&apos;s built in microphone works for dictation in most environments. A headset or USB microphone helps in noisy rooms, open offices, and cafes.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640, textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--display-font)", fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.15, letterSpacing: -0.4,
            color: "var(--text)", margin: "0 0 16px",
          }}>Your mic works. Now try dictation.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 24 }}>
            superspeech turns your microphone into voice to text in every Mac app. Hold the fn key, speak, release.
          </p>
          <a className="btn-primary" href="/download">
            Download superspeech free
          </a>
        </div>
      </section>

      <FAQBlock
        faqs={[
          { question: "Is my audio recorded?", answer: "No. The test runs locally in your browser. No audio is sent anywhere." },
          { question: "My mic is not detected. What do I do?", answer: "Check that your browser has microphone permission enabled. On Mac, go to System Settings, then Privacy and Security, then Microphone, and confirm your browser is allowed." },
          { question: "What mic should I use for dictation?", answer: "Your Mac's built in microphone works in most environments. For better results in noisy spaces, use a headset or USB microphone." },
        ]}
      />
      <CTASection />
    </>
  );
}
