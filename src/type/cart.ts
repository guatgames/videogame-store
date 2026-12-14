import type { ProductType } from "./product";

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  image?: string;
  price: number;
  rating: number;
  category: string;
  platforms: string[];
  quantity: number;
  type?: ProductType;
}

export interface Coupon {
  code: string;
  label: string;
  kind: "percent" | "fixed";
  value: number;
}

export interface CartItemCardProps {
  item: CartItem;
}
