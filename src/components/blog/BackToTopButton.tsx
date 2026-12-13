"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER_PX = 300;
const SCROLL_DELTA_THRESHOLD = 6;

/**
 * Floating Back to Top button with scroll-direction awareness,
 * bottom-section auto-hide, and smooth fade/scale animations.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateVisibility = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      // Always hide near the very top of the page
      if (currentY <= SHOW_AFTER_PX) {
        setVisible(false);
      } else if (Math.abs(delta) >= SCROLL_DELTA_THRESHOLD) {
        // Only show when scrolling upward; hide when scrolling downward
        setVisible(delta < 0);
        lastScrollY.current = currentY;
      }

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateVisibility);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle/80 bg-white/85 text-dark-ink shadow-md backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-warm-brown hover:text-warm-brown hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown sm:bottom-6 sm:right-6 sm:h-12 sm:w-12 ${
        visible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-2 scale-90 opacity-0"
      }`}
    >
      <ArrowUp
        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:h-5 sm:w-5"
        aria-hidden="true"
      />
    </button>
  );
}
