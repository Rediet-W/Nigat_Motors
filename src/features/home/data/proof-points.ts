import type { Locale } from "@/i18n/config";

/**
 * Home page proof points: one row of three short statements with icons.
 *
 * The statements only repeat facts the site already states (electric and
 * hybrid models, warranty and after-sales service, importing handled end to
 * end). Each has an empty `figure`. CONFIRM the real numbers with Nigat
 * (e.g. vehicles delivered, warranty length, years importing) and fill them
 * in; a figure then appears with its statement. Never estimate these numbers.
 */
export type ProofIcon = "electric" | "warranty" | "delivery";

export interface ProofPoint {
  icon: ProofIcon;
  /** Verified number, e.g. "350+" or "2 years". Hidden while empty. */
  figure?: string;
  title: string;
}

const PROOF_POINTS: Record<Locale, ProofPoint[]> = {
  en: [
    { icon: "electric", title: "EV & hybrid specialists" },
    { icon: "warranty", title: "Warranty & after-sales" },
    { icon: "delivery", title: "Import & delivery handled" },
  ],
  am: [
    { icon: "electric", title: "የኤሌክትሪክ እና ሃይብሪድ ባለሙያዎች" },
    { icon: "warranty", title: "ዋስትና እና ከሽያጭ በኋላ አገልግሎት" },
    { icon: "delivery", title: "ማስመጣት እና ርክክብ በእኛ" },
  ],
};

export function getProofPoints(locale: Locale): ProofPoint[] {
  return PROOF_POINTS[locale];
}
