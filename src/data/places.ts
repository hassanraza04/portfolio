export interface Country {
  code: string;
  name: string;
  /** Name in the world-atlas 110m data, when it differs from the display name. */
  atlas?: string;
  region: 'Home' | 'Middle East & Caucasus' | 'Europe' | 'Africa' | 'Americas';
  /** For countries too small for the map data: [lon, lat]. */
  point?: [number, number];
}

export const countries: Country[] = [
  { code: 'pk', name: 'Pakistan', region: 'Home' },
  { code: 'ae', name: 'United Arab Emirates', region: 'Home' },
  { code: 'sa', name: 'Saudi Arabia', region: 'Middle East & Caucasus' },
  { code: 'az', name: 'Azerbaijan', region: 'Middle East & Caucasus' },
  { code: 'fr', name: 'France', region: 'Europe' },
  { code: 'it', name: 'Italy', region: 'Europe' },
  { code: 'es', name: 'Spain', region: 'Europe' },
  { code: 'pt', name: 'Portugal', region: 'Europe' },
  { code: 'de', name: 'Germany', region: 'Europe' },
  { code: 'nl', name: 'Netherlands', region: 'Europe' },
  { code: 'be', name: 'Belgium', region: 'Europe' },
  { code: 'ch', name: 'Switzerland', region: 'Europe' },
  { code: 'at', name: 'Austria', region: 'Europe' },
  { code: 'cz', name: 'Czech Republic', atlas: 'Czechia', region: 'Europe' },
  { code: 'hu', name: 'Hungary', region: 'Europe' },
  { code: 'pl', name: 'Poland', region: 'Europe' },
  { code: 'gr', name: 'Greece', region: 'Europe' },
  { code: 'no', name: 'Norway', region: 'Europe' },
  { code: 'mc', name: 'Monaco', region: 'Europe', point: [7.42, 43.74] },
  { code: 'ma', name: 'Morocco', region: 'Africa' },
  { code: 'us', name: 'United States', atlas: 'United States of America', region: 'Americas' },
];

export const homes = [
  { name: 'Karachi', note: 'grew up', lonlat: [67.01, 24.86] as [number, number] },
  { name: 'Abu Dhabi', note: '2024 – 25', lonlat: [54.43, 24.52] as [number, number] },
  { name: 'Paris', note: 'spring 2026', lonlat: [2.35, 48.86] as [number, number] },
  { name: 'New York', note: 'now', lonlat: [-73.99, 40.73] as [number, number] },
];

export const stopover = { name: 'Prague', note: 'J-term 2025', lonlat: [14.42, 50.09] as [number, number] };
