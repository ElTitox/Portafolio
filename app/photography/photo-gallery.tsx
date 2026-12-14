"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { flushSync } from "react-dom";
import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { photoCategories, type PhotoCategory, type PhotoCollection, type Photograph } from "../../content/photography";
import { MasonryList } from "./masonry-list";

const subscribe = () => () => {};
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
  trigger: HTMLButtonElement;
  src: string;
  srcSet?: string;
  sizes?: string;
};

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
    <figcaption className="photo-preview-caption">
      {exposure.length > 0 && (
        <dl className="photo-exposure" aria-label="Camera settings">
          {exposure.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
      {photo.sample && <small>AI-generated sample</small>}
    </figcaption>
  );
}

function PhotoTile({ photo, sizes, onOpen }: {
  photo: Photograph;
  sizes: typeof gallerySizes;
  onOpen?: (event: MouseEvent<HTMLButtonElement>, photo: Photograph) => void;
}) {
  const landscape = photo.width > photo.height;

  return (
    <li className="photo-tile" data-wide={landscape ? "" : undefined}>
      <button type="button" aria-label={`View ${photo.title}`} aria-haspopup="dialog" disabled={!onOpen} onClick={(event) => onOpen?.(event, photo)}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={landscape ? sizes.wide : sizes.standard} />
      </button>
    </li>
  );
}

function PhotoMosaic({ photos, label, sizes = collectionSizes, onOpen }: {
  photos: readonly Photograph[];
  label: string;
  sizes?: typeof gallerySizes;
  onOpen?: (event: MouseEvent<HTMLButtonElement>, photo: Photograph) => void;
}) {
  return (
    <MasonryList label={label}>
      {photos.map((photo) => (
        <PhotoTile key={photo.id} photo={photo} sizes={sizes} onOpen={onOpen} />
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
  const albumDialog = useRef<HTMLDialogElement>(null);
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const visible = category === "All" ? photos : photos.filter((photo) => photo.category === category);
  const availableCollections = collections.filter((collection) => collection.photos.length > 0);
  const pendingCollections = collections.filter((collection) => collection.photos.length === 0);

  function openAlbum(collection: PhotoCollection) {
    if (!albumDialog.current) return;
    flushSync(() => setAlbum(collection));
    albumDialog.current.showModal();
    albumDialog.current.scrollTop = 0;
  }

  function openPhoto(event: MouseEvent<HTMLButtonElement>, photo: Photograph) {
    const trigger = event.currentTarget;
    const source = trigger.querySelector("img");
    const modal = previewDialog.current;
    if (!source || !modal?.showModal || modal.open) return;

    const tile = source.getBoundingClientRect();
    // Pin the optimized image selected by the browser for this tile.
    flushSync(() => setPreview({
      photo,
      trigger,
      src: source.currentSrc || source.src,
      srcSet: source.currentSrc ? undefined : source.srcset,
      sizes: source.currentSrc ? undefined : source.sizes,
    }));
    modal.showModal();
    trigger.setAttribute("data-preview-open", "");

    const frame = previewFrame.current;
    if (!frame || !canAnimatePreview(frame) || !tile.width || !tile.height) return;

    previewAnimation.current = frame.animate([
      { transform: transformFromFrame(tile, frame.getBoundingClientRect()) },
      { transform: "none" },
    ], { duration: 360, easing: "cubic-bezier(.22, .75, .25, 1)" });
  }

  function closePhoto() {
    const modal = previewDialog.current;
    if (!modal?.open || modal.hasAttribute("data-closing")) return;

    const frame = previewFrame.current;
    const tile = preview?.trigger.getBoundingClientRect();
    if (!frame || !canAnimatePreview(frame) || !tile?.width || !tile.height || tile.bottom <= 0 || tile.top >= window.innerHeight) {
      modal.close();
      return;
    }

    const currentFrame = frame.getBoundingClientRect();
    previewAnimation.current?.cancel();
    const restingFrame = frame.getBoundingClientRect();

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
        {availableCollections.length > 0 && (
          <MasonryList label="Collection covers">
            {availableCollections.map((collection) => {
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
        {pendingCollections.length > 0 && (
          <ul className="photo-collection-pending" role="list" aria-label="Upcoming collections">
            {pendingCollections.map(({ title }) => (
              <li key={title}><span>{title}</span><small>Coming soon</small></li>
            ))}
          </ul>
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
          previewAnimation.current?.cancel();
          event.currentTarget.removeAttribute("data-closing");
          preview?.trigger.removeAttribute("data-preview-open");
          preview?.trigger.focus({ preventScroll: true });
          setPreview(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePhoto();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closePhoto();
        }}
      >
        {preview && (
          <figure
            ref={previewFrame}
            className="photo-preview-frame"
            style={{ width: `min(calc(100vw - 2rem), 48rem, ${72 * preview.photo.width / preview.photo.height}dvh)` }}
          >
            <h2 className="photo-preview-title" id="photo-preview-title">{preview.photo.title}</h2>
            <img src={preview.src} srcSet={preview.srcSet} sizes={preview.sizes} alt={preview.photo.alt} width={preview.photo.width} height={preview.photo.height} draggable={false} />
            <button type="button" className="photo-gallery-control photo-preview-close" aria-label="Close photo" onClick={closePhoto}>
              <X size={19} aria-hidden="true" />
            </button>
            <PhotoExposure photo={preview.photo} />
          </figure>
        )}
      </dialog>
    </>
  );
}
