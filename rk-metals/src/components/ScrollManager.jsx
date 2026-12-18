import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to top on page change, or to the #hash target (e.g. /#products).
// Retries for a short while because pages are lazy loaded.
// Switching language keeps the current scroll position.
const ScrollManager = () => {
  const { pathname, hash, key, state } = useLocation();

  useEffect(() => {
    if (state?.langSwitch) return undefined;

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    let timer;

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts++ < 30) timer = setTimeout(scrollToTarget, 100);
    };

    timer = setTimeout(scrollToTarget, 50);
    return () => clearTimeout(timer);
  }, [pathname, hash, key, state]);

  return null;
};

export default ScrollManager;
