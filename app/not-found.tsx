import Link from "next/link";
import { SiteHeader } from "./components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container case-study" id="main-content">
        <h1>Page not found</h1>
        <Link href="/#projects">Back to projects</Link>
      </main>
    </>
  );
}
