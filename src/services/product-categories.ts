import type { FilterNavItem } from "../types/filter";
import productCategoriesData from "../data/product-categories.json";

// Use local by default, API if PUBLIC_API_URL is defined
const API_BASE_URL = import.meta.env.PUBLIC_API_URL;
const RESOURCE = "/product-categories";

const productCategories = productCategoriesData as FilterNavItem[];

export async function getProductCategories(): Promise<FilterNavItem[]> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}${RESOURCE}`);
    if (!res.ok) {
      throw new Error(`Product categories API error (${res.status})`);
    }
    return (await res.json()) as FilterNavItem[];
  }
  return productCategories;
}
