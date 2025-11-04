/**
 * Estimate Water Content
 * IS 10262:2019, Table 2
 *
 * Water content is estimated based on:
 * 1. Workability requirement (slump)
 * 2. Maximum nominal size of aggregate
 * 3. Type of aggregate (angular, rounded, irregular)
 *
 * Adjustments:
 * - Angular aggregates: +10% water
 * - Rounded aggregates: -10% water
 * - Admixtures: Further reduction possible
 */

import { CalculationStep } from "@/types/mixDesign";
import { AggregateType } from "@/types/materials";
import { getWaterContentForSlump } from "@/data/constants/is10262Constants";

export function calculateWaterContent(
  slump: number,
  maxAggregateSize: number,
  aggregateType: AggregateType,
  hasAdmixture: boolean = false,
  admixtureType?: "Plasticizer" | "Superplasticizer"
): CalculationStep {
  // Get base water content from IS 10262 tables
  let waterContent = getWaterContentForSlump(maxAggregateSize, slump);

  const adjustments: string[] = [];

  // Adjust for aggregate shape
  if (aggregateType === AggregateType.ANGULAR) {
    const adjustment = waterContent * 0.1;
    waterContent += adjustment;
    adjustments.push(`+${adjustment.toFixed(1)} kg/m³ for angular aggregates`);
  } else if (aggregateType === AggregateType.ROUNDED) {
    const adjustment = waterContent * 0.1;
    waterContent -= adjustment;
    adjustments.push(`-${adjustment.toFixed(1)} kg/m³ for rounded aggregates`);
  }

  // Adjust for admixtures (if applicable)
  if (hasAdmixture && admixtureType) {
    let reductionPercent = 0;
    if (admixtureType === "Plasticizer") {
      reductionPercent = 10;
    } else if (admixtureType === "Superplasticizer") {
      reductionPercent = 20;
    }

    if (reductionPercent > 0) {
      const reduction = waterContent * (reductionPercent / 100);
      waterContent -= reduction;
      adjustments.push(
        `-${reduction.toFixed(1)} kg/m³ for ${admixtureType} (${reductionPercent}% reduction)`
      );
    }
  }

  const baseWater = getWaterContentForSlump(maxAggregateSize, slump);

  return {
    stepNumber: 3,
    title: "Water Content",
    description:
      "Estimate water requirement based on workability needs (slump), aggregate size, and aggregate type. Water content directly affects workability and strength.",
    formula: "From IS 10262:2019 Table 2, with adjustments for aggregate type and admixtures",
    inputs: {
      "Slump Required": slump,
      "Max Aggregate Size": maxAggregateSize,
      "Aggregate Type": aggregateType,
      "Base Water Content": baseWater.toFixed(1),
    },
    calculation:
      adjustments.length > 0
        ? `Base: ${baseWater.toFixed(1)} kg/m³\n${adjustments.join("\n")}\nFinal: ${waterContent.toFixed(1)} kg/m³`
        : `${waterContent.toFixed(1)} kg/m³`,
    result: Number(waterContent.toFixed(1)),
    unit: "kg/m³",
    reference: "IS 10262:2019, Table 2",
  };
}
