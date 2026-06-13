"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Painting } from "./types";

interface RecentlyViewedContextType {
  recentlyViewed: Painting[];
  addRecentlyViewed: (painting: Painting) => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [recentlyViewed, setRecentlyViewed] = useState<Painting[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("recentlyViewed");
      if (saved) setRecentlyViewed(JSON.parse(saved));
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
    }
  }, [recentlyViewed, mounted]);

  const addRecentlyViewed = (painting: Painting) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== painting.id);
      return [painting, ...filtered].slice(0, 6);
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);
  if (!context) throw new Error("useRecentlyViewed must be used within RecentlyViewedProvider");
  return context;
}
