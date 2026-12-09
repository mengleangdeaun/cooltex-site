import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/content";
import { SITE_URL, locales, site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar, SiteFooter } from "@/components/SiteFooter";
import { businessSchema } from "@/lib/seo";
import "../globals.css";

// Latin face: self-hosted by next/font at build time. Khmer faces live in public/fonts (see globals.css).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });

// Build fails if any route stops being fully static.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#081c28", colorScheme: "light" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.meta.title, template: `%s | ${site.name}` },
    description: d.meta.description,
    applicationName: site.name,
    // Served from public/ so URLs stay unhashed: Google needs a stable favicon URL across deploys.
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: "/apple-icon.png",
    },
    formatDetection: { telephone: false },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <html lang={lang} className={inter.variable}>
      <head>
        {lang === "km" && (
          <>
            <link rel="preload" href="/fonts/noto-sans-khmer-v1.woff2" as="font" type="font/woff2" crossOrigin="" />
            <link rel="preload" href="/fonts/kantumruy-pro-khmer-v1.woff2" as="font" type="font/woff2" crossOrigin="" />
          </>
        )}
      </head>
      {/* Bottom padding on phones: room for the fixed Call / Telegram bar. */}
      <body className="pb-16 sm:pb-0">
        <a
          href="#main"
          className="sr-only z-30 rounded bg-fg px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {d.nav.skip}
        </a>
        {children}
        <SiteFooter lang={lang} d={d} />
        <MobileBar d={d} />
        <JsonLd data={businessSchema(lang, d)} />
      </body>
    </html>
  );
}
