import type { Metadata, Viewport } from "next";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dxbh.dev"),
  title: "dxbh",
  description:
    "Open-source React components, agent skills and Better Auth plugins, lifted from apps I run and finished properly.",
  authors: [{ name: "Omar ElShazly", url: "https://www.elshazly.dev/" }],
  creator: "Omar ElShazly",
  openGraph: {
    title: "dxbh",
    description: "Open-source parts from the apps I ship.",
    url: "https://dxbh.dev",
    siteName: "dxbh.dev",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#25233a", colorScheme: "dark" };

const personJsonLd = {
  "@type": "Person",
  name: "Omar ElShazly",
  url: "https://www.elshazly.dev/",
  jobTitle: "Software Developer",
  description: "Software developer based in Canada and Egypt",
  homeLocation: [
    {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "CA",
      },
    },
    {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "EG",
      },
    },
  ],
  sameAs: [
    "https://github.com/dxbh0517",
    "https://www.linkedin.com/in/elshazlyomar",
    "https://moments.photos",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "dxbh",
  url: "https://dxbh.dev",
  author: personJsonLd,
  creator: personJsonLd,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=VT323&display=swap"
        />
        <link rel="me" href="https://www.elshazly.dev/" />
        <link rel="me" href="https://moments.photos" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          defer
          src="https://umami.elshazly.dev/recorder.js"
          data-website-id="ab8cb2ab-d6a3-4255-aa89-a2046632be2d"
        />
        <script
          defer
          src="https://umami.elshazly.dev/script.js"
          data-website-id="ab8cb2ab-d6a3-4255-aa89-a2046632be2d"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
