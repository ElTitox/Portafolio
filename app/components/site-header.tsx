"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { profile } from "../../content/portfolio";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function SiteHeader() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => "",
  );
  const isHome = pathname === "/";
  const isContact = hash === "#contact" || hash === "#contacto";
  const isProjects =
    pathname.startsWith("/projects/") ||
    (isHome && (hash === "#projects" || hash === "#proyectos"));
  const isAbout = isHome && (hash === "#about" || hash === "#perfil");
  const isHomeSelected = isHome && !isProjects && !isAbout && !isContact;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="/" aria-label={profile.name + " home"}>
          {profile.initials}.
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="/" aria-current={isHomeSelected ? "page" : undefined}>
            Home
          </a>
          <a
            href={isHome ? "#projects" : "/#projects"}
            aria-current={!isContact && isProjects ? "location" : undefined}
          >
            Projects
          </a>
          <a
            href={isHome ? "#about" : "/#about"}
            aria-current={isAbout ? "location" : undefined}
          >
            About
          </a>
          <a href="#contact" aria-current={isContact ? "location" : undefined}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
