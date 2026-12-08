/**
 * Background slides for the home hero. Purely decorative: the headline and
 * calls to action stay fixed while the backdrop rotates.
 *
 * Every slide shows a model NF Car Importer sells, using manufacturer media only:
 * - Video: BYD Brazil's official Dolphin Mini clip (the BYD Seagull, sold under
 *   that name in Brazil), byd.com/br/car/dolphin-mini. The poster is its first frame.
 * - Leopard 5: fangchengbao.com (BYD's Fangchengbao/Leopard brand).
 * - Sea Lion 06: bydauto.com.cn.
 * - Yuan Up: BYD Denmark press kit on Mynewsdesk (sold there as the Atto 2).
 */
export interface HeroSlide {
  /** Short description of the slide (also its alt text). */
  label: string;
  image: string;
  /** Optional looping video; `image` is its poster and reduced-motion fallback. */
  video?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    label: "BYD Seagull parked on a city street",
    image: "/images/hero-home-video.jpg",
    video: "/videos/hero-seagull.mp4",
  },
  { label: "BYD Leopard driving through the desert", image: "/images/slide-leopard-desert.jpg" },
  { label: "BYD Sea Lion 06 on a city street", image: "/images/gallery/09.jpg" },
  { label: "BYD Yuan Up driving through a tunnel", image: "/images/hero-services-yuan-up.jpg" },
];

/** Time each slide stays on screen, in milliseconds. */
export const HERO_SLIDE_DURATION = 7000;
