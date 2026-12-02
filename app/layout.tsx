import type { Metadata } from "next";
import { ArrowUpRight, BriefcaseBusiness, GitBranch, MapPin } from "lucide-react";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/geist";
import { profile } from "../content/portfolio";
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
        {children}
        <footer className="container footer" id="contact">
          <span className="legacy-anchor" id="contacto" aria-hidden="true" />
          <div className="contact-banner panel">
            <h2>Let’s create<br />something<br />extraordinary<span aria-hidden="true"> ✦</span></h2>
            <div className="contact-action">
              <p>I’m open to freelance projects, collaborations and opportunities in software engineering.</p>
              <a className="button" href={profile.linkedin}>Let’s work together <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <ul className="contact-links">
              <li><a href={profile.linkedin}><BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn</a></li>
              <li><a href={profile.github}><GitBranch size={17} aria-hidden="true" /> GitHub</a></li>
              <li><MapPin size={17} aria-hidden="true" /> {profile.location}</li>
            </ul>
          </div>
          <div className="footer-bottom">
            <small>© 2026 {profile.name}</small>
            <nav aria-label="Let’s connect"><span className="micro">Let’s connect</span><a href={profile.linkedin} aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a><a href={profile.github} aria-label="GitHub"><GitBranch size={17} /></a></nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
