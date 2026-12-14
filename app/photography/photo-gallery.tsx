"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { flushSync } from "react-dom";
import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { photoCategories, photography, type PhotoCategory } from "../../content/photography";

const subscribe = () => () => {};
const { photos } = photography;

export function PhotoGallery() {
  const [category, setCategory] = useState<PhotoCategory | "All">("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const visible = category === "All" ? photos : photos.filter((photo) => photo.category === category);
  const selected = selectedIndex === null ? null : visible[selectedIndex];

  function openPhoto(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    flushSync(() => setSelectedIndex(index));
    dialog.current.showModal();
  }

  function stepPhoto(direction: number) {
    setSelectedIndex((index) => index === null ? null : (index + direction + visible.length) % visible.length);
  }

  return (
    <section className="container photo-gallery" id="gallery" aria-labelledby="photo-gallery-title">
      <div className="photo-gallery-header">
        <div className="photo-gallery-heading">
          <h2 id="photo-gallery-title">Selected frames</h2>
          {photos.some((photo) => photo.sample) && <p>AI-generated samples while I put together my own collection.</p>}
        </div>
        {interactive && (
          <div className="photo-filters" role="group" aria-label="Filter photos">
            {(["All", ...photoCategories] as const).map((filter) => (
              <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
                {filter}
              </button>
            ))}
            <span className="photo-results" role="status">{visible.length} photos</span>
          </div>
        )}
      </div>
      <ul className="photo-grid">
        {visible.map((photo, index) => (
          <li className="photo-tile" key={photo.id}>
            <a href={photo.src} aria-label={`View ${photo.title}`} onClick={(event) => openPhoto(event, index)}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 47.99rem) 45vw, (max-width: 86rem) 30vw, 392px"
              />
              <span className="photo-tile-caption" aria-hidden="true">
                <span>{photo.title}<small>{photo.category}</small></span>
                <Maximize2 size={16} />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="photo-lightbox"
        aria-labelledby="photo-lightbox-title"
        onClose={() => setSelectedIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        {selected && (
          <div className="photo-lightbox-content">
            <form method="dialog">
              <button className="photo-lightbox-control" aria-label="Close photo"><X size={20} aria-hidden="true" /></button>
            </form>
            <Image className="photo-lightbox-image" src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} unoptimized />
            <div className="photo-lightbox-caption">
              <div aria-live="polite">
                <h2 id="photo-lightbox-title">{selected.title}</h2>
                <p>{selected.category}{selected.sample ? " · AI-generated sample" : ""}</p>
                <a className="photo-original" href={selected.src} target="_blank" rel="noreferrer" aria-label={`Open ${selected.title} at full resolution in a new tab`}>
                  {selected.width} × {selected.height} px <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              {visible.length > 1 && (
                <div className="photo-lightbox-controls">
                  <button type="button" className="photo-lightbox-control" aria-label="Previous photo" onClick={() => stepPhoto(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
                  <button type="button" className="photo-lightbox-control" aria-label="Next photo" onClick={() => stepPhoto(1)}><ChevronRight size={20} aria-hidden="true" /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
