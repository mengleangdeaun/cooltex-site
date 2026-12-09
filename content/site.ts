// Language-independent business facts. Single source for pages, JSON-LD, sitemap and llms.txt.
// [BRACKETED] values are launch placeholders: the "no placeholder content left" e2e test blocks launch until replaced.
export const SITE_URL = "https://www.cooltexfilms.com";

export const site = {
  /** The website name Google shows in search results (WebSite JSON-LD, og:site_name, <title>). */
  name: "Cooltex Cambodia",
  /** Legal/trading name of the distributor, shown in the footer and JSON-LD. */
  company: "Cooltex Cambodia",
  phone: "0762222159",
  phoneDisplay: "0762222159",
  telegram: "https://t.me/cooltexcambodia",
  facebook: "https://www.facebook.com/Cooltex.UVfilm",
  /** City only: no street address or map is published. */
  address: {
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  /** Brand owner, per the Singapore trademark registration. */
  brandOwner: "Daniel Emrick International Pte. Ltd.",
  trademarkNo: "40201919690S",
  brochure: "https://www.daniel-emrick.com/_files/ugd/11247b_09c8caa10c9245f5abe2b7967cc6a699.pdf",
} as const;

export const locales = ["en", "km"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Every path (without locale) the site serves. Used by sitemap + tests. */
export const paths = ["", "/automotive", "/architectural", "/films", "/sound-deadening", "/dealers", "/faq"];
