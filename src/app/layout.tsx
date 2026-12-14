import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteVideos } from "@/lib/videos";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://barber-shop-flori.vercel.app";
const title = "Barber Shop Flori | Berber në Klinë";
const description =
  "Barber Shop Flori në Klinë, me Florent Pergjokaj. Prerje flokësh, fade dhe formësim mjekre. Rezervo terminin në WhatsApp.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HairSalon",
      "@id": `${siteUrl}/#salon`,
      name: "Barber Shop Flori",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image.jpg`,
      description,
      telephone: "+38349852323",
      founder: {
        "@type": "Person",
        name: "Florent Pergjokaj",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Klinë",
        addressRegion: "Komuna e Klinës",
        addressCountry: "XK",
      },
      areaServed: {
        "@type": "City",
        name: "Klinë",
      },
      sameAs: ["https://www.instagram.com/barbershop.flori/"],
      hasMap: "https://www.google.com/maps/search/?api=1&query=Barber+Shop+Flori",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 42.619091844371106,
        longitude: 20.570667590050967,
      },
      video: siteVideos.map((video) => ({ "@id": `${siteUrl}/#${video.id}` })),
    },
    ...siteVideos.map((video) => ({
      "@type": "VideoObject",
      "@id": `${siteUrl}/#${video.id}`,
      name: video.name,
      description: video.description,
      thumbnailUrl: `${siteUrl}${video.thumbnailUrl}`,
      uploadDate: video.uploadDate,
      contentUrl: `${siteUrl}${video.contentUrl}`,
      embedUrl: siteUrl,
      duration: `PT${video.durationSeconds}S`,
      width: video.width,
      height: video.height,
      inLanguage: "sq",
      isFamilyFriendly: true,
      publisher: { "@id": `${siteUrl}/#salon` },
    })),
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Barber Shop Flori",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Barber Shop Flori",
    "Florent Pergjokaj",
    "berber",
    "prerje flokësh",
    "fade",
    "mjekër",
    "berber Klinë",
    "barber Klinë",
  ],
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "sq_AL",
    siteName: "Barber Shop Flori",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="sq" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
