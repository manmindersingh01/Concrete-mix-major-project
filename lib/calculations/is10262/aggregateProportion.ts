/**
 * Calculate Aggregate Proportions
 * IS 10262:2019, Clause 4.5
 *
 * Uses the Absolute Volume Method to calculate the quantities of
 * fine and coarse aggregates required per cubic meter of concrete.
 *
 * Steps:
 * 1. Calculate volumes of cement, water, and admixtures (if any)
 * 2. Account for entrapped air (typically 2%)
 * 3. Calculate remaining volume for total aggregate
 * 4. Determine fine aggregate percentage from IS 10262 Table 3
 * 5. Calculate individual aggregate volumes and weights
 */

import { CalculationStep } from "@/types/mixDesign";
import { FineAggregateZone } from "@/types/materials";
import {
  getSandPercentage,
  IS_10262_CONSTANTS,
} from "@/data/constants/is10262Constants";

export interface AggregateProportionInputs {
  cementContent: number; // kg/m³
  waterContent: number; // kg/m³
  cementSG: number; // specific gravity
  fineAggregateSG: number; // specific gravity
  coarseAggregateSG: number; // specific gravity
  fineAggregateZone: FineAggregateZone;
  maxAggregateSize: number; // mm
  admixtureContent?: number; // kg/m³
  admixtureSG?: number; // specific gravity
}

export interface AggregateProportionResult {
  fineAggregateContent: number; // kg/m³
  coarseAggregateContent: number; // kg/m³
  totalAggregateContent: number; // kg/m³
  calculations: {
    cementVolume: number;
    waterVolume: number;
    admixtureVolume: number;
    entrappedAirVolume: number;
    aggregateVolume: number;
    fineAggregateVolume: number;
    coarseAggregateVolume: number;
    fineAggregatePercent: number;
  };
}

export function calculateAggregateProportions(
  inputs: AggregateProportionInputs
): CalculationStep & { detailedResult: AggregateProportionResult } {
  const {
    cementContent,
    waterContent,
    cementSG,
    fineAggregateSG,
    coarseAggregateSG,
    fineAggregateZone,
    maxAggregateSize,
    admixtureContent = 0,
    admixtureSG = 1.0,
  } = inputs;

  // Total volume = 1 m³ = 1000 liters
  const totalVolume = 1000;

  // Volume of cement (liters)
  // Volume = Mass / (Specific Gravity × 1000)
  const cementVolume = (cementContent / (cementSG * 1000)) * 1000;

  // Volume of water (liters)
  // Water has SG = 1.0, so Volume = Mass
  const waterVolume = waterContent;

  // Volume of admixture (liters)
  const admixtureVolume =
    admixtureContent > 0 ? (admixtureContent / (admixtureSG * 1000)) * 1000 : 0;

  // Entrapped air (typically 2% for non-air-entrained concrete)
  const entrappedAirVolume = totalVolume * IS_10262_CONSTANTS.entrappedAir;

  // Volume of total aggregate
  const aggregateVolume =
    totalVolume -
    (cementVolume + waterVolume + admixtureVolume + entrappedAirVolume);

  // Get fine aggregate percentage from IS 10262 Table 3
  const fineAggregatePercent = getSandPercentage(
    fineAggregateZone,
    maxAggregateSize
  );

  // Calculate fine and coarse aggregate volumes
  const fineAggregateVolume = (aggregateVolume * fineAggregatePercent) / 100;
  const coarseAggregateVolume = aggregateVolume - fineAggregateVolume;

  // Convert volumes to weights (kg/m³)
  // Weight = Volume × Specific Gravity × 1000 / 1000
  const fineAggregateWeight = fineAggregateVolume * fineAggregateSG;
  const coarseAggregateWeight = coarseAggregateVolume * coarseAggregateSG;
  const totalAggregateWeight = fineAggregateWeight + coarseAggregateWeight;

  // Build calculation breakdown
  const calculationSteps = [
    `Volume of concrete = 1 m³ = 1000 liters`,
    ``,
    `Volume of cement = ${cementContent} / (${cementSG} × 1000) × 1000 = ${cementVolume.toFixed(2)} liters`,
    `Volume of water = ${waterContent} liters (SG = 1.0)`,
    admixtureContent > 0
      ? `Volume of admixture = ${admixtureContent} / (${admixtureSG} × 1000) × 1000 = ${admixtureVolume.toFixed(2)} liters`
      : null,
    `Entrapped air (2%) = ${entrappedAirVolume.toFixed(2)} liters`,
    ``,
    `Volume of aggregates = 1000 - (${cementVolume.toFixed(2)} + ${waterVolume} + ${admixtureVolume.toFixed(2)} + ${entrappedAirVolume.toFixed(2)})`,
    `                     = ${aggregateVolume.toFixed(2)} liters`,
    ``,
    `Fine aggregate (${fineAggregateZone}, ${maxAggregateSize}mm) = ${fineAggregatePercent}% of total aggregate`,
    ``,
    `Volume of fine aggregate = ${aggregateVolume.toFixed(2)} × ${fineAggregatePercent}% = ${fineAggregateVolume.toFixed(2)} liters`,
    `Volume of coarse aggregate = ${aggregateVolume.toFixed(2)} - ${fineAggregateVolume.toFixed(2)} = ${coarseAggregateVolume.toFixed(2)} liters`,
    ``,
    `Weight of fine aggregate = ${fineAggregateVolume.toFixed(2)} × ${fineAggregateSG} = ${fineAggregateWeight.toFixed(1)} kg/m³`,
    `Weight of coarse aggregate = ${coarseAggregateVolume.toFixed(2)} × ${coarseAggregateSG} = ${coarseAggregateWeight.toFixed(1)} kg/m³`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const detailedResult: AggregateProportionResult = {
    fineAggregateContent: Math.round(fineAggregateWeight),
    coarseAggregateContent: Math.round(coarseAggregateWeight),
    totalAggregateContent: Math.round(totalAggregateWeight),
    calculations: {
      cementVolume,
      waterVolume,
      admixtureVolume,
      entrappedAirVolume,
      aggregateVolume,
      fineAggregateVolume,
      coarseAggregateVolume,
      fineAggregatePercent,
    },
  };

  return {
    stepNumber: 5,
    title: "Aggregate Proportions",
    description:
      "Calculate quantities of fine and coarse aggregates using the absolute volume method. This ensures that all materials fit within 1 m³ of concrete with proper proportions.",
    formula: "Volume Method: Total Volume (1000 L) = Cement + Water + Aggregates + Entrapped Air",
    inputs: {
      "Cement Volume": `${cementVolume.toFixed(2)} L`,
      "Water Volume": `${waterVolume} L`,
      "Entrapped Air": `${entrappedAirVolume.toFixed(2)} L`,
      "Aggregate Volume Available": `${aggregateVolume.toFixed(2)} L`,
      "Fine Aggregate %": `${fineAggregatePercent}%`,
    },
    calculation: calculationSteps,
    result: {
      "Fine Aggregate": detailedResult.fineAggregateContent,
      "Coarse Aggregate": detailedResult.coarseAggregateContent,
      "Total Aggregate": detailedResult.totalAggregateContent,
    },
    unit: "kg/m³",
    reference: "IS 10262:2019, Clause 4.5 & Table 3",
    detailedResult,
  };
}
