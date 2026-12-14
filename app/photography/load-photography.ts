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

async function readPhotoFolder(folder: string[], category?: PhotoCategory): Promise<Photograph[]> {
  const [entries, details] = await Promise.all([listDirectory(folder), readDetails(folder)]);
  const photos: Photograph[] = [];

  for (const entry of entries) {
    if (!entry.isFile() || !imageExtension.test(entry.name)) continue;
    const image = await readPhoto([...folder, entry.name], details.get(entry.name));
    if (image) photos.push({ ...image, id: image.src, category });
  }
  return photos;
}

async function readCollections(): Promise<PhotoCollection[]> {
  const directories = await listDirectory(["Collections"]);
  const collections = await Promise.all(directories.filter((entry) => entry.isDirectory()).map(async ({ name }) => {
    const category = Object.hasOwn(photography.collectionCategories, name) ? photography.collectionCategories[name] : undefined;
    return { title: name, photos: await readPhotoFolder(["Collections", name], category) };
  }));
  return collections.filter(({ photos }) => photos.length > 0);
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
  const [hero, collections, ...categories] = await Promise.all([
    readCover(),
    readCollections(),
    ...photoCategories.map((category) => readPhotoFolder([category.toLowerCase()], category)),
  ]);
  const individual = [...photography.photos.filter((photo) => !photo.sample), ...categories.flat()];
  const photos = individual.length > 0 ? individual : collections.flatMap((collection) => collection.photos);

  return { hero, photos: photos.length > 0 ? photos : photography.photos, collections };
}
