import { useEffect, useState } from "react";

// Thin reading-progress bar pinned to the very top of the viewport – a subtle
// "dynamic" cue of how far down the page the user has scrolled.
export default function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;

      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;

      setPct(max > 0 ? (el.scrollTop / max) * 100 : 0);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1" aria-hidden="true">
      <div
        className="h-full origin-left bg-gradient-to-r from-gold via-pink to-magenta transition-[width] duration-150 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}