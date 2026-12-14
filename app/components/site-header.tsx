"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { photography } from "../../content/photography";
import { profile } from "../../content/portfolio";
import { ContactButton } from "./contact-button";
import { PortfolioSwitch } from "./portfolio-switch";

const engineeringSections = [
  { id: "projects", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

const photographySections = [
  { id: "gallery", label: "Gallery" },
  { id: "collections", label: "Collections" },
  { id: "contact", label: "Contact" },
] as const;

function subscribeToNavigation(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  window.addEventListener("hashchange", onChange);

  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
    window.removeEventListener("hashchange", onChange);
  };
}

function sectionForPath(pathname: string) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/projects/")) return "projects";
  return null;
}

function getActiveSection() {
  const { pathname, hash } = window.location;
  if (pathname !== "/" && pathname !== "/photography") {
    return hash === "#contact" || hash === "#contacto"
      ? "contact"
      : sectionForPath(pathname);
  }

  const { scrollHeight } = document.documentElement;
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2) {
    return "contact";
  }

  const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
  const readingLine = headerBottom + Math.min(window.innerHeight * 0.16, 112);
  const sectionsFromBottom = pathname === "/photography"
    ? ["contact", "collections", "gallery"]
    : ["contact", "about", "capabilities", "projects"];
  return sectionsFromBottom.find((id) => {
    const section = document.getElementById(id);
    return section && section.getBoundingClientRect().top <= readingLine;
  }) ?? "home";
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isPhotography = pathname === "/photography";
  const sections = isPhotography ? photographySections : engineeringSections;
  const active = useSyncExternalStore(
    subscribeToNavigation,
    getActiveSection,
    () => sectionForPath(pathname),
  );

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href={isHome ? "#home" : "/"} aria-label={profile.name + " home"}>
          {profile.initials}
        </a>
        <PortfolioSwitch pathname={pathname} />
        <nav className="site-nav" aria-label="Main navigation">
          {sections.map(({ id, label }) => {
            const href = isHome || isPhotography || id === "contact" ? `#${id}` : `/#${id}`;

            return (
              <a key={id} href={href} aria-current={active === id ? "location" : undefined}>
                {label}
              </a>
            );
          })}
        </nav>
        <ContactButton label={isPhotography ? "Say hello" : "Let’s talk"} className="header-cta" instagramUrl={isPhotography ? photography.instagram.url : undefined} />
      </div>
    </header>
  );
}
