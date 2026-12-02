"use client";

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
      <div className="container">
        <div className="projects-header">
          <h2 id="projects-title">Projects</h2>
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
                <p className="project-context">{project.context}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-tags" aria-label="Categories">
                  {project.categories.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
