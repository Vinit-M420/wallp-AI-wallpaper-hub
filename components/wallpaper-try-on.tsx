"use client";
import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Camera,
  Cloud,
  Images,
  Mail,
  Map,
  MessageCircle,
  Music,
  Phone,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Colors are sampled from each image. `clock` has to read against its sky.
const looks = [
  { title: "Iceland", src: "/iceland-black-beach.png", surface: "#0a2933", ink: "#b5f5e6", clock: "#d6fff5" },
  { title: "Mustang", src: "/mustang.png", surface: "#f0c516", ink: "#0d0f10", clock: "#0d0f10" },
  { title: "Grand Canyon", src: "/grandcanyon.png", surface: "#8c311b", ink: "#ffe3c4", clock: "#641e12" },
  { title: "Tea Plantation", src: "/teaplantation.png", surface: "#84b90c", ink: "#10290a", clock: "#174c08" },
  { title: "NYC at dusk", src: "/nyclit.png", surface: "#2fbce4", ink: "#061c26", clock: "#061c26" },
  { title: "Hong Kong", src: "/hongkong.png", surface: "#2d1315", ink: "#fbcc06", clock: "#fbcc06" },
];

const screens = ["Lock screen", "Home screen"] as const;
type Screen = (typeof screens)[number];

const apps: LucideIcon[] = [Calendar, Images, Map, Cloud, Mail, Settings];
const dock: LucideIcon[] = [Phone, MessageCircle, Camera, Music];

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
          <PhonePreview current={current} previous={previous} screen={screen} />
          <fieldset className="mt-6 flex justify-center gap-1">
            <legend className="sr-only">Screen to preview</legend>
            {screens.map((name) => (
              <label
                key={name}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--ink)]",
                  screen === name && "bg-[var(--ink)] text-[var(--surface)]"
                )}
              >
                <input
                  type="radio"
                  name="try-on-screen"
                  className="sr-only"
                  checked={screen === name}
                  onChange={() => setScreen(name)}
                />
                {name}
              </label>
            ))}
          </fieldset>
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

function PhonePreview({
  current,
  previous,
  screen,
}: {
  current: number;
  previous: number;
  screen: Screen;
}) {
  const now = useNow();
  const locked = screen === "Lock screen";
  const time = now
    ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false })
    : "9:41";
  const date = now
    ? now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })
    : "";

  return (
    <div
      role="img"
      aria-label={`${looks[current].title} wallpaper on a phone ${screen.toLowerCase()}`}
      className="relative mx-auto h-[420px] w-[206px] rounded-[44px] bg-black p-2 ring-1 ring-white/20 md:h-[530px] md:w-[258px]"
    >
      <div className="relative isolate h-full w-full overflow-hidden rounded-[36px]">
        {/* All stay mounted so switching never waits on a download. */}
        {looks.map(({ title, src }, index) => (
          <Image
            key={title}
            src={src}
            alt=""
            fill
            sizes="400px"
            className={cn(
              "object-cover",
              index === current
                ? "z-20 animate-[wallpaper-wipe_700ms_cubic-bezier(0.65,0,0.35,1)] motion-reduce:animate-none"
                : index === previous
                  ? "z-10"
                  : "z-0"
            )}
          />
        ))}

        <div className="absolute left-1/2 top-3 z-40 size-4 -translate-x-1/2 rounded-full bg-black" />

        <div
          style={{ color: looks[current].clock }}
          className={cn(
            "absolute inset-x-0 top-12 z-30 text-center transition-[opacity,translate,color] duration-500 motion-reduce:transition-none",
            !locked && "-translate-y-8 opacity-0"
          )}
        >
          <p className="text-sm font-medium md:text-base">{date || " "}</p>
          <p className="text-6xl md:text-7xl font-semibold leading-none tracking-tighter tabular-nums">
            {time}
          </p>
        </div>

        <div
          className={cn(
            "absolute inset-x-3 md:inset-x-4 bottom-7 z-30 transition-[opacity,translate] duration-500 motion-reduce:transition-none",
            locked && "translate-y-10 opacity-0"
          )}
        >
          <AppIcons icons={apps} />
          <div className="mt-6 rounded-[26px] bg-white/25 p-2.5 backdrop-blur-md">
            <AppIcons icons={dock} />
          </div>
        </div>

        <div className="absolute bottom-2 left-1/2 z-30 h-1 w-24 -translate-x-1/2 rounded-full bg-white/90" />
      </div>
    </div>
  );
}

function AppIcons({ icons }: { icons: LucideIcon[] }) {
  return (
    <div className="grid grid-cols-4 justify-items-center gap-y-4">
      {icons.map((Icon, index) => (
        <div
          key={index}
          className="grid size-8 place-items-center rounded-[11px] md:size-11 md:rounded-[14px] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-700"
        >
          <Icon className="size-4 md:size-5" />
        </div>
      ))}
    </div>
  );
}

// Null until mounted, so the server and browser render the same markup.
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}
