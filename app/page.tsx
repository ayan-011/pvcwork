"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FoggyGridBackground from "./components/bg";
import Home from "./pages/Home";
import Welcome from "./pages/Welcome";

type FloatingImageProps = {
  src: string;
  alt?: string;
  /** starting position, % of the whole page width */
  x: number;
  /** starting position, % of the whole page height */
  y: number;
  /** positive = moves up as you scroll, negative = moves down */
  speed?: number;
  /** moves sideways while scrolling (positive = right, negative = left) */
  driftX?: number;
  /** rotates while scrolling */
  spin?: number;
  /** starting rotation in degrees */
  rotate?: number;
  className?: string;
};

/**
 * One floating image.
 * Scroll motion uses framer-motion motion values, so scrolling does NOT re-render React.
 * The image can also be dragged with the mouse / finger.
 */
function FloatingImage({
  src,
  alt = "",
  x,
  y,
  speed = 0.2,
  driftX = 0,
  spin = 0,
  rotate = 0,
  className = "",
}: FloatingImageProps) {
  const { scrollY } = useScroll();
  const moveY = useTransform(scrollY, (v) => -v * speed);
  const moveX = useTransform(scrollY, (v) => v * driftX);
  const rot = useTransform(scrollY, (v) => rotate + v * spin);

  return (
    <motion.div
      style={{ left: `${x}%`, top: `${y}%`, x: moveX, y: moveY, rotate: rot }}
      className="absolute pointer-events-auto will-change-transform"
    >
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        drag
        dragMomentum={false}
        whileDrag={{ scale: 1.05 }}
        className={`select-none touch-none cursor-grab active:cursor-grabbing drop-shadow-2xl ${className}`}
      />
    </motion.div>
  );
}

// x / y are % of the WHOLE page (home -> footer), so spread y from 0 to ~95.
// Each image scrolls differently (speed / driftX / spin), so the page feels layered.
const FLOATING_IMAGES: FloatingImageProps[] = [
  // --- Home / top of the page ---
  { src: "/toolsimg/measuretap.png", x: 7, y: 1, speed: -0.3, driftX: -0.03, rotate: -10, spin: -0.01, className: "w-[22vw] sm:w-[14vw]" },
  { src: "/toolsimg/grinder.png", x: 85, y: 9, speed: -0.6, driftX: 0.02, rotate: 12, spin: 0.01, className: "w-[14vw] sm:w-[9vw] opacity-40 blur-sm float-image" },

  // --- Middle of the page ---
  { src: "/toolsimg/drill.png", x: 2, y: 30, speed: -0.4, driftX: 0.04, rotate: 19, className: "w-[20vw] sm:w-[12vw]" },
  { src: "/toolsimg/grinder.png", x: 84, y: 40, speed: -0.7, driftX: -0.04, rotate: -6, spin: 0.02, className: "w-[22vw] sm:w-[13vw]" },
  // { src: "/homeimages/tools.png", x: 8, y: 58, speed: -0.25, driftX: 0.03, rotate: -14, className: "hidden sm:block w-[12vw]" },
  { src: "/toolsimg/grinder.png", x: 52, y: 66, speed: 0.3, driftX: 0, rotate: 5, className: "hidden sm:block w-[16vw]" },

  // --- Near the footer ---
  { src: "/toolsimg/grinder.png", x: 82, y: 86, speed: 0.2, driftX: -0.02, rotate: 10, spin: 0.01, className: "hidden sm:block w-[12vw]" },
  { src: "/toolsimg/grinder.png", x: 6, y: 90, speed: -0.15, driftX: 0.03, rotate: -8, className: "w-[18vw] sm:w-[10vw]" },
];

const page = () => {
  return (
    // relative + overflow-x-clip: images are positioned against the whole page,
    // and none of them can cause a sideways scrollbar. (min-h so a footer can make it taller)
    <div className="relative w-full min-h-[200vh] flex justify-center overflow-x-clip">
      {/* Floating images layer: covers the whole page, but only the images catch the mouse */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {FLOATING_IMAGES.map((img, i) => (
          <FloatingImage key={`${img.src}-${i}`} {...img} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[98vw]">
        <Home />
        <Welcome/>
      </div>
    </div>
  );
};

export default page;