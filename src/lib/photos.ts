// PLACEHOLDER PHOTOS: free Unsplash images (Unsplash Licence, no attribution required) that stand
// in for real project screenshots and team photography. Replace them before launch.
// Panels print them as duotones, so the originals' colours never show.
//
// To swap in a real photo, drop the original into src/assets/photos/ (JPEG or PNG, at least
// 1600px wide), point the import below at it and update the alt text. Astro resizes it and
// serves AVIF and WebP with a JPEG fallback at build time, so there is no need to pre-compress.
import type { ImageMetadata } from "astro";
import components from "@/assets/photos/components.jpg";
import crossing from "@/assets/photos/crossing.jpg";
import desk from "@/assets/photos/desk.jpg";
import flatLay from "@/assets/photos/flat-lay.jpg";
import laptop from "@/assets/photos/laptop.jpg";
import meeting from "@/assets/photos/meeting.jpg";
import mountains from "@/assets/photos/mountains.jpg";
import notebook from "@/assets/photos/notebook.jpg";

export type Photo = {
  src: ImageMetadata;
  /** Describes the photo for places that show it as content. Panels print it as decoration. */
  alt: string;
};

export const photos = {
  // Vadim Sherbakov, unsplash.com/photos/osSryggkso4
  components: { src: components, alt: "The parts of a dismantled camera laid out in rows" },
  // Alejandro Escamilla, unsplash.com/photos/LNRyGwIJr5c
  laptop: { src: laptop, alt: "A person typing on a laptop at a wooden table outdoors" },
  // Alejandro Escamilla, unsplash.com/photos/du_OrQAA4r0
  crossing: { src: crossing, alt: "A man in a suit crossing an empty road" },
  // Alejandro Escamilla, unsplash.com/photos/BbQLHCpVUqA
  meeting: { src: meeting, alt: "Two people talking over notes, a tablet and coffee" },
  // Vadim Sherbakov, unsplash.com/photos/tCICLJ5ktBE
  flatLay: { src: flatLay, alt: "A wallet, glasses, a watch and headphones laid out on grey" },
  // Alejandro Escamilla, unsplash.com/photos/yC-Yzbqy7PY
  desk: { src: desk, alt: "A laptop, phone, notebook and coffee cup on a wooden desk" },
  // Go Wild, unsplash.com/photos/V0yAek6BgGk
  mountains: { src: mountains, alt: "Snow-covered mountains under a blue sky" },
  // Alejandro Escamilla, unsplash.com/photos/y83Je1OC6Wc
  notebook: { src: notebook, alt: "A hand writing in a notebook beside a laptop" },
} satisfies Record<string, Photo>;
