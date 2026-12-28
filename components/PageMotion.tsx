"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { mountMotion } from "@/lib/motion/mount-motion";

/**
 * Wraps the page and starts its motion. It has no state on purpose: the motion changes the
 * elements directly, and a render would undo that.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    return mountMotion(page);
  }, []);

  return (
    <div ref={pageRef} className="page">
      {children}
    </div>
  );
}
