import type { FilterNavItem } from "./filter";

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

export interface ProductDetailProps {
    product: Product;
    type: ProductType;
    related?: Product[];
}

export interface ProductActionsProps {
    product: Product;
}

export interface ProductBreadcrumbsProps {
    product: Product;
    type: ProductType;
}

export interface ProductGalleryProps {
    product: Product;
}

export interface ProductInfoProps {
    product: Product;
}

export interface ProductInfoTabsProps {
    product: Product;
}

export interface ProductSpecsProps {
    product: Product;
}

export interface ProductSummaryProps {
    product: Product;
}

export interface RelatedProductsProps {
    products: Product[];
}

export interface ProductPlatformSelectorProps {
    platforms: ProductPlatform[];
    edition?: string;
}

export interface ProductListingProps {
    products: Product[];
    categories: FilterNavItem[];
    platforms?: import("./filter").FilterNavItem[];
    initialCategory?: string;
    heading?: string;
    allTitle?: string;
    emptyMessage?: string;
}

export type FeaturedRef = { id: string; type: ProductType };
