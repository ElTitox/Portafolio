import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: "Photography",
  description: "José Gutiérrez’s photography portfolio.",
};

export default function PhotographyPage() {
  return (
    <>
      <SiteHeader />
      <main className="container photography" id="main-content">
        <div>
          <h1>Photography</h1>
          <p>I’m putting together my first collection of photographs.</p>
        </div>
      </main>
    </>
  );
}
