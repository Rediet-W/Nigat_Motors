import type { Locale } from "@/i18n/config";
import type { GalleryImage } from "@/types";

/**
 * Official manufacturer press and media photos of the models NF Car Importer
 * sells (BYD Denmark press kit, BYD China, Fangchengbao and Toyota UK media).
 * Replace or extend with NF Car Importer's own showroom and handover photos.
 */
const IMAGES: { src: string; alt: Record<Locale, string> }[] = [
  { src: "/images/gallery/01.jpg", alt: { en: "BYD Seagull by the sea", am: "ባሕር ዳር ያለ BYD Seagull" } },
  { src: "/images/gallery/02.jpg", alt: { en: "BYD Yuan Up on a city road", am: "በከተማ መንገድ ላይ ያለ BYD Yuan Up" } },
  { src: "/images/gallery/03.jpg", alt: { en: "BYD Sea Lion 06 outside a house", am: "ከቤት ፊት ለፊት ያለ BYD Sea Lion 06" } },
  { src: "/images/gallery/04.jpg", alt: { en: "BYD Leopard in a meadow at dusk", am: "ምሽት ላይ በሜዳ ውስጥ ያለ BYD Leopard" } },
  { src: "/images/gallery/05.jpg", alt: { en: "Toyota Corolla Cross Hybrid, side view", am: "Toyota Corolla Cross Hybrid፣ የጎን ገጽታ" } },
  { src: "/images/gallery/06.jpg", alt: { en: "BYD Seagull at the beach", am: "በባሕር ዳርቻ ያለ BYD Seagull" } },
  { src: "/images/gallery/07.jpg", alt: { en: "BYD Yuan Up on a city street", am: "በከተማ ጎዳና ላይ ያለ BYD Yuan Up" } },
  { src: "/images/gallery/08.jpg", alt: { en: "BYD Leopard on an off-road trail", am: "ከመንገድ ውጭ በጠጠር መንገድ ላይ ያለ BYD Leopard" } },
  { src: "/images/gallery/09.jpg", alt: { en: "BYD Sea Lion 06 on a city street", am: "በከተማ ጎዳና ላይ ያለ BYD Sea Lion 06" } },
  { src: "/images/gallery/10.jpg", alt: { en: "BYD Seagull at the beach, rear view", am: "በባሕር ዳርቻ ያለ BYD Seagull፣ የኋላ ገጽታ" } },
  { src: "/images/gallery/11.jpg", alt: { en: "Toyota Corolla Cross Hybrid, front view", am: "Toyota Corolla Cross Hybrid፣ የፊት ገጽታ" } },
  { src: "/images/gallery/12.jpg", alt: { en: "BYD Leopard climbing a sand dune", am: "የአሸዋ ኮረብታ እየወጣ ያለ BYD Leopard" } },
];

export function getGalleryImages(locale: Locale): GalleryImage[] {
  return IMAGES.map(({ src, alt }) => ({ src, alt: alt[locale] }));
}
