import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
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

const title = "Barber Shop Flori | Florent Pergjokaj";
const description =
  "Zbulo Barber Shop Flori, kujdes profesional dhe prerje flokësh nga Florent Pergjokaj. Na kontakto në WhatsApp për të rezervuar terminin.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Barber Shop Flori",
  openGraph: {
    title,
    description,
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
      <body>{children}</body>
    </html>
  );
}
