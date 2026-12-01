import type { Metadata } from "next";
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

  return (
    <>
      <SiteHeader />
      <main className="container case-study" id="contenido">
        <Link href="/#proyectos">Volver a proyectos</Link>
        <h1>{project.title}</h1>
        <p className="case-lead">{project.description}</p>
        <dl className="case-facts">
          <div>
            <dt>Contexto</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>Mi rol</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Áreas y herramientas</dt>
            <dd>{project.technologies.join(", ")}</dd>
          </div>
        </dl>
        <div className="case-sections">
          {project.sections.map(({ title, text }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        {isFirstGlobal && (
          <a href={firstGlobalResults}>Consultar los resultados oficiales</a>
        )}
      </main>
    </>
  );
}
