import type { Metadata } from "next";
import "@fontsource-variable/big-shoulders";
import "@fontsource-variable/golos-text";
import { profile } from "../content/portfolio";
import "./globals.css";

const description =
  "Portafolio de José Gutiérrez, estudiante de Ingeniería de Software en la UTP. Robótica, Arduino, ESP32 y desarrollo web.";

export const metadata: Metadata = {
  title: {
    default: "José Gutiérrez | Portafolio",
    template: "%s | José Gutiérrez",
  },
  description,
  openGraph: {
    title: "José Gutiérrez | Portafolio",
    description,
    type: "website",
    locale: "es_PA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PA">
      <body>
        <a className="skip-link" href="#contenido">
          Ir al contenido
        </a>
        {children}
        <footer className="footer" id="contacto">
          <div className="container footer-inner">
            <div>
              <h2>Contacto</h2>
              <p>{profile.name} / Panamá</p>
            </div>
            <nav className="footer-links" aria-label="Perfiles profesionales">
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
