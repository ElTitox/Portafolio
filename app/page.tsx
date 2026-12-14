import Image from "next/image";
import {
  ArrowDown, ArrowUpRight, Blocks, BookOpen, CircuitBoard, Code2,
  Compass, GitBranch, GraduationCap, PanelsTopLeft, PencilRuler, Radio,
  Rocket, Search, Target, Wrench,
} from "lucide-react";
import { profile, projects } from "../content/portfolio";
import { ProjectIndex } from "./components/project-index";
import { MatrixTrail } from "./components/matrix-trail";

const profileHighlights = [
  { icon: GraduationCap, value: "UTP", label: "Software engineering student" },
  { icon: PanelsTopLeft, value: "Platform lead", label: "AthlonX" },
  { icon: CircuitBoard, value: "Web & hardware", label: "Areas of work" },
];

async function getPublicRepositoryCount() {
  const account = new URL(profile.github).pathname.replace(/^\/+|\/+$/g, "");

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(account)}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return null;

    const profileData: { public_repos?: unknown } = await response.json();
    const count = profileData.public_repos;
    return typeof count === "number" && Number.isInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
}

const capabilities = [
  { icon: PanelsTopLeft, title: "Web development", text: "Build web interfaces with React and Next.js, from page layout to sign-in flows." },
  { icon: Wrench, title: "Robotics", text: "Build and test mechanisms, then tune how the robot behaves on the field." },
  { icon: CircuitBoard, title: "Embedded systems", text: "Connect Arduino, sensors and motors to make prototypes respond to their surroundings." },
  { icon: Radio, title: "IoT exploration", text: "Explore ESP32 and sensor inputs through small hardware experiments." },
  { icon: GitBranch, title: "Working with existing code", text: "Use Git to follow changes, understand a codebase and build on open-source forks." },
  { icon: Code2, title: "Data & authentication", text: "Work with SQL, PostgreSQL and Supabase in small web projects." },
];

const tools = ["JavaScript", "Python", "C/C++", "React", "Next.js", "Arduino", "ESP32", "Supabase", "Git"];
const steps = [
  { icon: Search, title: "Discover", text: "Understand who needs the solution and what they’re trying to do." },
  { icon: Target, title: "Define", text: "Write down the goal, constraints and what a working result looks like." },
  { icon: PencilRuler, title: "Design", text: "Sketch the interaction or mechanism and test the riskiest idea first." },
  { icon: Code2, title: "Develop", text: "Build in small steps and test with real inputs as I go." },
  { icon: Rocket, title: "Deliver", text: "Verify the result and document how to use it or keep building." },
];

export default async function Home() {
  const repositoryCount = await getPublicRepositoryCount();
  const highlights = [
    {
      icon: Blocks,
      value: repositoryCount ?? projects.length,
      label: repositoryCount === null ? "Documented projects" : "Public GitHub repositories",
    },
    ...profileHighlights,
  ];

  return (
    <>
      <MatrixTrail />
      <main className="container landing" id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-visual">
            <div className="hero-arc" aria-hidden="true" />
            <Image src="/images/jose-gutierrez.webp" alt="José Gutiérrez wearing the Team Panama uniform at FIRST Global Challenge" fill preload sizes="(max-width: 760px) 94vw, 56vw" />
            <span className="hero-star" aria-hidden="true">✦</span>
          </div>
          <div className="hero-copy">
            <p className="micro hero-name">{profile.name} <span aria-hidden="true">/</span> Panama</p>
            <h1 id="hero-title">Software<br />Engineering</h1>
            <p className="hero-intro">I’m a software engineering student building for the web and the workbench. I learn quickly, adapt and enjoy figuring out how things work.</p>
            <div className="hero-actions">
              <a className="button" href="#projects">View my work <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a className="quiet-link" href="/jose-gutierrez-resume.pdf" download>Download resume <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <a className="availability" href="#contact">
            <span className="micro"><span className="status-dot" aria-hidden="true" /> Available for</span>
            <strong>Freelance</strong>
            <span className="micro">Projects <ArrowUpRight size={13} aria-hidden="true" /></span>
          </a>
        </section>

        <ul className="profile-highlights panel" aria-label="Profile highlights">
          {highlights.map(({ icon: Icon, value, label }) => (
            <li key={label}><Icon size={22} strokeWidth={1.5} aria-hidden="true" /><strong>{value}</strong><span className="micro">{label}</span></li>
          ))}
        </ul>

        <ProjectIndex />

        <section className="section capability-grid" id="capabilities" aria-labelledby="capabilities-title">
          <div>
            <h2 className="section-heading" id="capabilities-title">Core capabilities</h2>
            <ul className="capabilities">
              {capabilities.map(({ icon: Icon, title, text }) => (
                <li key={title}><Icon size={28} strokeWidth={1.35} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>
              ))}
            </ul>
          </div>
          <aside className="tool-stack" aria-label="Tools and education">
            <div>
              <h3 className="section-heading">Tools &amp; technologies</h3>
              <ul className="tool-grid panel">{tools.map((tool) => <li key={tool}><Code2 size={14} aria-hidden="true" />{tool}</li>)}</ul>
            </div>
            <div>
              <h3 className="section-heading">Certifications &amp; education</h3>
              <ul className="education panel">
                <li><GraduationCap size={20} aria-hidden="true" /><div><strong>Software Engineering</strong><span>Technological University of Panama · Since 2026</span></div></li>
                <li><BookOpen size={20} aria-hidden="true" /><div><strong>Python Essentials</strong><span>Cisco Networking Academy · 2024</span></div></li>
                <li><BookOpen size={20} aria-hidden="true" /><div><strong>Digital Skills Foundations</strong><span>IMMUNE Technology Institute · 2025</span></div></li>
              </ul>
            </div>
          </aside>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <span className="legacy-anchor" id="perfil" aria-hidden="true" />
          <Compass size={22} strokeWidth={1.4} aria-hidden="true" />
          <h2 className="section-heading" id="about-title">About me</h2>
          <p>{profile.bio}</p>
        </section>

        <section className="section process-section" aria-labelledby="process-title">
          <h2 className="section-heading" id="process-title">My process</h2>
          <ol className="process panel">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title}><h3><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{title}</h3><p>{text}</p><Icon size={27} strokeWidth={1.35} aria-hidden="true" /></li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
