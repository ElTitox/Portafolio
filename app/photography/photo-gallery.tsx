"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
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
      <div className="photo-gallery-heading">
        <h2 id="photo-gallery-title">Selected frames</h2>
        {photos.some((photo) => photo.sample) && (
          <p>The gallery is taking shape. For now, these AI-generated samples show what it will look like.</p>
        )}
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
      <ul className="photo-grid" data-layout={category === "All" ? "mosaic" : "filtered"}>
        {visible.map((photo, index) => (
          <li className="photo-tile" data-layout={photo.layout} key={photo.id}>
            <a href={photo.src} aria-label={`View ${photo.title}`} onClick={(event) => openPhoto(event, index)}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={category !== "All" || photo.layout === "wide"
                  ? "(max-width: 620px) 94vw, (max-width: 1300px) 62vw, 800px"
                  : "(max-width: 620px) 94vw, 36vw"}
              />
              <span className="photo-tile-caption" aria-hidden="true">
                {photo.title}<Maximize2 size={17} />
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
            <div className="photo-lightbox-image">
              <Image src={selected.src} alt={selected.alt} fill sizes="(max-width: 650px) 92vw, 640px" />
            </div>
            <div className="photo-lightbox-caption">
              <div aria-live="polite">
                <h2 id="photo-lightbox-title">{selected.title}</h2>
                <p>{selected.category}{selected.sample ? " · AI-generated sample" : ""}</p>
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
