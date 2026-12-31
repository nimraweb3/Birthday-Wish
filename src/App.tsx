import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { birthday } from "./birthday";
import Book from "./Book";
import Fireworks from "./Fireworks";
document.title = "Happy Birthday, " + birthday.name + "!";

export default function App() {
  const [edition, replay] = useState(0);
  const [burst, show] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1,
  );
  useEffect(() => {
    if (!burst) return;
    const timeout = setTimeout(() => show(0), 4600);
    return () => clearTimeout(timeout);
  }, [burst]);
  return (
    <>
      {burst > 0 && <Fireworks key={burst} paused={false} />}
      <Book
        key={edition}
        close={() => {
          replay(edition + 1);
          show(burst + 1);
        }}
      />
      <button
        className="celebrate"
        onClick={() => show(burst ? 0 : 1)}
        aria-label={burst ? "Stop fireworks" : "Play fireworks"}
        title={burst ? "Stop fireworks" : "Play fireworks"}
      >
        <Sparkles size={21} />
      </button>
    </>
  );
}
