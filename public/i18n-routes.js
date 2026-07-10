/** Client-side locale routes — ampliar ROUTE_PAIRS al añadir páginas /en */
window.CNG_I18N = {
  routePairs: [
    ['/', '/en/'],
    ['/contacto', '/en/contact'],
  ],
  serviceSlugMap: {},
};

window.CNG_switchLocalePath = function switchLocalePath(pathname, targetLocale) {
  var pairs = window.CNG_I18N.routePairs;
  function normalize(path) {
    if (!path || path === '/') return '/';
    return path.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
  }
  var path = normalize(pathname);
  var wantEn = targetLocale === 'en';
  for (var i = 0; i < pairs.length; i++) {
    var esN = normalize(pairs[i][0]);
    var enN = normalize(pairs[i][1]);
    if (path === esN || path === enN) return wantEn ? enN : esN;
  }
  if (wantEn) {
    if (path.indexOf('/en') === 0) return path;
    return path === '/' ? '/en/' : '/en' + path;
  }
  if (path.indexOf('/en') === 0) {
    var stripped = path.replace(/^\/en/, '') || '/';
    return stripped === '/' ? '/' : stripped;
  }
  return path;
};

window.CNG_pathLocale = function pathLocale(pathname) {
  var p = (pathname || '/').replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
  return p === '/en' || p.indexOf('/en/') === 0 ? 'en' : 'es';
};

window.CNG_detectLocale = function detectLocale() {
  return window.CNG_pathLocale(location.pathname);
};
