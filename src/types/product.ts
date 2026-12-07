export interface ProductCategory {
    name: string;
    slug: string;
}

export interface ProductPlatform {
    name: string;
    slug: string;
}

export type ProductType = "product" | "videogame";

export interface Product {
    id: string;
    slug: string;
    title: string;
    categories: ProductCategory[];
    rating: number;
    platforms: ProductPlatform[];
    price: number;
    image?: string;
    type?: ProductType;
}

export interface ProductCardProps {
    product: Product;
    // Videogame or Product, Product as default
    type?: ProductType;
}
