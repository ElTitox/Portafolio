import { profile } from "../../content/portfolio";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="/">
          {profile.name}
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="/#proyectos">Proyectos</a>
          <a href="/#perfil">Perfil</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>
  );
}
