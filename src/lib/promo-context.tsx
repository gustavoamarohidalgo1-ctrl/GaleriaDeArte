"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface PromoContextType {
  discount: number;
  appliedCode: string | null;
  applyPromo: (code: string, discountPercent: number) => void;
  clearPromo: () => void;
}

const PromoContext = createContext<PromoContextType | undefined>(undefined);

export function PromoProvider({ children }: { children: ReactNode }) {
  const [discount, setDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  const applyPromo = useCallback((code: string, discountPercent: number) => {
    setDiscount(discountPercent);
    setAppliedCode(code);
  }, []);

  const clearPromo = useCallback(() => {
    setDiscount(0);
    setAppliedCode(null);
  }, []);

  return (
    <PromoContext.Provider value={{ discount, appliedCode, applyPromo, clearPromo }}>
      {children}
    </PromoContext.Provider>
  );
}

export function usePromo() {
  const context = useContext(PromoContext);
  if (!context) throw new Error("usePromo must be used within PromoProvider");
  return context;
}
