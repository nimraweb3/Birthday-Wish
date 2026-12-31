# A Birthday Book

A leather album opens automatically on a candlelit desk. The first two pages pair a portrait of Bilal Abbas Khan with a birthday dedication. Both pages stay visible on phones, tablets and desktops.

![Birthday dedication](docs/intro.jpg)

[View the phone layout](docs/mobile.jpg) · [See the opening fireworks](docs/cover.jpg)

![A photo opposite a birthday wish](docs/spread.jpg)

## Reading the book

- Click the right page to advance or the left page to go back. Swipe horizontally, press the keyboard arrow keys or use the buttons below the book.
- On small screens choose **Read in large print** for a magnified version of the message. Close it with the X or Escape.
- The sparkle control starts and stops the fireworks. The last spread has a replay button. Reduced motion opens directly to the first spread without automatic fireworks or animation.

## Make it yours

1. Edit [src/birthday.ts](src/birthday.ts). Change the name, date and signature. The date is plain text.
2. Replace the files in [public/photos](public/photos) with your own portraits. Keep the filenames or update each file entry. WebP, JPEG and PNG work. A 4:5 portrait fits the frame best.
3. Write the captions and image descriptions. Each note gets one spread, followed by one spread per letter paragraph. Put the photos in matching order. Three notes and three paragraphs pair with six photos. Keep the first note to one short sentence and check the fit of longer passages.
4. Preview the cover and every page on a phone and a desktop. Short paragraphs work best. Remove unused photos before sharing. The entire book is public on a public host.

## Run locally

Use Node.js 24 and npm. Run these commands in the project directory and open the address Vite prints.

```sh
npm ci
npm run dev
```

Check and preview the production build with

```sh
npm run lint
npm run build
npm run preview
```

Publish the contents of `dist/` on a static host. Relative asset paths support project subdirectories. No API keys or database are required.

## Design and credits

The velvet desk, parchment spread and leather cover were generated for this project. The [University of Miami binding collection](https://exhibits.library.miami.edu/bound/binders_binder_general.html) inspired the gilt decoration. The project uses Canvas for fireworks, CSS 3D transforms for page turns and React for the reader.

Fraunces and Lora are self-hosted via Fontsource under the SIL Open Font License. Icons are from Lucide.


The [birthday date](https://en.wikipedia.org/wiki/Bilal_Abbas_Khan) and portraits are for the example recipient. Photo sources in album order are [1](https://www.24newshd.tv/digital_images/extra-large/2023-01-06/bilal-abbas-khan-talks-about-love-soulmate-marriage-1673028618-6226.jpg), [2](https://i0.wp.com/kamranhashimblog.wordpress.com/wp-content/uploads/2021/01/picture-of-bilal-abbas-02.jpeg?fit=800%2C1200&ssl=1&w=640), [3](https://i.pinimg.com/originals/bc/37/b8/bc37b8bb0c0036ce5acf3d5eac15c0be.jpg), [4](https://pbs.twimg.com/media/FK1wJuQWYAUngOR.jpg), [5](https://i.pinimg.com/originals/e2/ac/22/e2ac224b49fd77ee20ebceff32d1f7e7.jpg), [6](https://i.pinimg.com/originals/c1/8c/db/c18cdb07af607fb07b61c1db84a761f0.jpg). Photo rights remain with their respective owners. Reuse permissions have not been verified. Replace them with photos you own or have permission to share.
