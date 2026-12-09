import type { Metadata } from "next";
import type { Dictionary, Locale } from "@/content";
import { SITE_URL, site, locales } from "@/content/site";
import { films, tx301 } from "@/content/films";

// app/opengraph-image.tsx sits outside the [lang] root layout, so it isn't auto-attached; link it explicitly.
const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Cooltex Cambodia — Less heat. More comfort." };

/** Canonical + hreflang + Open Graph for one page. `path` has no locale prefix ("" for home). */
export function pageMeta(lang: Locale, d: Dictionary, path: string, title: string, description: string): Metadata {
  const url = `/${lang}${path}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: { type: "website", url, siteName: site.name, title, description, locale: d.meta.ogLocale, images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

const BUSINESS_ID = `${SITE_URL}/#business`;
const brand = { "@type": "Brand", name: "Cooltex" };

/** Distributor + WebSite. The WebSite node is what Google reads for the site name shown in results. */
export function businessSchema(lang: Locale, d: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": BUSINESS_ID,
        name: site.name,
        legalName: site.company,
        description: d.meta.description,
        url: `${SITE_URL}/${lang}`,
        telephone: site.phone,
        image: `${SITE_URL}/opengraph-image`,
        logo: `${SITE_URL}/icon-512.png`,
        address: { "@type": "PostalAddress", ...site.address },
        areaServed: { "@type": "Country", name: "Cambodia" },
        brand,
        sameAs: [site.facebook, site.telegram],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: site.name,
        alternateName: ["Cooltex Window Films", "Cooltex"],
        inLanguage: locales,
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** A range becomes minValue/maxValue, the schema.org PropertyValue form. */
const prop = (name: string, v: number | [number, number], unitText: string) => ({
  "@type": "PropertyValue",
  name,
  ...(Array.isArray(v) ? { minValue: v[0], maxValue: v[1] } : { value: v }),
  unitText,
});

/** Window films as Products with their published specs. No `offers`: prices are quoted on request. */
export function filmsSchema(d: Dictionary) {
  const c = d.compare;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: films.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: `Cooltex ${f.model}`,
        ...(f.feature && { description: c.features[f.feature] }),
        brand,
        category: "Window film",
        additionalProperty: [prop(c.cols.uv, f.uv, "%"), prop(c.cols.ir, f.ir, "%"), prop(c.cols.years, f.years, c.yearsUnit)],
      },
    })),
  };
}

export function tx301Schema(d: Dictionary) {
  const s = d.sound.specs;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Cooltex ${tx301.model} ${d.sound.title}`,
    description: d.sound.lead,
    brand,
    image: `${SITE_URL}/images/tx301-box.jpg`,
    additionalProperty: [
      prop(s.thickness, tx301.thicknessMm, "mm"),
      prop(s.pack, tx301.sheetsPerBox, "sheets"),
      prop(s.area, tx301.areaM2, "m²"),
      prop(s.weight, tx301.weightKgM2, "kg/m²"),
    ],
  };
}

export function faqSchema(d: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}
