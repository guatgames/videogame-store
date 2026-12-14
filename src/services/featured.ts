import type { Product, ProductType } from "../types/product";
import featuredData from "../data/featured.json";
import { getProductById } from "./products";
import { getVideogameById } from "./videogames";

type FeaturedRef = { id: string; type: ProductType };

const featuredItems = featuredData as FeaturedRef[];

// Get all the featured products (videogames and products)
export async function getFeaturedProducts(): Promise<Product[]> {
  const resolved = await Promise.all(
    featuredItems.map(async (item) => {
      if (item.type === "videogame") return getVideogameById(item.id);
      return getProductById(item.id);
    }),
  );

  return resolved.filter((p): p is Product => p !== undefined);
}
