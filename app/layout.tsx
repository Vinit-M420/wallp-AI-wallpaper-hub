import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Inter as FontSans } from "next/font/google";
import Navbar from "@/components/navbar";


const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});


export const metadata: Metadata = {
  title: "wallp",
  description: "Your friendly AI Wallpaper Destination",
  icons: [
    {
      rel: "icon",
      url: "/wplogo.ico",
      type: "image/x-icon",
      sizes: "32x32",
    },
    {
      rel: "icon",
      url: "/wplogo.ico",
      type: "image/png",
      sizes: "32x32",
    },
    {
      rel: "apple-touch-icon",
      url: "/wplogo.ico",
      sizes: "180x180",
    },
  ],
};

// Runs before the first paint, so the page never flashes the wrong theme.
// Uses the saved choice, or the system setting if there isn't one.
const themeScript = `(function () {
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var dark = saved === "dark" ||
    (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* <link rel="icon" href="/wplogo.png" type="image/png" sizes="32x32" />
      <link rel="apple-touch-icon" href="/wplogo.png" sizes="180x180" /> */}
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
