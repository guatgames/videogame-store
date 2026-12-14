import type { FilterNavItem } from "../types/filter";
import videogamePlatformsData from "../data/videogame-platforms.json";

// Use local by default and switch to API when PUBLIC_API_URL is set
const API_BASE_URL = import.meta.env.PUBLIC_API_URL;
const RESOURCE = "/videogame-platforms";

const videogamePlatforms = videogamePlatformsData as FilterNavItem[];

export async function getVideogamePlatforms(): Promise<FilterNavItem[]> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}${RESOURCE}`);
    if (!res.ok) {
      throw new Error(`Videogame platforms API error (${res.status})`);
    }
    return (await res.json()) as FilterNavItem[];
  }
  return videogamePlatforms;
}
