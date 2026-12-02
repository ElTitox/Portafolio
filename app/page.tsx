import Link from "next/link";
import { profile, skills } from "../content/portfolio";
import { ParticleField } from "./components/particle-field";
import { ProjectIndex } from "./components/project-index";
import { SiteHeader } from "./components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <ParticleField />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="hero-specialty">{profile.specialty}</p>
              <h1 id="hero-title">
                {profile.givenName}{" "}
                <span>{profile.familyName}.</span>
              </h1>
              <p className="hero-intro">{profile.introduction}</p>
              <div className="hero-actions">
                <a className="button" href="#projects">View projects</a>
                <a className="button button-secondary" href={profile.github}>GitHub</a>
                <a className="button button-secondary" href={profile.linkedin}>LinkedIn</a>
              </div>
            </div>
          </div>
        </section>

        <ProjectIndex />

        <section className="feature section" aria-labelledby="feature-title">
          <div className="container feature-inner">
            <div className="feature-copy">
              <h2 id="feature-title">On the field with Team Panama</h2>
              <p>I was the lead driver and mechanic at the 2025 FIRST Global Challenge.</p>
              <Link className="text-link" href="/projects/first-global-2025">
                Read the FIRST Global case study
              </Link>
            </div>
            <dl className="results" aria-label="Team awards">
              <div>
                <dt>Gold</dt>
                <dd>FIRST Global Winning Alliances</dd>
              </div>
              <div>
                <dt>Bronze</dt>
                <dd>Jackie Bezos Award for International Enthusiasm</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="profile section" id="about" aria-labelledby="about-title">
          <span className="legacy-anchor" id="perfil" aria-hidden="true" />
          <div className="container profile-inner">
            <div>
              <h2 id="about-title">About me</h2>
              <p>{profile.bio}</p>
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
