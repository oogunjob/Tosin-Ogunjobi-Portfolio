import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { DATA } from "@/data/resume";
import "./globals.css";
import "./site.css";

const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-sans",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mono",
});

const title = "Tosin Ogunjobi | Software Engineer";

export const viewport: Viewport = { themeColor: "#F5EFE1", colorScheme: "light" };

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: { default: title, template: "%s | Tosin Ogunjobi" },
  description: DATA.description,
  keywords: ["Tosin Ogunjobi", "Software Engineer", "Backend Engineer", "API Developer", "Distributed Systems", "Bitcoin Developer", "Mobile Developer", "Seattle"],
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  alternates: { canonical: "/" },
  openGraph: { title, description: DATA.description, url: "/", siteName: DATA.name, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description: DATA.description, creator: "@tosinxogunjobi" },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicons/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/favicons/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicons/favicon-96x96.png?v=3", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/favicons/apple-icon-57x57.png?v=3", sizes: "57x57", type: "image/png" },
      { url: "/favicons/apple-icon-60x60.png?v=3", sizes: "60x60", type: "image/png" },
      { url: "/favicons/apple-icon-72x72.png?v=3", sizes: "72x72", type: "image/png" },
      { url: "/favicons/apple-icon-76x76.png?v=3", sizes: "76x76", type: "image/png" },
      { url: "/favicons/apple-icon-114x114.png?v=3", sizes: "114x114", type: "image/png" },
      { url: "/favicons/apple-icon-120x120.png?v=3", sizes: "120x120", type: "image/png" },
      { url: "/favicons/apple-icon-144x144.png?v=3", sizes: "144x144", type: "image/png" },
      { url: "/favicons/apple-icon-152x152.png?v=3", sizes: "152x152", type: "image/png" },
      { url: "/favicons/apple-icon-180x180.png?v=3", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        url: "/favicons/android-icon-192x192.png?v=3",
      },
      {
        rel: "manifest",
        url: "/favicons/manifest.json?v=3",
      },
    ],
  },
  manifest: "/favicons/manifest.json?v=3",
  appleWebApp: { capable: true, statusBarStyle: "default", title: DATA.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>
        <noscript>
          <style>{`.rv,.drop{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd />
        <Header />
        {children}
        <div className="wrap">
          <Footer />
        </div>
        <GoogleAnalytics gaId="G-XVF0SFD4GW" />
        <Script id="microsoft-clarity" strategy="afterInteractive">
            {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "p73rco1nfp");
        `}
        </Script>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
