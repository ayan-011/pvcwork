"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import FoggyGridBackground from "./components/bg";
import Home from "./pages/Home";
import Welcome from "./pages/Welcome";
import OurProduct from "./pages/OurProduct";
import Blurplatform from "./Blurplatform";
import Gallery from "./pages/Gallery";

type Bp = "base" | "sm" | "md" | "lg";
/** per-breakpoint [x, y]. Missing breakpoints fall back to the next smaller one. */
type Pos = Partial<Record<Bp, [number, number]>>;

type FloatingImageProps = {
  src: string;
  alt?: string;
  /** starting position, % of the whole page width (used when `pos` is not given) */
  x?: number;
  /** starting position, % of the whole page height (used when `pos` is not given) */
  y?: number;
  /** responsive starting position: { base, sm, md, lg } -> [x, y]. Overrides x / y */
  pos?: Pos;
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

const BP_ORDER: Bp[] = ["base", "sm", "md", "lg"];

// Matches Tailwind's default breakpoints: sm 640, md 768, lg 1024.
function useBreakpoint(): Bp {
  const [bp, setBp] = useState<Bp>("base");
  useEffect(() => {
    const get = (): Bp =>
      window.matchMedia("(min-width: 1024px)").matches
        ? "lg"
        : window.matchMedia("(min-width: 768px)").matches
        ? "md"
        : window.matchMedia("(min-width: 640px)").matches
        ? "sm"
        : "base";
    const update = () => setBp(get());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return bp;
}

function resolvePos(
  x: number | undefined,
  y: number | undefined,
  pos: Pos | undefined,
  bp: Bp
): [number, number] {
  const fallback: [number, number] = [x ?? 0, y ?? 0];
  if (!pos) return fallback;
  let result = pos.base ?? fallback;
  for (const key of BP_ORDER.slice(0, BP_ORDER.indexOf(bp) + 1)) {
    const p = pos[key];
    if (p) result = p;
  }
  return result;
}

// Clicking these never starts a drag, so buttons / links / inputs on top still work.
// Add data-no-drag to any other element that should always win over a floating image.
const INTERACTIVE =
  'a,button,input,textarea,select,label,summary,video,audio,[role="button"],[contenteditable="true"],[data-no-drag]';

/**
 * One floating image that stays BEHIND the content (z-0) but can still be dragged.
 *
 * Because the content covers the image, the image can't receive the mouse itself.
 * So we listen on the window and check whether the pointer is over the image's box.
 * Content above keeps working normally (text, hover, buttons are not blocked).
 *
 * It moves with the scroll (parallax). When you drag it, it keeps the spot where you
 * dropped it and continues its scroll motion from there.
 */
function FloatingImage({
  src,
  alt = "",
  x,
  y,
  pos,
  bp,
  speed = 0.2,
  driftX = 0,
  spin = 0,
  rotate = 0,
  className = "",
}: FloatingImageProps & { bp: Bp }) {
  const { scrollY } = useScroll();
  const boxRef = useRef<HTMLDivElement>(null);

  const [left, top] = resolvePos(x, y, pos, bp);

  // user drag offset (never reset)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // final position = drag offset + scroll parallax.
  // The parallax keeps working after a drag: the image keeps the spot where you dropped it
  // and then continues to float from there as you scroll.
  const moveX = useTransform([dragX, scrollY], ([d, s]: number[]) => d + s * driftX);
  const moveY = useTransform([dragY, scrollY], ([d, s]: number[]) => d - s * speed);
  const rot = useTransform(scrollY, (v) => rotate + v * spin);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    let dragging = false;
    let hovering = false;
    let pointerStart = { x: 0, y: 0 };
    let offsetStart = { x: 0, y: 0 };
    const root = document.documentElement;

    // is the pointer over this image (and not over a button / link / input)?
    const isOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t && t.closest && t.closest(INTERACTIVE)) return false;
      const r = box.getBoundingClientRect();
      return (
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      // only one image may take a click (when images overlap)
      if ((e as any).__floatClaimed) return;
      if (!isOver(e)) return;
      (e as any).__floatClaimed = true;
      e.preventDefault(); // no text selection while dragging

      dragging = true;
      pointerStart = { x: e.clientX, y: e.clientY };
      offsetStart = { x: dragX.get(), y: dragY.get() };
      root.style.cursor = "grabbing";
    };

    const onMove = (e: PointerEvent) => {
      if (dragging) {
        dragX.set(offsetStart.x + (e.clientX - pointerStart.x));
        dragY.set(offsetStart.y + (e.clientY - pointerStart.y));
        return;
      }
      // grab cursor when hovering the image (mouse only)
      const over = e.pointerType === "mouse" && isOver(e);
      if (over && !hovering) {
        hovering = true;
        root.style.cursor = "grab";
      } else if (!over && hovering) {
        hovering = false;
        root.style.cursor = "";
      }
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      hovering = false;
      root.style.cursor = "";
    };

    // capture phase on pointerdown so content that stops propagation can't block it
    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (dragging || hovering) root.style.cursor = "";
    };
  }, [dragX, dragY]);

  return (
    <motion.div
      ref={boxRef}
      style={{ left: `${left}%`, top: `${top}%`, x: moveX, y: moveY }}
      className="absolute pointer-events-none select-none will-change-transform"
    >
      {/* rotation is on an inner element so it never tilts the drag direction */}
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        style={{ rotate: rot }}
        className={`block select-none drop-shadow-2xl ${className}`}
      />
    </motion.div>
  );
}

// x / y are % of the WHOLE page (home -> footer), so spread y from 0 to ~95.
// Use plain x / y for a fixed position, or pos={{ base, sm, md, lg }} (each [x, y])
// to move an image per screen size. A missing breakpoint uses the next smaller one.
// Each image scrolls differently (speed / driftX / spin), so the page feels layered.
const FLOATING_IMAGES: FloatingImageProps[] = [
  // --- Home / top of the page ---
  { src: "/toolsimg/measuretap.png", pos: {base: [1,1],sm: [3, 0.7], md: [8, 0.7], lg: [8, 0.7] }, speed: -0.3, driftX: -0.03, rotate: -10, spin: -0.01, className: "w-[22vw] sm:w-[14vw] float-image" },
  { src: "/toolsimg/grinder.png", pos: {base: [85, 4], sm: [85, 3], md: [85, 6], lg: [85, 4] }, speed: -0.8, driftX: 0.02, rotate: 12, spin: 0.01, className: "w-[14vw] sm:w-[9vw] opacity-40 sm:blur-sm blur-[2px] float-image" },
  // Responsive example: base keeps your original spot (1, 10); sm / md / lg are placeholders, tune them.
  { src: "/toolsimg/drill.png", pos: { base: [1, 11], sm: [3, 10], md: [5, 14.5], lg: [1, 11] }, speed: -0.5, driftX: 0.04, rotate: 19, className: "w-[20vw] sm:w-[12vw] float-image rotate-23" },
  { src: "/toolsimg/hammerdrill.png", pos: {base: [55, 14], sm: [55, 11], md: [55, 17], lg: [55, 14] }, speed: 0.4, driftX: 0, rotate: 5, className: "hidden sm:block w-[10vw] blur-md opacity-80 float-image" },

  // --- Middle of the page ---
  // { src: "/toolsimg/grinder.png", x: 84, y: 40, speed: -0.7, driftX: -0.04, rotate: -6, spin: 0.02, className: "w-[22vw] sm:w-[13vw] " },
  // { src: "/homeimages/tools.png", x: 8, y: 58, speed: -0.25, driftX: 0.03, rotate: -14, className: "hidden sm:block w-[12vw]" },

  // --- Near the footer ---
  // { src: "/toolsimg/grinder.png", x: 82, y: 86, speed: 0.2, driftX: -0.02, rotate: 10, spin: 0.01, className: "hidden sm:block w-[12vw]" },
  // { src: "/toolsimg/grinder.png", x: 6, y: 90, speed: -0.15, driftX: 0.03, rotate: -8, className: "w-[18vw] sm:w-[10vw]" },
];

const page = () => {
  // one listener for the whole page, passed down to every image
  const bp = useBreakpoint();

  return (
    // relative + overflow-x-clip: images are positioned against the whole page,
    // and none of them can cause a sideways scrollbar. (min-h so a footer can make it taller)
    <div className="relative w-full min-h-[200vh] flex justify-center overflow-x-clip">
      {/* Floating images layer: BEHIND the content (z-0). Dragging is handled
          by window listeners inside FloatingImage, so the content can stay on top. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {FLOATING_IMAGES.map((img, i) => (
          <FloatingImage key={`${img.src}-${i}`} {...img} bp={bp} />
        ))}
      </div>

      <div className="relative z-0 w-full max-w-[98vw] ">
        <Home />
        <Blurplatform />

      </div>
    </div>
  );
};

export default page;