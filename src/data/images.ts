import type { ResponsiveImage } from '../types';

// Every photo in src/assets/images is resized at build time (vite-imagetools) and gets a content
// hash in its name. To replace a photo, overwrite the file; sizes and URLs update themselves.
const modules = import.meta.glob<{ src: string; width: number; height: number }[]>('../assets/images/*.webp', {
  eager: true,
  import: 'default',
  query: '?w=400;640;800;1200&format=webp&quality=74&as=meta:src;width;height',
});

// Phones with 3x screens get a "62vw" hint in `sizes`, so they load the 800px file instead of 1200px
export const IMAGES: Record<string, ResponsiveImage> = Object.fromEntries(
  Object.entries(modules).map(([path, variants]) => {
    const name = path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.'));
    const sorted = [...variants].sort((a, b) => a.width - b.width);
    const largest = sorted[sorted.length - 1];
    return [
      name,
      {
        src: largest.src,
        srcSet: sorted.map((v) => `${v.src} ${v.width}w`).join(', '),
        width: largest.width,
        height: largest.height,
      },
    ];
  }),
);
