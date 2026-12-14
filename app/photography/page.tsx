import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "../../content/portfolio";
import { loadPhotography } from "./load-photography";
import { PhotoGallery } from "./photo-gallery";
import "./photography.css";

export const metadata: Metadata = {
  title: "Photography",
  description: "José Gutiérrez’s personal photography collection of portraits, landscapes, and sports.",
};

export default async function PhotographyPage() {
  const { hero, photos, collections } = await loadPhotography();

  return (
    <main className="photography" id="main-content">
      <section className="photo-hero" aria-labelledby="photography-title">
        <div className="photo-hero-image">
          <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} preload sizes="100vw" />
        </div>
        <div className="container photo-hero-copy">
          <p className="micro">{profile.name} · {profile.location}</p>
          <h1 id="photography-title">Photography</h1>
          <p>Just for the love of it. Focused on portraits, wide-open spaces, and defining sports moments.</p>
        </div>
      </section>
      <PhotoGallery photos={photos} collections={collections} />
    </main>
  );
}
