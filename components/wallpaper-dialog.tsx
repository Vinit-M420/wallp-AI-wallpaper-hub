"use client";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { PhonePreview, ScreenToggle, type Screen } from "@/components/phone-preview";
import type { Wallpaper } from "@/components/wallpapers";

const roundButton =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-[var(--ink)]/40 transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]";

export function WallpaperDialog({
  looks,
  startAt,
  onClose,
}: {
  looks: Wallpaper[];
  startAt: number;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [{ current, previous }, setPick] = useState({ current: startAt, previous: startAt });
  const [screen, setScreen] = useState<Screen>("Lock screen");
  const look = looks[current];

  // showModal gives us Escape, focus trapping and focus return.
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  const step = (by: number) =>
    setPick(({ current }) => ({
      current: (current + by + looks.length) % looks.length,
      previous: current,
    }));

  const onKeyDown = (event: KeyboardEvent) => {
    // Arrow keys already switch screens while the toggle has focus.
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="wallpaper-title"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === ref.current && ref.current.close()}
      style={{ "--surface": look.surface, "--ink": look.ink } as CSSProperties}
      className="m-auto max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-[56rem] overflow-y-auto rounded-[40px] bg-[var(--surface)] text-[var(--ink)]
      transition-colors duration-700 backdrop:bg-black/60 backdrop:backdrop-blur-md motion-reduce:transition-none"
    >
      <div className="relative grid gap-6 p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-12">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className={`${roundButton} absolute right-5 top-5 z-10`}
        >
          <X className="size-5" />
        </button>

        <div className="flex flex-col md:justify-between">
          <h2
            id="wallpaper-title"
            aria-live="polite"
            className="pr-14 text-3xl font-medium tracking-tighter text-balance md:pr-0 md:text-5xl lg:text-6xl"
          >
            {look.title}
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={look.wallp}
              // The .png files in public/ hold JPEG data, so name the download to match.
              download={`wallp-${look.title.toLowerCase().replaceAll(" ", "-")}.jpg`}
              className="flex items-center gap-2 rounded-2xl bg-[var(--ink)] px-5 py-3 font-medium text-[var(--surface)] transition-colors duration-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              <Download className="size-5" />
              Download
            </a>
            {looks.length > 1 && (
              <>
                <button type="button" aria-label="Previous wallpaper" onClick={() => step(-1)} className={roundButton}>
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" aria-label="Next wallpaper" onClick={() => step(1)} className={roundButton}>
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="md:mr-16">
          <PhonePreview looks={looks} current={current} previous={previous} screen={screen} />
          <ScreenToggle name="dialog-screen" screen={screen} onChange={setScreen} />
        </div>
      </div>
    </dialog>
  );
}
