type ScrollListener = () => void;

const listeners = new Set<ScrollListener>();
let rafId = 0;
let attached = false;

function flush() {
  rafId = 0;
  listeners.forEach((cb) => cb());
}

function schedule() {
  if (!rafId && typeof window !== "undefined") {
    rafId = window.requestAnimationFrame(flush);
  }
}

export function subscribeScroll(listener: ScrollListener): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  listeners.add(listener);

  if (!attached) {
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule, { passive: true });
    attached = true;
  }

  listener();

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && attached) {
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      attached = false;
    }
  };
}
