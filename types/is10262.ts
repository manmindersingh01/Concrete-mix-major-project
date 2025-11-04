/**
 * Type definitions for IS 10262:2019 standard constants
 */

import { ExposureCondition, QualityControl } from "./mixDesign";
import { FineAggregateZone } from "./materials";

export interface IS10262Constants {
  // Table 1: Standard Deviation (MPa) based on quality control
  standardDeviation: Record<QualityControl, number>;

  // Table 2: Maximum Water-Cement Ratio for different exposures
  maxWaterCementRatio: Record<ExposureCondition, number>;

  // Table 3: Minimum Cement Content (kg/m³) for different exposures
  minCementContent: Record<ExposureCondition, number>;

  // Maximum Cement Content (kg/m³)
  maxCementContent: number;

  // Table 4: Water Content for Different Workabilities and Aggregate Sizes
  waterContent: {
    nominalSize: number; // mm
    slump25: number; // kg/m³ for 0-25mm slump
    slump50: number; // kg/m³ for 25-50mm slump
    slump75: number; // kg/m³ for 50-75mm slump
    slump100: number; // kg/m³ for 75-100mm slump
  }[];

  // Table 5: Fine Aggregate (Sand) as percentage of total aggregate
  sandPercentage: {
    zone: FineAggregateZone;
    size10mm: number; // % for 10mm coarse aggregate
    size20mm: number; // % for 20mm coarse aggregate
    size40mm: number; // % for 40mm coarse aggregate
  }[];

  // Cement Grade Factors for strength calculation
  cementGradeFactors: {
    grade: number;
    A: number; // Constant A in formula fck' = A × (C/W) - B
    B: number; // Constant B in formula
  }[];

  // Entrapped air percentage (typical values)
  entrappedAir: number; // typically 2%

  // Water reduction percentage for admixtures
  waterReduction: {
    plasticizer: number; // typically 10-15%
    superplasticizer: number; // typically 20-30%
  };
}
