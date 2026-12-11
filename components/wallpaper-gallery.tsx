"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { WallpaperDialog } from "@/components/wallpaper-dialog";
import { wallpapers, type WallpaperColor } from "@/components/wallpapers";
import { cn } from "@/lib/utils";

type Filter = "all" | WallpaperColor;

const filters: { id: Filter; label: string; swatch: string }[] = [
  {
    id: "all",
    label: "All",
    swatch: "conic-gradient(#3471ac, #4f8d0c, #f0c516, #aa2e32, #3471ac)",
  },
  { id: "blue", label: "Blue", swatch: "#3471ac" },
  { id: "green", label: "Green", swatch: "#4f8d0c" },
  { id: "red", label: "Red", swatch: "#aa2e32" },
  { id: "yellow", label: "Yellow", swatch: "#f0c516" },
];

export function WallpaperGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const columns = useColumns();
  const reduceMotion = useReducedMotion();

  const shown =
    filter === "all"
      ? wallpapers
      : wallpapers.filter(({ colors }) => colors.includes(filter));

  // Every second column drifts upward as the page scrolls.
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 1200], [48, -48]);

  return (
    <>
      <fieldset className="flex flex-wrap justify-center gap-2 px-4">
        <legend className="sr-only">Filter by color</legend>
        {filters.map(({ id, label, swatch }) => (
          <label
            key={id}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-full border py-2 pl-2.5 pr-4 text-sm font-medium transition-colors duration-200",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500",
              filter === id
                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                : "border-gray-300 text-gray-700 hover:border-gray-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-500"
            )}
          >
            <input
              type="radio"
              name="gallery-color"
              className="sr-only"
              checked={filter === id}
              onChange={() => setFilter(id)}
            />
            <span
              aria-hidden
              className="size-5 rounded-full"
              style={{ background: swatch }}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <ul
        className="mx-auto grid w-full max-w-[80rem] grid-cols-2 gap-x-4 gap-y-8 px-4 pb-24 pt-16 md:grid-cols-3 md:gap-x-8 md:gap-y-10 md:px-8 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map(({ title, wallp }, index) => (
            <motion.li
              key={title}
              layout={reduceMotion ? false : "position"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
            >
              <motion.div
                style={{ y: !reduceMotion && (index % columns) % 2 === 1 ? drift : 0 }}
              >
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setOpenIndex(index)}
                  className="group block w-full cursor-pointer rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >
                  <span className="relative block aspect-[2/3] overflow-hidden rounded-3xl bg-gray-200 dark:bg-gray-800">
                    <Image
                      src={wallp}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      priority={index < 4}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-3 block font-medium text-black dark:text-white">
                    {title}
                  </span>
                </button>
              </motion.div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {openIndex !== null && (
        <WallpaperDialog
          looks={shown}
          startAt={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

// Matches the grid-cols-* breakpoints above.
function useColumns() {
  const [columns, setColumns] = useState(4);
  useEffect(() => {
    const measure = () =>
      setColumns(window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 3 : 2);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return columns;
}
