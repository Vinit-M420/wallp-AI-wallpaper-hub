"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Scroll progress at which the rows are flat and stop dropping.
const SETTLE_AT = 0.5;
// Starting offset that places the rows behind the hero text.
const START_Y = -700;
// Sideways travel: two cards plus their gaps.
const DESKTOP_SLIDE = 680;
const MOBILE_SLIDE = 520;

export const HeroParallax = ({
  wallpapers,
}: {
  wallpapers: {
    title: string;
    wallp: string;
  }[];
}) => {
  const firstRow = wallpapers.slice(0, 6);
  const secondRow = wallpapers.slice(4, 10);
  const ref = React.useRef<HTMLDivElement>(null);
  const rowsRef = React.useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const [isMobile, setIsMobile] = React.useState(false);
  // scrollEnd: page scroll at which the section has left the screen.
  // endY: offset that lands the rows on the bottom edge of the section.
  const [{ scrollEnd, endY }, setTravel] = React.useState({
    scrollEnd: 1,
    endY: START_Y,
  });

  // Runs from the top of the page, so the starting pose is the same on any screen height.
  const scrollProgress = useTransform(scrollY, [0, scrollEnd], [0, 1]);

  React.useEffect(() => {
    const section = ref.current;
    const rows = rowsRef.current;
    if (!section || !rows) return;
    const measure = () => {
      setIsMobile(window.innerWidth < 768); // Mobile breakpoint at 768px
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      setTravel({
        scrollEnd: sectionTop + section.offsetHeight,
        endY: section.offsetHeight - rows.offsetTop - rows.offsetHeight,
      });
    };
    measure(); // Check on mount
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(rows);
    return () => observer.disconnect();
  }, []);

  // One spring drives the tilt, fade and slide so they stay in sync.
  const progress = useSpring(scrollProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.0005,
  });

  const slide = isMobile ? MOBILE_SLIDE : DESKTOP_SLIDE;
  const translateX = useTransform(progress, [0, 1], [0, slide]);
  const translateXReverse = useTransform(progress, [0, 1], [0, -slide]);
  const rotateX = useTransform(progress, [0, SETTLE_AT], [15, 0]);
  const rotateZ = useTransform(progress, [0, SETTLE_AT], [20, 0]);
  const opacity = useTransform(progress, [0.1, 0.4], [0.2, 1]);

  // Not sprung: lagging behind the scroll would make the rows bob up and down.
  const translateY = useTransform(
    scrollProgress,
    [0, SETTLE_AT],
    [START_Y, endY]
  );

  return (
    <div
      ref={ref}
      className={cn(
        "w-screen sm:mt-10 md:mt-30 mt-30 animate-fade-in opacity-0 [--animation-delay:400ms] px-8",
        // Fixed heights, so the gap below the rows doesn't grow with the screen.
        // Much taller and the rows would have to drop faster than the page scrolls.
        "h-[800px] md:h-[1200px] pt-40 mb-12 md:mb-20",
        "z-20 antialiased relative self-auto [perspective:1000px] [transform-style:preserve-3d]",
        "overflow-x-clip"
      )}

      >
      <motion.div
        ref={rowsRef}
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((wallp) => (
            <ProductCard
              product={wallp}
              translate={translateX}
              key={wallp.title}
              isMobile={isMobile}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-10 space-x-20 ">
          {secondRow.map((wallp) => (
            <ProductCard
              product={wallp}
              translate={translateXReverse}
              key={wallp.title}
              isMobile={isMobile}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
  isMobile,
}: {
  product: {
    title: string;
    wallp: string;
  };
  translate: MotionValue<number>;
  isMobile: boolean;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={product.title}
      className={cn(
        "group/product relative shrink-0",
        "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-3xl",
        isMobile ? "w-[180px] h-[270px]" : "w-[260px] h-[390px]"
      )}
    >
      <Image
        src={product.wallp}
        height={isMobile ? 270 : 390}
        width={isMobile ? 180 : 260}
        className="object-cover object-center absolute h-full w-full inset-0 group-hover/product:shadow-2xl"
        alt={product.title}
        // fill
        style={{ objectFit: "cover" }}
        priority={isMobile ? false : true}
      />
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none"></div>
      <h2
        className={cn(
          "absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white",
          isMobile ? "text-sm" : "text-base"
        )}
      >
        {product.title}
      </h2>
    </motion.div>
  );
};