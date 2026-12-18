// Loads every image in assets/images/products and assets/art once,
// keyed by file name without extension: img("pipes-cover")
const modules = import.meta.glob(
  ["../assets/images/products/*.{jpg,jpeg,png,webp}", "../assets/art/*.svg"],
  { eager: true, import: "default" }
);

const images = {};
for (const path in modules) {
  const fileName = path.split("/").pop().replace(/\.[^.]+$/, "");
  images[fileName] = modules[path];
}

export const img = (name) => {
  if (!images[name] && import.meta.env.DEV) {
    console.warn(`[images] Missing image: ${name}`);
  }
  return images[name];
};

export const imgs = (...names) => names.map(img).filter(Boolean);
