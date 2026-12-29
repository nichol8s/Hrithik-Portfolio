import { clientAssets, type MediaItem } from "./client-assets";

export type Asset = MediaItem & {
  poster?: string;
  caption?: string;
  aspect?: string;
};

export type Media = {
  feature: Asset | null;
  gallery: Asset[];
};

const fromList = (items: MediaItem[]): Media => ({
  feature: items[0] ?? null,
  gallery: items.slice(1),
});

export const media = {
  cameraModel: "/models/cinema-camera.glb",
  cameraFallback: "/media/camera/cinema-camera-fallback.webp",
  opening: clientAssets.portrait.main
    ? { ...clientAssets.portrait.main, alt: "Hrithik Syam" }
    : null,
  portrait: clientAssets.portrait.cutout
    ? { ...clientAssets.portrait.cutout!, alt: "Hrithik Syam wearing glasses and a checked shirt in natural sunlight" }
    : null,
  portraitSecondary: clientAssets.portrait.secondary,
  portraitWorking: clientAssets.portrait.working,
  zunoLogo: clientAssets.brands.zunoLogo
    ? { ...clientAssets.brands.zunoLogo, alt: "Zuno Media Management original logo" }
    : null,
  metaClutchLogo: clientAssets.brands.metaClutchLogo,
  showreel: clientAssets.showreel.video
    ? { ...clientAssets.showreel.video, poster: clientAssets.showreel.poster?.src }
    : null,
  meta: fromList(Object.values(clientAssets.projects.metaClutch).flat()),
  metaByBrand: clientAssets.projects.metaClutch,
  zuno: fromList([]),
  kealps: fromList(clientAssets.projects.kealpsChristmas),
  posters: fromList(clientAssets.projects.shotInReality),
  automotive: fromList(clientAssets.projects.automotive),
  academic: fromList(clientAssets.projects.academic),
  published: clientAssets.published,
  interests: [] as Asset[],
};
