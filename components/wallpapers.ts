export type WallpaperColor = "blue" | "green" | "red" | "yellow";

export interface Wallpaper {
  title: string;
  wallp: string;
  /** Colors it is listed under on the explore page. */
  colors: WallpaperColor[];
  /** Panel and icon colors, sampled from the image. */
  surface: string;
  ink: string;
  /** Lock screen clock color. Has to read against the top of the image. */
  clock: string;
}

// The hero rows use the first ten, in this order.
export const wallpapers: Wallpaper[] = [
  {
    title: "Grand Canyon",
    wallp: "/grandcanyon.png",
    colors: ["red"],
    surface: "#8c311b",
    ink: "#ffe3c4",
    clock: "#641e12",
  },
  {
    title: "Bengal Tiger",
    wallp: "/bengaltiger.png",
    colors: ["green"],
    surface: "#2e5010",
    ink: "#e9f5c9",
    clock: "#f1f8dc",
  },
  {
    title: "Breath of the Wild",
    wallp: "/botw.png",
    colors: ["green", "yellow"],
    surface: "#fae8b8",
    ink: "#3b3a12",
    clock: "#4a3a12",
  },
  {
    title: "Iceland",
    wallp: "/iceland-black-beach.png",
    colors: ["green", "blue"],
    surface: "#0a2933",
    ink: "#b5f5e6",
    clock: "#d6fff5",
  },
  {
    title: "Metro",
    wallp: "/metro.jpg",
    colors: ["blue"],
    surface: "#0c2636",
    ink: "#8fdcf7",
    clock: "#e3f7ff",
  },
  {
    title: "NYC",
    wallp: "/nyc.png",
    colors: ["blue"],
    surface: "#70cae8",
    ink: "#132934",
    clock: "#132934",
  },
  {
    title: "Porsche",
    wallp: "/porsche.png",
    colors: ["red"],
    surface: "#aa2e32",
    ink: "#fff1ef",
    clock: "#3a0f10",
  },
  {
    title: "Snow Landscape",
    wallp: "/snow.png",
    colors: ["blue"],
    surface: "#27598c",
    ink: "#e6f2fc",
    clock: "#0e2f53",
  },
  {
    title: "Tea Plantation",
    wallp: "/teaplantation.png",
    colors: ["green"],
    surface: "#84b90c",
    ink: "#10290a",
    clock: "#174c08",
  },
  {
    title: "NYC at dusk",
    wallp: "/nyclit.png",
    colors: ["blue"],
    surface: "#2fbce4",
    ink: "#061c26",
    clock: "#061c26",
  },
  {
    title: "Mustang",
    wallp: "/mustang.png",
    colors: ["yellow"],
    surface: "#f0c516",
    ink: "#0d0f10",
    clock: "#0d0f10",
  },
  {
    title: "Hong Kong",
    wallp: "/hongkong.png",
    colors: ["red", "yellow"],
    surface: "#2d1315",
    ink: "#fbcc06",
    clock: "#fbcc06",
  },
];
