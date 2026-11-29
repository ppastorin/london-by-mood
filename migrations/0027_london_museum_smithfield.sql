PRAGMA foreign_keys = ON;

-- London Museum opened in Smithfield's restored General Market on 28 November
-- 2026. Keep the canonical place, cross-tool collection membership, crowd/time
-- model and nearby-station links in one idempotent migration.
INSERT INTO places(
  id, slug, name, category, latitude, longitude, status,
  description_en, description_it, editorial_hook_en, editorial_hook_it,
  official_url, guide_url, google_maps_url, price_text, access_type,
  access_notes_en, access_notes_it, opening_hours_json,
  tourist_intensity, crowd_scope, visit_minutes, best_time, weather_fit,
  visit_mode, mood_quiet, mood_unexpected, mood_beautiful, mood_weird,
  mood_local, mood_green, mood_atmospheric, mood_lively, mood_reviewed,
  mood_confidence, mood_basis, source_type, source_ref, last_verified_at,
  published_at, updated_at
) VALUES (
  'LA-C6393006', 'london-museum-smithfield', 'London Museum', 'MUSEUM',
  51.5187312, -0.1043434, 'published',
  'London Museum occupies Smithfield''s restored Victorian General Market and tells the city''s story from its earliest inhabitants to the present. Free galleries move from real-time data and objects of living memory to Roman London, the Great Fire, suffrage, work and infrastructure; a viewing window onto live Thameslink trains makes the former railway depot part of the visit.',
  'Il London Museum occupa il General Market vittoriano restaurato di Smithfield e racconta la città dai primi abitanti al presente. Le gallerie gratuite passano dai dati in tempo reale e dagli oggetti della memoria recente alla Londra romana, al Grande Incendio, al suffragio, al lavoro e alle infrastrutture; una finestra sui treni Thameslink in movimento rende l''ex deposito ferroviario parte della visita.',
  'A city museum inside Smithfield''s restored market, with free galleries below ground and live Thameslink trains passing beside them.',
  'Un museo della città nel mercato restaurato di Smithfield, con gallerie gratuite sotterranee e treni Thameslink in movimento accanto agli spazi espositivi.',
  'https://www.londonmuseum.org.uk/smithfield/visit/',
  'https://www.londonadvanced.com/journal/london-museum-smithfield/',
  'https://www.google.com/maps/place/London+Museum/@51.5187312,-0.1043434,17z',
  'Free', 'VARIABLE',
  'General admission is free. Advance booking is strongly recommended during busy periods. The museum is normally open 10:00–18:00 Sunday–Thursday and 10:00–23:00 Friday–Saturday; check the official visit page before travelling.',
  'L''ingresso generale è gratuito. Nei periodi più affollati è fortemente consigliata la prenotazione. Il museo è normalmente aperto 10:00–18:00 da domenica a giovedì e 10:00–23:00 venerdì e sabato; controlla la pagina ufficiale prima di partire.',
  '{"mon_open":"10:00","mon_close":"18:00","tue_open":"10:00","tue_close":"18:00","wed_open":"10:00","wed_close":"18:00","thu_open":"10:00","thu_close":"18:00","fri_open":"10:00","fri_close":"23:00","sat_open":"10:00","sat_close":"23:00","sun_open":"10:00","sun_close":"18:00"}',
  85, 'VENUE', 150, 'DAY', 'RAIN_FRIENDLY', 'EXPLORE',
  0, 2, 2, 1, 1, 0, 3, 2, 1, 'HIGH',
  'OPENING_WEEK_REVIEW+OFFICIAL_MUSEUM_SOURCE+FIRST_PARTY_VISIT',
  'official-source',
  'London Museum visit, galleries and opening material; London Advanced field article',
  '2026-11-29', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
) ON CONFLICT(id) DO UPDATE SET
  slug=excluded.slug,
  name=excluded.name,
  category=excluded.category,
  latitude=excluded.latitude,
  longitude=excluded.longitude,
  status='published',
  description_en=excluded.description_en,
  description_it=excluded.description_it,
  editorial_hook_en=excluded.editorial_hook_en,
  editorial_hook_it=excluded.editorial_hook_it,
  official_url=excluded.official_url,
  guide_url=excluded.guide_url,
  google_maps_url=excluded.google_maps_url,
  price_text=excluded.price_text,
  access_type=excluded.access_type,
  access_notes_en=excluded.access_notes_en,
  access_notes_it=excluded.access_notes_it,
  opening_hours_json=excluded.opening_hours_json,
  tourist_intensity=excluded.tourist_intensity,
  crowd_scope=excluded.crowd_scope,
  visit_minutes=excluded.visit_minutes,
  best_time=excluded.best_time,
  weather_fit=excluded.weather_fit,
  visit_mode=excluded.visit_mode,
  mood_quiet=excluded.mood_quiet,
  mood_unexpected=excluded.mood_unexpected,
  mood_beautiful=excluded.mood_beautiful,
  mood_weird=excluded.mood_weird,
  mood_local=excluded.mood_local,
  mood_green=excluded.mood_green,
  mood_atmospheric=excluded.mood_atmospheric,
  mood_lively=excluded.mood_lively,
  mood_reviewed=excluded.mood_reviewed,
  mood_confidence=excluded.mood_confidence,
  mood_basis=excluded.mood_basis,
  source_type=excluded.source_type,
  source_ref=excluded.source_ref,
  last_verified_at=excluded.last_verified_at,
  published_at=COALESCE(places.published_at, excluded.published_at),
  updated_at=CURRENT_TIMESTAMP;

INSERT OR IGNORE INTO place_collections(place_id, collection_code)
VALUES ('LA-C6393006', 'MUSEUM');

INSERT INTO place_time_affinity(
  place_id,
  mon_thu_00_05, mon_thu_06_10, mon_thu_10_13, mon_thu_13_17, mon_thu_17_20, mon_thu_20_24,
  friday_00_05, friday_06_10, friday_10_13, friday_13_17, friday_17_20, friday_20_24,
  weekend_00_05, weekend_06_10, weekend_10_13, weekend_13_17, weekend_17_20, weekend_20_24
) VALUES (
  'LA-C6393006',
  0, 5, 65, 85, 55, 5,
  0, 5, 65, 90, 85, 65,
  0, 5, 75, 95, 90, 70
) ON CONFLICT(place_id) DO UPDATE SET
  mon_thu_00_05=excluded.mon_thu_00_05,
  mon_thu_06_10=excluded.mon_thu_06_10,
  mon_thu_10_13=excluded.mon_thu_10_13,
  mon_thu_13_17=excluded.mon_thu_13_17,
  mon_thu_17_20=excluded.mon_thu_17_20,
  mon_thu_20_24=excluded.mon_thu_20_24,
  friday_00_05=excluded.friday_00_05,
  friday_06_10=excluded.friday_06_10,
  friday_10_13=excluded.friday_10_13,
  friday_13_17=excluded.friday_13_17,
  friday_17_20=excluded.friday_17_20,
  friday_20_24=excluded.friday_20_24,
  weekend_00_05=excluded.weekend_00_05,
  weekend_06_10=excluded.weekend_06_10,
  weekend_10_13=excluded.weekend_10_13,
  weekend_13_17=excluded.weekend_13_17,
  weekend_17_20=excluded.weekend_17_20,
  weekend_20_24=excluded.weekend_20_24;

DELETE FROM place_stations WHERE place_id='LA-C6393006';
INSERT INTO place_stations(place_id, position, station_id, station_name, distance_metres) VALUES
  ('LA-C6393006', 1, '910GFRNDXR', 'Farringdon', 172),
  ('LA-C6393006', 2, '940GZZLUBBN', 'Barbican Underground Station', 472),
  ('LA-C6393006', 3, '940GZZLUSPU', 'St. Paul''s Underground Station', 631);

INSERT INTO place_editorial_sources(place_id, source_url, source_kind, verified_at) VALUES
  ('LA-C6393006', 'https://www.londonmuseum.org.uk/smithfield/visit/', 'official-or-authoritative', '2026-11-29'),
  ('LA-C6393006', 'https://www.londonmuseum.org.uk/smithfield/free-galleries/', 'official-or-authoritative', '2026-11-29'),
  ('LA-C6393006', 'https://www.londonmuseum.org.uk/about/press/press-releases/london-museum-smithfield-will-open-doors/', 'official-or-authoritative', '2026-11-29'),
  ('LA-C6393006', 'https://www.londonadvanced.com/journal/london-museum-smithfield/', 'first-party-editorial', '2026-11-29')
ON CONFLICT(place_id, source_url) DO UPDATE SET
  source_kind=excluded.source_kind,
  verified_at=excluded.verified_at;

INSERT INTO app_meta(key, value, updated_at)
VALUES ('london_museum_smithfield_version', '2026-11-29.1', CURRENT_TIMESTAMP)
ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=CURRENT_TIMESTAMP;
