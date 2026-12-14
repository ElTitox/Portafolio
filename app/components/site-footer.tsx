"use client";

import { BriefcaseBusiness, Camera, GitBranch, Mail, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";
import { photography } from "../../content/photography";
import { profile } from "../../content/portfolio";
import { ContactButton } from "./contact-button";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname === "/photography") {
    return (
      <footer className="container photo-footer" id="contact">
        <div className="photo-footer-inner">
          <div>
            <h2>Have a photo idea?</h2>
            <p>If you have a shoot in mind, feel free to tell me about it.</p>
            <ContactButton label="Say hello" className="photo-contact-button" />
          </div>
          {photography.instagramUrl ? (
            <a className="photo-social" href={photography.instagramUrl}>
              <Camera size={21} aria-hidden="true" /> Instagram
            </a>
          ) : (
            <div className="photo-social">
              <Camera size={21} aria-hidden="true" />
              <span>Instagram<small>Coming soon</small></span>
            </div>
          )}
        </div>
        <div className="photo-footer-meta">
          <small>© 2026 {profile.name}</small>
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
