export const photoCategories = ["Portraits", "Landscapes", "Sports"] as const;

export type PhotoCategory = (typeof photoCategories)[number];

export type PhotoImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Photograph = PhotoImage & {
  id: string;
  title: string;
  category: PhotoCategory;
  sample?: boolean;
  exposure?: { aperture?: string; iso?: number; shutterSpeed?: string };
};

export type PhotoCollection = { title: string; photos: readonly Photograph[] };

export const photography: {
  instagram: { name: string; url: string };
  hero: PhotoImage;
  photos: readonly Photograph[];
  collections: readonly { id: string; title: string; photoIds: readonly string[] }[];
} = {
  instagram: { name: "Snaps by Jace", url: "https://www.instagram.com/snapzbyjazze/" },
  hero: {
    src: "/photography/coastline-hero.webp",
    alt: "Black-and-white portrait of a woman on a windy Pacific coastline.",
    width: 2172,
    height: 724,
  },
  photos: [
    {
      id: "cloud-line",
      title: "Cloud Line",
      category: "Landscapes",
      src: "/photography/cloud-line-horizontal.webp",
      alt: "Morning fog fills a wide valley between forested ridges.",
      width: 1536,
      height: 1024,
      sample: true,
    },
    {
      id: "window-light",
      title: "Window Light",
      category: "Portraits",
      src: "/photography/window-light-vertical.webp",
      alt: "A woman with curly hair sits beside a tall window and looks toward the light.",
      width: 1024,
      height: 1536,
      sample: true,
    },
    {
      id: "last-lap",
      title: "Last Lap",
      category: "Sports",
      src: "/photography/last-lap.webp",
      alt: "A runner is caught mid-stride on a stadium track.",
      width: 512,
      height: 512,
      sample: true,
    },
    {
      id: "street-light",
      title: "Street Light",
      category: "Portraits",
      src: "/photography/street-light.webp",
      alt: "A man standing in the shade looks across a city street.",
      width: 512,
      height: 512,
      sample: true,
    },
    {
      id: "pacific-tide",
      title: "Pacific Tide",
      category: "Landscapes",
      src: "/photography/pacific-tide.webp",
      alt: "Waves wash onto a dark beach below a forested headland.",
      width: 512,
      height: 512,
      sample: true,
    },
    {
      id: "above-the-rim",
      title: "Above the Rim",
      category: "Sports",
      src: "/photography/above-the-rim.webp",
      alt: "A basketball player leaps toward the hoop on an outdoor court.",
      width: 512,
      height: 512,
      sample: true,
    },
  ],
  collections: [
    { id: "fgc-2025", title: "FGC 2025", photoIds: [] },
    { id: "landscapes", title: "Landscapes", photoIds: ["cloud-line", "pacific-tide"] },
    { id: "japan", title: "Japan", photoIds: [] },
    { id: "panama-city", title: "Panama City", photoIds: [] },
    { id: "chiriqui", title: "Chiriquí", photoIds: [] },
  ],
};
