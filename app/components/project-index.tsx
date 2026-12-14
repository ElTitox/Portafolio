"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, X } from "lucide-react";
import { flushSync } from "react-dom";
import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { categories, projects, type Category, type Project } from "../../content/portfolio";

const featured = [
  { slug: "athlonx", caption: "Platform lead · Sports management", artwork: "brand" },
  { slug: "first-global-2025", caption: "Lead driver & mechanic · Team Panama", artwork: "photo" },
  { slug: "canon-t7i-shutter-wifi", caption: "Node.js · PTP/IP", artwork: "camera" },
] as const;
const subscribe = () => () => {};

export function ProjectIndex() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const dialog = useRef<HTMLDialogElement>(null);
  const catalog = useRef<HTMLDetailsElement>(null);
  const visible = category === "All" ? projects : projects.filter((project) => project.categories.includes(category));

  function preview(event: MouseEvent<HTMLAnchorElement>, project: Project) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    flushSync(() => setSelected(project));
    dialog.current.showModal();
  }

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <span className="legacy-anchor" id="proyectos" aria-hidden="true" />
      <div className="section-head">
        <h2 className="section-heading" id="projects-title">Featured work</h2>
        <a className="quiet-link" href="#all-projects" onClick={() => { if (catalog.current) catalog.current.open = true; }}>
          Explore all projects <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
      <ul className="project-list">
        {featured.map(({ slug, caption, artwork }) => {
          const project = projects.find((entry) => entry.slug === slug);
          if (!project) return null;

          return (
            <li key={slug}>
              <Link className="project-card" href={`/projects/${slug}`} onClick={(event) => preview(event, project)}>
                {artwork === "photo" && project.cover?.kind === "photo" && (
                  <Image className="project-photo" src={project.cover.src} alt="" fill sizes="(max-width: 720px) 92vw, 32vw" />
                )}
                {artwork === "brand" && (
                  <div className="project-art project-art-brand" aria-hidden="true">
                    <Image src="/images/athlonx-mark.png" alt="" width={594} height={337} />
                  </div>
                )}
                {artwork === "camera" && (
                  <div className="project-art project-art-camera" aria-hidden="true">
                    <Camera size={80} strokeWidth={1.05} />
                  </div>
                )}
                <div className="project-card-body">
                  <div><h3>{project.title}</h3><p>{caption}</p></div>
                  <span className="project-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <details ref={catalog} className="catalog" id="all-projects">
        <summary>All projects</summary>
        {ready && <div className="filters" role="group" aria-label="Filter projects">
          {(["All", ...categories] as const).map((filter) => (
            <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter}</button>
          ))}
        </div>}
        <ul className="catalog-list">
          {visible.map((project) => (
            <li key={project.slug}><Link href={`/projects/${project.slug}`} onClick={(event) => preview(event, project)}>
              <strong>{project.title}</strong><span>{project.context}</span><ArrowUpRight size={18} aria-hidden="true" />
            </Link></li>
          ))}
        </ul>
      </details>

      <dialog ref={dialog} className="project-dialog" aria-labelledby="preview-title" onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {selected && <div className="dialog-content">
          <form method="dialog"><button className="project-arrow" aria-label="Close preview"><X size={20} aria-hidden="true" /></button></form>
          {selected.cover?.kind === "photo" && <div className="dialog-image"><Image src={selected.cover.src} alt={selected.cover.alt} fill sizes="(max-width: 640px) 90vw, 540px" /></div>}
          <p className="micro">{selected.context}</p>
          <h2 id="preview-title">{selected.title}</h2>
          <p>{selected.description}</p><p>{selected.role}</p>
          <p className="dialog-tools">{selected.technologies.join(" · ")}</p>
          <div className="project-actions">
            <Link className="button" href={`/projects/${selected.slug}`}>Read case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
            {(selected.website || selected.repository) && (
              <a className="quiet-link" href={selected.website ?? selected.repository}>
                {selected.website ? "Visit website" : "View on GitHub"} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>}
      </dialog>
    </section>
  );
}
