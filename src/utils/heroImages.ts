import { getImage } from "astro:assets";
import workshopHeroWide from "../assets/images/workshop-hero-wide.webp";
import workshopHeroMobile from "../assets/images/workshop-hero-mobile.webp";

const desktopWidths = [640, 960, 1280, 1600];
const mobileWidths = [480, 640, 800, workshopHeroMobile.width];

export async function getHeroDesktopImage() {
  return getImage({
    src: workshopHeroWide,
    format: "webp",
    widths: desktopWidths,
    sizes: "100vw",
    quality: 75,
  });
}

export async function getHeroMobileImage() {
  return getImage({
    src: workshopHeroMobile,
    format: "webp",
    widths: mobileWidths,
    sizes: "100vw",
    quality: 72,
  });
}
