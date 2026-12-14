import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { photography } from "../../content/photography";
import { profile } from "../../content/portfolio";
import { PhotoGallery } from "./photo-gallery";
import "./photography.css";

export const metadata: Metadata = {
  title: "Photography",
  description: "José Gutiérrez’s personal photography collection of portraits, landscapes, and sports.",
};

export default function PhotographyPage() {
  return (
    <main className="photography" id="main-content">
      <section className="container photo-hero" aria-labelledby="photography-title">
        <Image src={photography.hero.src} alt={photography.hero.alt} fill preload sizes="(max-width: 1344px) 96vw, 1216px" />
        <div className="photo-hero-copy">
          <p className="micro">{profile.name} · {profile.location}</p>
          <h1 id="photography-title">Photography</h1>
          <p>I take photos for fun. I’m drawn to portraits, wide-open landscapes, and the moments that make sports worth watching.</p>
          <a className="photo-hero-link" href="#gallery">Explore the gallery <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        {photography.hero.sample && <span className="photo-hero-credit">AI-generated sample</span>}
      </section>
      <PhotoGallery />
    </main>
  );
}
