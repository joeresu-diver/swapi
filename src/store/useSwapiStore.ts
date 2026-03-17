import { create } from "zustand";

interface SwapiState {
  cache: Record<string, any>;
  setCache: (key: string, data: any) => void;
  getCache: (key: string) => any;
  clearCache: () => void;
}

export const useSwapiStore = create<SwapiState>((set, get) => ({
  cache: {},
  setCache: (key, data) => set((state) => ({
    cache: { ...state.cache, [key]: data }
  })),
  getCache: (key) => get().cache[key],
  clearCache: () => set({ cache: {} })
}));
