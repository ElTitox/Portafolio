"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { photoCategories, type PhotoCategory, type PhotoCollection, type Photograph } from "../../content/photography";

const subscribe = () => () => {};
const gallerySizes = "(max-width: 32rem) 91vw, (max-width: 61rem) 44vw, (max-width: 86rem) 30vw, 392px";
const collectionSizes = "(max-width: 32rem) 91vw, (max-width: 54rem) 44vw, 30vw";

type PhotoSelection = { photos: readonly Photograph[]; index: number };

function PhotoTile({ photo, sizes, onOpen }: {
  photo: Photograph;
  sizes: string;
  onOpen: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const exposure = [
    ["Aperture", photo.exposure?.aperture],
    ["ISO", photo.exposure?.iso],
    ["Shutter speed", photo.exposure?.shutterSpeed],
  ].filter(([, value]) => value !== undefined);

  return (
    <li className="photo-tile">
      <a href={photo.src} aria-label={`View ${photo.title}`} onClick={onOpen}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} />
      </a>
      {exposure.length > 0 && (
        <dl className="photo-exposure">
          {exposure.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
    </li>
  );
}

export function PhotoGallery({ photos, collections }: { photos: readonly Photograph[]; collections: readonly PhotoCollection[] }) {
  const [category, setCategory] = useState<PhotoCategory | "All">("All");
  const [selection, setSelection] = useState<PhotoSelection | null>(null);
  const [stripEdges, setStripEdges] = useState({ previous: false, next: false });
  const strip = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const visible = category === "All" ? photos : photos.filter((photo) => photo.category === category);
  const selected = selection?.photos[selection.index];
  const hasScrollControls = stripEdges.previous || stripEdges.next;

  useEffect(() => {
    const rail = strip.current;
    if (!rail) return;

    const measure = () => {
      const previous = rail.scrollLeft > 1;
      const next = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
      setStripEdges((edges) => edges.previous === previous && edges.next === next ? edges : { previous, next });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    rail.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", measure);
    };
  }, [visible.length]);

  function moveStrip(direction: number) {
    const rail = strip.current;
    const first = rail?.children[0];
    const second = rail?.children[1];
    if (!rail || !first || !second) return;

    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: distance * direction });
  }

  function openPhoto(event: MouseEvent<HTMLAnchorElement>, photographSet: readonly Photograph[], index: number) {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    flushSync(() => setSelection({ photos: photographSet, index }));
    dialog.current.showModal();
  }

  function stepPhoto(direction: number) {
    setSelection((current) => current && {
      photos: current.photos,
      index: (current.index + direction + current.photos.length) % current.photos.length,
    });
  }

  return (
    <>
      <section className="container photo-gallery" id="gallery" aria-labelledby="photo-gallery-title">
        <div className="photo-gallery-header">
          <h2 id="photo-gallery-title">Gallery</h2>
          {interactive && (
            <div className="photo-filters" role="group" aria-label="Filter photos">
              {(["All", ...photoCategories] as const).map((filter) => (
                <button key={filter} type="button" aria-pressed={category === filter} onClick={() => {
                  if (category === filter) return;
                  strip.current?.scrollTo({ left: 0, behavior: "instant" });
                  setCategory(filter);
                }}>
                  {filter}
                </button>
              ))}
              <span className="photo-results" role="status">{visible.length} photos</span>
            </div>
          )}
        </div>
        <ul className="photo-strip" ref={strip} id="photo-strip" aria-label="Gallery photos" data-interactive={interactive}>
          {visible.map((photo, index) => (
            <PhotoTile key={photo.id} photo={photo} sizes={gallerySizes} onOpen={(event) => openPhoto(event, visible, index)} />
          ))}
        </ul>
        {visible.length === 0 && <p className="photo-empty">No photos in this category yet.</p>}
        {hasScrollControls && (
          <div className="photo-strip-controls" aria-label="Browse gallery" role="group">
            <button type="button" className="photo-gallery-control" aria-controls="photo-strip" aria-label="Scroll to previous photos" disabled={!stripEdges.previous} onClick={() => moveStrip(-1)}>
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button type="button" className="photo-gallery-control" aria-controls="photo-strip" aria-label="Scroll to next photos" disabled={!stripEdges.next} onClick={() => moveStrip(1)}>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      <section className="container photo-collections" id="collections" aria-labelledby="photo-collections-title">
        <h2 id="photo-collections-title">Collections</h2>
        <ul className="photo-collection-list">
          {collections.map(({ title, photos: collectionPhotos }) => (
            <li key={title}>
              {collectionPhotos.length > 0 ? (
                <details name="photo-collections">
                  <summary className="photo-collection-row">
                    <span>{title}</span>
                    <small>{collectionPhotos.length} {collectionPhotos.length === 1 ? "photo" : "photos"}</small>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <ul className="photo-collection-grid">
                    {collectionPhotos.map((photo, index) => (
                      <PhotoTile key={photo.id} photo={photo} sizes={collectionSizes} onOpen={(event) => openPhoto(event, collectionPhotos, index)} />
                    ))}
                  </ul>
                </details>
              ) : (
                <p className="photo-collection-row"><span>{title}</span><small>Coming soon</small></p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={dialog}
        className="photo-lightbox"
        aria-labelledby="photo-lightbox-title"
        onClose={() => setSelection(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        {selection && selected && (
          <div className="photo-lightbox-content">
            <form method="dialog">
              <button className="photo-gallery-control" aria-label="Close photo"><X size={20} aria-hidden="true" /></button>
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
              {selection.photos.length > 1 && (
                <div className="photo-lightbox-controls">
                  <button type="button" className="photo-gallery-control" aria-label="Previous photo" onClick={() => stepPhoto(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
                  <button type="button" className="photo-gallery-control" aria-label="Next photo" onClick={() => stepPhoto(1)}><ChevronRight size={20} aria-hidden="true" /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
