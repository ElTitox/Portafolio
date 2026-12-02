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
        <section className="hero" id="home" aria-labelledby="hero-title">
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
          <a className="hero-scroll" href="#about" aria-label="Scroll to About me">
            <span aria-hidden="true" />
          </a>
        </section>

        <section className="profile section" id="about" aria-labelledby="about-title">
          <span className="legacy-anchor" id="perfil" aria-hidden="true" />
          <div className="container section-container">
            <h2 className="section-title" id="about-title">About me</h2>
            <div className="profile-inner">
              <div className="profile-bio">
                <p>{profile.bio}</p>
                <p>
                  I was the lead driver and mechanic for Team Panama at the 2025
                  FIRST Global Challenge. Our alliance won gold, and Team Panama
                  received bronze in the Jackie Bezos Award for International Enthusiasm.
                </p>
                <Link className="text-link" href="/projects/first-global-2025">
                  Read the FIRST Global case study
                </Link>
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
          </div>
        </section>

        <ProjectIndex />
      </main>
    </>
  );
}
