import type { Product } from "../types/product";

export const CART_STORAGE_KEY = "videogame_store_cart";
export const CART_COUPON_KEY = "videogame_store_coupon";
export const CART_UPDATED_EVENT = "cart:updated";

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
  type?: "product" | "videogame";
}

export interface Coupon {
  code: string;
  label: string;
  kind: "percent" | "fixed";
  value: number;
}

export const COUPONS: Record<string, Coupon> = {
  GAMER10: {
    code: "GAMER10",
    label: "10% de descuento",
    kind: "percent",
    value: 10,
  },
  BIENVENIDO50: {
    code: "BIENVENIDO50",
    label: "Q50 de descuento",
    kind: "fixed",
    value: 50,
  },
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function normalizeItem(item: CartItem): CartItem {
  return {
    ...item,
    price: Number(item.price) || 0,
    rating: Number(item.rating) || 0,
    quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
    platforms: Array.isArray(item.platforms) ? item.platforms.filter(Boolean) : [],
    category: item.category || "Producto",
  };
}

export function getCart(): CartItem[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => normalizeItem(item as CartItem));
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): CartItem[] {
  const normalized = items.map(normalizeItem);
  if (canUseStorage()) {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT, { detail: { items: normalized } }));
  }
  return normalized;
}

export function getCartCount(items: CartItem[] = getCart()): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSubtotal(items: CartItem[] = getCart()): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function productToCartItem(product: Product, quantity = 1): CartItem {
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    image: product.image,
    price: product.price,
    rating: product.rating,
    category: product.categories?.[0]?.name ?? "Producto",
    platforms: (product.platforms ?? []).map((p) => p.name),
    quantity,
    type: product.type,
  };
}

export function addToCart(product: Product, quantity = 1): CartItem[] {
  const items = getCart();
  const existing = items.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += Math.max(1, Math.floor(quantity));
  } else {
    items.push(productToCartItem(product, quantity));
  }
  return saveCart(items);
}

export function updateQuantity(id: string, delta: number): CartItem[] {
  const items = getCart();
  const item = items.find((entry) => entry.id === id);
  if (!item) return items;
  item.quantity = Math.max(1, item.quantity + delta);
  return saveCart(items);
}

export function removeFromCart(id: string): CartItem[] {
  const items = getCart().filter((item) => item.id !== id);
  return saveCart(items);
}

export function clearCart(): CartItem[] {
  return saveCart([]);
}

export function formatGTQ(amount: number): string {
  return `Q${Math.round(amount).toLocaleString("es-GT")}`;
}

export function getStoredCouponCode(): string {
  if (!canUseStorage()) return "";
  return window.localStorage.getItem(CART_COUPON_KEY) ?? "";
}

export function setStoredCouponCode(code: string): void {
  if (!canUseStorage()) return;
  if (code) window.localStorage.setItem(CART_COUPON_KEY, code);
  else window.localStorage.removeItem(CART_COUPON_KEY);
}

export function getCoupon(code: string): Coupon | null {
  const normalized = code.trim().toUpperCase();
  return COUPONS[normalized] ?? null;
}

export function getDiscountAmount(subtotal: number, code: string): number {
  const coupon = getCoupon(code);
  if (!coupon) return 0;
  if (coupon.kind === "percent") return Math.min(subtotal, (subtotal * coupon.value) / 100);
  return Math.min(subtotal, coupon.value);
}

export function getCartTotal(subtotal: number, code: string): number {
  return Math.max(0, subtotal - getDiscountAmount(subtotal, code));
}
