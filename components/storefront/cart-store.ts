"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const STORAGE_KEY = "northstar-cart";
const CART_EVENT = "northstar-cart-change";
const EMPTY_CART: CartItem[] = [];

let cartSnapshot: CartItem[] | null = null;

function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }

  if (cartSnapshot !== null) {
    return cartSnapshot;
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    cartSnapshot = rawValue ? (JSON.parse(rawValue) as CartItem[]) : EMPTY_CART;
  } catch {
    cartSnapshot = EMPTY_CART;
  }

  return cartSnapshot;
}

function writeCart(items: CartItem[]) {
  if (typeof window === "undefined") {
    return;
  }

  cartSnapshot = items;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(product: {
  id: number;
  name: string;
  price: number;
  image: string;
}) {
  const items = readCart();
  const existingItem = items.find((item) => item.id === product.id);

  if (existingItem) {
    writeCart(
      items.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
    return;
  }

  writeCart([
    ...items,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    },
  ]);
}

export function updateQuantity(productId: number, delta: number) {
  const items = readCart();

  const nextItems = items
    .map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item,
    )
    .filter((item) => item.quantity > 0);

  writeCart(nextItems);
}

export function removeFromCart(productId: number) {
  writeCart(readCart().filter((item) => item.id !== productId));
}

export function getCartCount() {
  return readCart().reduce((count, item) => count + item.quantity, 0);
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleChange = () => {
    cartSnapshot = null;
    callback();
  };

  window.addEventListener(CART_EVENT, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(CART_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, readCart, () => EMPTY_CART);
}