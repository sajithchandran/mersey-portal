import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { seoKeywords, siteConfig } from "@/content/site";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mercey.co.uk"),
  title: {
    default: "Mersey Clean Services | Carpet and Sofa Cleaning",
    template: "%s | Mersey Clean Services",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: seoKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mersey Clean Services | Carpet and Sofa Cleaning",
    description: siteConfig.description,
    type: "website",
    url: "https://mercey.co.uk",
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Mersey Clean Services brand preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mersey Clean Services | Carpet and Sofa Cleaning",
    description: siteConfig.description,
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${display.variable} ${sans.variable}`} lang="en">
      <body className="antialiased">
        <div className="noise min-h-screen">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
