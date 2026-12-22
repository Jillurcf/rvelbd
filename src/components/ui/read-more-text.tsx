"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

export function ReadMoreText({
  text,
  className,
  clampClassName = "line-clamp-2 sm:line-clamp-none",
}: {
  text: string;
  className?: string;
  clampClassName?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const canToggle = text.length > 120;

  return (
    <div className={className}>
      <p className={cn(!expanded && canToggle && clampClassName)}>{text}</p>
      {canToggle ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-brand mt-1 text-sm font-medium hover:underline sm:hidden"
          aria-expanded={expanded}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}
