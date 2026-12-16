import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const htmlPath = new URL("../public/smart-navigation/index.html", import.meta.url);
const appPath = new URL("../public/smart-navigation/app.js", import.meta.url);
const i18nPath = new URL("../public/smart-navigation/i18n.js", import.meta.url);
const stylesPath = new URL("../public/smart-navigation/styles.css", import.meta.url);

test("Smart Navigation offers map selection for both route endpoints", async () => {
  const html = await readFile(htmlPath, "utf8");
  const app = await readFile(appPath, "utf8");

  assert.match(html, /id="pick-start"[^>]*>Choose on map<\/button>/);
  assert.match(html, /id="pick-end"[^>]*>Choose on map<\/button>/);
  assert.match(app, /state\.map\.on\("click"/);
  assert.match(app, /startMapPicking\("start"\)/);
  assert.match(app, /startMapPicking\("end"\)/);
  assert.match(app, /event\.latlng\.lat/);
  assert.match(app, /event\.latlng\.lng/);
});

test("Smart Navigation serves a complete Italian interface when lang=it", async () => {
  const html = await readFile(htmlPath, "utf8");
  const app = await readFile(appPath, "utf8");
  const i18n = await readFile(i18nPath, "utf8");

  assert.match(html, /smart-navigation\/i18n\.js/);
  assert.match(i18n, /get\("lang"\) === "it"/);
  assert.match(i18n, /Navigazione intelligente/);
  assert.match(i18n, /Calcola il percorso a piedi/);
  assert.match(i18n, /Distanza dal percorso/);
  assert.match(i18n, /Santander Cycles nelle vicinanze/);
  assert.match(i18n, /Deviazioni che meritano/);
  assert.match(app, /Luoghi religiosi/);
  assert.match(app, /aria-label","Ingrandisci/);
  assert.match(app, /localizeError\(error\.message\)/);
});

test("Smart Navigation provides a mobile-first nine-stop Google Maps itinerary", async () => {
  const html = await readFile(htmlPath, "utf8");
  const app = await readFile(appPath, "utf8");
  const i18n = await readFile(i18nPath, "utf8");

  assert.match(html, /id="use-location"/);
  assert.match(html, /id="itinerary-list"/);
  assert.match(html, /id="navigate"[^>]*target="_blank"/);
  assert.match(html, /id="mobile-itinerary-bar"/);
  assert.match(app, /MAX_STOPS/);
  assert.match(app, /buildGoogleMapsUrl/);
  assert.match(app, /navigator\.geolocation\.getCurrentPosition/);
  assert.match(app, /localStorage\.setItem/);
  assert.match(app, /via,end:state\.end/);
  assert.match(i18n, /Aggiungi fino a nove luoghi/);
  assert.match(i18n, /Naviga con Google Maps/);
});

test("Clear route returns Smart Navigation to a blank state without reloading", async () => {
  const html = await readFile(htmlPath, "utf8");
  const app = await readFile(appPath, "utf8");
  const i18n = await readFile(i18nPath, "utf8");
  const styles = await readFile(stylesPath, "utf8");

  assert.match(html, /id="reset"[^>]*>Clear route<\/button>/);
  assert.match(app, /state\.start=null;state\.end=null;state\.corridor=200/);
  assert.match(app, /state\.map\.setView\(\[51\.5074,-\.1278\],11\)/);
  assert.match(app, /localStorage\.removeItem\(STORAGE_KEY\)/);
  assert.doesNotMatch(app, /location\.reload\(\)/);
  assert.match(i18n, /Cancella percorso/);
  assert.match(i18n, /Percorso cancellato/);
  assert.match(styles, /\.summary\[hidden\]\{display:none!important\}/);
});

test("Smart Navigation removes duplicate branding only when embedded", async () => {
  const html = await readFile(htmlPath, "utf8");
  const styles = await readFile(stylesPath, "utf8");

  assert.match(html, /window\.self !== window\.top/);
  assert.match(html, /document\.documentElement\.classList\.add\("embedded"\)/);
  assert.match(html, /<header class="topbar">/);
  assert.match(html, /smart-navigation\/styles\.css\?v=20261216-compact/);
  assert.match(styles, /\.embedded \.topbar\{display:none\}/);
  assert.match(styles, /\.embedded \.message\{margin-top:8px\}/);
});

test("Smart Navigation cannot reuse place copy from an older editorial release", async () => {
  const html = await readFile(htmlPath, "utf8");
  const app = await readFile(appPath, "utf8");

  assert.match(html, /smart-navigation\/app\.js\?v=20261216-compact/);
  assert.match(app, /PLACES_CONTENT_VERSION="2026-11-05-princess-alice-v1"/);
  assert.match(app, /api\(`\/api\/pois\?limit=2000&content=/);
  assert.match(app, /\{cache:"no-store"\}/);
});

test("Italian Smart Navigation renders Italian place descriptions and hooks", async () => {
  const app = await readFile(appPath, "utf8");

  assert.match(app, /function localizedPlaceCopy\(place\)/);
  assert.match(app, /place\.descriptionIt\|\|place\.hookIt\|\|place\.description\|\|place\.hook/);
  assert.match(app, /copy\.textContent=localizedPlaceCopy\(place\)/);
  assert.match(app, /const copy=localizedPlaceCopy\(place\)/);
  assert.match(app, /place\.price==="Free"\?"Gratis":place\.price/);
  assert.match(app, /CHARITY_SHOP:"Negozi solidali"/);
  assert.match(app, /CHARITY_SHOP:"Charity shops"/);
  assert.match(app, /BOOKSHOP:"Librerie"/);
  assert.match(app, /BOOKSHOP:"Bookshops"/);
  assert.match(app, /place\.collections\|\|\[place\.category\]/);
});

test("Compact navigation offers grouped multi-select filters and a mobile disclosure", async () => {
  const html = await readFile(htmlPath, "utf8");
  const app = await readFile(appPath, "utf8");
  const i18n = await readFile(i18nPath, "utf8");
  const css = await readFile(stylesPath, "utf8");
  assert.match(html, /class="route-search"/);
  assert.match(html, /id="category-filter" open/);
  assert.match(html, /id="categories"[^>]+aria-labelledby="category-label"/);
  assert.match(app, /if\(code==="all"\)state\.categories\.clear\(\)/);
  assert.match(app, /else if\(state\.categories\.has\(code\)\)state\.categories\.delete\(code\)/);
  assert.match(app, /else state\.categories\.add\(code\)/);
  assert.match(app, /button\.setAttribute\("aria-pressed",String\(active\)\)/);
  assert.match(app, /if\(categories\.size&&/);
  assert.match(app, /categories:\[\.\.\.state\.categories\]/);
  assert.match(app, /state\.categories\.clear\(\);syncCategories\(\)/);
  assert.match(i18n, /Nessun luogo corrisponde ai filtri/);
  assert.match(css, /\.map-column:has\(\.results:not\(\[hidden\]\)\)/);
});
