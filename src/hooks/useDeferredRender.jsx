import { useEffect, useRef, useState } from "react";

export function useDeferredRender({
  strategy = "idle",
  rootMargin = "200px",
  timeout = 1500,
} = {}) {
  const ref = useRef(null);
  const [ready, setReady] = useState(strategy === "immediate");

  useEffect(() => {
    if (ready || strategy === "immediate") return;

    if (strategy === "idle") {
      let idleId;
      let timeoutId;

      const load = () => setReady(true);

      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(load, {
          timeout,
        });
      } else {
        timeoutId = window.setTimeout(load, 100);
      }

      return () => {
        if (idleId !== undefined) {
          window.cancelIdleCallback(idleId);
        }

        window.clearTimeout(timeoutId);
      };
    }

    if (strategy === "visible") {
      const element = ref.current;

      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setReady(true);
            observer.disconnect();
          }
        },
        { rootMargin }
      );

      observer.observe(element);

      return () => observer.disconnect();
    }
  }, [strategy, rootMargin, timeout, ready]);

  return {
    ref,
    ready,
  };
}
