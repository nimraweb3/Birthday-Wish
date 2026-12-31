import { useState } from "react";
import { birthday } from "./birthday";
import Greeting from "./Greeting";
import Book from "./Book";

document.title = "Happy Birthday, " + birthday.name + "!";

export default function App() {
  const [reading, setReading] = useState(false);
  return reading ? (
    <Book close={() => setReading(false)} />
  ) : (
    <Greeting open={() => setReading(true)} />
  );
}
