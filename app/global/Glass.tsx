"use client";

import type { PointerEvent, ReactNode } from "react";

type GlassProps = {
  as: "nav" | "small" | "li" | "div";
  children: ReactNode;
  className?: string;
  label?: string;
};

function moveReflection(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  element.style.setProperty("--light", `${event.clientX - bounds.left}px ${event.clientY - bounds.top}px`);
}

export default function Glass({ as: Tag, children, className = "", label }: GlassProps) {
  return (
    <Tag className={`glass ${className}`} aria-label={label} onPointerMove={moveReflection}>
      {children}
    </Tag>
  );
}
