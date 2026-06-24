import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageTransition from "@/components/animations/page-transition";
import SmoothScrollProvider from "@/components/providers/smooth-scroll-provider";
import ThemeProvider from "@/components/providers/theme-provider";
import CursorProvider from "@/components/cursor/cursor-provider";
import LoadingProvider from "@/components/loading/loading-provider";
import JsonLd from "@/components/seo/json-ld";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://www.izicasa.sn"
  ),

  title: {
    default:
      "Izicasa Sénégal — Agence Digitale & Multimédia",
    template:
      "%s | Izicasa Sénégal",
  },

  description:
    "Agence de communication digitale et multimédia au Sénégal spécialisée dans le branding, la création web, le marketing digital et les expériences digitales premium.",

  keywords: [
    "agence digitale Sénégal",
    "communication digitale Sénégal",
    "création site web Sénégal",
    "marketing digital Sénégal",
    "branding Sénégal",
    "agence multimédia Ziguinchor",
    "community management Sénégal",
  ],

  authors: [
    {
      name: "Izicasa Sénégal",
    },
  ],

  creator: "Izicasa Sénégal",

  publisher: "Izicasa Sénégal",

  openGraph: {
    type: "website",

    locale: "fr_SN",

    url: "https://www.izicasa.sn",

    title:
      "Izicasa Sénégal — Agence Digitale & Multimédia",

    description:
      "Des expériences digitales modernes et premium pour développer votre marque.",

    siteName: "Izicasa Sénégal",

    images: [
      {
        url: "/og-image.jpg",

        width: 1200,

        height: 630,

        alt: "Izicasa Sénégal",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Izicasa Sénégal — Agence Digitale & Multimédia",

    description:
      "Des expériences digitales modernes et premium.",

    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,

    follow: true,

    googleBot: {
      index: true,

      follow: true,

      "max-video-preview": -1,

      "max-image-preview": "large",

      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/logo_izi.png",

    shortcut: "/logo_izi.png",

    apple: "/logo_izi.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${sora.variable} font-sans antialiased`}
      >
        <JsonLd />

        <Script
          id="metricool"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"4718efc090baba6d20faa9b77598db83"})})`,
          }}
        />
        <ThemeProvider>
          <CursorProvider>
            <LoadingProvider>
              <SmoothScrollProvider>
                <PageTransition>
                  <Navbar />

                  <main>{children}</main>

                  <Footer />
                </PageTransition>
              </SmoothScrollProvider>
            </LoadingProvider>
          </CursorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
