"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";

interface ScrollRailProps {
  children: ReactNode;
  label: string;
  inverse?: boolean;
  /**
   * Advance one item every `autoPlay` ms, looping back to the start. Pauses
   * while the visitor hovers, touches or focuses the rail, and while the tab
   * is hidden. Off for visitors who prefer reduced motion.
   */
  autoPlay?: number;
  className?: string;
}

/** Time to stay paused after a swipe or drag before auto-play resumes. */
const RESUME_AFTER_TOUCH = 6000;

/**
 * Horizontal, snap-scrolling list. Native swipe / trackpad scrolling on all
 * devices, looping previous / next controls for mouse and keyboard users,
 * and optional auto-play.
 */
export function ScrollRail({ children, label, inverse, autoPlay, className }: ScrollRailProps) {
  const { t } = useI18n();
  const railRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchedAt, setTouchedAt] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  /** Width of one item plus the gap, i.e. one "step". */
  const stepWidth = () => {
    const rail = railRef.current;
    const first = rail?.firstElementChild as HTMLElement | null;
    if (!rail || !first) return 0;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  /** Move one step; wraps around at either end. */
  const step = useCallback((direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    if (direction === 1 && rail.scrollLeft >= max - 4) {
      rail.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && rail.scrollLeft <= 4) {
      rail.scrollTo({ left: max, behavior: "smooth" });
    } else {
      rail.scrollBy({ left: direction * stepWidth(), behavior: "smooth" });
    }
  }, []);

  const playing = !!autoPlay && !reducedMotion;

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setInterval(() => {
      if (document.hidden || Date.now() - touchedAt < RESUME_AFTER_TOUCH) return;
      step(1);
    }, autoPlay);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused, touchedAt, autoPlay, step]);

  const control = cn(
    "flex size-12 items-center justify-center border transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-ink",
    inverse ? "border-line-inverse" : "border-line",
  );

  return (
    <div
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // Keyboard focus pauses; a mouse click on a control does not.
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <ul
        ref={railRef}
        aria-label={label}
        onPointerDown={() => setTouchedAt(Date.now())}
        onWheel={() => setTouchedAt(Date.now())}
        className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory scroll-px-(--gutter) gap-5 overflow-x-auto px-(--gutter) md:gap-8"
      >
        {children}
      </ul>
      <div className="mt-10 flex justify-end">
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label={t.scrollRail.back} className={control}>
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t.scrollRail.forward} className={control}>
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
