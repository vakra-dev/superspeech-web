"use client";

import PageHero from "@/components/PageHero";
import FAQBlock from "@/components/FAQBlock";
import CTASection from "@/components/CTASection";
import { useState, useRef, useEffect } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */

function VoiceToTextTool() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setSupported(false);
      return;
    }
    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.onresult = (e: any) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }
      setTranscript(text);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
  }, []);

  const toggle = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript("");
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(transcript);
  };

  if (!supported) {
    return (
      <div style={{ padding: 32, textAlign: "center", color: "var(--text-muted)" }}>
        Your browser does not support the Web Speech API. Try Chrome or Edge.
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <button
          onClick={toggle}
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "none",
            background: isListening ? "#ef4444" : "var(--accent)",
            color: "#fff",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "transform 150ms, background 150ms",
            boxShadow: isListening
              ? "0 0 0 8px rgba(239,68,68,0.2)"
              : "0 8px 24px color-mix(in oklab, var(--accent) 30%, transparent)",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
            <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
            <path d="M12 19v3" />
          </svg>
        </button>
        <div style={{ marginTop: 12, fontSize: 14, color: "var(--text-muted)" }}>
          {isListening ? "Listening... click to stop" : "Click to start"}
        </div>
      </div>

      <div
        style={{
          minHeight: 200,
          padding: 24,
          borderRadius: 14,
          border: "1px solid var(--border)",
          background: "var(--surface-raised)",
          fontSize: 16,
          lineHeight: 1.6,
          color: transcript ? "var(--text)" : "var(--text-faint)",
          marginBottom: 16,
        }}
      >
        {transcript || "Your transcript will appear here..."}
      </div>

      {transcript && (
        <button onClick={copy} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
          Copy transcript
        </button>
      )}
    </div>
  );
}

export default function VoiceToTextPage() {
  return (
    <>
      <PageHero        title="Free voice to text tool."
        subtitle="Turn speech into text in your browser. Click the microphone, speak, and your words appear as text you can copy. No download. No signup. No cost."
      />
      <section style={{ padding: "20px 0 60px" }}>
        <div className="ss-container">
          <VoiceToTextTool />
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <div className="ss-container" style={{ maxWidth: 640 }}>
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
            How to use the voice to text tool.
          </h2>
          <ol style={{ margin: "16px 0", paddingLeft: 20 }}>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Click the microphone button above.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Allow microphone access in your browser.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Speak naturally.</li>
            <li style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)", marginBottom: 8 }}>Copy the transcript.</li>
          </ol>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-muted)" }}>
            The tool uses your browser&apos;s built in Web Speech API. Your audio is processed by your browser, not by superspeech servers.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "40px 0",
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="ss-container" style={{ maxWidth: 640, textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--display-font)",
             
              fontWeight: 400,
              fontSize: "clamp(24px, 3vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: -0.4,
              color: "var(--text)",
              margin: "0 0 12px",
            }}
          >
            Want voice to text in every Mac app, not just your browser?
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 24 }}>
            This tool works for a quick transcript in your browser. superspeech works everywhere on your Mac. Hold the fn key in Slack, Gmail, VS Code, Notion, Terminal, or any other app, speak, and the text appears at your cursor.
          </p>
          <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 24 }}>
            superspeech also adds three speed modes (Flash at 174ms, Smart at 366ms, Precise at 778ms), voice templates for repeated text, a persistent voice notepad, and searchable transcription history.
          </p>
          <a className="btn-primary" href="/download">
            Download superspeech free
          </a>
          <p style={{ fontSize: 13, color: "var(--text-faint)", marginTop: 12 }}>
            Free with 100 transcriptions per day. macOS 13 or later.
          </p>
        </div>
      </section>

      <FAQBlock
        faqs={[
          { question: "Is this tool free?", answer: "Yes. No cost, no signup, no limits." },
          { question: "Does it store my audio?", answer: "No. Audio is processed by your browser's Web Speech API and is not sent to superspeech." },
          {
            question: "What is the difference between this tool and superspeech?",
            answer:
              "This tool runs in your browser and produces text you copy manually. superspeech runs on your Mac and types directly into any app at your cursor, with three speed modes, voice templates, voice notes, and transcription history.",
          },
        ]}
      />
      <CTASection />
    </>
  );
}
