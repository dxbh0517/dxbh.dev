import type { Metadata, Viewport } from "next";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dxbh.dev"),
  title: "dxbh",
  description:
    "Open-source React components, agent skills and Better Auth plugins, lifted from anime apps and finished properly.",
  openGraph: {
    title: "dxbh",
    description: "Open-source parts from the apps I ship.",
    url: "https://dxbh.dev",
    siteName: "dxbh.dev",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#14171b", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&family=Atkinson+Hyperlegible+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
