import { allProducts } from "../utils/allProducts";

// Deep-merges translated text over the English product data. Arrays merge by index,
// so images, links and specification values that are not translated stay as they are.
const merge = (base, override) => {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return Array.isArray(override) ? base.map((item, index) => merge(item, override[index])) : base;
  }
  if (base && typeof base === "object") {
    if (typeof override !== "object") return base;
    const out = { ...base };
    Object.keys(override).forEach((key) => {
      out[key] = key in base ? merge(base[key], override[key]) : override[key];
    });
    return out;
  }
  return typeof override === typeof base ? override : base;
};

const group = (list) => ({
  all: list,
  main: list.filter((p) => p.type === "product"),
  grades: list.filter((p) => p.type === "grade"),
  find: (slug) => list.find((p) => p.slug === slug),
});

const english = group(allProducts);

// overrides: { [slug]: partial product } from locales/<code>.products.js
export const localizeProducts = (overrides) =>
  overrides ? group(allProducts.map((product) => merge(product, overrides[product.slug]))) : english;
