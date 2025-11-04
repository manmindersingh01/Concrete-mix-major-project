/**
 * Material Store
 * Manages the inventory of concrete materials (cements, aggregates, admixtures)
 * Uses Zustand with persistence to localStorage
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Cement,
  FineAggregate,
  CoarseAggregate,
  Admixture,
  CementType,
  FineAggregateZone,
  AggregateType,
} from "@/types/materials";

interface MaterialState {
  // State
  cements: Cement[];
  fineAggregates: FineAggregate[];
  coarseAggregates: CoarseAggregate[];
  admixtures: Admixture[];

  // Cement Actions
  addCement: (cement: Omit<Cement, "id" | "createdAt" | "updatedAt">) => void;
  updateCement: (id: string, cement: Partial<Cement>) => void;
  deleteCement: (id: string) => void;
  getCementById: (id: string) => Cement | undefined;

  // Fine Aggregate Actions
  addFineAggregate: (aggregate: Omit<FineAggregate, "id" | "createdAt" | "updatedAt">) => void;
  updateFineAggregate: (id: string, aggregate: Partial<FineAggregate>) => void;
  deleteFineAggregate: (id: string) => void;
  getFineAggregateById: (id: string) => FineAggregate | undefined;

  // Coarse Aggregate Actions
  addCoarseAggregate: (aggregate: Omit<CoarseAggregate, "id" | "createdAt" | "updatedAt">) => void;
  updateCoarseAggregate: (id: string, aggregate: Partial<CoarseAggregate>) => void;
  deleteCoarseAggregate: (id: string) => void;
  getCoarseAggregateById: (id: string) => CoarseAggregate | undefined;

  // Admixture Actions
  addAdmixture: (admixture: Omit<Admixture, "id" | "createdAt" | "updatedAt">) => void;
  updateAdmixture: (id: string, admixture: Partial<Admixture>) => void;
  deleteAdmixture: (id: string) => void;
  getAdmixtureById: (id: string) => Admixture | undefined;

  // Utility Actions
  initializeSampleMaterials: () => void;
  clearAllMaterials: () => void;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useMaterialStore = create<MaterialState>()(
  persist(
    (set, get) => ({
      // Initial State
      cements: [],
      fineAggregates: [],
      coarseAggregates: [],
      admixtures: [],

      // Cement Actions
      addCement: (cement) =>
        set((state) => ({
          cements: [
            ...state.cements,
            {
              ...cement,
              id: generateId(),
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
        })),

      updateCement: (id, updates) =>
        set((state) => ({
          cements: state.cements.map((c) =>
            c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
          ),
        })),

      deleteCement: (id) =>
        set((state) => ({
          cements: state.cements.filter((c) => c.id !== id),
        })),

      getCementById: (id) => get().cements.find((c) => c.id === id),

      // Fine Aggregate Actions
      addFineAggregate: (aggregate) =>
        set((state) => ({
          fineAggregates: [
            ...state.fineAggregates,
            {
              ...aggregate,
              id: generateId(),
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
        })),

      updateFineAggregate: (id, updates) =>
        set((state) => ({
          fineAggregates: state.fineAggregates.map((a) =>
            a.id === id ? { ...a, ...updates, updatedAt: new Date() } : a
          ),
        })),

      deleteFineAggregate: (id) =>
        set((state) => ({
          fineAggregates: state.fineAggregates.filter((a) => a.id !== id),
        })),

      getFineAggregateById: (id) => get().fineAggregates.find((a) => a.id === id),

      // Coarse Aggregate Actions
      addCoarseAggregate: (aggregate) =>
        set((state) => ({
          coarseAggregates: [
            ...state.coarseAggregates,
            {
              ...aggregate,
              id: generateId(),
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
        })),

      updateCoarseAggregate: (id, updates) =>
        set((state) => ({
          coarseAggregates: state.coarseAggregates.map((a) =>
            a.id === id ? { ...a, ...updates, updatedAt: new Date() } : a
          ),
        })),

      deleteCoarseAggregate: (id) =>
        set((state) => ({
          coarseAggregates: state.coarseAggregates.filter((a) => a.id !== id),
        })),

      getCoarseAggregateById: (id) => get().coarseAggregates.find((a) => a.id === id),

      // Admixture Actions
      addAdmixture: (admixture) =>
        set((state) => ({
          admixtures: [
            ...state.admixtures,
            {
              ...admixture,
              id: generateId(),
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
        })),

      updateAdmixture: (id, updates) =>
        set((state) => ({
          admixtures: state.admixtures.map((a) =>
            a.id === id ? { ...a, ...updates, updatedAt: new Date() } : a
          ),
        })),

      deleteAdmixture: (id) =>
        set((state) => ({
          admixtures: state.admixtures.filter((a) => a.id !== id),
        })),

      getAdmixtureById: (id) => get().admixtures.find((a) => a.id === id),

      // Utility Actions
      initializeSampleMaterials: () => {
        const now = new Date();

        const sampleCements: Cement[] = [
          {
            id: generateId(),
            name: "UltraTech OPC 43 Grade",
            type: CementType.OPC43,
            specificGravity: 3.15,
            grade: 43,
            available: true,
            notes: "UltraTech Ordinary Portland Cement - Most popular for general construction",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "ACC OPC 43 Grade",
            type: CementType.OPC43,
            specificGravity: 3.15,
            grade: 43,
            available: true,
            notes: "ACC Portland Cement - Suitable for plastering and masonry work",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Ambuja OPC 53 Grade",
            type: CementType.OPC53,
            specificGravity: 3.15,
            grade: 53,
            available: true,
            notes: "Ambuja high-strength cement for RCC and pre-stressed concrete",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "UltraTech OPC 53 Grade",
            type: CementType.OPC53,
            specificGravity: 3.15,
            grade: 53,
            available: true,
            notes: "UltraTech high-grade cement for heavy-duty construction",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Birla A1 OPC 53",
            type: CementType.OPC53,
            specificGravity: 3.15,
            grade: 53,
            available: true,
            notes: "Aditya Birla premium cement for superior strength",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "JK Cement OPC 33",
            type: CementType.OPC33,
            specificGravity: 3.12,
            grade: 33,
            available: true,
            notes: "JK Cement for non-structural applications and plastering",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "UltraTech PPC (Portland Pozzolana)",
            type: CementType.PPC,
            specificGravity: 3.10,
            grade: 43,
            available: true,
            notes: "Blended cement with fly ash - Good for mass concreting, eco-friendly",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "ACC PPC Cement",
            type: CementType.PPC,
            specificGravity: 3.10,
            grade: 43,
            available: true,
            notes: "Portland Pozzolana Cement - Better durability and resistance to sulfates",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Ambuja Plus PPC",
            type: CementType.PPC,
            specificGravity: 3.10,
            grade: 43,
            available: true,
            notes: "Premium PPC for long-term strength and durability",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "JSW PSC Cement",
            type: CementType.PSC,
            specificGravity: 3.05,
            grade: 43,
            available: true,
            notes: "Portland Slag Cement - Excellent for marine and chemical environments",
            createdAt: now,
            updatedAt: now,
          },
        ];

        const sampleFineAggregates: FineAggregate[] = [
          {
            id: generateId(),
            name: "Natural River Sand - Zone II",
            specificGravity: 2.65,
            zone: FineAggregateZone.ZONE_II,
            waterAbsorption: 1.0,
            bulkDensity: 1550,
            moistureContent: 2.5,
            fineness: 2.8,
            available: true,
            notes: "Natural river sand - Most commonly used in India, medium grade",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Natural River Sand - Zone I",
            specificGravity: 2.67,
            zone: FineAggregateZone.ZONE_I,
            waterAbsorption: 0.8,
            bulkDensity: 1580,
            moistureContent: 2.0,
            fineness: 3.2,
            available: true,
            notes: "Coarse river sand - Suitable for high-strength concrete",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Natural River Sand - Zone III",
            specificGravity: 2.63,
            zone: FineAggregateZone.ZONE_III,
            waterAbsorption: 1.2,
            bulkDensity: 1520,
            moistureContent: 3.0,
            fineness: 2.4,
            available: true,
            notes: "Fine river sand - Good for plastering and finishing work",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "M-Sand (Manufactured Sand) - Zone II",
            specificGravity: 2.68,
            zone: FineAggregateZone.ZONE_II,
            waterAbsorption: 1.5,
            bulkDensity: 1700,
            moistureContent: 1.0,
            fineness: 2.9,
            available: true,
            notes: "Crushed stone sand - Eco-friendly alternative to river sand, gaining popularity",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "M-Sand (Manufactured Sand) - Zone I",
            specificGravity: 2.70,
            zone: FineAggregateZone.ZONE_I,
            waterAbsorption: 1.3,
            bulkDensity: 1720,
            moistureContent: 0.8,
            fineness: 3.1,
            available: true,
            notes: "Coarse manufactured sand - Excellent for structural concrete",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Crushed Stone Sand - Zone II",
            specificGravity: 2.66,
            zone: FineAggregateZone.ZONE_II,
            waterAbsorption: 1.8,
            bulkDensity: 1650,
            moistureContent: 1.5,
            fineness: 2.7,
            available: true,
            notes: "Crushed rock fine aggregate - Good for concrete blocks and pavers",
            createdAt: now,
            updatedAt: now,
          },
        ];

        const sampleCoarseAggregates: CoarseAggregate[] = [
          {
            id: generateId(),
            name: "20mm Crushed Granite Stone (Angular)",
            specificGravity: 2.70,
            nominalSize: 20,
            type: AggregateType.ANGULAR,
            waterAbsorption: 0.5,
            bulkDensity: 1600,
            moistureContent: 1.0,
            available: true,
            notes: "Most commonly used coarse aggregate in India - Standard for RCC work",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "20mm Crushed Basalt Stone",
            specificGravity: 2.85,
            nominalSize: 20,
            type: AggregateType.ANGULAR,
            waterAbsorption: 0.4,
            bulkDensity: 1650,
            moistureContent: 0.8,
            available: true,
            notes: "High-density basalt aggregate - Excellent for high-strength concrete",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "10mm Crushed Stone (Angular)",
            specificGravity: 2.70,
            nominalSize: 10,
            type: AggregateType.ANGULAR,
            waterAbsorption: 0.6,
            bulkDensity: 1550,
            moistureContent: 1.0,
            available: true,
            notes: "Small size aggregate for thin sections and floor concrete",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "40mm Crushed Stone (Angular)",
            specificGravity: 2.68,
            nominalSize: 40,
            type: AggregateType.ANGULAR,
            waterAbsorption: 0.4,
            bulkDensity: 1620,
            moistureContent: 0.8,
            available: true,
            notes: "Large aggregate for mass concreting - Dams, foundations, large footings",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "20mm River Gravel (Rounded)",
            specificGravity: 2.65,
            nominalSize: 20,
            type: AggregateType.ROUNDED,
            waterAbsorption: 0.8,
            bulkDensity: 1580,
            moistureContent: 1.5,
            available: true,
            notes: "Natural rounded gravel - Better workability, used in pumped concrete",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "10mm Crushed Limestone",
            specificGravity: 2.60,
            nominalSize: 10,
            type: AggregateType.ANGULAR,
            waterAbsorption: 1.0,
            bulkDensity: 1500,
            moistureContent: 1.2,
            available: true,
            notes: "Limestone aggregate - Common in regions with limestone quarries",
            createdAt: now,
            updatedAt: now,
          },
        ];

        const sampleAdmixtures: Admixture[] = [
          {
            id: generateId(),
            name: "Fosroc Conplast SP430 (Superplasticizer)",
            type: "Superplasticizer",
            dosage: 0.8,
            specificGravity: 1.20,
            available: true,
            notes: "High-range water reducer - PCE based, 25-30% water reduction, popular brand",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "BASF MasterGlenium SKY 8233",
            type: "Superplasticizer",
            dosage: 1.0,
            specificGravity: 1.08,
            available: true,
            notes: "Premium superplasticizer for high-performance concrete - Self-compacting",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Sika ViscoCrete 2044",
            type: "Superplasticizer",
            dosage: 1.2,
            specificGravity: 1.07,
            available: true,
            notes: "Third-generation superplasticizer - Extended slump retention",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Fosroc Conplast P211 (Plasticizer)",
            type: "Plasticizer",
            dosage: 0.3,
            specificGravity: 1.15,
            available: true,
            notes: "Standard plasticizer - 10-15% water reduction, economical choice",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "BASF MasterRetard R450",
            type: "Retarder",
            dosage: 0.5,
            specificGravity: 1.18,
            available: true,
            notes: "Retarding admixture for hot weather concreting - Delays setting time",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Sika Rapid-1 (Accelerator)",
            type: "Accelerator",
            dosage: 2.0,
            specificGravity: 1.25,
            available: true,
            notes: "Accelerating admixture - Fast setting for emergency repairs",
            createdAt: now,
            updatedAt: now,
          },
          {
            id: generateId(),
            name: "Fosroc Airtec AEA (Air-Entraining)",
            type: "Air-Entraining",
            dosage: 0.05,
            specificGravity: 1.01,
            available: true,
            notes: "Air-entraining agent - Improves freeze-thaw resistance",
            createdAt: now,
            updatedAt: now,
          },
        ];

        set({
          cements: sampleCements,
          fineAggregates: sampleFineAggregates,
          coarseAggregates: sampleCoarseAggregates,
          admixtures: sampleAdmixtures,
        });
      },

      clearAllMaterials: () =>
        set({
          cements: [],
          fineAggregates: [],
          coarseAggregates: [],
          admixtures: [],
        }),
    }),
    {
      name: "concrete-material-storage",
    }
  )
);
