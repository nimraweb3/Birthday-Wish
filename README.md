# Birthday Book

A birthday scrapbook for Bilal Abbas Khan, built with React, TypeScript and Vite. Open the cover portraits, browse six photos, read the notes or open the letter. Celebrate adds confetti on demand.

![Birthday Book desktop preview](docs/cover.jpg)

[View the phone layout](docs/mobile.jpg)

## Make a book for a friend

1. Open [src/birthday.ts](src/birthday.ts). Replace `name`, `date` and `signature`. The date is plain text, so you can leave out the year.
2. Replace the pictures in [public/photos](public/photos). Keep the filenames or update each `file` entry. WebP, JPEG and PNG work. Use at least two photos. The first two appear on the cover, and the array order sets the album order.
3. Update each `caption` and `alt`. The site adds the name before the image description. Portraits near 4:5 work best. The viewer shows the full image.
4. Edit `notes` and `letter`. Each quoted string becomes one paper note or one paragraph. Keep the commas between entries.
5. Preview the page, then rebuild and share the hosted link. All text and photos in a public build are public, including the letter. Remove unused photos before publishing.

Change the paper, ink and accent colors in [src/index.css](src/index.css). Layout and decorative details live in [src/App.css](src/App.css).

## Run locally

Use Node.js 24 and npm. From the project folder run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To check and preview the production build run

```sh
npm run lint
npm run build
npm run preview
```

Publish the contents of `dist/` on a static host. Relative asset paths support project subdirectories. No API keys or database are required.

## Interaction checks

- Use Tab and Enter to open photos or the letter. In the viewer, use the arrow keys to change photos and Escape to close.
- Enable reduced motion to replace falling confetti with a short fade and disable smooth scrolling.
- Check phone and desktop crops when changing the cover.

## Credits

The [birthday date](https://en.wikipedia.org/wiki/Bilal_Abbas_Khan) and portraits are for the example recipient. Photo sources in album order are [1](https://www.24newshd.tv/digital_images/extra-large/2023-01-06/bilal-abbas-khan-talks-about-love-soulmate-marriage-1673028618-6226.jpg), [2](https://i0.wp.com/kamranhashimblog.wordpress.com/wp-content/uploads/2021/01/picture-of-bilal-abbas-02.jpeg?fit=800%2C1200&ssl=1&w=640), [3](https://i.pinimg.com/originals/bc/37/b8/bc37b8bb0c0036ce5acf3d5eac15c0be.jpg), [4](https://pbs.twimg.com/media/FK1wJuQWYAUngOR.jpg), [5](https://i.pinimg.com/originals/e2/ac/22/e2ac224b49fd77ee20ebceff32d1f7e7.jpg), [6](https://i.pinimg.com/originals/c1/8c/db/c18cdb07af607fb07b61c1db84a761f0.jpg). Photo rights remain with their respective owners. Reuse permissions have not been verified. Replace them with photos you own or have permission to share.

DM Serif Display, DM Sans and Caveat are self-hosted via Fontsource under the SIL Open Font License. Icons are from Lucide. The cake and cover doodles are custom SVGs.
