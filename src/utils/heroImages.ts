import { getImage } from "astro:assets";
import fotoHeroSquare from "../assets/images/fotohero-square.jpeg";

const desktopWidths = [640, 960, 1280];
const mobileWidths = [480, 640, 800, 960];

export async function getHeroDesktopImage() {
  return getImage({
    src: fotoHeroSquare,
    format: "webp",
    widths: desktopWidths,
    sizes: "100vw",
    quality: 75,
  });
}

export async function getHeroMobileImage() {
  return getImage({
    src: fotoHeroSquare,
    format: "webp",
    widths: mobileWidths,
    sizes: "100vw",
    quality: 72,
  });
}
