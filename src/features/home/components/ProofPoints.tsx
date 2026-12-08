import { ShieldCheck, Truck, Zap, type LucideIcon } from "lucide-react";
import { Reveal, Section } from "@/components/ui";
import { getI18n } from "@/i18n/server";
import { getProofPoints, type ProofIcon } from "../data/proof-points";

const ICONS: Record<ProofIcon, LucideIcon> = {
  electric: Zap,
  warranty: ShieldCheck,
  delivery: Truck,
};

/** One row of three short proof points with icons (a figure shows once confirmed). */
export async function ProofPoints() {
  const { locale, t } = await getI18n();

  return (
    <Section tone="bone" compact>
      <ul aria-label={t.home.proofLabel} className="grid gap-8 md:grid-cols-3 md:gap-10">
        {getProofPoints(locale).map((point, i) => {
          const Icon = ICONS[point.icon];
          return (
            <Reveal as="li" key={point.icon} delay={i * 120} className="flex items-center gap-5">
              <span className="flex size-14 shrink-0 items-center justify-center bg-ink text-accent">
                <Icon aria-hidden className="size-6" />
              </span>
              <p className="type-h3 text-balance">
                {point.figure && <span className="mr-2 text-accent">{point.figure}</span>}
                {point.title}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
