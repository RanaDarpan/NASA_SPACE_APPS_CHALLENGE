// src/stores/uiStore.js
import { create } from "zustand";

/**
 * uiStore - small global UI store using Zustand.
 * Holds:
 *  - selectedTile
 *  - activeLayers (array)
 *  - sidebarCollapsed (boolean) -> toggled from Header
 *  - other helpers...
 */
export const useUIStore = create((set, get) => ({
  selectedTile: null,
  setSelectedTile: (tile) => set({ selectedTile: tile }),
  clearSelectedTile: () => set({ selectedTile: null }),

  activeLayers: ["ndvi", "lst"],
  toggleLayer: (layer) =>
    set((state) => ({
      activeLayers: state.activeLayers.includes(layer)
        ? state.activeLayers.filter((l) => l !== layer)
        : [layer], // Only allow one layer at a time
    })),

  // drawing state (kept for compatibility with your other code)
  isDrawing: false,
  setDrawing: (val) => set({ isDrawing: val }),

  // Aggregated data from draw selection
  aggregatedData: null,
  setAggregatedData: (data) => set({ aggregatedData: data }),
}));
