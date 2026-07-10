export { getLocaleFromPath, switchLocalePath, ROUTE_PAIRS } from './routes.mjs';

export function getHtmlLang(lang) {
  return lang === 'en' ? 'en' : 'es-CO';
}
