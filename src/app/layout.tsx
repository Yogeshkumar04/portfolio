import type { Metadata } from "next";
import "./globals.css";
import "./original.css";
import ThemeContent from "@/components/theme/ThemeContent";
import OriginalFooter from "@/components/original/layout/Footer";
import OriginalEffects from "@/components/theme/OriginalEffects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import localFont from "next/font/local";
import { themeCSS, themeBootstrap, DEFAULT_THEME } from "@/lib/themes";
const sans = localFont({
  src: "../../public/fonts/geist-variable.woff2",
  variable: "--font-geist",
  display: "swap",
  weight: "100 900",
});
const serif = localFont({
  src: "../../public/fonts/instrument-serif.ttf",
  variable: "--font-editorial",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Portfolio | Yogesh Kumar Bandhe",
  description:
    "Yogesh Kumar Bandhe — software engineer building backend services, full-stack applications, and forensic systems. Senior Research Fellow at NIT Raipur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      className={`dark ${sans.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <OriginalEffects />
        <Navbar />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <ThemeContent original={<OriginalFooter />}>
          <Footer />
        </ThemeContent>
      </body>
    </html>
  );
}
