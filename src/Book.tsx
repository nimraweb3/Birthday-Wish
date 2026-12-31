import { useEffect, useState, useRef } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, X } from "lucide-react";
import { Binding, Page, count } from "./Pages";
import "./Book.css";

const narrow = matchMedia("(max-aspect-ratio: 10/11), (max-width: 700px)");

export default function Book({ close }: { close: () => void }) {
  const [single, setSingle] = useState(narrow.matches);
  const [page, setPage] = useState(0);
  const start = useRef(0);
  const spread = Math.ceil(page / 2);
  const position = single ? page : spread;
  const total = single ? count * 2 : count;
  const turn = (by: number) =>
    setPage(Math.min(total, Math.max(0, position + by)) * (single ? 1 : 2));
  useEffect(() => {
    function adapt() {
      setSingle(narrow.matches);
    }
    narrow.addEventListener("change", adapt);
    const timer = setTimeout(() => setPage((current) => current || 1), 2400);
    return () => {
      clearTimeout(timer);
      narrow.removeEventListener("change", adapt);
    };
  }, []);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  return (
    <main className="reader">
      <button
        className="exit"
        onClick={close}
        aria-label="Return to fireworks"
        autoFocus
      >
        <X />
      </button>
      <div
        className={
          "volume " + (single ? "single " : "") + (page ? "opened" : "closed")
        }
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
        }}
      >
        {Array.from({ length: total + 1 }, (_, i) => {
          const turned = i < position;
          const front = single ? i : 2 * i;
          const back = front + 1;
          return (
            <div
              key={i}
              className={"leaf " + (turned ? "turned" : "")}
              style={{ zIndex: turned ? i + 1 : total - i + 1 }}
            >
              <div
                className="face"
                aria-hidden={position !== i}
                onClick={() => turn(1)}
              >
                {i === 0 ? <Binding /> : <Page number={front} />}
              </div>
              {!single && i < total && (
                <div
                  className="face reverse"
                  aria-hidden={position !== i + 1}
                  onClick={() => turn(-1)}
                >
                  <Page number={back} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <nav aria-label="Book pages">
        <button
          onClick={() => turn(-1)}
          disabled={!page}
          aria-label="Previous page"
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {page
            ? (single ? "Page " : "Spread ") + position + " / " + total
            : "Open cover"}
        </span>
        {position === total ? (
          <button onClick={() => setPage(0)} aria-label="Return to cover">
            <RotateCcw />
          </button>
        ) : (
          <button onClick={() => turn(1)} aria-label="Next page">
            <ArrowRight />
          </button>
        )}
      </nav>
    </main>
  );
}
