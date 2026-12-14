export const photoCategories = ["Portraits", "Landscapes", "Sports"] as const;

export type PhotoCategory = (typeof photoCategories)[number];

type PhotoImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sample?: boolean;
};

type Photograph = PhotoImage & {
  id: string;
  title: string;
  category: PhotoCategory;
};

export const photography: {
  instagramUrl: string | null;
  hero: PhotoImage;
  photos: readonly Photograph[];
} = {
  instagramUrl: null,
  hero: {
    src: "/photography/coastline-hero.webp",
    alt: "Black-and-white portrait of a woman on a windy Pacific coastline.",
    width: 2172,
    height: 724,
    sample: true,
  },
  photos: [
    {
      id: "window-light",
      title: "Window Light",
      category: "Portraits",
      src: "/photography/window-light.webp",
      alt: "A close portrait of a woman with curly hair beside a window.",
      width: 512,
      height: 512,
      sample: true,
    },
    {
      id: "cloud-line",
      title: "Cloud Line",
      category: "Landscapes",
      src: "/photography/cloud-line.webp",
      alt: "Mist settles among forested mountain ridges at dawn.",
      width: 512,
      height: 512,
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
};
