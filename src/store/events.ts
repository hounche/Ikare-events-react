import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type EventItem = {
  id: string;
  title: string;
  description?: string;
  start: string; // ISO
  end?: string;  //
};

type EventsState = {
  events: EventItem[];
  add: (e: Omit<EventItem, "id">) => void;
  update: (id: string, patch: Partial<Omit<EventItem, "id">>) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useEvents = create<EventsState>()(
  persist(
    (set) => ({
      events: [],
      add: (e) =>
        set((s) => ({
          events: [...s.events, { ...e, id: crypto.randomUUID() }],
        })),
      update: (id, patch) =>
        set((s) => ({
          events: s.events.map((ev) => (ev.id === id ? { ...ev, ...patch } : ev)),
        })),
      remove: (id) =>
        set((s) => ({
          events: s.events.filter((ev) => ev.id !== id),
        })),
      clear: () => set({ events: [] }),
    }),
    {
      name: "ikare-events",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
