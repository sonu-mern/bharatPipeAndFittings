// "a.b.c" lookup in a nested dictionary
export const lookup = (dict, key) =>
  key.split(".").reduce((node, part) => (node === undefined || node === null ? undefined : node[part]), dict);

// Replaces {name} placeholders in strings, arrays and objects
const fill = (value, vars) => {
  if (typeof value === "string") {
    return value.replace(/\{(\w+)\}/g, (match, name) => (vars[name] === undefined ? match : String(vars[name])));
  }
  if (Array.isArray(value)) return value.map((item) => fill(item, vars));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, vars)]));
  }
  return value;
};

const warned = new Set();

// t(key, vars): current language -> English fallback -> the key itself (with a dev warning)
export const createTranslator = (dict, fallback, globals = {}) => (key, vars) => {
  let value = lookup(dict, key);
  if (value === undefined) value = lookup(fallback, key);
  if (value === undefined) {
    if (import.meta.env.DEV && !warned.has(key)) {
      warned.add(key);
      console.warn(`[i18n] Missing translation key: ${key}`);
    }
    return key;
  }
  return fill(value, vars ? { ...globals, ...vars } : globals);
};
