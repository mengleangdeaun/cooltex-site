import Image from "next/image";
import Link from "next/link";
import logo from "@/app/assets/cooltex-logo.png";
import type { Dictionary, Locale } from "@/content";
import { site } from "@/content/site";
import { TelegramIcon } from "./icons";
import { MobileMenu } from "./MobileMenu";

export function navLinks(lang: Locale, d: Dictionary) {
  return [
    { href: `/${lang}/automotive`, label: d.nav.automotive },
    { href: `/${lang}/architectural`, label: d.nav.architectural },
    { href: `/${lang}/films`, label: d.nav.films },
    { href: `/${lang}/sound-deadening`, label: d.nav.sound },
    { href: `/${lang}/dealers`, label: d.nav.dealers },
    { href: `/${lang}/faq`, label: d.nav.faq },
  ];
}

/** `path` = current page without locale, so the language switch keeps you on the same page. */
export function SiteHeader({ lang, d, path }: { lang: Locale; d: Dictionary; path: string }) {
  const other: Locale = lang === "en" ? "km" : "en";
  const links = navLinks(lang, d);
  const linkCls = "inline-flex min-h-11 items-center font-semibold text-fg no-underline hover:text-accent";

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
      <nav aria-label="Main" className="wrap flex min-h-[72px] items-center justify-between gap-4">
        <Link href={`/${lang}`} aria-label={d.nav.homeLabel} className="flex shrink-0 items-center">
          <Image src={logo} alt="" height={44} preload className="h-9 w-auto sm:h-11" />
        </Link>

        <ul className="m-0 hidden list-none gap-6 p-0 text-[15px] min-[1100px]:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={l.href === `/${lang}${path}` ? "page" : undefined} className={`${linkCls} aria-[current=page]:text-accent`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            href={`/${other}${path}`}
            hrefLang={other}
            lang={other}
            aria-label={d.nav.switchLangLabel}
            className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 font-semibold text-muted no-underline hover:text-accent"
          >
            {d.nav.switchLang}
          </Link>
          <a href={site.telegram} rel="noopener" className="btn hidden min-h-11 sm:inline-flex">
            <TelegramIcon />
            {d.nav.telegram}
          </a>
          <MobileMenu label={d.nav.menu}>
            <ul className="m-0 flex list-none flex-col gap-1 p-0 text-lg">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}
