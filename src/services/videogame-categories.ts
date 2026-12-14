import type { FilterNavItem } from "../types/filter";
import videogameCategoriesData from "../data/videogame-categories.json";

// Use local by default, API if PUBLIC_API_URL is defined
const API_BASE_URL = import.meta.env.PUBLIC_API_URL;
const RESOURCE = "/videogame-categories";

const videogameCategories = videogameCategoriesData as FilterNavItem[];

export async function getVideogameCategories(): Promise<FilterNavItem[]> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}${RESOURCE}`);
    if (!res.ok) {
      throw new Error(`Videogame categories API error (${res.status})`);
    }
    return (await res.json()) as FilterNavItem[];
  }
  return videogameCategories;
}
