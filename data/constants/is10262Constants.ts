/**
 * IS 10262:2019 Standard Constants
 * All values are based on Indian Standard Code IS 10262:2019
 * for Concrete Mix Proportioning - Guidelines
 */

import { IS10262Constants } from "@/types/is10262";
import { ExposureCondition, QualityControl } from "@/types/mixDesign";
import { FineAggregateZone } from "@/types/materials";

export const IS_10262_CONSTANTS: IS10262Constants = {
  // Table 1: Standard Deviation (MPa) - IS 10262:2019, Clause 4.2
  // Based on quality control level of production
  standardDeviation: {
    [QualityControl.GOOD]: 4.0,
    [QualityControl.VERY_GOOD]: 5.0,
    [QualityControl.EXCELLENT]: 6.0,
  },

  // Table 2: Maximum Water-Cement Ratio - IS 10262:2019 & IS 456:2000
  // For durability requirements based on exposure conditions
  maxWaterCementRatio: {
    [ExposureCondition.MILD]: 0.55,
    [ExposureCondition.MODERATE]: 0.50,
    [ExposureCondition.SEVERE]: 0.45,
    [ExposureCondition.VERY_SEVERE]: 0.45,
    [ExposureCondition.EXTREME]: 0.40,
  },

  // Table 3: Minimum Cement Content (kg/m³) - IS 456:2000
  // For durability requirements based on exposure conditions
  minCementContent: {
    [ExposureCondition.MILD]: 300,
    [ExposureCondition.MODERATE]: 300,
    [ExposureCondition.SEVERE]: 320,
    [ExposureCondition.VERY_SEVERE]: 340,
    [ExposureCondition.EXTREME]: 360,
  },

  // Maximum Cement Content - IS 456:2000, Clause 8.2.4.2
  maxCementContent: 450,

  // Table 4: Approximate Water Content (kg/m³) - IS 10262:2019, Table 2
  // Based on nominal maximum size of aggregate and workability
  waterContent: [
    {
      nominalSize: 10,
      slump25: 208,
      slump50: 228,
      slump75: 243,
      slump100: 258,
    },
    {
      nominalSize: 20,
      slump25: 186,
      slump50: 205,
      slump75: 220,
      slump100: 235,
    },
    {
      nominalSize: 40,
      slump25: 165,
      slump50: 182,
      slump75: 197,
      slump100: 212,
    },
  ],

  // Table 5: Proportion of Volume of Fine Aggregate - IS 10262:2019, Table 3
  // Fine aggregate as percentage of total aggregate by absolute volume
  sandPercentage: [
    {
      zone: FineAggregateZone.ZONE_I,
      size10mm: 50,
      size20mm: 35,
      size40mm: 25,
    },
    {
      zone: FineAggregateZone.ZONE_II,
      size10mm: 44,
      size20mm: 32,
      size40mm: 24,
    },
    {
      zone: FineAggregateZone.ZONE_III,
      size10mm: 40,
      size20mm: 30,
      size40mm: 22,
    },
    {
      zone: FineAggregateZone.ZONE_IV,
      size10mm: 35,
      size20mm: 27,
      size40mm: 20,
    },
  ],

  // Cement Grade Factors - Empirical relationships
  // Based on compressive strength relationship: fck' = A × (C/W) - B
  cementGradeFactors: [
    { grade: 33, A: 30.0, B: 8.0 },
    { grade: 43, A: 32.5, B: 8.5 },
    { grade: 53, A: 35.0, B: 9.0 },
  ],

  // Entrapped air - IS 10262:2019
  // Typical value for non-air-entrained concrete
  entrappedAir: 0.02, // 2%

  // Water reduction with admixtures
  waterReduction: {
    plasticizer: 0.10, // 10% reduction
    superplasticizer: 0.25, // 25% reduction
  },
};

/**
 * Exposure condition descriptions for user reference
 */
export const EXPOSURE_DESCRIPTIONS: Record<ExposureCondition, string> = {
  [ExposureCondition.MILD]:
    "Protected members (interior of buildings, protected from weather)",
  [ExposureCondition.MODERATE]:
    "Sheltered from severe rain or freezing (e.g., interior of buildings with high humidity)",
  [ExposureCondition.SEVERE]:
    "Exposed to severe rain, alternate wetting & drying, or occasional freezing",
  [ExposureCondition.VERY_SEVERE]:
    "Exposed to sea water spray, corrosive fumes, or severe freezing conditions",
  [ExposureCondition.EXTREME]:
    "Exposed to abrasive action (e.g., surfaces of water-retaining structures, sea water structures)",
};

/**
 * Helper function to get cement grade factors
 */
export function getCementGradeFactors(grade: number): { A: number; B: number } {
  const factors = IS_10262_CONSTANTS.cementGradeFactors.find(
    (f) => f.grade === grade
  );

  if (!factors) {
    // Default to OPC 43 if grade not found
    return { A: 32.5, B: 8.5 };
  }

  return { A: factors.A, B: factors.B };
}

/**
 * Helper function to interpolate water content for a specific slump value
 */
export function getWaterContentForSlump(
  nominalSize: number,
  slump: number
): number {
  const entry = IS_10262_CONSTANTS.waterContent.find(
    (e) => e.nominalSize === nominalSize
  );

  if (!entry) {
    throw new Error(
      `No water content data available for aggregate size ${nominalSize}mm`
    );
  }

  // Linear interpolation between slump ranges
  if (slump <= 25) {
    return entry.slump25;
  } else if (slump <= 50) {
    const ratio = (slump - 25) / 25;
    return entry.slump25 + ratio * (entry.slump50 - entry.slump25);
  } else if (slump <= 75) {
    const ratio = (slump - 50) / 25;
    return entry.slump50 + ratio * (entry.slump75 - entry.slump50);
  } else if (slump <= 100) {
    const ratio = (slump - 75) / 25;
    return entry.slump75 + ratio * (entry.slump100 - entry.slump75);
  } else {
    // For slump > 100mm, extrapolate (not recommended but provided)
    const ratio = (slump - 100) / 25;
    return entry.slump100 + ratio * 15; // Assuming 15 kg increase per 25mm
  }
}

/**
 * Helper function to get sand percentage
 */
export function getSandPercentage(
  zone: FineAggregateZone,
  nominalSize: number
): number {
  const entry = IS_10262_CONSTANTS.sandPercentage.find((e) => e.zone === zone);

  if (!entry) {
    throw new Error(`No sand percentage data for ${zone}`);
  }

  if (nominalSize === 10) return entry.size10mm;
  if (nominalSize === 20) return entry.size20mm;
  if (nominalSize === 40) return entry.size40mm;

  // Interpolate for sizes between standard values
  if (nominalSize < 20) {
    const ratio = (nominalSize - 10) / 10;
    return entry.size10mm + ratio * (entry.size20mm - entry.size10mm);
  } else {
    const ratio = (nominalSize - 20) / 20;
    return entry.size20mm + ratio * (entry.size40mm - entry.size20mm);
  }
}
