/** Pares ES ↔ EN — ampliar tras blueprint (mapa de páginas) */
export const ROUTE_PAIRS = [
  ['/', '/en/'],
  ['/contacto', '/en/contact'],
];

export function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
}

export function getLocaleFromPath(pathname) {
  const p = normalizePath(pathname);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'es';
}

export function switchLocalePath(pathname, targetLocale) {
  const path = normalizePath(pathname);
  const wantEn = targetLocale === 'en';

  for (const [esPath, enPath] of ROUTE_PAIRS) {
    const esN = normalizePath(esPath);
    const enN = normalizePath(enPath);
    if (path === esN || path === enN) {
      return wantEn ? enN : esN;
    }
  }

  if (wantEn) {
    if (path.startsWith('/en')) return path;
    return path === '/' ? '/en/' : `/en${path}`;
  }

  if (path.startsWith('/en')) {
    const stripped = path.replace(/^\/en/, '') || '/';
    return stripped === '/' ? '/' : stripped;
  }

  return path;
}
