"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

const sections = [
  { href: "/", label: "Engineering" },
  { href: "/photography", label: "Photography" },
] as const;

type PortfolioPath = (typeof sections)[number]["href"];

export function PortfolioSwitch({ pathname }: { pathname: string }) {
  const router = useRouter();
  const switchRef = useRef<HTMLElement>(null);
  const inProgress = useRef(false);
  const pending = useRef<{ href: PortfolioPath; complete: () => void } | null>(null);
  const [destination, setDestination] = useState<PortfolioPath | null>(null);
  const current = pathname === "/photography" || pathname.startsWith("/photography/")
    ? "/photography"
    : "/";

  useLayoutEffect(() => {
    if (pending.current?.href === pathname) pending.current.complete();
  }, [pathname]);

  function navigate(href: PortfolioPath, event: { preventDefault: () => void }) {
    if (inProgress.current) {
      event.preventDefault();
      return;
    }
    if (pathname === href || !document.startViewTransition ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    inProgress.current = true;
    setDestination(href);

    const root = document.documentElement;
    const rect = switchRef.current?.getBoundingClientRect();
    root.style.setProperty("--liquid-x", `${rect ? rect.left + rect.width / 2 : window.innerWidth / 2}px`);
    root.style.setProperty("--liquid-y", `${rect ? rect.top + rect.height / 2 : 0}px`);
    root.dataset.portfolioTransition = "";

    // Let the selector start moving before the browser captures the two pages.
    window.setTimeout(() => {
      const transition = document.startViewTransition(async () => {
        await new Promise<void>((resolve) => {
          const complete = () => {
            window.clearTimeout(timeout);
            pending.current = null;
            resolve();
          };
          // A slow route can finish through normal navigation.
          const timeout = window.setTimeout(complete, 700);
          pending.current = { href, complete };
          router.push(href);
        });
        if (window.location.pathname === href) window.scrollTo({ top: 0, behavior: "instant" });
      });

      void transition.ready.catch(() => {});
      void transition.finished.catch(() => {}).finally(() => {
        delete root.dataset.portfolioTransition;
        root.style.removeProperty("--liquid-x");
        root.style.removeProperty("--liquid-y");
        setDestination(null);
        inProgress.current = false;
      });
    }, 140);
  }

  return (
    <nav
      ref={switchRef}
      className="portfolio-switch"
      aria-label="Portfolio sections"
      data-photography={(destination ?? current) === "/photography"}
      data-flow={destination !== null}
    >
      {sections.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={current === href ? pathname === href ? "page" : "location" : undefined}
          onNavigate={(event) => navigate(href, event)}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
