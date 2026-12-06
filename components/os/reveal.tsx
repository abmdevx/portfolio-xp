"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll reveal. Content is only hidden when JavaScript runs (the `js` class on <html> is set by an
 * inline script in the layout) and when motion is allowed, so it is never trapped invisible.
 * The `data-in` flag is set straight on the DOM node, so revealing causes no React re-render.
 */
export function Reveal({
  as = "div",
  delay = 0,
  className,
  style,
  children,
  ...rest
}: {
  as?: React.ElementType;
  /** ms */
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "style" | "className" | "children">) {
  const ref = React.useRef<HTMLElement>(null);
  const Comp = as;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-in", "");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Comp
      ref={ref}
      className={cn("reveal", className)}
      style={{ "--d": `${delay}ms`, ...style } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Comp>
  );
}
