import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Only animate content below the fold. Panels stay visible if motion is disabled.
export default function Motion() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    const sections = document.querySelectorAll(
      "main .section-heading,main .steps,main .split,main .deliverables,main .end-banner, main .example",
    );
    sections.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.88)
        observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
