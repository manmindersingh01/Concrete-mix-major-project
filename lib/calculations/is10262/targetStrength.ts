/**
 * Calculate Target Mean Strength
 * IS 10262:2019, Clause 4.2
 *
 * The target mean strength is calculated to account for the expected
 * variation in test results. It ensures that the characteristic strength
 * is achieved with 95% confidence.
 *
 * Formula: fck' = fck + 1.65 × s
 * where:
 * - fck' = Target mean compressive strength at 28 days
 * - fck = Characteristic compressive strength at 28 days
 * - s = Standard deviation (MPa)
 */

import { CalculationStep } from "@/types/mixDesign";

export function calculateTargetStrength(
  characteristicStrength: number,
  standardDeviation: number
): CalculationStep {
  const targetStrength = characteristicStrength + 1.65 * standardDeviation;

  return {
    stepNumber: 1,
    title: "Target Mean Strength (fck')",
    description:
      "Calculate target mean strength considering statistical variation in test results. The factor 1.65 ensures 95% confidence that the characteristic strength will be achieved.",
    formula: "fck' = fck + 1.65 × s",
    inputs: {
      "fck (Characteristic Strength)": characteristicStrength,
      "s (Standard Deviation)": standardDeviation,
    },
    calculation: `${characteristicStrength} + (1.65 × ${standardDeviation}) = ${targetStrength.toFixed(2)}`,
    result: Number(targetStrength.toFixed(2)),
    unit: "MPa",
    reference: "IS 10262:2019, Clause 4.2",
  };
}
