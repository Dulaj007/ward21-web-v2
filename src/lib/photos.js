const files = import.meta.glob("../media/photos/*.webp", { eager: true, import: "default" });

/** The addresses of a photo in both sizes: 1440 and 640 pixels wide. */
export function photo(name) {
  return { large: files[`../media/photos/${name}.webp`], small: files[`../media/photos/${name}-s.webp`] };
}
