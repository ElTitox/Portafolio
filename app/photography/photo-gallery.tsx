"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { flushSync } from "react-dom";
import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { photoCategories, type PhotoCategory, type PhotoCollection, type Photograph } from "../../content/photography";
import { MasonryList } from "./masonry-list";

const subscribe = () => () => {};
const galleryLimit = 10;
const collectionSizes = {
  standard: "(max-width: 32rem) 91vw, (max-width: 56rem) 44vw, (max-width: 86rem) 30vw, 392px",
  wide: "(max-width: 56rem) 91vw, (max-width: 86rem) 63vw, 820px",
};
const gallerySizes = {
  standard: "(min-width: 105rem) 365px, (min-width: 64rem) 23vw, (min-width: 56.01rem) 30vw, (min-width: 32.01rem) 45vw, 91vw",
  wide: "(min-width: 105rem) 745px, (min-width: 64rem) 46vw, (min-width: 56.01rem) 61vw, 91vw",
};

type PhotoPreview = {
  photo: Photograph;
  index: number;
  trigger: HTMLButtonElement;
  src: string;
  srcSet?: string;
  sizes?: string;
};

type PreviewSequence = {
  photos: readonly Photograph[];
  triggers: HTMLButtonElement[];
  opener: HTMLButtonElement;
  index: number;
};

function readPreview(photo: Photograph, index: number, trigger: HTMLButtonElement): PhotoPreview | undefined {
  const image = trigger.querySelector("img");
  if (!image) return;

  return {
    photo,
    index,
    trigger,
    src: image.currentSrc || image.src,
    srcSet: image.currentSrc ? undefined : image.srcset,
    sizes: image.currentSrc ? undefined : image.sizes,
  };
}

function selectGalleryPhotos(photos: readonly Photograph[], category: PhotoCategory | "All") {
  if (category !== "All") return photos.filter((photo) => photo.category === category).slice(0, galleryLimit);

  const groups = [...photoCategories, undefined].map((group) => photos.filter((photo) => photo.category === group));
  const selected: Photograph[] = [];
  for (let index = 0; index < galleryLimit && selected.length < galleryLimit; index += 1) {
    for (const group of groups) {
      const photo = group[index];
      if (photo) selected.push(photo);
    }
  }
  return selected.slice(0, galleryLimit);
}

function transformFromFrame(box: DOMRect, frame: DOMRect) {
  return `translate(${box.left - frame.left}px, ${box.top - frame.top}px) scale(${box.width / frame.width}, ${box.height / frame.height})`;
}

function canAnimatePreview(frame: HTMLElement) {
  return typeof frame.animate === "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function PhotoExposure({ photo }: { photo: Photograph }) {
  const exposure = [
    ["Aperture", photo.exposure?.aperture],
    ["ISO", photo.exposure?.iso],
    ["Shutter speed", photo.exposure?.shutterSpeed],
  ].filter(([, value]) => value !== undefined);

  if (exposure.length === 0 && !photo.sample) return null;

  return (
    <div className="photo-preview-meta">
      {exposure.length > 0 && (
        <dl className="photo-exposure" aria-label="Camera settings">
          {exposure.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
      {photo.sample && <small>AI-generated sample</small>}
    </div>
  );
}

function PhotoTile({ photo, sizes, onOpen }: {
  photo: Photograph;
  sizes: typeof gallerySizes;
  onOpen?: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const landscape = photo.width > photo.height;

  return (
    <li className="photo-tile" data-wide={landscape ? "" : undefined}>
      <button type="button" aria-label={`View ${photo.title}`} aria-haspopup="dialog" disabled={!onOpen} onClick={onOpen}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={landscape ? sizes.wide : sizes.standard} />
      </button>
    </li>
  );
}

function PhotoMosaic({ photos, label, sizes = collectionSizes, onOpen }: {
  photos: readonly Photograph[];
  label: string;
  sizes?: typeof gallerySizes;
  onOpen?: (event: MouseEvent<HTMLButtonElement>, photos: readonly Photograph[], index: number) => void;
}) {
  return (
    <MasonryList label={label}>
      {photos.map((photo, index) => (
        <PhotoTile key={photo.id} photo={photo} sizes={sizes} onOpen={onOpen && ((event) => onOpen(event, photos, index))} />
      ))}
    </MasonryList>
  );
}

function CollectionCover({ cover, title, count }: { cover: Photograph; title: string; count: number }) {
  return (
    <>
      <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes={cover.width > cover.height ? collectionSizes.wide : collectionSizes.standard} />
      <span className="photo-collection-caption">
        <span>{title}<small>{count} {count === 1 ? "photo" : "photos"}</small></span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    </>
  );
}

export function PhotoGallery({ photos, collections }: { photos: readonly Photograph[]; collections: readonly PhotoCollection[] }) {
  const [category, setCategory] = useState<PhotoCategory | "All">("All");
  const [preview, setPreview] = useState<PhotoPreview | null>(null);
  const [album, setAlbum] = useState<PhotoCollection | null>(null);
  const previewDialog = useRef<HTMLDialogElement>(null);
  const previewFrame = useRef<HTMLElement>(null);
  const previewAnimation = useRef<Animation | null>(null);
  const previewSequence = useRef<PreviewSequence | null>(null);
  const previewRequest = useRef(0);
  const albumDialog = useRef<HTMLDialogElement>(null);
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const visible = selectGalleryPhotos(photos, category);

  function openAlbum(collection: PhotoCollection) {
    if (!albumDialog.current) return;
    flushSync(() => setAlbum(collection));
    albumDialog.current.showModal();
    albumDialog.current.scrollTop = 0;
  }

  function openPhoto(event: MouseEvent<HTMLButtonElement>, photos: readonly Photograph[], index: number) {
    const trigger = event.currentTarget;
    const mosaic = trigger.closest(".photo-mosaic");
    const modal = previewDialog.current;
    const next = readPreview(photos[index], index, trigger);
    if (!next || !mosaic || !modal?.showModal || modal.open) return;

    const tile = trigger.getBoundingClientRect();
    const triggers = Array.from(mosaic.querySelectorAll<HTMLButtonElement>(":scope > .photo-tile > button"));
    previewSequence.current = { photos, triggers, opener: trigger, index };
    // Pin the optimized image selected by the browser for this tile.
    flushSync(() => setPreview(next));
    modal.showModal();
    trigger.setAttribute("data-preview-open", "");

    const frame = previewFrame.current;
    const imageBox = frame?.querySelector("img")?.getBoundingClientRect();
    if (!frame || !imageBox?.width || !imageBox.height || !canAnimatePreview(frame) || !tile.width || !tile.height) return;

    previewAnimation.current = frame.animate([
      { transform: transformFromFrame(tile, imageBox) },
      { transform: "none" },
    ], { duration: 360, easing: "cubic-bezier(.22, .75, .25, 1)" });
  }

  async function stepPhoto(direction: -1 | 1) {
    const sequence = previewSequence.current;
    const modal = previewDialog.current;
    if (!preview || !sequence || sequence.photos.length < 2 || !modal?.open || modal.hasAttribute("data-closing")) return;

    const index = (sequence.index + direction + sequence.photos.length) % sequence.photos.length;
    const trigger = sequence.triggers[index];
    const next = trigger && readPreview(sequence.photos[index], index, trigger);
    if (!next) return;

    sequence.index = index;
    const request = ++previewRequest.current;
    const image = new window.Image();
    if (next.sizes) image.sizes = next.sizes;
    if (next.srcSet) image.srcset = next.srcSet;
    image.src = next.src;
    try {
      await image.decode();
    } catch {
      if (previewRequest.current === request) sequence.index = preview.index;
      return;
    }
    if (previewRequest.current !== request || !modal.open || modal.hasAttribute("data-closing")) return;

    previewAnimation.current?.cancel();
    preview.trigger.removeAttribute("data-preview-open");
    next.trigger.setAttribute("data-preview-open", "");
    flushSync(() => setPreview({ ...next, src: image.currentSrc || next.src, srcSet: undefined, sizes: undefined }));

    const displayedImage = previewFrame.current?.querySelector("img");
    if (displayedImage && canAnimatePreview(displayedImage)) {
      displayedImage.animate([{ opacity: .58 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    }
  }

  function closePhoto() {
    const modal = previewDialog.current;
    if (!modal?.open || modal.hasAttribute("data-closing")) return;

    const frame = previewFrame.current;
    const image = frame?.querySelector("img");
    const tile = preview?.trigger.getBoundingClientRect();
    if (!frame || !image || !canAnimatePreview(frame) || !tile?.width || !tile.height || tile.bottom <= 0 || tile.top >= window.innerHeight) {
      modal.close();
      return;
    }

    const currentFrame = image.getBoundingClientRect();
    previewAnimation.current?.cancel();
    const restingFrame = image.getBoundingClientRect();

    modal.setAttribute("data-closing", "");
    const animation = frame.animate([
      { transform: transformFromFrame(currentFrame, restingFrame) },
      { transform: transformFromFrame(tile, restingFrame) },
    ], { duration: 250, easing: "cubic-bezier(.34, .02, .6, 1)", fill: "forwards" });
    previewAnimation.current = animation;
    void animation.finished.then(() => modal.close(), () => {});
  }

  return (
    <>
      <section className="photo-gallery" id="gallery" aria-labelledby="photo-gallery-title">
        <div className="photo-gallery-header">
          <h2 id="photo-gallery-title">Gallery</h2>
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
        {visible.length > 0
          ? <PhotoMosaic photos={visible} label="Gallery photos" sizes={gallerySizes} onOpen={interactive ? openPhoto : undefined} />
          : <p className="photo-empty">No photos in this category yet.</p>}
      </section>

      <section className="container photo-collections" id="collections" aria-labelledby="photo-collections-title">
        <h2 id="photo-collections-title">Collections</h2>
        {collections.length > 0 && (
          <MasonryList label="Collection covers">
            {collections.map((collection) => {
              const { title, photos: albumPhotos } = collection;
              const coverPhoto = albumPhotos[0];
              const cover = <CollectionCover cover={coverPhoto} title={title} count={albumPhotos.length} />;

              return (
                <li key={title} data-wide={coverPhoto.width > coverPhoto.height ? "" : undefined}>
                  {interactive ? (
                    <button type="button" className="photo-collection-cover" aria-haspopup="dialog" onClick={() => openAlbum(collection)}>
                      {cover}
                    </button>
                  ) : (
                    <details className="photo-collection-fallback">
                      <summary className="photo-collection-cover">{cover}</summary>
                      <PhotoMosaic photos={albumPhotos} label={`${title} photos`} />
                    </details>
                  )}
                </li>
              );
            })}
          </MasonryList>
        )}
      </section>

      <dialog
        ref={albumDialog}
        className="photo-album-dialog"
        aria-labelledby="photo-album-title"
        onClose={() => setAlbum(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {album && (
          <div className="photo-album-content">
            <header className="photo-album-header">
              <h2 id="photo-album-title">{album.title}</h2>
              <form method="dialog">
                <button className="photo-gallery-control" aria-label="Close collection"><X size={20} aria-hidden="true" /></button>
              </form>
            </header>
            <PhotoMosaic photos={album.photos} label={`${album.title} photos`} onOpen={openPhoto} />
          </div>
        )}
      </dialog>

      <dialog
        ref={previewDialog}
        className="photo-preview-dialog"
        aria-labelledby="photo-preview-title"
        onClose={(event) => {
          previewRequest.current += 1;
          previewAnimation.current?.cancel();
          event.currentTarget.removeAttribute("data-closing");
          preview?.trigger.removeAttribute("data-preview-open");
          previewSequence.current?.opener.focus({ preventScroll: true });
          previewSequence.current = null;
          setPreview(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePhoto();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closePhoto();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          void stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        {preview && (
          <figure
            ref={previewFrame}
            className="photo-preview-frame"
            style={{ width: `min(calc(100vw - 2rem), 48rem, ${72 * preview.photo.width / preview.photo.height}dvh)` }}
          >
            <h2 className="photo-preview-title" id="photo-preview-title" aria-live="polite">{preview.photo.title}</h2>
            <img src={preview.src} srcSet={preview.srcSet} sizes={preview.sizes} alt={preview.photo.alt} width={preview.photo.width} height={preview.photo.height} draggable={false} />
            <figcaption className="photo-preview-caption">
              <PhotoExposure photo={preview.photo} />
              <div className="photo-preview-controls">
                <button type="button" aria-label="Previous photo" disabled={previewSequence.current?.photos.length === 1} onClick={() => void stepPhoto(-1)}>
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next photo" disabled={previewSequence.current?.photos.length === 1} onClick={() => void stepPhoto(1)}>
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
