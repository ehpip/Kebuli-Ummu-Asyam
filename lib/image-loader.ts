/** Points next/image at the resized copies made by scripts/images.mjs. */
export default function imageLoader({src, width}: {src: string; width: number}) {
  return `/_img/${src.replace(/^\//, '').replace(/\.\w+$/, '')}-${width}.webp`;
}
