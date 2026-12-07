"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

type HeroBackgroundSlide = {
  slug: string;
  src: string;
  title: string;
};

const slideInterval = 5000;

export function HeroBackgroundCarousel({
  slides,
}: {
  slides: HeroBackgroundSlide[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pauseOverride, setPauseOverride] = useState<boolean | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isPaused = pauseOverride ?? prefersReducedMotion;

  useEffect(() => {
    if (isPaused || isHovered || slides.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, slideInterval);

    return () => window.clearInterval(intervalId);
  }, [isHovered, isPaused, slides.length]);

  if (slides.length === 0) {
    throw new Error(
      "The hero background carousel requires at least one slide.",
    );
  }

  const currentIndex = activeIndex % slides.length;
  const activeSlide = slides[currentIndex];

  if (!activeSlide) {
    throw new Error("The active hero background slide is unavailable.");
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          key={activeSlide.slug}
          src={activeSlide.src}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="animate-in fade-in object-cover opacity-40 duration-1000 motion-reduce:animate-none"
        />
        <div className="from-navy via-navy/85 to-navy/40 absolute inset-0 bg-gradient-to-r" />
      </div>

      <div
        role="region"
        aria-label="Service image carousel"
        aria-roledescription="carousel"
        className="pointer-events-none absolute inset-0 z-20"
        onFocusCapture={() => setPauseOverride(true)}
      >
        <span
          role="group"
          aria-roledescription="slide"
          aria-label={`${currentIndex + 1} of ${slides.length}: ${activeSlide.title}`}
          className="sr-only"
        />
        <div
          className="bg-navy/80 pointer-events-auto absolute bottom-4 left-4 flex items-center gap-1 rounded-full border border-white/15 p-1 backdrop-blur-sm sm:bottom-5 sm:left-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            type="button"
            aria-label="Previous service image"
            className="focus-visible:ring-brand flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:outline-none"
            onClick={() =>
              setActiveIndex(
                (index) => (index - 1 + slides.length) % slides.length,
              )
            }
          >
            <ArrowLeft className="size-4" />
          </button>
          <span className="min-w-12 text-center text-xs font-medium text-white tabular-nums">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label={
              isPaused
                ? "Resume automatic service images"
                : "Pause automatic service images"
            }
            className="focus-visible:ring-brand flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:outline-none"
            onClick={() => setPauseOverride(!isPaused)}
          >
            {isPaused ? (
              <Play className="size-4" />
            ) : (
              <Pause className="size-4" />
            )}
          </button>
          <button
            type="button"
            aria-label="Next service image"
            className="focus-visible:ring-brand flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:outline-none"
            onClick={() =>
              setActiveIndex((index) => (index + 1) % slides.length)
            }
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </>
  );
}
