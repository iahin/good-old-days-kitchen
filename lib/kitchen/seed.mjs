export const photos = [
  "sipo-egg",
  "shanghai-rolls",
  "beef-lengua",
  "fried-chicken",
  "baked-bangus",
  "pancit",
].map((slug) => "/images/dish-" + slug + ".jpg");

/** @param {Record<string, {dishes:{items:{name:string,desc:string,tag:string}[]}}>} locales */
export function starterMenu(locales) {
  return locales.en.dishes.items.map((_, id) => ({
    id,
    category: id === 1 || id === 5 ? "sides" : "mains",
    copy: Object.fromEntries(
      Object.entries(locales).map(([code, t]) => [code, t.dishes.items[id]]),
    ),
    image: photos[id],
    price_cents: null,
    published: true,
    version: 1,
  }));
}
