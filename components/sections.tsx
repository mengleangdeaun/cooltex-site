import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import architecture from "@/public/images/architecture.webp";
import architecture02 from "@/public/images/architecture-02.webp";
import architecturePoster from "@/public/images/architecture-poster.webp";
import carBeforeAfter from "@/public/images/car-before-after.webp";
import carWindow from "@/public/images/car_window.webp";
import dealer from "@/public/images/dealer.webp";
import driving from "@/public/images/driving.webp";
import office from "@/public/images/office.webp";
import office2 from "@/public/images/office-2.webp";
import drive from "@/public/images/drive.webp";
import safety from "@/public/images/safety.webp";
import tx301Box from "@/public/images/tx301-box.jpg";
import tx301Post from "@/public/images/tx301-post.webp";
import tx301Car from "@/public/images/tx301-car.webp";
import tx301Product from "@/public/images/tx301-product.jpg";
import tx301Sheets from "@/public/images/tx301-sheets.jpg";
import type { Dictionary, Locale } from "@/content";
import { films, span, tx301 } from "@/content/films";
import { site } from "@/content/site";
import { CheckIcon, PhoneIcon, TelegramIcon } from "./icons";

type P = { d: Dictionary; lang: Locale };
type H = "h1" | "h2";

/** Film darkness as navy over daylight: 80% VLT = light tint, 10% = near-opaque. */
const tint = (vlt: number) => `rgb(8 28 40 / ${(1 - vlt / 100).toFixed(2)})`;

/** Eyebrow + heading (+ lead). Sub-pages pass `as="h1"` so their first section owns the single h1. */
function Head({ eyebrow, title, lead, as: Tag = "h2" }: { eyebrow: string; title: string; lead?: string; as?: H }) {
  return (
    <div className="flex max-w-[720px] flex-col gap-4">
      <p className="eyebrow">{eyebrow}</p>
      <Tag className={Tag === "h1" ? "h1" : "h2"}>{title}</Tag>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

function ContactButtons({ d }: { d: Dictionary }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={site.telegram} rel="noopener" className="btn">
        <TelegramIcon /> {d.hero.ctaTelegram}
      </a>
      <a href={`tel:${site.phone}`} className="btn-ghost">
        <PhoneIcon /> {d.nav.call} {site.phoneDisplay}
      </a>
    </div>
  );
}

export function Hero({ d, lang }: P) {
  const h = d.hero;
  return (
    <section id="top" className="on-dark relative isolate overflow-hidden">
      <div className="wrap relative z-10 flex items-center pt-12 pb-10 lg:min-h-[640px] lg:py-24">
        <div className="flex min-w-0 flex-col gap-6 lg:max-w-[52%]">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="h1 text-[clamp(52px,7.5vw,104px)] leading-[0.95]">
            {h.title1}
            <br />
            <span className="text-ice">{h.title2}</span>
          </h1>
          <p className="lead max-w-[520px]">{h.lead}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={site.telegram} rel="noopener" className="btn">
              <TelegramIcon /> {h.ctaTelegram}
            </a>
            <Link href={`/${lang}/films`} className="btn-ghost">
              {h.ctaCompare}
            </Link>
          </div>
        </div>
      </div>
      {/* Landscape banner, full-bleed: under the text on phones (the headline stays the mobile LCP); from lg up it
          fills the right of the hero and fades into the navy. Anchored right, the crop drops the banner's
          baked-in logo and slogan (left ~40% of the file), leaving the couple. */}
      {/* `fill` + object-cover renders the banner wider than its box (~1.64x the box width on phones, ~1800px on
          desktop), so `sizes` gives the rendered width, not the box width, or the browser picks a blurry file. */}
      <div className="relative aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
        <Image
          src={carWindow}
          alt={h.photoAlt}
          fill
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 1800px, 164vw"
          className="object-cover object-right lg:object-[86%_50%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-navy to-transparent to-30% lg:bg-linear-to-r lg:to-40%" />
      </div>
    </section>
  );
}

export function Stats({ d }: P) {
  return (
    <section aria-label={d.trust.title} className="border-b border-line bg-raised">
      <ul className="wrap m-0 grid list-none gap-6 py-8 sm:grid-cols-3">
        {d.stats.map((s) => (
          <li key={s.label} className="flex flex-col">
            <strong className="text-[clamp(26px,3vw,36px)] leading-tight font-extrabold">{s.value}</strong>
            <span className="text-muted">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Trust({ d }: P) {
  const t = d.trust;
  return (
    <section id="trust" className="border-b border-line">
      <div className="wrap section-y flex flex-col gap-10">
        <h2 className="h2">{t.title}</h2>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((it) => (
            <li key={it.title} className="card flex flex-col gap-2 p-6">
              <span className="flex size-9 items-center justify-center rounded-full bg-raised text-accent">
                <CheckIcon />
              </span>
              <strong className="text-lg">{it.title}</strong>
              <span className="text-[15px] text-muted">{it.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const appPhotos = { automotive: drive, architectural: architecture, specialty: safety };

export function Applications({ d, lang }: P) {
  const a = d.apps;
  return (
    <section id="applications" className="border-b border-line bg-raised">
      <div className="wrap section-y flex flex-col gap-10">
        <Head eyebrow={a.eyebrow} title={a.title} lead={a.lead} />
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {a.items.map((it) => {
            const href = it.key === "specialty" ? `/${lang}#contact` : `/${lang}/${it.key}`;
            return (
              <li key={it.key} className="card border-none group relative flex flex-col overflow-hidden">
                <Image
                  src={appPhotos[it.key as keyof typeof appPhotos]}
                  alt={it.alt}
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="m-0 text-2xl font-extrabold tracking-tight">
                    {/* Stretched link: the whole card is clickable, one link per card for screen readers. */}
                    <Link href={href} className="text-fg no-underline after:absolute after:inset-0 group-hover:text-accent">
                      {it.title}
                    </Link>
                  </h3>
                  <p className="m-0 flex-1 text-muted">{it.text}</p>
                  <span aria-hidden="true" className="font-semibold text-accent">
                    {a.more} →
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function FilmTable({ d }: { d: Dictionary }) {
  const c = d.compare;
  return (
    <div role="region" aria-label={c.regionLabel} tabIndex={0} className="card overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left tabular-nums">
        <caption className="sr-only">{c.caption}</caption>
        <thead className="bg-navy text-white">
          <tr>
            {[c.cols.model, c.cols.uv, c.cols.ir, c.cols.years, c.cols.notes].map((h) => (
              <th key={h} scope="col" className="px-5 py-4 text-[15px] font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {films.map((f) => (
            <tr key={f.model} className="border-t border-line">
              <th scope="row" className="px-5 py-4 font-bold whitespace-nowrap">
                {f.model}
              </th>
              <td className="px-5 py-4">{f.uv}%</td>
              <td className="px-5 py-4 font-semibold whitespace-nowrap">{span(f.ir)}%</td>
              <td className="px-5 py-4 whitespace-nowrap">
                {span(f.years)} {c.yearsUnit}
              </td>
              <td className="px-5 py-4 text-muted">{[f.feature && c.features[f.feature], f.variants].filter(Boolean).join(" · ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Compare({ d, lang, as, full }: P & { as?: H; full?: boolean }) {
  const c = d.compare;
  return (
    <section id="compare" className="border-b border-line">
      <div className="wrap section-y flex flex-col gap-10">
        <Head eyebrow={c.eyebrow} title={c.title} lead={c.lead} as={as} />
        <FilmTable d={d} />
        <p className="m-0 text-sm text-muted">{c.note}</p>
        {full ? (
          <>
            <dl className="m-0 grid gap-5 sm:grid-cols-2">
              {c.terms.map((t) => (
                <div key={t.term} className="card p-6">
                  <dt className="text-lg font-bold">{t.term}</dt>
                  <dd className="m-0 mt-1 text-muted">{t.text}</dd>
                </div>
              ))}
            </dl>
            <a href={site.brochure} rel="noopener" className="btn-ghost self-start">
              {c.brochure}
            </a>
          </>
        ) : (
          <Link href={`/${lang}/films`} className="btn-ghost self-start">
            {c.seeAll}
          </Link>
        )}
      </div>
    </section>
  );
}

export function Shades({ d }: P) {
  const s = d.shades;
  return (
    <section id="shades" className="border-b border-line bg-raised">
      <div className="wrap section-y flex flex-col gap-10">
        <Head eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {s.bands.map((b) => (
            <li key={b.name} className="card flex flex-col overflow-hidden">
              <div aria-hidden="true" className="h-20 bg-linear-to-b from-[#bfeaff] to-[#7cc3e6]">
                <div className="h-full" style={{ background: tint((b.min + Math.min(b.max, 80)) / 2) }} />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="m-0 text-2xl font-extrabold">
                  {b.name} <span className="text-base font-semibold text-muted">· {b.range}</span>
                </h3>
                <p className="m-0 flex-1 text-muted">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Generic titled grid of short cards (why / benefits / dealer offer). */
export function CardGrid({ title, items, tone }: { title: string; items: { title: string; text: string }[]; tone?: "raised" }) {
  return (
    <section className={`border-b border-line ${tone === "raised" ? "bg-raised" : ""}`}>
      <div className="wrap section-y flex flex-col gap-10">
        <h2 className="h2">{title}</h2>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <li key={it.title} className="card flex flex-col gap-2 p-6">
              <strong className="text-lg">{it.title}</strong>
              <span className="text-muted">{it.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Steps({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  return (
    <section className="border-b border-line">
      <div className="wrap section-y flex flex-col gap-10">
        <h2 className="h2">{title}</h2>
        <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.title} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy text-lg font-extrabold text-ice">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <strong className="text-lg">{it.title}</strong>
                <span className="text-muted">{it.text}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Sub-page opener: breadcrumb, the page's h1, lead and the two contact actions. */
export function PageHero({
  d,
  lang,
  eyebrow,
  title,
  lead,
  children,
  image,
}: P & { eyebrow: string; title: string; lead: string; children?: ReactNode; image?: Photo }) {
  const text = (
    <div className="flex min-w-0 flex-col gap-6">
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap gap-2 p-0 text-sm text-muted">
          <li>
            <Link href={`/${lang}`} className="text-muted">
              {d.nav.home}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{eyebrow}</li>
        </ol>
      </nav>
      <h1 className="h1 max-w-[900px]">{title}</h1>
      <p className="lead">{lead}</p>
      {children ?? <ContactButtons d={d} />}
    </div>
  );
  return (
    <section className="border-b border-line bg-raised">
      {image ? (
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
          {text}
          {/* LCP on these pages. Posters carry baked-in text: shown whole, never cropped. */}
          <Image
            src={image.src}
            alt={image.alt}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 460px, 100vw"
            className="mx-auto max-h-[560px] w-auto max-w-full rounded-xl"
          />
        </div>
      ) : (
        <div className="wrap py-14 md:py-20">{text}</div>
      )}
    </section>
  );
}

export type Photo = { src: StaticImageData; alt: string };

/** Static photo sets per page, paired with the dictionary's alt texts in the page files. */
export const photos = {
  driving,
  carWindow,
  carBeforeAfter,
  architecturePoster,
  office,
  office2,
  architecture02,
  dealer,
};

/** One justified row: each item's flex-grow is its aspect ratio, so all share one height and none is cropped. */
export function Gallery({ label, items }: { label: string; items: Photo[] }) {
  return (
    <section aria-label={label} className="border-b border-line bg-raised">
      <ul className="wrap section-y m-0 flex list-none flex-col gap-6 sm:flex-row">
        {items.map((g) => (
          <li key={g.alt} className="min-w-0" style={{ flex: g.src.width / g.src.height }}>
            <Image src={g.src} alt={g.alt} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-xl" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpecList({ d }: { d: Dictionary }) {
  const s = d.sound.specs;
  const rows = [
    [s.model, tx301.model],
    [s.thickness, `${tx301.thicknessMm} mm`],
    [s.sheet, `${tx301.sheetMm[0]} × ${tx301.sheetMm[1]} mm`],
    [s.pack, String(tx301.sheetsPerBox)],
    [s.area, `${tx301.areaM2} m²`],
    [s.weight, `${tx301.weightKgM2} kg/m²`],
    [s.peel, `≥ ${tx301.peelNcm} N/cm`],
    [s.shelf, `${tx301.shelfLifeYears} yrs*`],
  ];
  return (
    <dl className="m-0">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 border-b border-line py-3">
          <dt className="text-muted">{k}</dt>
          <dd className="m-0 text-right font-bold tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SoundTeaser({ d, lang }: P) {
  const s = d.sound;
  return (
    <section id="sound" className="border-b border-line">
      <div className="wrap section-y grid items-center gap-12 md:grid-cols-2">
        <Image
          src={tx301Box}
          alt={s.photos.box}
          sizes="(min-width: 768px) 560px, 100vw"
          className="w-full rounded-xl bg-raised"
        />
        <div className="flex flex-col gap-6">
          <Head eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
          <Link href={`/${lang}/sound-deadening`} className="btn self-start">
            {s.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SoundFull({ d }: P) {
  const s = d.sound;
  const gallery = [
    { src: tx301Sheets, alt: s.photos.sheets },
    { src: tx301Car , alt: s.photos.car },
    { src: tx301Product, alt: s.photos.product },
  ];
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap section-y grid gap-12 md:grid-cols-2">
          {/* LCP on this page: fetch it early. */}
          <Image src={tx301Post} alt={s.photos.box} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 560px, 100vw" className="w-full rounded-xl bg-raised" />
          <div className="flex flex-col gap-4">
            <SpecList d={d} />
            <p className="m-0 text-sm text-muted">* {s.shelfNote}</p>
          </div>
        </div>
      </section>
      <section aria-label={s.galleryLabel} className="border-b border-line bg-raised">
        <ul className="wrap section-y m-0 grid list-none gap-6 sm:grid-cols-3">
          {gallery.map((g) => (
            <li key={g.alt}>
              <Image src={g.src} alt={g.alt} sizes="(min-width: 640px) 380px, 100vw" className="aspect-[4/3] w-full rounded-xl bg-surface object-contain" />
            </li>
          ))}
        </ul>
      </section>
      <section className="border-b border-line">
        <div className="wrap section-y grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="h2">{s.featuresTitle}</h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {s.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-1 text-accent">
                    <CheckIcon />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <h3 className="m-0 mt-4 text-xl font-bold">{s.usesTitle}</h3>
            <p className="m-0 text-muted">{s.uses}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="h2">{s.installTitle}</h2>
            <ol className="m-0 flex flex-col gap-3 pl-6">
              {s.install.map((step) => (
                <li key={step} className="pl-1">
                  {step}
                </li>
              ))}
            </ol>
            <p className="m-0 text-muted">{s.installNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}

export function Warranty({ d }: P) {
  const w = d.warranty;
  return (
    <section id="warranty" className="border-b border-line">
      <div className="wrap section-y grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <Head eyebrow={w.eyebrow} title={w.title} />
        <div className="flex flex-col gap-4">
          <p className="m-0 text-lg">{w.text}</p>
          <p className="m-0 text-muted">{w.keep}</p>
        </div>
      </div>
    </section>
  );
}

/** Navy call-to-action band with the contact buttons; `children` goes under the text (e.g. a checklist). */
export function CtaBand({ d, title, text, children }: { d: Dictionary; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="on-dark">
      <div className="wrap section-y flex flex-wrap items-center justify-between gap-8">
        <div className="flex max-w-[640px] flex-col gap-4">
          <h2 className="h2">{title}</h2>
          {text && <p className="m-0 text-muted">{text}</p>}
          {children}
        </div>
        <ContactButtons d={d} />
      </div>
    </section>
  );
}

export function DealerBanner({ d, lang }: P) {
  const b = d.dealer;
  return (
    <section id="dealers" className="on-dark">
      <div className="wrap section-y flex flex-wrap items-center justify-between gap-8">
        <div className="flex max-w-[640px] flex-col gap-4">
          <p className="eyebrow">{b.eyebrow}</p>
          <h2 className="h2">{b.title}</h2>
          <p className="m-0 text-muted">{b.text}</p>
        </div>
        <Link href={`/${lang}/dealers`} className="btn">
          {b.cta}
        </Link>
      </div>
    </section>
  );
}

export function Faq({ d, as }: P & { as?: H }) {
  const f = d.faq;
  return (
    <section id="faq" className="border-b border-line bg-raised">
      <div className="wrap section-y grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col gap-4">
          <Head eyebrow={f.eyebrow} title={f.title} as={as} />
          <p className="m-0 text-muted">{f.lead}</p>
        </div>
        {/* Native <details>: zero JS, and every answer stays in the HTML for search and answer engines. */}
        <div className="flex min-w-0 flex-col border-t border-line">
          {f.items.map((it, i) => (
            <details key={it.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold hover:text-accent [&::-webkit-details-marker]:hidden">
                <span>{it.q}</span>
                <span aria-hidden="true" className="flex-none text-2xl text-accent">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="m-0 pr-10 pb-6 text-muted">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ d }: P) {
  const c = d.contact;
  return (
    <section id="contact">
      <div className="wrap section-y flex flex-col gap-6">
        <Head eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <ContactButtons d={d} />
      </div>
    </section>
  );
}
