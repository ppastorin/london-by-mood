import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const PLACE_ID = "LA-C6393006";

test("London Museum migration publishes one bilingual canonical museum record", async () => {
  const migration = await readFile("migrations/0027_london_museum_smithfield.sql", "utf8");

  assert.match(migration, new RegExp(PLACE_ID));
  assert.match(migration, /'London Museum', 'MUSEUM'/);
  assert.match(migration, /londonmuseum\.org\.uk\/smithfield\/visit/);
  assert.match(migration, /londonadvanced\.com\/journal\/london-museum-smithfield/);
  assert.match(migration, /INSERT OR IGNORE INTO place_collections[\s\S]*'MUSEUM'/);
  assert.match(migration, /Farringdon/);
  assert.match(migration, /description_it/);
});

test("London Museum is retained in the offline place snapshot", async () => {
  const snapshot = JSON.parse(await readFile("public/pois-snapshot.json", "utf8"));
  const matches = snapshot.places.filter(({ id, name }) => id === PLACE_ID || name === "London Museum");

  assert.equal(matches.length, 1);
  const [place] = matches;
  assert.equal(place.status, "published");
  assert.equal(place.category, "MUSEUM");
  assert.deepEqual(place.collections, ["MUSEUM"]);
  assert.match(place.description, /Smithfield's restored Victorian General Market/);
  assert.match(place.descriptionIt, /General Market vittoriano restaurato/);
  assert.match(place.officialUrl, /londonmuseum\.org\.uk\/smithfield\/visit/);
  assert.match(place.guideUrl, /londonadvanced\.com\/journal\/london-museum-smithfield/);
  assert.ok(place.stations.some(({ name }) => name === "Farringdon"));
});
