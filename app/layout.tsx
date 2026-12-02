import type { Metadata } from "next";
import "@fontsource-variable/big-shoulders";
import "@fontsource-variable/golos-text";
import { profile } from "../content/portfolio";
import "./globals.css";

const description =
  "José Gutiérrez’s portfolio of robotics, embedded systems, and web development projects.";

export const metadata: Metadata = {
  title: {
    default: "José Gutiérrez | Portfolio",
    template: "%s | José Gutiérrez",
  },
  description,
  openGraph: {
    title: "José Gutiérrez | Portfolio",
    description,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
        <footer className="footer" id="contact">
          <span className="legacy-anchor" id="contacto" aria-hidden="true" />
          <div className="container footer-inner">
            <div>
              <h2>Contact</h2>
              <p>{profile.name} · {profile.location}</p>
            </div>
            <nav className="footer-links" aria-label="Professional profiles">
              <a className="button button-secondary" href={profile.linkedin}>LinkedIn</a>
              <a className="button button-secondary" href={profile.github}>GitHub</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
