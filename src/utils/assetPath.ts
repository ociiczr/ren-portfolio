/**
 * Resolve public/ asset URLs against Vite's configured BASE_URL
 * so assets load cleanly on both root domains and GitHub Pages subpaths.
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}
