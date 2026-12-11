"use client";
import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { PhonePreview, ScreenToggle, type Screen } from "@/components/phone-preview";
import { wallpapers } from "@/components/wallpapers";
import { cn } from "@/lib/utils";

const featured = ["Iceland", "Mustang", "Grand Canyon", "Tea Plantation", "NYC at dusk", "Hong Kong"];
const looks = featured.flatMap((title) => wallpapers.filter((w) => w.title === title));

export function WallpaperTryOn() {
  const [{ current, previous }, setPick] = useState({ current: 0, previous: 0 });
  const [screen, setScreen] = useState<Screen>("Lock screen");
  const look = looks[current];

  const pick = (index: number) =>
    setPick((p) => (p.current === index ? p : { current: index, previous: p.current }));

  return (
    <section
      aria-labelledby="try-on-heading"
      className="w-full max-w-[80rem] px-4 md:px-8 mt-20"
    >
      <div
        style={{ "--surface": look.surface, "--ink": look.ink } as CSSProperties}
        className="grid items-center gap-x-12 gap-y-10 overflow-hidden rounded-[40px] px-6 py-12 md:grid-cols-[1fr_auto] md:px-12 lg:px-20
        bg-[var(--surface)] text-[var(--ink)] transition-colors duration-700 motion-reduce:transition-none"
      >
        <div className="md:self-end">
          <h2
            id="try-on-heading"
            className="text-3xl font-medium tracking-tighter text-balance sm:text-4xl lg:text-6xl"
          >
            See it on a phone first
          </h2>
          <p className="mt-4 max-w-[38ch] text-base md:text-lg">
            Pick a wallpaper. The clock, the icons and this whole panel take
            their colors from it.
          </p>
        </div>

        <div className="justify-self-center md:row-span-2 lg:px-16">
          <PhonePreview looks={looks} current={current} previous={previous} screen={screen} />
          <ScreenToggle name="try-on-screen" screen={screen} onChange={setScreen} />
        </div>

        <div className="md:self-start">
          <fieldset className="flex flex-wrap gap-x-5 gap-y-1 md:flex-col md:items-start">
            <legend className="sr-only">Wallpaper</legend>
            {looks.map(({ title }, index) => (
              <label
                key={title}
                className={cn(
                  "cursor-pointer rounded-lg py-1 text-xl font-medium tracking-tighter md:text-2xl lg:text-4xl",
                  "transition-[opacity,translate] duration-300 motion-reduce:transition-none",
                  "has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-[var(--ink)]",
                  index === current ? "md:translate-x-4" : "opacity-60 hover:opacity-100"
                )}
              >
                <input
                  type="radio"
                  name="try-on-wallpaper"
                  className="sr-only"
                  checked={index === current}
                  onChange={() => pick(index)}
                />
                {title}
              </label>
            ))}
          </fieldset>
          <Link
            href="/explore"
            className="mt-8 inline-block rounded-2xl bg-[var(--ink)] px-5 py-3 font-medium text-[var(--surface)] transition-colors duration-700
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
          >
            Explore all wallpapers
          </Link>
        </div>
      </div>
    </section>
  );
}
