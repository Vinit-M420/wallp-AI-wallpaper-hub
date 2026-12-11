"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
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
import type { Wallpaper } from "@/components/wallpapers";
import { cn } from "@/lib/utils";

const screens = ["Lock screen", "Home screen"] as const;
export type Screen = (typeof screens)[number];

const apps: LucideIcon[] = [Calendar, Images, Map, Cloud, Mail, Settings];
const dock: LucideIcon[] = [Phone, MessageCircle, Camera, Music];

// Both components take their colors from --surface and --ink on a parent.

export function ScreenToggle({
  name,
  screen,
  onChange,
}: {
  name: string;
  screen: Screen;
  onChange: (screen: Screen) => void;
}) {
  return (
    <fieldset className="mt-6 flex justify-center gap-1">
      <legend className="sr-only">Screen to preview</legend>
      {screens.map((option) => (
        <label
          key={option}
          className={cn(
            "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
            "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--ink)]",
            screen === option && "bg-[var(--ink)] text-[var(--surface)]"
          )}
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={screen === option}
            onChange={() => onChange(option)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}

export function PhonePreview({
  looks,
  current,
  previous,
  screen,
}: {
  looks: Wallpaper[];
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
        {looks.map(({ title, wallp }, index) => (
          <Image
            key={title}
            src={wallp}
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
