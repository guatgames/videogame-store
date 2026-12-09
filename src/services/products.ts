import type { Product } from "../types/product";
import productsData from "../data/products.json";

// Use local by default and switch to API when PUBLIC_API_URL is set
const API_BASE_URL = import.meta.env.PUBLIC_API_URL;
const RESOURCE = "/products";

const products = productsData as unknown as Product[];

// Validates if the response is ok, otherwise throws an error with the status code and path
async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Products API error (${res.status}): ${path}`);
  }
  return (await res.json()) as T;
}

// Get all the products
export async function getProducts(): Promise<Product[]> {
  if (API_BASE_URL) return fetchJson<Product[]>(RESOURCE);
  return products;
}

// Get a product by the Id
export async function getProductById(id: string): Promise<Product | undefined> {
  if (API_BASE_URL) return fetchJson<Product>(`${RESOURCE}/${encodeURIComponent(id)}`);
  return products.find((p) => p.id === id);
}

// Get a product by the slug
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (API_BASE_URL) {
    const items = await fetchJson<Product[]>(`${RESOURCE}?slug=${encodeURIComponent(slug)}`);
    return items[0];
  }
  return products.find((p) => p.slug === slug);
}

// Get products by their category (left join with categories table)
export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  if (API_BASE_URL) {
    return fetchJson<Product[]>(`${RESOURCE}?category=${encodeURIComponent(categorySlug)}`);
  }
  return products.filter((p) => p.categories.some((c) => c.slug === categorySlug));
}

// Get products by their platform (left join with platforms table)
export async function getProductsByPlatform(platformSlug: string): Promise<Product[]> {
  if (API_BASE_URL) {
    return fetchJson<Product[]>(`${RESOURCE}?platform=${encodeURIComponent(platformSlug)}`);
  }
  return products.filter((p) => p.platforms.some((pl) => pl.slug === platformSlug));
}
