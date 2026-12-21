// Vite discovers every supported image recursively; add photos to /images without editing this list.
const files = import.meta.glob('../../images/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' });
export const photos = Object.entries(files).map(([path, src]) => ({ src, name: path.split('/').pop() })).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
export const galleryPhotos = photos.slice(0, 8);
export const puzzlePhoto = photos[photos.length > 8 ? 8 : 0];
