import { birthday as book } from "./birthday";
import "./Pages.css";

export function Binding() {
  return (
    <div className="binding">
      <div>
        A Birthday
        <br />
        Book
      </div>
      <em>for {book.name}</em>
      <small>{book.date}</small>
    </div>
  );
}

function Laurel() {
  return (
    <svg
      className="laurel"
      viewBox="0 0 200 46"
      aria-hidden="true"
      fill="currentColor"
    >
      {[false, true].map((flip) => (
        <g
          key={String(flip)}
          transform={flip ? "translate(200 0) scale(-1 1)" : ""}
        >
          <path d="M84 28Q52 17 14 31" fill="none" stroke="currentColor" />
          <path d="M66 24Q53 23 49 8Q63 11 66 24M64 24Q56 38 42 35Q51 24 64 24M46 24Q30 24 26 14Q41 14 46 24M42 25Q34 37 22 36Q28 27 42 25M23 28Q8 24 2 34Q16 35 23 28" />
          <circle cx="76" cy="17" r="3" />
          <circle cx="72" cy="34" r="2.5" />
        </g>
      ))}
      <path d="M100 2Q102 21 114 24Q102 25 100 44Q98 25 86 24Q98 21 100 2" />
    </svg>
  );
}

function Portrait({ index }: { index: number }) {
  const photo = book.photos[index];
  if (!photo) return <Laurel />;
  return (
    <figure>
      <div className="mount">
        <img
          src={import.meta.env.BASE_URL + "photos/" + photo.file}
          alt={book.name + " — " + photo.alt}
        />
        <i />
        <i />
        <i />
        <i />
      </div>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

const passages = [...book.notes, ...book.letter];
export function Page({ number }: { number: number }) {
  const index = Math.floor((number - 1) / 2);
  const note = index < book.notes.length;
  return (
    <div className={"paper " + (number % 2 ? "left" : "right")}>
      {number % 2 ? (
        <Portrait index={index} />
      ) : (
        <div className={"passage " + (index === 0 ? "title" : "")}>
          <Laurel />
          {index === 0 ? (
            <>
              <small>{book.date}</small>
              <h2>
                Happy
                <br />
                <em>Birthday</em>
              </h2>
              <strong>{book.name}</strong>
            </>
          ) : (
            <small>{note ? "A birthday wish" : "A letter for you"}</small>
          )}
          {index === book.notes.length && <em>Dear {book.name},</em>}
          <p>{passages[index] ?? book.photos[index]?.caption}</p>
          {index === passages.length - 1 && <em>{book.signature}</em>}
          <span className="finish" aria-hidden="true">
            ❦
          </span>
        </div>
      )}
    </div>
  );
}
