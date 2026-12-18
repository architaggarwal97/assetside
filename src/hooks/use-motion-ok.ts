import { useEffect, useState } from "react";

export function useMotionOk() {
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const update = () => {
      setMotionOk(!preference.matches && root.dataset["reduceMotion"] !== "true");
    };

    update();
    preference.addEventListener("change", update);
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-reduce-motion"] });

    return () => {
      preference.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return motionOk;
}