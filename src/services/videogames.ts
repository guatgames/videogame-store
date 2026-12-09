import type { Product } from "../types/product";
import videogamesData from "../data/videogames.json";

// Use local by default and switch to API when PUBLIC_API_URL is set
const API_BASE_URL = import.meta.env.PUBLIC_API_URL;
const RESOURCE = "/videogames";

const videogames = videogamesData as unknown as Product[];

// Validates if the response is ok, otherwise throws an error with the status code and path
async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Videogames API error (${res.status}): ${path}`);
  }
  return (await res.json()) as T;
}

// Get all the videogames
export async function getVideogames(): Promise<Product[]> {
  if (API_BASE_URL) return fetchJson<Product[]>(RESOURCE);
  return videogames;
}

// Get a videogame by the Id
export async function getVideogameById(id: string): Promise<Product | undefined> {
  if (API_BASE_URL) return fetchJson<Product>(`${RESOURCE}/${encodeURIComponent(id)}`);
  return videogames.find((p) => p.id === id);
}

// Get a videogame by the slug
export async function getVideogameBySlug(slug: string): Promise<Product | undefined> {
  if (API_BASE_URL) {
    const items = await fetchJson<Product[]>(`${RESOURCE}?slug=${encodeURIComponent(slug)}`);
    return items[0];
  }
  return videogames.find((p) => p.slug === slug);
}

// Get videogames by their category (left join with categories table)
export async function getVideogamesByCategory(categorySlug: string): Promise<Product[]> {
  if (API_BASE_URL) {
    return fetchJson<Product[]>(`${RESOURCE}?category=${encodeURIComponent(categorySlug)}`);
  }
  return videogames.filter((p) => p.categories.some((c) => c.slug === categorySlug));
}

// Get videogames by their platform (left join with platforms table)
export async function getVideogamesByPlatform(platformSlug: string): Promise<Product[]> {
  if (API_BASE_URL) {
    return fetchJson<Product[]>(`${RESOURCE}?platform=${encodeURIComponent(platformSlug)}`);
  }
  return videogames.filter((p) => p.platforms.some((pl) => pl.slug === platformSlug));
}
