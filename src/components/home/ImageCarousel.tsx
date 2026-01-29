"use client";

import * as React from "react";

type Props = {
  images: string[];
  alt?: string;
  className?: string;
};

export default function ImageCarousel({ images, alt = "", className = "" }: Props) {
  const safe = (images || []).filter(Boolean).slice(0, 5);
  const [index, setIndex] = React.useState(0);
  const scrollerRef = React.useRef<HTMLDivElement | null>(null);

  // quando clicar nos dots, rola pro slide
  function goTo(i: number) {
    const el = scrollerRef.current;
    if (!el) return;
    const w = el.clientWidth;
    el.scrollTo({ left: i * w, behavior: "smooth" });
    setIndex(i);
  }

  function onScroll() {
    const el = scrollerRef.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    const i = Math.round(el.scrollLeft / w);
    if (i !== index) setIndex(i);
  }

  if (!safe.length) return null;

  return (
    <div className={`relative ${className}`}>
      {/* Área “flyer grande” */}
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="
          relative w-full overflow-x-auto snap-x snap-mandatory scroll-smooth
          [scrollbar-width:none] [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        <div className="flex">
          {safe.map((src, i) => (
            <div key={src + i} className="w-full shrink-0 snap-center">
              {/* flyer grande: mais alto */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                className="h-[420px] w-full object-cover md:h-[360px]"
                loading={i === 0 ? "eager" : "lazy"}
              />
              {/* sombreado/gradiente pra título ficar legível */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      {safe.length > 1 ? (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
          {safe.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Imagem ${i + 1}`}
              onClick={() => goTo(i)}
              className={`
                h-2.5 w-2.5 rounded-full border border-white/25
                ${i === index ? "bg-white/85" : "bg-white/25"}
              `}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
