import type { Metadata, Viewport } from "next";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dxbh.dev"),
  title: "dxbh",
  description:
    "Open-source React components, agent skills and Better Auth plugins, lifted from apps I run and finished properly.",
  openGraph: {
    title: "dxbh",
    description: "Open-source parts from the apps I ship.",
    url: "https://dxbh.dev",
    siteName: "dxbh.dev",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#25233a", colorScheme: "dark" };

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
