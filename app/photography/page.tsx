import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { photography } from "../../content/photography";
import { profile } from "../../content/portfolio";
import { PhotoGallery } from "./photo-gallery";
import "./photography.css";

export const metadata: Metadata = {
  title: "Photography",
  description: "José Gutiérrez’s personal photography collection of portraits, landscapes, and sports.",
};

export default function PhotographyPage() {
  const { hero } = photography;

  return (
    <main className="photography" id="main-content">
      <section className="photo-hero" aria-labelledby="photography-title">
        <div className="photo-hero-image">
          <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} preload sizes="(min-width: 110rem) 110rem, 100vw" />
        </div>
        <div className="container photo-hero-copy">
          <p className="micro">{profile.name} · {profile.location}</p>
          <h1 id="photography-title">Photography</h1>
          <p>I take photos for fun. I’m drawn to portraits, wide-open landscapes, and the moments that make sports worth watching.</p>
          <a className="photo-hero-link" href="#gallery">Explore the gallery <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <div className="container photo-hero-credit">
          {hero.sample && <span>AI-generated sample</span>}
          <a className="photo-original" href={hero.src} target="_blank" rel="noreferrer" aria-label="Open the full-resolution cover photo in a new tab">
            Full resolution <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>
      <PhotoGallery />
    </main>
  );
}
