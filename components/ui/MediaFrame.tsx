import Image from "next/image";
import type { Asset, Media } from "@/data/media";

export function MediaFrame({ asset }: { asset: Asset }) {
  return (
    <figure className="relative aspect-video bg-neutral-950">
      {asset.kind === "image"
        ? <Image src={asset.src} alt={asset.alt} fill sizes="(max-width: 768px) 100vw, 86vw" className="object-contain" />
        : <video aria-label={asset.alt} controls playsInline preload="none" src={asset.src} poster={asset.poster} className="size-full object-contain" />}
    </figure>
  );
}

export function Gallery({ media }: { media: Media }) {
  const assets = media.feature ? [media.feature, ...media.gallery] : media.gallery;
  return assets.map(asset => <MediaFrame key={asset.src} asset={asset} />);
}
