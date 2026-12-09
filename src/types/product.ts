export interface ProductCategory {
    name: string;
    slug: string;
}

export interface ProductPlatform {
    name: string;
    slug: string;
}

export type ProductType = "product" | "videogame";

export interface ProductDetailItem {
    label: string;
    value: string;
}

export interface Product {
    id: string;
    slug: string;
    title: string;
    categories: ProductCategory[];
    rating: number;
    platforms: ProductPlatform[];
    price: number;
    image?: string;
    gallery?: string[];
    shortDescription?: string;
    descriptionTitle?: string;
    description?: string;
    edition?: string;
    details?: Record<string, string> | ProductDetailItem[];
    type?: ProductType;
}

export interface ProductCardProps {
    product: Product;
    // Videogame or Product, Product as default
    type?: ProductType;
}
