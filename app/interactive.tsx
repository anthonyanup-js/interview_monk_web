"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu as MenuIcon,
  ArrowUpRight,
  X,
  AudioLines,
  ShieldCheck,
  ListOrdered,
  Files,
  ScanLine,
  SlidersHorizontal,
  PanelsTopLeft,
  MessageSquare,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Keyboard,
} from "lucide-react";

const links = ["Features", "Shortcuts", "Setup", "FAQ"];

export function Menu({ repo }: { repo: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <>
      <nav id="links" aria-label="Main navigation" data-open={open}>
        {links.map((label) => (
          <a
            href={"#" + label.toLowerCase()}
            key={label}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="utilities">
        <a href={repo}>
          GitHub <ArrowUpRight size={16} />
        </a>
        <button
          className="toggle"
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <MenuIcon />}
        </button>
      </div>
    </>
  );
}

const features = [
  [
    ShieldCheck,
    "Screen-share protection",
    "chat",
    "On supported Windows systems, the app requests capture exclusion automatically. Check the status in chat and verify what others see in your sharing tool.",
  ],
  [
    AudioLines,
    "Live transcription",
    "queue",
    "Listen to your microphone or computer audio. Deepgram transcribes English speech and each finished transcript goes to your model automatically. Edit or dismiss unfinished drafts.",
  ],
  [
    ListOrdered,
    "Follow-up queue",
    "queue",
    "Spoken follow-ups wait while the answer streams. Move one up, remove it or press Esc to stop the current answer. Typing a new question interrupts while preserving context.",
  ],
  [
    Files,
    "Résumé and job context",
    "documents",
    "Review summaries from text, DOCX or searchable PDF files. Each answer uses those summaries, recent messages and a local recap as the conversation grows.",
  ],
  [
    MessageSquare,
    "Technical and HR modes",
    "interview",
    "Get coding examples and system design help or talk through career questions. Both modes welcome other topics. Copy code directly from a response.",
  ],
  [
    ScanLine,
    "Screenshot questions",
    "screenshot",
    "Press Ctrl + Shift + X to capture the topmost other window. Review, retake or remove the image before sending a question to a vision model.",
  ],
  [
    SlidersHorizontal,
    "Model switching",
    "models",
    "Search models from Gemini or OpenRouter. Switch within your provider mid-session without losing history or queued questions. Track time to first text and time after speech.",
  ],
  [
    PanelsTopLeft,
    "Compact controls",
    "shortcuts",
    "Keep chat on top, adjust opacity or press Ctrl + Shift + C to collapse it into a draggable circle. Stop listening from the circle or tray. Customize shortcuts for the session.",
  ],
] as const;

export function Tour() {
  const [current, choose] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const [, name, file] = features[current];
  const shot = (
    <img
      key={file}
      src={"/screens/" + file + ".png"}
      alt={"Interview Monk — " + name}
      loading="lazy"
    />
  );
  const preview = (
    <button
      key={current}
      className="shot"
      aria-label={"Enlarge " + name}
      onClick={() => zoom.current?.showModal()}
    >
      {shot}
      <span>
        <Maximize2 size={16} /> Enlarge screenshot
      </span>
    </button>
  );
  return (
    <section id="features" className="wrap section">
      <small>01 / Features</small>
      <h2>
        Inside <em>Interview Monk.</em>
      </h2>
      <div className="tour">
        <div className="feature-list">
          {features.map(([Icon, title, , description], i) => (
            <div key={title} className="feature">
              <button aria-expanded={current === i} onClick={() => choose(i)}>
                <Icon size={19} strokeWidth={1.65} />
                {title}
                {current === i ? (
                  <ArrowRight size={18} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </button>
              {current === i && <p>{description}</p>}
            </div>
          ))}
        </div>
        <div className="viewer">
          {preview}
          <div className="viewer-controls">
            <small aria-live="polite">
              Fig. 0{current + 1} — {name}
            </small>
            <button
              aria-label="Previous feature"
              onClick={() =>
                choose((current + features.length - 1) % features.length)
              }
            >
              <ChevronLeft size={17} />
            </button>
            <button
              aria-label="Next feature"
              onClick={() => choose((current + 1) % features.length)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
      <dialog
        ref={zoom}
        aria-label={name + " screenshot"}
        className="m-auto bg-neutral-950 text-white"
        onClick={() => zoom.current?.close()}
      >
        <button
          className="absolute right-2 top-2 rounded-full p-2 bg-black"
          aria-label="Close screenshot"
        >
          <X />
        </button>
        {shot}
      </dialog>
    </section>
  );
}

const shortcuts = [
  [
    "Capture a window",
    "X",
    "Preview the topmost other window and type a question. A vision model receives the image only after you press Send.",
  ],
  [
    "Collapse chat",
    "C",
    "Shrink the always-on-top window to a draggable circle. Click it or use the same shortcut to restore chat. You can stop listening from the circle or system tray.",
  ],
  [
    "Lower opacity",
    "↓",
    "Make the window more transparent. Opacity only changes how it looks. It doesn’t protect notes during a screen share.",
  ],
  [
    "Raise opacity",
    "↑",
    "Bring the chat back into focus. To reset opacity in one step, press Ctrl + Shift + 0.",
  ],
];
export function Shortcuts() {
  const [index, pick] = useState(0);
  return (
    <section id="shortcuts" className="wrap shortcut">
      <div>
        <small>
          <Keyboard />
          Windows shortcuts
        </small>
        <h2>
          Keyboard <em>controls.</em>
        </h2>
        <p className="mt-5">
          Select an action to see its shortcut. You can change key combinations
          for the current session in the app’s Shortcuts menu.
        </p>
        <div className="choices">
          {shortcuts.map(([label], i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => pick(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="keyboard" aria-live="polite">
        <div className="flex justify-center gap-3" key={index}>
          {["Ctrl", "Shift", shortcuts[index][1]].map((key) => (
            <kbd key={key}>{key}</kbd>
          ))}
        </div>
        <p>{shortcuts[index][2]}</p>
      </div>
    </section>
  );
}
