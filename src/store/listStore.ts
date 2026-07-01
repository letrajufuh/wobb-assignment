import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ListItem } from "@/types";

interface ListStore {
  items: ListItem[];
  addItem: (item: ListItem) => void;
  removeItem: (userId: string) => void;
  hasItem: (userId: string) => boolean;
  clearList: () => void;
}

export const useListStore = create<ListStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        if (get().hasItem(item.user_id)) return;
        set((s) => ({ items: [...s.items, item] }));
      },
      removeItem: (userId) =>
        set((s) => ({ items: s.items.filter((i) => i.user_id !== userId) })),
      hasItem: (userId) => get().items.some((i) => i.user_id === userId),
      clearList: () => set({ items: [] }),
    }),
    { name: "wobb-influencer-list-v1" }
  )
);
