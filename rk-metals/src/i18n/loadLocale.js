import en from "./locales/en";

// English ships in the main bundle; other languages load on demand as separate chunks
const cache = { en };

const loaders = {
  hi: () => import("./locales/hi"),
  mr: () => import("./locales/mr"),
};

export const getCachedLocales = () => ({ ...cache });

export const loadLocale = async (code) => {
  if (cache[code]) return cache[code];
  const loader = loaders[code];
  if (!loader) return cache.en;
  const mod = await loader();
  cache[code] = mod.default;
  return cache[code];
};
