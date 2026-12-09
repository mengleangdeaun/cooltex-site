import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import * as S from "@/components/sections";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const path = "/dealers";

export async function generateMetadata({ params }: PageProps<"/[lang]/dealers">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, d, path, d.pages.dealers.title, d.pages.dealers.description);
}

export default async function DealersPage({ params }: PageProps<"/[lang]/dealers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = { d, lang };
  const pg = d.pages.dealers;

  return (
    <>
      <SiteHeader lang={lang} d={d} path={path} />
      <main id="main">
        <S.PageHero {...p} eyebrow={pg.eyebrow} title={pg.h1} lead={pg.lead} image={{ src: S.photos.dealer, alt: pg.photo }} />
        <S.CardGrid title={pg.offerTitle} items={pg.offer} />
        <S.Compare {...p} />
        <S.CtaBand d={d} title={pg.askTitle}>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {pg.ask.map((a) => (
              <li key={a} className="flex gap-3">
                <span className="mt-1 text-ice">
                  <CheckIcon />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </S.CtaBand>
      </main>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, path: `/${lang}` }, { name: d.nav.dealers, path: `/${lang}${path}` }])} />
    </>
  );
}
