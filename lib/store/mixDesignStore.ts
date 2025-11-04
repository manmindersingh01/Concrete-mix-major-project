/**
 * Mix Design Store
 * Manages mix design calculations, results, and history
 * Uses Zustand with persistence to localStorage
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MixDesignInput, MixDesignResult } from "@/types/mixDesign";

interface MixDesignState {
  // State
  currentDesign: MixDesignInput | null;
  currentResult: MixDesignResult | null;
  designHistory: MixDesignResult[];

  // Actions
  setCurrentDesign: (design: MixDesignInput | null) => void;
  setCurrentResult: (result: MixDesignResult | null) => void;
  saveDesignResult: (result: Omit<MixDesignResult, "id" | "createdAt" | "updatedAt">) => void;
  updateDesignResult: (id: string, updates: Partial<MixDesignResult>) => void;
  deleteDesignResult: (id: string) => void;
  getDesignById: (id: string) => MixDesignResult | undefined;
  clearHistory: () => void;
  exportDesignHistory: () => string;
}

const generateId = () => `mix-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useMixDesignStore = create<MixDesignState>()(
  persist(
    (set, get) => ({
      // Initial State
      currentDesign: null,
      currentResult: null,
      designHistory: [],

      // Actions
      setCurrentDesign: (design) => set({ currentDesign: design }),

      setCurrentResult: (result) => set({ currentResult: result }),

      saveDesignResult: (result) => {
        const newResult: MixDesignResult = {
          ...result,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set((state) => ({
          designHistory: [newResult, ...state.designHistory],
          currentResult: newResult,
        }));

        return newResult;
      },

      updateDesignResult: (id, updates) =>
        set((state) => ({
          designHistory: state.designHistory.map((d) =>
            d.id === id ? { ...d, ...updates, updatedAt: new Date() } : d
          ),
          currentResult:
            state.currentResult?.id === id
              ? { ...state.currentResult, ...updates, updatedAt: new Date() }
              : state.currentResult,
        })),

      deleteDesignResult: (id) =>
        set((state) => ({
          designHistory: state.designHistory.filter((d) => d.id !== id),
          currentResult: state.currentResult?.id === id ? null : state.currentResult,
        })),

      getDesignById: (id) => get().designHistory.find((d) => d.id === id),

      clearHistory: () =>
        set({
          designHistory: [],
          currentResult: null,
          currentDesign: null,
        }),

      exportDesignHistory: () => {
        const history = get().designHistory;
        return JSON.stringify(history, null, 2);
      },
    }),
    {
      name: "concrete-mix-design-storage",
    }
  )
);
