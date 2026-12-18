import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionOk } from "@/hooks/use-motion-ok";

type MagneticProps = {
  children: ReactNode;
  className?: string;
};

export function Magnetic({ children, className = "" }: MagneticProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const motionOk = useMotionOk();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!wrapper || !motionOk || !hoverFine.matches) return;

    let frame = 0;
    let rect = wrapper.getBoundingClientRect();
    const reset = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      wrapper.dataset["magneticActive"] = "false";
      wrapper.style.transform = "translate3d(0, 0, 0)";
    };
    const measure = () => {
      rect = wrapper.getBoundingClientRect();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      rect = wrapper.getBoundingClientRect();
      const nearestX = Math.max(rect.left, Math.min(event.clientX, rect.right));
      const nearestY = Math.max(rect.top, Math.min(event.clientY, rect.bottom));
      const distance = Math.hypot(event.clientX - nearestX, event.clientY - nearestY);
      if (distance > 60) {
        reset();
        return;
      }

      const moveX = Math.max(-8, Math.min(8, ((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1)) * 8));
      const moveY = Math.max(-8, Math.min(8, ((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1)) * 8));
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        wrapper.dataset["magneticActive"] = "true";
        wrapper.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        frame = 0;
      });
    };
    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) reset();
    };

    wrapper.addEventListener("pointerenter", measure);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut, { passive: true });
    return () => {
      wrapper.removeEventListener("pointerenter", measure);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      wrapper.style.transform = "";
      delete wrapper.dataset["magneticActive"];
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [motionOk]);

  return (
    <span
      ref={wrapperRef}
      className={`magnetic-wrapper ${className}`.trim()}
      data-motion-effect="magnetic"
      data-motion-ready={mounted ? "true" : undefined}
    >
      {children}
    </span>
  );
}