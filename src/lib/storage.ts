import { TravelData } from "./types";

const STORAGE_KEY = "pixel-passport-data";

export function loadTravelData(): TravelData {
  if (typeof window === "undefined") {
    return { visitedCountries: [], lastUpdated: new Date().toISOString() };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as TravelData;
    }
  } catch {
    /* noop */
  }
  return { visitedCountries: [], lastUpdated: new Date().toISOString() };
}

export function saveTravelData(data: TravelData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* noop */
  }
}
