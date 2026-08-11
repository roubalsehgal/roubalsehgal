"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function PageEnter({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeoutId = 0;

    const frame = window.requestAnimationFrame(() => {
      if (reduceMotion.matches) {
        setReady(true);
        return;
      }

      timeoutId = window.setTimeout(() => setReady(true), delay);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeoutId);
    };
  }, [delay]);

  return (
    <div
      className={cn(
        "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        ready
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-2 opacity-0 blur-[2px]",
        className
      )}
    >
      {children}
    </div>
  );
}
