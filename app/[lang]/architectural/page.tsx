import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import * as S from "@/components/sections";
import { breadcrumbSchema, filmsSchema, pageMeta } from "@/lib/seo";

const path = "/architectural";

export async function generateMetadata({ params }: PageProps<"/[lang]/architectural">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, d, path, d.pages.architectural.title, d.pages.architectural.description);
}

export default async function ArchitecturalPage({ params }: PageProps<"/[lang]/architectural">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = { d, lang };
  const pg = d.pages.architectural;

  return (
    <>
      <SiteHeader lang={lang} d={d} path={path} />
      <main id="main">
        <S.PageHero {...p} eyebrow={pg.eyebrow} title={pg.h1} lead={pg.lead} image={{ src: S.photos.architecturePoster, alt: pg.photos.hero }} />
        <S.CardGrid title={pg.benefitsTitle} items={pg.benefits} />
        <S.Gallery
          label={pg.photos.galleryLabel}
          items={[
            { src: S.photos.office, alt: pg.photos.office },
            { src: S.photos.office2, alt: pg.photos.office2 },
            { src: S.photos.architecture02, alt: pg.photos.home },
          ]}
        />
        <S.Compare {...p} />
        <S.CtaBand d={d} title={pg.surveyTitle} text={pg.survey} />
        <S.Warranty {...p} />
        <S.Contact {...p} />
      </main>
      <JsonLd data={filmsSchema(d)} />
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, path: `/${lang}` }, { name: d.nav.architectural, path: `/${lang}${path}` }])} />
    </>
  );
}
