"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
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
  standard: "(min-width: 86rem) 230px, (min-width: 75rem) 18vw, (min-width: 64rem) 22vw, (min-width: 56.01rem) 30vw, (min-width: 32.01rem) 44vw, 91vw",
  wide: "(min-width: 86rem) 476px, (min-width: 75rem) 36vw, (min-width: 64rem) 45vw, (min-width: 56.01rem) 63vw, 91vw",
};

type PhotoSelection = { photos: readonly Photograph[]; index: number };

function PhotoTile({ photo, sizes, onOpen }: {
  photo: Photograph;
  sizes: typeof gallerySizes;
  onOpen: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const landscape = photo.width > photo.height;
  const exposure = [
    ["Aperture", photo.exposure?.aperture],
    ["ISO", photo.exposure?.iso],
    ["Shutter speed", photo.exposure?.shutterSpeed],
  ].filter(([, value]) => value !== undefined);

  return (
    <li className="photo-tile" data-wide={landscape ? "" : undefined}>
      <a href={photo.src} aria-label={`View ${photo.title}`} onClick={onOpen}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={landscape ? sizes.wide : sizes.standard} />
      </a>
      {exposure.length > 0 && (
        <dl className="photo-exposure">
          {exposure.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
    </li>
  );
}

function PhotoMosaic({ photos, label, sizes = collectionSizes, onOpen }: {
  photos: readonly Photograph[];
  label: string;
  sizes?: typeof gallerySizes;
  onOpen: (event: MouseEvent<HTMLAnchorElement>, photos: readonly Photograph[], index: number) => void;
}) {
  return (
    <MasonryList label={label}>
      {photos.map((photo, index) => (
        <PhotoTile key={photo.id} photo={photo} sizes={sizes} onOpen={(event) => onOpen(event, photos, index)} />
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
  const [selection, setSelection] = useState<PhotoSelection | null>(null);
  const [album, setAlbum] = useState<PhotoCollection | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const albumDialog = useRef<HTMLDialogElement>(null);
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const visible = category === "All" ? photos : photos.filter((photo) => photo.category === category);
  const selected = selection?.photos[selection.index];
  const availableCollections = collections.filter((collection) => collection.photos.length > 0);
  const pendingCollections = collections.filter((collection) => collection.photos.length === 0);

  function openAlbum(collection: PhotoCollection) {
    if (!albumDialog.current) return;
    flushSync(() => setAlbum(collection));
    albumDialog.current.showModal();
    albumDialog.current.scrollTop = 0;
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
                <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
                  {filter}
                </button>
              ))}
              <span className="photo-results" role="status">{visible.length} photos</span>
            </div>
          )}
        </div>
        {visible.length > 0
          ? <PhotoMosaic photos={visible} label="Gallery photos" sizes={gallerySizes} onOpen={openPhoto} />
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
                      <PhotoMosaic photos={albumPhotos} label={`${title} photos`} onOpen={openPhoto} />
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
