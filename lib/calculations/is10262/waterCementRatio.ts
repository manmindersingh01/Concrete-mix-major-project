/**
 * Calculate Water-Cement Ratio
 * IS 10262:2019, Clause 4.3
 *
 * The water-cement ratio is determined based on the target strength
 * and is checked against maximum limits for durability requirements.
 *
 * Formula: fck' = A × (C/W) - B
 * Rearranged: W/C = A / (fck' + B)
 *
 * where A and B are constants depending on cement grade:
 * - OPC 33: A = 30.0, B = 8.0
 * - OPC 43: A = 32.5, B = 8.5
 * - OPC 53: A = 35.0, B = 9.0
 */

import { CalculationStep, ExposureCondition } from "@/types/mixDesign";
import { getCementGradeFactors } from "@/data/constants/is10262Constants";
import { IS_10262_CONSTANTS } from "@/data/constants/is10262Constants";

export function calculateWaterCementRatio(
  targetStrength: number,
  cementGrade: number,
  exposureCondition: ExposureCondition
): CalculationStep {
  // Get cement-specific factors
  const { A, B } = getCementGradeFactors(cementGrade);

  // Calculate W/C ratio from strength requirement
  // From: fck' = A × (C/W) - B
  // We get: C/W = (fck' + B) / A
  // Therefore: W/C = A / (fck' + B)
  let wcRatio = A / (targetStrength + B);

  // Get maximum W/C ratio for durability
  const maxWCRatio = IS_10262_CONSTANTS.maxWaterCementRatio[exposureCondition];

  const warnings: string[] = [];
  let finalWCRatio = wcRatio;

  // Check against durability requirement
  if (wcRatio > maxWCRatio) {
    finalWCRatio = maxWCRatio;
    warnings.push(
      `Water-cement ratio reduced from ${wcRatio.toFixed(3)} to ${maxWCRatio.toFixed(3)} to meet durability requirements for ${exposureCondition} exposure condition.`
    );
  }

  return {
    stepNumber: 2,
    title: "Water-Cement Ratio (W/C)",
    description:
      "Determine the water-cement ratio based on strength requirements and durability criteria. Lower W/C ratio results in higher strength and better durability.",
    formula: `W/C = A / (fck' + B), where A=${A}, B=${B} for ${cementGrade} grade cement`,
    inputs: {
      "Target Strength (fck')": targetStrength,
      "A (Cement Factor)": A,
      "B (Cement Constant)": B,
      "Max W/C for Durability": maxWCRatio,
    },
    calculation: `${A} / (${targetStrength} + ${B}) = ${wcRatio.toFixed(3)}${wcRatio !== finalWCRatio ? ` → ${finalWCRatio.toFixed(3)} (durability check)` : ""}`,
    result: Number(finalWCRatio.toFixed(3)),
    unit: "",
    reference: "IS 10262:2019, Clause 4.3 & IS 456:2000, Table 5",
    warnings: warnings.length > 0 ? warnings : undefined,
  };
}
