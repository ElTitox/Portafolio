import Link from "next/link";
import { SiteHeader } from "./components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container case-study" id="contenido">
        <h1>Página no encontrada</h1>
        <Link href="/#proyectos">Volver a proyectos</Link>
      </main>
    </>
  );
}
