import type { Metadata, Viewport } from "next";
import { Commissioner, Cormorant_Garamond } from "next/font/google";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// onebyone.ua is set in TT Norms Pro (a paid TypeType font). Commissioner is its closest free twin with
// Cyrillic: same geometric grotesk construction and widths. Licensed TT Norms Pro can replace it later.
const sans = Commissioner({ subsets: ["latin", "cyrillic"], weight: ["200", "300", "400", "500", "600"], variable: "--font-sans", display: "swap" });
// logo only — the showroom wall sign is a high-contrast serif «BROOKLYN» with an italic «Shop»
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const description =
  "Brooklyn Shop — жіночий одяг: сукні, джинси, корсети, костюми, трикотаж і верхній одяг. Шоурум в центрі Івано-Франківська, вул. Галицька, 47. Надсилаємо щодня по Україні, накладний платіж, обмін та повернення.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Brooklyn Shop — жіночий одяг · Івано-Франківськ", template: "%s — Brooklyn" },
  description,
  openGraph: { title: "Brooklyn Shop — те, що потрібно саме тобі", description, locale: "uk_UA", type: "website" },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <StoreProvider>
          <a href="#main" className="skip">
            До змісту
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
          <Suspense>
            <Reveal />
          </Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
