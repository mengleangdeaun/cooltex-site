import Image from "next/image";
import Link from "next/link";
import logo from "@/app/assets/cooltex-logo.png";
import type { Dictionary, Locale } from "@/content";
import { site } from "@/content/site";
import { FacebookIcon, PhoneIcon, TelegramIcon } from "./icons";
import { navLinks } from "./SiteHeader";

export function SiteFooter({ lang, d }: { lang: Locale; d: Dictionary }) {
  return (
    <footer className="border-t border-line bg-raised">
      <div className="wrap flex flex-wrap justify-between gap-10 py-12">
        <div className="flex max-w-[420px] flex-col gap-3">
          {/* alt="": the tagline and trademark line name the brand. */}
          <Image src={logo} alt="" height={44} className="h-11 w-auto self-start" />
          <p className="m-0 text-sm text-muted">{d.footer.trademark}</p>
          <p className="m-0 text-sm text-muted">
            {d.footer.distributor} {site.company}.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-x-8 p-0 text-[15px]">
          {navLinks(lang, d).map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 text-[15px]">
          <a href={`tel:${site.phone}`} className="inline-flex min-h-11 items-center gap-2 text-fg">
            <PhoneIcon /> {site.phoneDisplay}
          </a>
          <a href={site.telegram} rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-fg">
            <TelegramIcon /> Telegram
          </a>
          <a href={site.facebook} rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-fg">
            <FacebookIcon /> Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Fixed Call / Telegram bar on phones: the two actions that turn a visit into a quote. */
export function MobileBar({ d }: { d: Dictionary }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-2 border-t border-line bg-surface p-2 sm:hidden">
      <a href={`tel:${site.phone}`} className="btn-ghost min-h-12">
        <PhoneIcon /> {d.nav.call}
      </a>
      <a href={site.telegram} rel="noopener" className="btn min-h-12">
        <TelegramIcon /> {d.nav.telegram}
      </a>
    </div>
  );
}
