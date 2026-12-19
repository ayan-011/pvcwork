"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Put your photos in the /public/gallery folder, then list them here.
// Add or remove lines freely; the grid and the fullscreen slider adjust automatically.
const images: { src: string; alt: string }[] = [
  // PVC work
  { src: "/gallery/pvc-1.jpg", alt: "PVC wall panel" },
  { src: "/gallery/pvc-2.jpg", alt: "PVC ceiling design" },
  { src: "/gallery/wood-1.jpg", alt: "PVC wall panel" },
  { src: "/gallery/pvc-4.jpg", alt: "PVC ceiling design" },
  { src: "/gallery/pvc-5.jpg", alt: "PVC wall panel" },
  { src: "/gallery/pvc-6.jpg", alt: "PVC ceiling design" },
  { src: "/gallery/pvc-7.jpg", alt: "PVC wall panel" },
  { src: "/gallery/pvc-8.jpg", alt: "PVC ceiling design" },
  // Wood work
  { src: "/gallery/wood-9.jpg", alt: "Wooden wardrobe" },
  { src: "/gallery/wood-2.jpg", alt: "Modular cupboard" },
  { src: "/gallery/wood-3.jpg", alt: "Wooden wardrobe" },
  { src: "/gallery/wood-4.jpg", alt: "Modular cupboard" },
  { src: "/gallery/wood-5.jpg", alt: "Wooden wardrobe" },
  { src: "/gallery/wood-6.jpg", alt: "Modular cupboard" },
  { src: "/gallery/wood-7.jpg", alt: "Wooden wardrobe" },
  { src: "/gallery/wood-8.jpg", alt: "Modular cupboard" },
];

const SWIPE_THRESHOLD = 50; // px

type ArrowProps = {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
};

function ArrowButton({ direction, onClick, className = "" }: ArrowProps) {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous image" : "Next image"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`rounded-full bg-white/20 p-3 text-white backdrop-blur hover:bg-white/30 ${className}`}
    >
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={direction === "prev" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
        />
      </svg>
    </button>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    []
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    []
  );

  // Keyboard support + lock page scroll while open
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, next, prev]);

  // Swipe left -> next image, swipe right -> previous image
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < SWIPE_THRESHOLD) return;
    if (dx < 0) next();
    else prev();
  };

  return (
    <>
      <div className="relative z-10 min-h-screen flex flex-col gap-[5vw] sm:px-6 px-0 py-[3vw]">
        <div className=" text-center flex flex-col gap-[4vw] items-center ">
          <h2
            className="text-[7vw] sm:text-5xl md:text-[3.4vw] font-bold tracking-tight text-gray-600 
                       px-6 sm:px-0 select-none"
          >
            Our Gallery
          </h2>

          <div className="max-w-4xl lg:max-w-[62vw]  flex flex-col gap-5 text-md sm:text-[2.4vw] md:text-[1.4vw] lg:[2vw] tracking-tighter sm:tracking-tight text-gray-500 px-3 sm:px-0 bg- ">
            <p className="leading-relaxed tracking-tight sm:tracking-normal">
              We offer a wide range of premium woodwork and PVC panel solutions, including wall
              panels, wardrobes, modular cupboards, ceiling designs, and decorative fittings.
              Crafted for elegance, functionality, and long-lasting appeal, our products enhance
              both residential and commercial interiors with style and precision.
            </p>
          </div>
        </div>

        {/* No gap. Items overlap by 1px (-mt-px -ml-px) so shared borders
            collapse into a single line; container padding compensates. */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 pt-px pl-px z-50">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              className="-mt-px -ml-px block aspect-square overflow-hidden border border-[#3f84dc] focus:outline-none 
              focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-[#3f84dc]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105  cursor-zoom-in"
              />
            </button>
          ))}
        </div>

        {active !== null && (
          <div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-black/60 backdrop-blur-md"
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="dialog"
            aria-modal="true"
          >
            {/* Side buttons: md and up only */}
            <ArrowButton
              direction="prev"
              onClick={prev}
              className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2"
            />

            {/* Image (clicking it does not close) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[active].src}
              alt={images[active].alt}
              onClick={(e) => e.stopPropagation()}
              draggable={false}
              className="max-h-[75vh] max-w-[92vw] object-contain shadow-2xl select-none md:max-h-[90vh] md:max-w-[90vw]"
            />

            <ArrowButton
              direction="next"
              onClick={next}
              className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2"
            />

            {/* Buttons below the image: phone and sm only */}
            <div className="flex items-center gap-8 md:hidden">
              <ArrowButton direction="prev" onClick={prev} />
              <ArrowButton direction="next" onClick={next} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}