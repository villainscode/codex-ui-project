import { create } from "zustand";
import type { ThemeId, ViewportId } from "./types";

type CodeFramework = ThemeId | "shared";

interface AppState {
  selectedComponentId: string | null;
  setSelectedComponentId: (id: string) => void;
  viewport: ViewportId;
  setViewport: (viewport: ViewportId) => void;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  codeFramework: CodeFramework;
  setCodeFramework: (framework: CodeFramework) => void;
  pinnedComponents: string[];
  togglePinnedComponent: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedComponentId: null,
  setSelectedComponentId: (id) => set({ selectedComponentId: id }),
  viewport: "desktop",
  setViewport: (viewport) => set({ viewport }),
  theme: "tailwind",
  setTheme: (theme) => set({ theme }),
  searchTerm: "",
  setSearchTerm: (searchTerm) => set({ searchTerm }),
  codeFramework: "shared",
  setCodeFramework: (codeFramework) => set({ codeFramework }),
  pinnedComponents: [],
  togglePinnedComponent: (id) =>
    set((state) => {
      const exists = state.pinnedComponents.includes(id);
      return {
        pinnedComponents: exists
          ? state.pinnedComponents.filter((item) => item !== id)
          : [...state.pinnedComponents, id],
      };
    }),
}));
