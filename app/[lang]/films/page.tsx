import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import * as S from "@/components/sections";
import { breadcrumbSchema, filmsSchema, pageMeta } from "@/lib/seo";

const path = "/films";

export async function generateMetadata({ params }: PageProps<"/[lang]/films">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, d, path, d.pages.films.title, d.pages.films.description);
}

export default async function FilmsPage({ params }: PageProps<"/[lang]/films">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = { d, lang };

  return (
    <>
      <SiteHeader lang={lang} d={d} path={path} />
      <main id="main">
        <S.Compare {...p} as="h1" full />
        <S.Shades {...p} />
        <S.CtaBand d={d} title={d.contact.title} text={d.contact.lead} />
      </main>
      <JsonLd data={filmsSchema(d)} />
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, path: `/${lang}` }, { name: d.nav.films, path: `/${lang}${path}` }])} />
    </>
  );
}
