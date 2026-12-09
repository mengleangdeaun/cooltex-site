import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import * as S from "@/components/sections";
import { breadcrumbSchema, filmsSchema, pageMeta } from "@/lib/seo";

const path = "/automotive";

export async function generateMetadata({ params }: PageProps<"/[lang]/automotive">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, d, path, d.pages.automotive.title, d.pages.automotive.description);
}

export default async function AutomotivePage({ params }: PageProps<"/[lang]/automotive">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = { d, lang };
  const pg = d.pages.automotive;

  return (
    <>
      <SiteHeader lang={lang} d={d} path={path} />
      <main id="main">
        <S.PageHero {...p} eyebrow={pg.eyebrow} title={pg.h1} lead={pg.lead} image={{ src: S.photos.driving, alt: pg.photos.hero }} />
        <S.CardGrid title={pg.whyTitle} items={pg.why} />
        <S.Gallery
          label={pg.photos.galleryLabel}
          items={[
            { src: S.photos.carWindow, alt: pg.photos.banner },
            { src: S.photos.carBeforeAfter, alt: pg.photos.beforeAfter },
          ]}
        />
        <S.Shades {...p} />
        <S.Compare {...p} />
        <S.Steps title={pg.stepsTitle} items={pg.steps} />
        <S.Warranty {...p} />
        <S.Contact {...p} />
      </main>
      <JsonLd data={filmsSchema(d)} />
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, path: `/${lang}` }, { name: d.nav.automotive, path: `/${lang}${path}` }])} />
    </>
  );
}
