import { Instagram, Mail, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { name: "Explore", href: "/explore" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Log in", href: "/login" },
  // Links with an empty href stay hidden. Fill one in once its page exists.
  { name: "FAQ", href: "" },
  { name: "Terms", href: "" },
  { name: "Privacy", href: "" },
].filter(({ href }) => href);

const footerSocials = [
  // Hidden until they have a real address, e.g. "mailto:hello@example.com".
  { name: "Instagram", href: "", icon: Instagram },
  { name: "Twitter", href: "", icon: Twitter },
  { name: "Email", href: "", icon: Mail },
].filter(({ href }) => href);

const linkStyle =
  "rounded-sm text-gray-600 transition-colors duration-200 hover:text-black dark:text-gray-400 dark:hover:text-white";

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto w-full max-w-[80rem] px-8">
        <div className="flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex w-fit items-center gap-2">
              <Image
                alt=""
                width={32}
                height={32}
                src="/wplogo.png"
                className="block h-8 w-8 rounded-xl dark:hidden"
              />
              <Image
                alt=""
                width={32}
                height={32}
                src="/wplogo-white.png"
                className="hidden h-8 w-8 rounded-xl dark:block"
              />
              <span className="text-2xl font-semibold tracking-tighter text-black dark:text-white">
                wallp
              </span>
            </Link>
            <p className="max-w-xs text-gray-600 dark:text-gray-400">
              Transform your phone with stunning AI-crafted wallpapers that
              bring a splash of unique style to every day!
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 md:pt-1">
              {footerLinks.map(({ name, href }) => (
                <li key={name}>
                  <Link href={href} className={linkStyle}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Copyright © {new Date().getFullYear()} Vinit Motghare. All Rights
            Reserved.
          </p>
          {footerSocials.length > 0 && (
            <ul className="flex gap-5">
              {footerSocials.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a href={href} aria-label={name} className={linkStyle}>
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
