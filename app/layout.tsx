import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/geist";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import "./globals.css";

const description = "José Gutiérrez’s portfolio of robotics, embedded systems, and web development projects.";

export const metadata: Metadata = {
  title: { default: "José Gutiérrez | Portfolio", template: "%s | José Gutiérrez" },
  description,
  openGraph: { title: "José Gutiérrez | Portfolio", description, type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
