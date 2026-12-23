import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { CookieBanner } from "../components/CookieBanner";
import { Header } from "../components/Header";
import { siteName, siteUrl } from "../lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteName, template: `%s | ${siteName}` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <body>
        <Script
          id="theme-preference"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try { const saved = localStorage.getItem("organizirun-theme"); document.documentElement.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch {}`,
          }}
        />
        <Header />
        <main>{children}</main>
        <footer>
          <a href="/privacy">Privatnost</a>
          <a href="/cookies">Kolačići</a>
        </footer>
        <CookieBanner />
      </body>
    </html>
  );
}
