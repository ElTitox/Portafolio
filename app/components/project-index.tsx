"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { categories, projects, type Category } from "../../content/portfolio";

const filters = ["Todos", ...categories] as const;
const subscribe = () => () => {};

export function ProjectIndex() {
  const [category, setCategory] = useState<Category | "Todos">("Todos");
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const visible =
    category === "Todos"
      ? projects
      : projects.filter((project) => project.categories.includes(category));

  return (
    <section
      className="section projects"
      id="proyectos"
      aria-labelledby="proyectos-title"
    >
      <div className="container">
        <div className="projects-header">
          <h2 id="proyectos-title">Proyectos</h2>
          {ready && (
            <div
              className="filters"
              role="group"
              aria-label="Filtrar proyectos"
            >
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
                {visible.length}{" "}
                {visible.length === 1 ? "proyecto" : "proyectos"}
              </span>
            </div>
          )}
        </div>
        <ul className="project-list">
          {visible.map((project) => (
            <li key={project.slug} className="project-row">
              <div>
                <h3>
                  <Link href={`/proyectos/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>
                <p className="project-context">{project.context}</p>
              </div>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
