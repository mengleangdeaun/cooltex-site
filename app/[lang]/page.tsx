import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import * as S from "@/components/sections";
import { faqSchema, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  const meta = pageMeta(lang, d, "", d.meta.title, d.meta.description);
  return { ...meta, title: { absolute: d.meta.title } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = { d, lang };

  return (
    <>
      <SiteHeader lang={lang} d={d} path="" />
      <main id="main">
        <S.Hero {...p} />
        <S.Stats {...p} />
        <S.Applications {...p} />
        <S.Compare {...p} />
        <S.Trust {...p} />
        <S.SoundTeaser {...p} />
        <S.Warranty {...p} />
        <S.DealerBanner {...p} />
        <S.Faq {...p} />
        <S.Contact {...p} />
      </main>
      <JsonLd data={faqSchema(d)} />
    </>
  );
}
