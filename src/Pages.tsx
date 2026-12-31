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
      <em>for</em>
      <strong>{book.name}</strong>
      <small>{book.date}</small>
    </div>
  );
}

function Portrait({ index }: { index: number }) {
  const photo = book.photos[index];
  if (!photo) return <div className="ornament">❦</div>;
  return (
    <figure>
      <img
        src={import.meta.env.BASE_URL + "photos/" + photo.file}
        alt={book.name + " — " + photo.alt}
      />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

const passages = [...book.notes, ...book.letter];
export const count = Math.max(book.photos.length, passages.length);
export function Page({ number }: { number: number }) {
  const index = Math.floor((number - 1) / 2);
  const note = index < book.notes.length;
  const last = index === passages.length - 1;
  return (
    <div className={"paper " + (number % 2 ? "left" : "right")}>
      {number % 2 ? (
        <Portrait index={index} />
      ) : (
        <div className="passage">
          <span className="ornament">❦</span>
          {passages[index] && (
            <small>{note ? "A birthday wish" : "A letter for you"}</small>
          )}
          {index === book.notes.length && <em>Dear {book.name},</em>}
          <p>{passages[index] ?? book.photos[index]?.caption}</p>
          {last && <em>{book.signature}</em>}
          <span className="flourish">— ✧ —</span>
        </div>
      )}
      <span className="folio">{number}</span>
    </div>
  );
}
