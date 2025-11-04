/**
 * Type definitions for concrete mix design
 * Based on IS 10262:2019 standards
 */

import { Water } from "./materials";

export enum ExposureCondition {
  MILD = "Mild",
  MODERATE = "Moderate",
  SEVERE = "Severe",
  VERY_SEVERE = "Very Severe",
  EXTREME = "Extreme"
}

export enum WorkabilityRequirement {
  VERY_LOW = "Very Low (0-25mm)",
  LOW = "Low (25-50mm)",
  MEDIUM = "Medium (50-100mm)",
  HIGH = "High (100-150mm)"
}

export enum QualityControl {
  GOOD = "Good",
  VERY_GOOD = "Very Good",
  EXCELLENT = "Excellent"
}

export interface MixDesignInput {
  // Basic Requirements
  projectName: string;
  characteristicStrength: number; // fck in MPa
  exposureCondition: ExposureCondition;
  workability: WorkabilityRequirement;
  slump: number; // in mm
  durabilityRequirement: string;

  // Materials
  cementId: string;
  fineAggregateId: string;
  coarseAggregateId: string;
  admixtureIds?: string[];
  water: Water;

  // Additional Parameters
  standardDeviation?: number;
  ageOfTesting: number; // days (typically 28)
  methodOfPlacing: "Manual" | "Pump" | "Conveyor";
  qualityControl: QualityControl;
}

export interface CalculationStep {
  stepNumber: number;
  title: string;
  description: string;
  formula?: string;
  inputs: Record<string, number | string>;
  calculation: string;
  result: number | string | Record<string, number>;
  unit: string;
  reference: string; // Clause from IS 10262:2019
  warnings?: string[];
}

export interface MixProportions {
  cement: number;
  fineAggregate: number;
  coarseAggregate: number;
  water: number;
  admixture?: number;
}

export interface MixDesignResult {
  id: string;
  input: MixDesignInput;
  calculations: CalculationStep[];

  // Final Results
  targetMeanStrength: number; // fck' in MPa
  waterCementRatio: number;
  waterContent: number; // kg/m³
  cementContent: number; // kg/m³
  fineAggregateContent: number; // kg/m³
  coarseAggregateContent: number; // kg/m³
  admixtureContent: number; // kg/m³

  // Mix Proportions
  proportionByWeight: string; // e.g., "1:2:4"
  proportionByVolume: string;

  // Quantities per cubic meter
  quantitiesPerCubicMeter: MixProportions;

  // Quantities for different volumes (for convenience)
  quantitiesFor: {
    volume: number; // in cubic meters
    quantities: MixProportions;
  }[];

  // Validation
  isCompliant: boolean;
  complianceNotes: string[];
  warnings: string[];

  createdAt: Date;
  updatedAt: Date;
}
