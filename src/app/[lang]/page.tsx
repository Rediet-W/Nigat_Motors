import { CtaBand } from "@/features/contact";
import { HeroSection, ProofPoints } from "@/features/home";
import { ModelStrip } from "@/features/vehicles";

/**
 * Home: a place for cars, so more pictures and less text.
 * Hero (video/slideshow of our models, one line, two buttons) → model strip
 * (large photos, model name only) → three proof points → slim enquiry band
 * (phone, Telegram, WhatsApp) → footer.
 * Everything else (services list, "why us" copy, model details) lives on its
 * own page.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ModelStrip />
      <ProofPoints />
      <CtaBand />
    </>
  );
}
