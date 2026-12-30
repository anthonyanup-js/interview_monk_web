import {
  ArrowUpRight,
  BookOpen,
  Plus,
  ArrowDown,
  KeyRound,
  FileCheck2,
  MonitorDown,
} from "lucide-react";
import { VoiceRing } from "./voice-ring";
import { Tour, Menu, Shortcuts } from "./interactive";

const repo = "https://github.com/anthonyanup-js/interview_monk";
const release = repo + "/releases/tag/v1.0.0";
const exe = repo + "/releases/download/v1.0.0/Interview-Monk-Windows-x64.exe";
const faq = [
  [
    "Does the app send every question automatically?",
    "While listening, it sends every finalized transcript, including greetings and statements. It can wait briefly for more words if a phrase sounds incomplete. You can edit or dismiss an unfinished draft. Click the audio icon again to stop listening.",
  ],
  [
    "How do I capture the interviewer’s voice?",
    "Select Speaker for the default Windows audio output or Microphone for your voice. Click the matching icon to start. Stop listening before you switch sources. Speaker mode also captures other apps, so silence unrelated audio first.",
  ],
  [
    "Does Interview Monk appear in screen shares?",
    "On Windows 10 version 2004 and later, Interview Monk automatically asks Windows to exclude its window from capture. “Exclusion requested” means Windows accepted the request. Some recording tools can still show the window. Check the shared view on a second device before your call.",
  ],
  [
    "Can I use it during a live interview?",
    "Use it where AI assistance is allowed. Ask permission before transcribing another person or sending interview material to an AI provider.",
  ],
  [
    "What do I need to run it?",
    "Use an Intel or AMD x64 PC with Windows 10 or 11 and an internet connection. Windows on ARM, 32-bit Windows and S mode are unsupported. The executable includes the WebView2 installer. Version 1.0.0 is unsigned, so Windows may display a publisher warning. You can verify the file using the checksum in the release notes.",
  ],
  [
    "Do I need a paid subscription?",
    "You can download the app for free. Bring a Gemini or OpenRouter API key for answers and a Deepgram key for voice transcription. These services may charge based on usage. You can skip Deepgram for typing and screenshots.",
  ],
  [
    "What happens to my data?",
    "While listening, audio goes to Deepgram. Every finalized transcript, including statements, goes to your answer provider along with session context. Speaker mode can pick up other apps. End session clears local chat and documents. Providers have their own retention policies. Saved keys can be edited or removed from your profile.",
  ],
];

function Brand() {
  return (
    <a href="#top" className="brand">
      <img width="40" height="38" src="/icon.svg" alt="" />
      Interview Monk
    </a>
  );
}

function DownloadButton() {
  return (
    <a className="btn primary" href={exe}>
      <svg viewBox="0 0 20 20" width="17" fill="currentColor" aria-hidden>
        <path d="M0 2.8 8.2 1.6V9.3H0ZM9.5 1.4 20 0V9.3H9.5ZM0 10.6H8.2V18.4L0 17.2ZM9.5 10.6H20V20L9.5 18.6Z" />
      </svg>
      Download for Windows
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="wrap mast">
        <Brand />
        <Menu repo={repo} />
      </header>
      <section id="home" className="wrap">
        <div className="hero-copy">
          <small className="eyebrow">
            <span className="signal" aria-hidden>
              {[8, 16, 24, 12, 20, 14, 6].map((h, i) => (
                <i
                  key={i}
                  style={{ height: h, animationDelay: -i * 0.29 + "s" }}
                />
              ))}
            </span>
            Real-time AI interview assistant
          </small>
          <h1>
            Interview
            <br />
            <em>Monk</em>
            <span>.</span>
          </h1>
          <p className="lead">
            Follow live transcripts and get answers shaped by your résumé, the
            role, and the conversation so far.
          </p>
          <div className="actions">
            <DownloadButton />
            <a className="explore" href="#features">
              Features <ArrowDown size={16} />
            </a>
          </div>
          <a className="release" href={release}>
            Windows 10 &amp; 11 (x64) <span>·</span> v1.0.0{" "}
            <ArrowUpRight size={13} />
          </a>
        </div>
        <VoiceRing />
      </section>
      <div className="wrap providers">
        <small>Works with</small>
        <a
          href="https://aistudio.google.com/apikey"
          aria-label="Gemini API keys"
        >
          <svg viewBox="0 0 32 32" aria-hidden>
            <path d="M16 0Q18 14 32 16Q18 18 16 32Q14 18 0 16Q14 14 16 0" />
          </svg>
          Gemini
        </a>
        <a href="https://openrouter.ai/keys" aria-label="OpenRouter API keys">
          <svg viewBox="0 0 34 32" aria-hidden>
            <path d="M1 14H7C14 14 15 4 23 4V0L34 6 23 12V8C17 8 16 16 9 17L9 18H1ZM15 22L18 19Q21 24 24 24V20L34 26 24 32V28Q19 28 15 22ZM9 14Q14 14 18 20L15 23Q12 18 8 18Z" />
          </svg>
          OpenRouter
        </a>
        <a href="https://console.deepgram.com/" aria-label="Deepgram API keys">
          <svg viewBox="0 0 32 32" aria-hidden>
            <path
              fillRule="evenodd"
              d="M3 2h12a14 14 0 1 1 0 28H3l7-7h5a7 7 0 1 0 0-14H10v7l-7 7z"
            />
          </svg>
          deepgram
        </a>
        <a className="guide" href={repo + "#user-guide"}>
          <BookOpen size={17} /> User guide <ArrowUpRight size={14} />
        </a>
      </div>
      <Tour />
      <Shortcuts />
      <section className="wrap section" id="setup">
        <div>
          <small>02 / Setup</small>
          <h2>
            Your first <em>session.</em>
          </h2>
        </div>
        <div className="steps">
          {[
            {
              icon: MonitorDown,
              name: "Open the app",
              detail:
                "Download the single Windows file and double-click it. Choose a username to keep your saved keys on this PC. The first launch may take a little longer while WebView2 installs.",
              link: "Windows release",
              url: release,
            },
            {
              icon: KeyRound,
              name: "Connect your provider",
              detail:
                "Choose Gemini or OpenRouter and paste your API key. For live audio, add a Deepgram key. You can skip it for manual chat. Providers may charge for usage.",
              link: "Get API keys",
              url: "#keys",
            },
            {
              icon: FileCheck2,
              name: "Bring your experience",
              detail:
                "Choose Technical or HR. Paste your résumé and job description or upload a TXT, DOCX or searchable PDF. Review both summaries and select Start session.",
              link: "View setup guide",
              url: repo + "#start-your-first-session",
            },
          ].map(({ icon: Icon, name, detail, link, url }, i) => (
            <article key={name}>
              <div className="step-no">
                <Icon size={17} strokeWidth={1.3} />
                <small>Step 0{i + 1}</small>
              </div>
              <h3>{name}</h3>
              <p>{detail}</p>
              <a href={url}>
                {link} <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <div id="keys" className="keys">
          <span>API keys</span>
          <a href="https://aistudio.google.com/apikey">
            Gemini <ArrowUpRight />
          </a>
          <a href="https://openrouter.ai/keys">
            OpenRouter <ArrowUpRight />
          </a>
          <a href="https://console.deepgram.com/">
            Deepgram <ArrowUpRight />
          </a>
        </div>
      </section>
      <section id="faq" className="wrap section">
        <div>
          <small>03 / FAQ</small>
          <h2>
            Common <em>questions.</em>
          </h2>
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p className="pb-6 pr-5">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="wrap closing">
        <h2>
          Ready for your next <em>interview?</em>
        </h2>
        <DownloadButton />
        <a className="release" href={release}>
          Windows x64 · v1.0.0 · Release notes <ArrowUpRight size={14} />
        </a>
      </section>
      <footer className="wrap py-9 flex flex-wrap gap-6 items-center justify-between">
        <Brand />
        <a className="flex gap-2 items-center text-sm" href={repo}>
          View on GitHub <ArrowUpRight size={16} />
        </a>
      </footer>
    </main>
  );
}
