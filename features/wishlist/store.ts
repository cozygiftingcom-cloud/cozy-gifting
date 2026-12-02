/**
 * Wishlist saved in this browser (localStorage), as Shopify product ids.
 * Product details are always re-read from Shopify, so prices and stock are never stale.
 */
const KEY = "cg_wishlist";
const MAX = 50;
const GID = /^gid:\/\/shopify\/Product\/\d+$/;
const listeners = new Set<() => void>();
let cache: { raw: string | null; ids: string[] } = { raw: null, ids: [] };

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    // Storage blocked (private mode, settings): the wishlist simply starts empty.
  }
  if (raw === cache.raw) return cache.ids;
  let ids: string[] = [];
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) ids = parsed.filter((x): x is string => typeof x === "string" && GID.test(x));
  } catch {
    ids = [];
  }
  cache = { raw, ids: ids.slice(0, MAX) };
  return cache.ids;
}

function write(ids: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(ids.slice(0, MAX)));
  } catch {
    // Can't persist; still update listeners so the page reflects the click.
  }
  listeners.forEach((l) => l());
}

export const wishlist = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => e.key === KEY && listener();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot: read,
  getServerSnapshot: (): string[] => [],
  toggle(id: string) {
    if (!GID.test(id)) return;
    const ids = read();
    write(ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids]);
  },
  remove(id: string) {
    write(read().filter((x) => x !== id));
  },
};

export const isProductId = (id: string) => GID.test(id);
