import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import readExif from "exif-reader";
import sharp from "sharp";
import {
  photoCategories,
  photography,
  type PhotoCategory,
  type PhotoCollection,
  type PhotoImage,
  type Photograph,
} from "../../content/photography";

const uploadRoot = path.join(process.cwd(), "public", "photography", "uploads");
const imageExtension = /\.(jpe?g|png|webp|avif)$/i;

type UploadedPhoto = { photo: Photograph; album?: string };
type PhotoDetails = { title?: string; alt?: string } & NonNullable<Photograph["exposure"]>;

async function listDirectory(segments: string[]) {
  try {
    const entries = await readdir(path.join(uploadRoot, ...segments), { withFileTypes: true });
    return entries.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

function titleFromFilename(filename: string) {
  return filename.replace(imageExtension, "").replace(/[-_]+/g, " ").trim()
    .replace(/(^|\s)(\p{L})/gu, (word) => word.toLocaleUpperCase("en")) || "Untitled photo";
}

async function readDetails(folder: string[]) {
  const details = new Map<string, PhotoDetails>();
  const filepath = path.join(uploadRoot, ...folder, "_details.json");
  try {
    const data: Record<string, unknown> = JSON.parse(await readFile(filepath, "utf8"));
    for (const [filename, value] of Object.entries(data)) {
      if (!value || typeof value !== "object") continue;
      const fields = value as Record<string, unknown>;
      details.set(filename, {
        title: typeof fields.title === "string" ? fields.title.trim() : undefined,
        alt: typeof fields.alt === "string" ? fields.alt.trim() : undefined,
        aperture: typeof fields.aperture === "string" ? fields.aperture.trim() : undefined,
        iso: typeof fields.iso === "number" && fields.iso > 0 ? fields.iso : undefined,
        shutterSpeed: typeof fields.shutterSpeed === "string" ? fields.shutterSpeed.trim() : undefined,
      });
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.warn(`Unable to read photography details: ${folder.join("/")}/_details.json`);
    }
  }
  return details;
}

function formatShutterSpeed(seconds: number | undefined) {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return;

  const reciprocal = 1 / seconds;
  const denominator = Math.round(reciprocal);
  if (seconds < 1 && Math.abs(reciprocal - denominator) < 0.01) return `1/${denominator} s`;
  return `${Number(seconds.toPrecision(3))} s`;
}

function readExposure(exif: Buffer | undefined): Photograph["exposure"] {
  if (!exif) return;

  try {
    const tags = readExif(exif).Photo;
    if (!tags) return;

    const aperture = tags.FNumber;
    const iso = tags.ISOSpeedRatings ?? tags.ISOSpeed;
    return {
      aperture: aperture && Number.isFinite(aperture) && aperture > 0 ? `f/${aperture}` : undefined,
      iso: iso && Number.isFinite(iso) && iso > 0 ? iso : undefined,
      shutterSpeed: formatShutterSpeed(tags.ExposureTime),
    };
  } catch {
    // Older exports sometimes have unreadable EXIF but still display correctly.
    return;
  }
}

async function readPhoto(segments: string[], details?: PhotoDetails): Promise<(PhotoImage & Pick<Photograph, "title" | "exposure">) | undefined> {
  const filename = segments[segments.length - 1];
  const title = details?.title || titleFromFilename(filename);
  try {
    const metadata = await sharp(path.join(uploadRoot, ...segments)).metadata();
    const exif = readExposure(metadata.exif);
    return {
      src: `/photography/uploads/${segments.map(encodeURIComponent).join("/")}`,
      alt: details?.alt || title,
      width: metadata.autoOrient.width,
      height: metadata.autoOrient.height,
      title,
      exposure: {
        aperture: details?.aperture || exif?.aperture,
        iso: details?.iso ?? exif?.iso,
        shutterSpeed: details?.shutterSpeed || exif?.shutterSpeed,
      },
    };
  } catch {
    console.warn(`Unable to read photography upload: ${segments.join("/")}`);
    return;
  }
}

async function readCategory(category: PhotoCategory): Promise<UploadedPhoto[]> {
  const folder = category.toLowerCase();
  const entries = await listDirectory([folder]);
  const details = await readDetails([folder]);
  const paths = (await Promise.all(entries.map(async (entry) => {
    if (entry.isDirectory()) {
      const files = await listDirectory([folder, entry.name]);
      const albumDetails = await readDetails([folder, entry.name]);
      return files.filter((file) => file.isFile() && imageExtension.test(file.name))
        .map((file) => ({ segments: [folder, entry.name, file.name], album: entry.name.toLowerCase(), details: albumDetails.get(file.name) }));
    }
    if (entry.isFile() && imageExtension.test(entry.name)) return [{ segments: [folder, entry.name], album: undefined, details: details.get(entry.name) }];
    return [];
  }))).flat();

  const uploads: UploadedPhoto[] = [];
  for (const entry of paths) {
    const image = await readPhoto(entry.segments, entry.details);
    if (image) uploads.push({ photo: { ...image, id: image.src, category }, album: entry.album });
  }
  return uploads;
}

async function readCover(): Promise<PhotoImage> {
  const entries = await listDirectory(["cover"]);
  const details = await readDetails(["cover"]);
  for (const entry of entries) {
    if (!entry.isFile() || !imageExtension.test(entry.name)) continue;
    const cover = await readPhoto(["cover", entry.name], details.get(entry.name));
    if (cover) return cover;
  }
  return photography.hero;
}

export async function loadPhotography() {
  const [hero, ...categories] = await Promise.all([readCover(), ...photoCategories.map(readCategory)]);
  const uploads = categories.flat();
  const photos = uploads.length > 0
    ? [...photography.photos.filter((photo) => !photo.sample), ...uploads.map(({ photo }) => photo)]
    : photography.photos;
  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  const collections = new Map<string, PhotoCollection>(photography.collections.map(({ id, title, photoIds }) => [id, {
    title,
    photos: photoIds.flatMap((photoId) => byId.get(photoId) ?? []),
  }]));

  for (const { photo, album } of uploads) {
    if (!album) continue;
    const existing = collections.get(album);
    collections.set(album, { title: existing?.title ?? titleFromFilename(album), photos: [...(existing?.photos ?? []), photo] });
  }

  return { hero, photos, collections: [...collections.values()] };
}
