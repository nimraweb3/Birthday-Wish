import { BookOpen, Pause, Play } from "lucide-react";
import { useState } from "react";
import Fireworks from "./Fireworks";
import { birthday } from "./birthday";
import "./Greeting.css";

export default function Greeting({ open }: { open: () => void }) {
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  return (
    <main className="greeting">
      <Fireworks paused={paused} />
      <button
        className="pause"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play fireworks" : "Pause fireworks"}
      >
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
      <div className="invitation">
        <svg
          aria-hidden="true"
          className="crest"
          viewBox="0 0 180 58"
          fill="currentColor"
        >
          <path d="M90 0Q92 25 107 28Q92 30 90 57Q88 30 73 28Q88 25 90 0M61 18Q63 27 71 28Q63 29 61 38Q59 29 51 28Q59 27 61 18M119 18Q121 27 129 28Q121 29 119 38Q117 29 109 28Q117 27 119 18M0 28L46 27L48 28L46 29ZM180 28L134 27L132 28L134 29Z" />
        </svg>
        <h1>
          Happy Birthday<span>{birthday.name}</span>
        </h1>
        <div className="date">{birthday.date}</div>
        <button className="enter" onClick={open}>
          <BookOpen size={21} strokeWidth={1.55} />
          Open the book
        </button>
      </div>
    </main>
  );
}
