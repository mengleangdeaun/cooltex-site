import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import * as S from "@/components/sections";
import { breadcrumbSchema, pageMeta, tx301Schema } from "@/lib/seo";

const path = "/sound-deadening";

export async function generateMetadata({ params }: PageProps<"/[lang]/sound-deadening">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, d, path, d.pages.sound.title, d.pages.sound.description);
}

export default async function SoundPage({ params }: PageProps<"/[lang]/sound-deadening">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = { d, lang };

  return (
    <>
      <SiteHeader lang={lang} d={d} path={path} />
      <main id="main">
        <S.PageHero {...p} eyebrow={d.sound.eyebrow} title={d.sound.title} lead={d.sound.lead} />
        <S.SoundFull {...p} />
        <S.Contact {...p} />
      </main>
      <JsonLd data={tx301Schema(d)} />
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, path: `/${lang}` }, { name: d.nav.sound, path: `/${lang}${path}` }])} />
    </>
  );
}
