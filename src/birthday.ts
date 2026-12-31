// Change the text here and replace the pictures in public/photos.
// Each portrait faces a wish or a paragraph of the letter.
export const birthday = {
  name: "Bilal Abbas Khan",
  date: "June 4, 1993",
  photos: [
    {
      file: "1.webp",
      caption: "Birthday boy",
      alt: "In a cream sweater against deep red",
    },
    {
      file: "2.webp",
      caption: "A quiet moment",
      alt: "In a white shirt by the window",
    },
    { file: "3.webp", caption: "That smile!", alt: "Smiling in a blue shirt" },
    {
      file: "4.webp",
      caption: "Golden hour",
      alt: "Wearing burgundy in warm light",
    },
    {
      file: "5.webp",
      caption: "Up close",
      alt: "Resting his cheek on his hand",
    },
    {
      file: "6.webp",
      caption: "All dressed up",
      alt: "In a dark suit and white shirt",
    },
  ],
  notes: [
    "I hope someone saves you the corner slice with all the frosting. You deserve it.",
    "May your camera roll fill up with blurry photos from nights you laughed too hard to hold the phone still.",
    "Here’s to more long drives, good news on ordinary Tuesdays, and plans that finally make it out of the group chat.",
  ],
  letter: [
    "If I could wrap up a day for you, it would start with a slow morning, a favourite song and absolutely nowhere you have to be.",
    "By evening there’d be a table full of people you love, everyone talking at once, telling the same old stories and still laughing at all the best bits.",
    "That’s what I wish for you this year. Plenty of days you’d happily live twice. Happy birthday!",
  ],
  signature: "With love, a friend",
};

export const count = Math.max(
  birthday.photos.length,
  birthday.notes.length + birthday.letter.length,
);
