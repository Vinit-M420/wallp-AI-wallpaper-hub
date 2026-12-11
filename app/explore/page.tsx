import { SiteFooter } from "@/components/footer";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { WallpaperGallery } from "@/components/wallpaper-gallery";

export default function Explore() {
  return (
    <div className="min-h-screen bg-white pt-20 font-sans dark:bg-black">
      <header className="px-4 pb-8 pt-12 text-center">
        <h1
          className="inline-block bg-gradient-to-br from-black from-30% to-black/40 bg-clip-text pb-1 text-4xl font-medium tracking-tighter
          text-transparent dark:from-white dark:to-white/40 lg:text-6xl"
        >
          Explore Collection
        </h1>
        <p className="mt-4 text-base text-gray-600 dark:text-gray-400 md:text-lg">
          Find one by color, then see it on a phone before you download it.
        </p>
      </header>

      <main>
        <WallpaperGallery />
        <div className="pb-16 text-center">
          <TypingAnimation
            className="inline-block bg-gradient-to-br from-black from-30% to-black/40 bg-clip-text text-md font-medium tracking-tighter
            text-transparent dark:from-white dark:to-white/40 md:text-xl lg:text-3xl"
            startOnView
          >
            More Soon to Come
          </TypingAnimation>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
