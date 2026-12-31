import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Mail,
  PartyPopper,
  X,
} from "lucide-react";
import { birthday as book } from "./birthday";
import "./App.css";

const sections = ["Cover", "Gallery", "Notes"];
const photos = book.photos;
const src = (i: number) =>
  import.meta.env.BASE_URL + "photos/" + photos[i].file;
type Page = number | "letter";

function Doodles() {
  return (
    <div className="art" aria-hidden="true">
      <svg className="heart" viewBox="0 0 90 78">
        <path d="M45 68C-27 16 18-17 38 27C50-14 96 3 69 37Q58 51 40 71M42 63C-8 23 10 1 32 20M42 24C60-11 92 15 62 43" />
      </svg>
      <svg className="loop" viewBox="0 0 150 100">
        <path
          strokeDasharray="5 6"
          d="M6 6C-4 71 105 81 90 41C75 5 24 85 140 85"
        />
        <path d="m125 73 17 12-19 10" />
      </svg>
      <svg className="rays" viewBox="0 0 70 70">
        <path d="M6 37 16 6M22 44 48 18M32 59 63 51" />
      </svg>
      <svg className="star" viewBox="0 0 80 80">
        <path d="M30 4Q37 36 59 34Q35 39 34 70Q28 41 5 40Q30 36 30 4ZM61 4Q62 16 74 18Q63 19 62 31Q59 21 50 19Q60 17 61 4Z" />
      </svg>
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

function celebrate() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (let i = 0; i < (reduced ? 18 : 95); i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.style.background = ["#b42036", "#f2ac24", "#f093aa", "#659181"][i % 4];
    bit.style.left = Math.random() * 100 + "vw";
    document.body.append(bit);
    const x = Math.random() * 140 - 70;
    const frames = reduced
      ? [
          { top: "10vh", opacity: 1 },
          { top: "10vh", opacity: 0 },
        ]
      : [
          { transform: "translateY(-5vh)" },
          { transform: `translate(${x}px,110vh) rotate(${x * 16}deg)` },
        ];
    bit.animate(frames, {
      duration: reduced ? 1100 : 1500 + Math.random() * 1800,
      delay: Math.random() * 350,
    }).onfinish = () => bit.remove();
  }
}

function App() {
  const [active, setActive] = useState("Cover");
  const [page, setPage] = useState<Page>("letter");
  const dialog = useRef<HTMLDialogElement>(null);
  function open(value: Page) {
    setPage(value);
    dialog.current?.showModal();
  }
  function step(delta: number) {
    if (typeof page === "number")
      setPage((page + delta + photos.length) % photos.length);
  }
  useEffect(() => {
    document.title = "Happy Birthday, " + book.name + "!";
    function track() {
      const current = sections.filter(
        (id) =>
          document.getElementById(id)!.getBoundingClientRect().top <=
          innerHeight * 0.42,
      );
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? "Notes"
          : (current.at(-1) ?? "Cover"),
      );
    }
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  function print(i: number, cover = false) {
    return (
      <button
        key={i}
        className={cover ? "print portrait p" + i : "print"}
        onClick={() => open(i)}
        aria-label={"View photo: " + photos[i].caption}
      >
        <img
          src={src(i)}
          alt={book.name + " — " + photos[i].alt}
          loading={cover ? "eager" : "lazy"}
        />
        {!cover && <span>{photos[i].caption}</span>}
      </button>
    );
  }
  return (
    <>
      <header>
        <a className="brand" href="#Cover">
          <img width="42" height="42" src="./cake.svg" alt="" />
          Birthday Book
        </a>
        <nav>
          {sections.map((id) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
            >
              {id}
            </a>
          ))}
          <button onClick={() => open("letter")}>Letter</button>
        </nav>
        <button className="party" onClick={celebrate}>
          <PartyPopper size={18} />
          Celebrate
        </button>
      </header>
      <main>
        <section id="Cover">
          <div className="composition">
            <Doodles />
            {print(0, true)}
            {print(1, true)}
            <div className="greeting">
              <div className="date">{book.date}</div>
              <h1>
                Happy
                <br />
                <em>Birthday!</em>
              </h1>
              <div className="name">
                {book.name}
                <svg viewBox="0 0 300 18" aria-hidden="true">
                  <path d="M3 14Q122 -4 296 7Q171 3 69 16" />
                </svg>
              </div>
              <button className="open" onClick={() => open("letter")}>
                <Mail size={20} />
                Open your letter
              </button>
            </div>
          </div>
          <a className="scroll" href="#Gallery">
            Scroll to explore <ArrowDown size={17} />
          </a>
        </section>
        <section id="Gallery">
          <h2>
            Photo <em>album</em>
          </h2>
          <div className="album">{photos.map((_, i) => print(i))}</div>
        </section>
        <section id="Notes">
          <h2>
            Little <em>wishes</em>
          </h2>
          <div className="notes">
            {book.notes.map((note, i) => (
              <p key={i}>{note}</p>
            ))}
          </div>
          <button className="open" onClick={() => open("letter")}>
            <Mail size={20} />
            Open your letter
          </button>
        </section>
      </main>
      <footer>
        For {book.name}{" "}
        <a href="#Cover">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
      <dialog
        ref={dialog}
        aria-label={page === "letter" ? "Birthday letter" : "Photo viewer"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {page === "letter" ? (
          <article>
            <h2>Dear {book.name},</h2>
            {book.letter.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <strong>{book.signature}</strong>
          </article>
        ) : (
          <div className="viewer">
            <img src={src(page)} alt={book.name + " — " + photos[page].alt} />
            <div>
              <button aria-label="Previous photo" onClick={() => step(-1)}>
                <ArrowLeft />
              </button>
              <span aria-live="polite">{photos[page].caption}</span>
              <button aria-label="Next photo" onClick={() => step(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
export default App;
