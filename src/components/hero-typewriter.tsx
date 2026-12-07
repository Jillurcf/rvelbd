"use client";

import { useEffect, useState } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

const typingInterval = 45;
const erasingInterval = 25;
const fullTextPause = 1600;
const emptyTextPause = 500;

export function HeroTypewriter({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  const characters = Array.from(text);
  const prefersReducedMotion = useReducedMotion();
  const [visibleCharacterCount, setVisibleCharacterCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || characters.length === 0) {
      return;
    }

    let count = 0;
    let isErasing = false;
    let timeoutId: number;

    const advance = () => {
      if (!isErasing) {
        count += 1;
        setVisibleCharacterCount(count);

        if (count === characters.length) {
          isErasing = true;
          timeoutId = window.setTimeout(advance, fullTextPause);
          return;
        }

        timeoutId = window.setTimeout(advance, typingInterval);
        return;
      }

      count -= 1;
      setVisibleCharacterCount(count);

      if (count === 0) {
        isErasing = false;
        timeoutId = window.setTimeout(advance, emptyTextPause);
        return;
      }

      timeoutId = window.setTimeout(advance, erasingInterval);
    };

    timeoutId = window.setTimeout(advance, typingInterval);
    return () => window.clearTimeout(timeoutId);
  }, [characters.length, prefersReducedMotion]);

  const displayedCharacterCount = prefersReducedMotion
    ? characters.length
    : visibleCharacterCount;

  return (
    <h1 className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="grid">
        <span className="invisible col-start-1 row-start-1">{text}</span>
        <span className="col-start-1 row-start-1">
          {characters.slice(0, displayedCharacterCount).join("")}
        </span>
      </span>
    </h1>
  );
}
