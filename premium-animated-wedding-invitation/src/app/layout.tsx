import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Saeed & Sana · Invito al Fidanzamento — 30 Gennaio 2027";
const description =
  "Sabato 30 gennaio 2027, ore 14:00, Riad Dada, Italia. Saeed e Sana vi invitano a celebrare il loro fidanzamento. Invito digitale bilingue italiano · arabo.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title,
  description,
  applicationName: "Saeed & Sana",
  openGraph: {
    title,
    description,
    type: "website",
    images: ["/images/hero-arch.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero-arch.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#03120e",
};

/** Applied before paint so Arabic visitors never see a left-to-right flash. */
const languageBootstrap = `(function(){try{var l=localStorage.getItem("saeed-sana-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* CDN font stylesheet: keeps the build free of network dependencies. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Aref+Ruqaa:wght@400;700&family=Cinzel:wght@400..700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Parisienne&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: languageBootstrap }} />
      </head>
      <body className="bg-jade-950 font-serif text-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
