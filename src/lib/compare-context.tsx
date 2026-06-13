"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Painting } from "./types";

interface CompareContextType {
  compared: Painting[];
  addToCompare: (painting: Painting) => void;
  removeFromCompare: (paintingId: string) => void;
  clearCompare: () => void;
  isInCompare: (paintingId: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

function loadCompared(): Painting[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("compared");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compared, setCompared] = useState<Painting[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCompared(loadCompared());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("compared", JSON.stringify(compared));
    }
  }, [compared, mounted]);

  const addToCompare = (painting: Painting) => {
    setCompared((prev) => {
      if (prev.find((p) => p.id === painting.id)) return prev;
      if (prev.length >= 3) return prev;
      return [...prev, painting];
    });
  };

  const removeFromCompare = (paintingId: string) => {
    setCompared((prev) => prev.filter((p) => p.id !== paintingId));
  };

  const clearCompare = () => setCompared([]);

  const isInCompare = (paintingId: string) => compared.some((p) => p.id === paintingId);

  return (
    <CompareContext.Provider value={{ compared, addToCompare, removeFromCompare, clearCompare, isInCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) throw new Error("useCompare must be used within CompareProvider");
  return context;
}
