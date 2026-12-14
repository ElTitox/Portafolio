import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { firstGlobalResults, projects } from "../../../content/portfolio";
import { SiteHeader } from "../../components/site-header";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  return project
    ? { title: project.title, description: project.description }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const isFirstGlobal = slug === "first-global-2025";
  const externalUrl = project.website ?? project.repository;

  return (
    <>
      <SiteHeader />
      <main className="container case-study" id="main-content">
        <Link href="/#projects">Back to projects</Link>
        <h1>{project.title}</h1>
        <p className="case-lead">{project.description}</p>
        <dl className="case-facts">
          <div>
            <dt>Context</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Tools and disciplines</dt>
            <dd>{project.technologies.join(", ")}</dd>
          </div>
        </dl>
        {project.cover?.kind === "photo" && (
          <figure className="case-photo">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={1200}
              height={675}
              sizes="(max-width: 800px) 90vw, 768px"
            />
            {project.cover.credit && <figcaption><a href={project.cover.credit}>Photo from the RoboRangers project archive</a></figcaption>}
          </figure>
        )}
        <div className="case-sections">
          {project.sections.map(({ title, text }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        {(externalUrl || isFirstGlobal) && (
          <div className="project-actions">
            {externalUrl && (
              <a className="button" href={externalUrl}>
                {project.website ? "Visit website" : "View on GitHub"} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {isFirstGlobal && <a href={firstGlobalResults}>See the official results</a>}
          </div>
        )}
      </main>
    </>
  );
}
