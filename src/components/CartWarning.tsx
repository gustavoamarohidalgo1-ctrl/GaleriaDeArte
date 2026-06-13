"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";

export default function CartWarning() {
  const { itemCount } = useCart();

  useEffect(() => {
    if (itemCount === 0) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [itemCount]);

  return null;
}
