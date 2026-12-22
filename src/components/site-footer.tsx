import { Link } from "@tanstack/react-router";
import { Rss } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MOTION_STORAGE_KEY = "asset-side-reduce-motion";

export function SiteFooter() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [switchAnimation, setSwitchAnimation] = useState(0);
  const hasSavedChoice = useRef(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let savedChoice: string | null = null;
    try {
      savedChoice = window.localStorage.getItem(MOTION_STORAGE_KEY);
    } catch {
      savedChoice = null;
    }

    const savedValue = savedChoice === "true" || savedChoice === "false";
    hasSavedChoice.current = savedValue;
    setReduceMotion(savedValue ? savedChoice === "true" : preference.matches);
    setInitialized(true);

    const syncWithOperatingSystem = () => {
      if (!hasSavedChoice.current) setReduceMotion(preference.matches);
    };
    preference.addEventListener("change", syncWithOperatingSystem);
    return () => preference.removeEventListener("change", syncWithOperatingSystem);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    const root = document.documentElement;
    if (reduceMotion) root.dataset["reduceMotion"] = "true";
    else delete root.dataset["reduceMotion"];
  }, [initialized, reduceMotion]);

  const toggleMotion = () => {
    const nextValue = !reduceMotion;
    hasSavedChoice.current = true;
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, String(nextValue));
    } catch {
      // The visible setting still applies when browser storage is unavailable.
    }
    setSwitchAnimation((value) => value + 1);
    setReduceMotion(nextValue);
  };

  return (
    <footer className="bg-navy-deep py-12 text-cream/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-xs uppercase tracking-[0.2em] md:flex-row md:justify-between md:px-10">
        <div className="font-display text-sm normal-case tracking-normal text-cream">
          Archit <span className="text-gold">Aggarwal</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <Link
            to="/privacy-policy"
            aria-label="Privacy Policy"
            className="transition-colors hover:text-gold"
          >
            Privacy Policy
          </Link>
          <a
            href="mailto:ArchitAggarwal97@gmail.com"
            aria-label="Email Archit Aggarwal"
            className="transition-colors hover:text-gold"
          >
            Email
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Archit Aggarwal on LinkedIn"
            className="transition-colors hover:text-gold"
          >
            LinkedIn
          </a>
          <a
            href="/rss.xml"
            aria-label="Subscribe to Asset Side Insights RSS feed"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            RSS
          </a>
          <a
            href="/atom.xml"
            aria-label="Subscribe to Asset Side Insights Atom feed"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            Atom
          </a>
          <div google-add-preferred-source-btn data-theme="dark"></div>
          <a
            href="#top"
            aria-label="Back to top of page"
            className="uppercase tracking-[0.2em] transition-colors hover:text-gold"
          >
            Top ↑
          </a>
        </div>
        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
          <div className="flex items-center gap-2.5 normal-case tracking-normal">
            <span id="reduce-motion-label" className="text-[10px] text-cream/70">
              Reduce motion
            </span>
            <button
              type="button"
              role="switch"
              aria-labelledby="reduce-motion-label"
              aria-checked={reduceMotion}
              onClick={toggleMotion}
              className="motion-switch rounded-full p-0.5"
            >
              <span className="motion-switch-track" data-motion-effect="switch-track">
                <span className="motion-switch-thumb" data-motion-effect="switch-travel">
                  <span
                    key={switchAnimation}
                    className={`motion-switch-knob ${switchAnimation ? "motion-switch-knob--active" : ""}`}
                    data-motion-effect="switch-knob"
                  />
                </span>
              </span>
            </button>
          </div>
          <div>© {new Date().getFullYear()} Archit Aggarwal</div>
        </div>
      </div>
    </footer>
  );
}
