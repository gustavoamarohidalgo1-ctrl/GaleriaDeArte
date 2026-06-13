"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Painting, CartItem } from "./types";

interface CartContextType {
  items: CartItem[];
  savedItems: CartItem[];
  addItem: (painting: Painting, size?: string, frame?: string, sizeLabel?: string, frameLabel?: string, framePrice?: number, unitPrice?: number) => void;
  removeItem: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
  saveForLater: (cartKey: string) => void;
  moveToCart: (cartKey: string) => void;
  removeSaved: (cartKey: string) => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("cart");
    if (!data) return [];
    const parsed = JSON.parse(data);
    return parsed.map((item: Record<string, unknown>) => ({
      ...item,
      unitPrice: (item.unitPrice as number) ?? ((item.painting as Record<string, unknown>).price as number),
    }));
  } catch {
    return [];
  }
}

function loadSaved(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("savedItems");
    if (!data) return [];
    const parsed = JSON.parse(data);
    return parsed.map((item: Record<string, unknown>) => ({
      ...item,
      unitPrice: (item.unitPrice as number) ?? ((item.painting as Record<string, unknown>).price as number),
    }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(loadCart());
    setSavedItems(loadSaved());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("cart", JSON.stringify(items));
    }
  }, [items, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
    }
  }, [savedItems, mounted]);

  const addItem = (painting: Painting, size?: string, frame?: string, sizeLabel?: string, frameLabel?: string, framePrice?: number, unitPrice?: number) => {
    const key = `${painting.id}-${size || "original"}-${frame || "none"}`;
    const price = unitPrice ?? painting.price;
    setItems((prev) => {
      const existing = prev.find((item) => item.cartKey === key);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { painting, quantity: 1, size, frame, sizeLabel, frameLabel, framePrice, unitPrice: price, cartKey: key }];
    });
  };

  const removeItem = (cartKey: string) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(cartKey);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const saveForLater = (cartKey: string) => {
    const item = items.find((i) => i.cartKey === cartKey);
    if (item) {
      setSavedItems((prev) => {
        if (prev.some((i) => i.cartKey === item.cartKey)) return prev;
        return [...prev, { ...item }];
      });
      removeItem(cartKey);
    }
  };

  const moveToCart = (cartKey: string) => {
    const item = savedItems.find((i) => i.cartKey === cartKey);
    if (item) {
      setItems((prev) => {
        const existing = prev.find((i) => i.cartKey === item.cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === item.cartKey
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          );
        }
        return [...prev, { ...item }];
      });
      setSavedItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
    }
  };

  const removeSaved = (cartKey: string) => {
    setSavedItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const total = items.reduce(
    (sum, item) => sum + (item.unitPrice + (item.framePrice || 0)) * item.quantity,
    0
  );

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, savedItems, addItem, removeItem, updateQuantity, clearCart, saveForLater, moveToCart, removeSaved, total, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
