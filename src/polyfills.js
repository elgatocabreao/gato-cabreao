// Polyfill para URL.parse / URL.canParse
// Necesario para Safari < 18.4, iOS < 18.4, Chrome < 126 y Firefox < 126.
// Lo usa pdfjs-dist internamente en getDocument().

if (typeof URL.parse !== 'function') {
  URL.parse = function (url, base) {
    try {
      return base === undefined ? new URL(url) : new URL(url, base);
    } catch {
      return null;
    }
  };
}

if (typeof URL.canParse !== 'function') {
  URL.canParse = function (url, base) {
    return URL.parse(url, base) !== null;
  };
}