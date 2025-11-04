/**
 * Calculate Cement Content
 * IS 10262:2019, Clause 4.4
 *
 * Cement content is calculated from water content and W/C ratio,
 * then checked against minimum and maximum limits.
 *
 * Formula: Cement Content = Water Content / (W/C ratio)
 *
 * Limits (IS 456:2000):
 * - Minimum: Based on exposure condition (300-360 kg/m³)
 * - Maximum: 450 kg/m³ (to prevent issues like shrinkage, heat of hydration)
 */

import { CalculationStep, ExposureCondition } from "@/types/mixDesign";
import { IS_10262_CONSTANTS } from "@/data/constants/is10262Constants";

export function calculateCementContent(
  waterContent: number,
  wcRatio: number,
  exposureCondition: ExposureCondition
): CalculationStep {
  // Calculate cement content from W/C ratio
  let cementContent = waterContent / wcRatio;

  // Get minimum and maximum limits
  const minCement = IS_10262_CONSTANTS.minCementContent[exposureCondition];
  const maxCement = IS_10262_CONSTANTS.maxCementContent;

  const warnings: string[] = [];
  let finalCement = cementContent;

  // Check minimum cement content for durability
  if (cementContent < minCement) {
    finalCement = minCement;
    warnings.push(
      `Cement content increased from ${cementContent.toFixed(1)} to ${minCement} kg/m³ to meet minimum requirement for ${exposureCondition} exposure condition (IS 456:2000, Table 5).`
    );
  }

  // Check maximum cement content
  if (finalCement > maxCement) {
    warnings.push(
      `Warning: Cement content (${finalCement.toFixed(1)} kg/m³) exceeds the recommended maximum of ${maxCement} kg/m³. High cement content may lead to increased shrinkage, heat of hydration issues, and higher costs. Consider using admixtures or revising mix design.`
    );
  }

  // Round to nearest 5 kg for practical purposes
  const roundedCement = Math.ceil(finalCement / 5) * 5;

  return {
    stepNumber: 4,
    title: "Cement Content",
    description:
      "Calculate cement requirement based on W/C ratio and water content. Cement content affects both strength and durability, and must meet minimum requirements for the exposure condition.",
    formula: "Cement = Water Content / (W/C Ratio)",
    inputs: {
      "Water Content": waterContent,
      "W/C Ratio": wcRatio,
      "Min Cement (Durability)": minCement,
      "Max Cement (Recommended)": maxCement,
    },
    calculation: `${waterContent} / ${wcRatio.toFixed(3)} = ${cementContent.toFixed(1)}${cementContent !== finalCement ? ` → ${finalCement.toFixed(1)}` : ""} → ${roundedCement} kg/m³ (rounded)`,
    result: roundedCement,
    unit: "kg/m³",
    reference: "IS 10262:2019, Clause 4.4 & IS 456:2000, Table 5",
    warnings: warnings.length > 0 ? warnings : undefined,
  };
}
