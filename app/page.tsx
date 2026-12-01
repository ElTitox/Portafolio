import Link from "next/link";
import { skills } from "../content/portfolio";
import { ProjectIndex } from "./components/project-index";
import { SiteHeader } from "./components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <h1 id="hero-title">
              <span>José</span> <span>Gutiérrez</span>
            </h1>
            <div className="hero-copy">
              <p>
                Estudio Ingeniería de Software en la UTP y construyo robots y
                aplicaciones.
              </p>
              <a className="button" href="#proyectos">
                Ver proyectos
              </a>
            </div>
          </div>
        </section>

        <section className="feature section" aria-labelledby="feature-title">
          <div className="container feature-inner">
            <div className="feature-copy">
              <h2 id="feature-title">En pista con Team Panamá</h2>
              <p>
                Fui piloto principal y mecánico en FIRST Global Challenge 2025.
              </p>
              <Link href="/proyectos/first-global-2025">
                Leer el caso de FIRST Global
              </Link>
            </div>
            <dl className="results" aria-label="Premios del equipo">
              <div>
                <dt>Oro</dt>
                <dd>FIRST Global Winning Alliances</dd>
              </div>
              <div>
                <dt>Bronce</dt>
                <dd>Jackie Bezos Award for International Enthusiasm</dd>
              </div>
            </dl>
          </div>
        </section>

        <ProjectIndex />

        <section
          className="profile section"
          id="perfil"
          aria-labelledby="perfil-title"
        >
          <div className="container profile-inner">
            <div>
              <h2 id="perfil-title">Perfil técnico</h2>
              <p>
                Estudio Ingeniería de Software en la Universidad Tecnológica de
                Panamá desde 2026. Fui tutor voluntario de programación con LEGO
                Mindstorms en FUNDESTEAM.
              </p>
            </div>
            <dl className="skill-list">
              {skills.map(({ name, tools }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{tools}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
    </>
  );
}
