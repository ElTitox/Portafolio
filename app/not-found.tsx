import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <main className="container case-study" id="main-content">
        <h1>Page not found</h1>
        <Link href="/#projects">Back to projects</Link>
      </main>
    </>
  );
}
