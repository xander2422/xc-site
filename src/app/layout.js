import { GeistSans } from "geist/font/sans";
import { Instrument_Serif } from "next/font/google";
import content from "../content";
import Splash from "../components/Splash";
import { SPLASH_SCRIPT } from "../lib/splash";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const { meta, socials } = content;

export const metadata = {
  metadataBase: new URL(meta.url),
  title: meta.title,
  description: meta.description,
  icons: {
    icon: [{ url: "/logo-black.png", type: "image/png" }],
    apple: "/logo-black.png",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Xander Cayetano",
    description: meta.description,
    url: meta.url,
    siteName: "Xander Cayetano",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xander Cayetano",
    description: meta.description,
  },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Xander Cayetano",
  url: meta.url,
  jobTitle: "Freelance Marketer",
  description: meta.description,
  sameAs: socials.map((s) => s.url).filter(Boolean),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
        <Splash />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        {children}
      </body>
    </html>
  );
}
