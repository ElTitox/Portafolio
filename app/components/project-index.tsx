"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { categories, projects, type Category } from "../../content/portfolio";

const filters = ["All", ...categories] as const;
const subscribe = () => () => {};

export function ProjectIndex() {
  const [category, setCategory] = useState<Category | "All">("All");
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const visible =
    category === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(category));

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <span className="legacy-anchor" id="proyectos" aria-hidden="true" />
      <div className="container section-container">
        <div className="projects-header">
          <h2 className="section-title" id="projects-title">Projects</h2>
          {ready && (
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setCategory(filter)}
                >
                  {filter}
                </button>
              ))}
              <span className="sr-only" role="status">
                {visible.length} {visible.length === 1 ? "project" : "projects"}
              </span>
            </div>
          )}
        </div>
        <ul className="project-list">
          {visible.map((project) => (
            <li key={project.slug}>
              <Link className="project-card" href={`/projects/${project.slug}`}>
                {project.cover.kind === "photo" ? (
                  <div className="project-cover">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1080px) 45vw, 488px"
                    />
                  </div>
                ) : (
                  <div className={`project-cover cover-${project.cover.kind}`} aria-hidden="true">
                    <div className="cover-type">
                      <p>{project.cover.title}</p>
                      <span>{project.cover.caption}</span>
                    </div>
                  </div>
                )}
                <div className="project-card-body">
                  <p className="project-context">{project.context}</p>
                  <h3>{project.title}</h3>
                  <ul className="project-tags" aria-label="Categories">
                    {project.categories.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <p className="project-description">{project.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
