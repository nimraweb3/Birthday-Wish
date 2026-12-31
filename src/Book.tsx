import { useEffect, useState, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  BookOpenText,
  X,
} from "lucide-react";
import { Binding, Page } from "./Pages";
import { birthday, count } from "./birthday";
import "./Book.css";

export default function Book({ close }: { close: () => void }) {
  const [position, setPosition] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0,
  );
  const start = useRef(0);
  const opening = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const turn = (by: number) => {
    clearTimeout(opening.current);
    setPosition((p) => Math.min(count, Math.max(1, p + by)));
  };
  useEffect(() => {
    opening.current = window.setTimeout(() => setPosition((p) => p || 1), 480);
    function keys(e: KeyboardEvent) {
      if (dialog.current?.open) return;
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
    }
    window.addEventListener("keydown", keys);
    return () => {
      clearTimeout(opening.current);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  return (
    <main className="reader">
      <h1 className="sr-only">Happy Birthday {birthday.name}</h1>
      <div
        className={"volume " + (position ? "opened" : "closed")}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
        }}
      >
        {Array.from({ length: count + 1 }, (_, i) => {
          const turned = i < position;
          return (
            <div
              key={i}
              className={"leaf " + (turned ? "turned" : "")}
              style={{ zIndex: turned ? i + 1 : count - i + 1 }}
            >
              <div
                className="face"
                aria-hidden={position !== i}
                onClick={() => turn(1)}
              >
                {i === 0 ? <Binding /> : <Page number={i * 2} />}
              </div>
              {i < count && (
                <div
                  className="face reverse"
                  aria-hidden={position !== i + 1}
                  onClick={() => turn(-1)}
                >
                  <Page number={i * 2 + 1} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <nav aria-label="Book pages">
        <button
          onClick={() => turn(-1)}
          disabled={position <= 1}
          aria-label="Previous spread"
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {String(position || 1).padStart(2, "0")} <i />{" "}
          {String(count).padStart(2, "0")}
        </span>
        {position === count ? (
          <button onClick={close} aria-label="Replay birthday">
            <RotateCcw />
          </button>
        ) : (
          <button onClick={() => turn(1)} aria-label="Next spread">
            <ArrowRight />
          </button>
        )}
      </nav>
      {position > 0 && (
        <button className="read" onClick={() => dialog.current?.showModal()}>
          <BookOpenText size={18} />
          Read in large print
        </button>
      )}
      <dialog ref={dialog} aria-label="Large print">
        <button aria-label="Close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {position > 0 && <Page number={position * 2} />}
      </dialog>
    </main>
  );
}
