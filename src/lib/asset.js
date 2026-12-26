const BASE = import.meta.env.BASE_URL || "/";

export const asset = (path) => {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|data:|blob:)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, "");
  return `${BASE}${clean}`;
};

const ASSET_KEYS = new Set(["img", "image", "icon", "imageUrl"]);

export const resolveAssetTree = (value) => {
  if (Array.isArray(value)) {
    return value.map(resolveAssetTree);
  }
  if (value && typeof value === "object") {
    const next = {};
    for (const [key, val] of Object.entries(value)) {
      if (ASSET_KEYS.has(key) && typeof val === "string" && val.startsWith("/")) {
        next[key] = asset(val);
      } else {
        next[key] = resolveAssetTree(val);
      }
    }
    return next;
  }
  return value;
};
