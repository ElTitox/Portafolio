"use client";

import { ArrowUpRight, BriefcaseBusiness, GitBranch, Mail, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";
import { photography } from "../../content/photography";
import { profile } from "../../content/portfolio";
import { ContactButton } from "./contact-button";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname === "/photography") {
    return (
      <footer className="photo-footer" id="contact">
        <div className="container">
          <div className="photo-footer-inner">
            <h2>Have a photo idea?</h2>
            <div>
              <p>Photography is a hobby for me. If you like my work and have something in mind, I’m open to the occasional paid shoot.</p>
              <ContactButton label="Say hello" className="photo-contact-button" instagramUrl={photography.instagram.url} />
            </div>
          </div>
          <div className="photo-footer-meta">
            <small>© 2026 {profile.name} <span aria-hidden="true">·</span>{" "}
              <a href={photography.instagram.url}>{photography.instagram.name} <ArrowUpRight size={12} aria-hidden="true" /></a>
            </small>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="container footer" id="contact">
      <span className="legacy-anchor" id="contacto" aria-hidden="true" />
      <div className="contact-banner panel">
        <h2>Let’s create<br />something<br />extraordinary<span aria-hidden="true"> ✦</span></h2>
        <div className="contact-action">
          <p>I’m open to freelance projects, collaborations and new opportunities.</p>
          <ContactButton label="Let’s work together" />
        </div>
        <ul className="contact-links">
          <li><a href={profile.linkedin}><BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn</a></li>
          <li><a href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email</a></li>
          <li><a href={profile.github}><GitBranch size={17} aria-hidden="true" /> GitHub</a></li>
          <li><MapPin size={17} aria-hidden="true" /> {profile.location}</li>
        </ul>
      </div>
      <div className="footer-bottom">
        <small>© 2026 {profile.name}</small>
        <nav aria-label="Let’s connect"><span className="micro">Let’s connect</span><a href={profile.linkedin} aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a><a href={profile.github} aria-label="GitHub"><GitBranch size={17} /></a></nav>
      </div>
    </footer>
  );
}
