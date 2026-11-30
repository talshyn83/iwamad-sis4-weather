import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { addRecent, removeRecent } from "../lib/recentSearches";
import { loadRecent, saveRecent } from "./recentStore";

type RecentSearchesContextValue = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearchesContextValue | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    loadRecent().then(setRecent);
  }, []);

  const add = (city: string) => {
    const next = addRecent(recent, city);
    setRecent(next);
    saveRecent(next);
  };

  const remove = (city: string) => {
    const next = removeRecent(recent, city);
    setRecent(next);
    saveRecent(next);
  };

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches() {
  const ctx = useContext(RecentSearchesContext);
  if (!ctx) {
    throw new Error("useRecentSearches must be used inside <RecentSearchesProvider>");
  }
  return ctx;
}