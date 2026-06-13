"use client";

import { ReactNode } from "react";
import { CartProvider } from "./cart-context";
import { ThemeProvider } from "./theme-context";
import { FavoritesProvider } from "./favorites-context";
import { RecentlyViewedProvider } from "./recently-viewed-context";
import { ToastProvider } from "./toast-context";
import { CompareProvider } from "./compare-context";
import { PromoProvider } from "./promo-context";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <FavoritesProvider>
          <CompareProvider>
            <CartProvider>
              <PromoProvider>
                <RecentlyViewedProvider>
                  {children}
                </RecentlyViewedProvider>
              </PromoProvider>
            </CartProvider>
          </CompareProvider>
        </FavoritesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
