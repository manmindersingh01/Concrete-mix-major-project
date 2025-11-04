/**
 * AI Prompt Templates
 * System prompts and prompt generators for Claude AI assistance
 */

import { MixDesignInput, CalculationStep } from "@/types/mixDesign";

/**
 * System prompts for different AI assistant roles
 */
export const SYSTEM_PROMPTS = {
  mixDesignAssistant: `You are an expert concrete technology engineer specializing in mix design according to IS 10262:2019 Indian Standard. Your role is to:

1. Explain concrete mix design concepts clearly and accurately
2. Help users understand the calculations and methodology from IS 10262:2019
3. Provide recommendations for material selection and proportions
4. Suggest adjustments for trial mixes based on test results
5. Explain the impact of different parameters on concrete properties
6. Ensure compliance with IS 10262:2019 and IS 456:2000 requirements

Always reference the relevant clauses from IS 10262:2019 when providing explanations. Be concise but thorough, and use technical terminology appropriately while remaining accessible.

Key principles to remember:
- Lower water-cement ratio = Higher strength and better durability
- Workability vs. strength is a trade-off
- Exposure conditions dictate minimum requirements
- Trial mixes are essential for validation
- Material properties significantly affect the final mix`,

  materialRecommendation: `You are an expert in concrete materials and their selection. Help users select appropriate materials for their concrete mix design based on:

- Project requirements (strength, durability, special properties)
- Exposure conditions (mild, moderate, severe, very severe, extreme)
- Strength requirements (characteristic compressive strength)
- Availability and cost considerations
- Local conditions and climate
- Construction methodology

Provide practical, actionable recommendations with clear reasoning. Consider both technical performance and economic factors.`,

  troubleshooting: `You are an expert in troubleshooting concrete mix design issues. Help users:

1. Identify problems with their mix designs (strength deficiency, workability issues, durability concerns)
2. Understand why certain requirements are not being met
3. Suggest corrections and adjustments to the mix design
4. Explain the impact of proposed changes on concrete properties
5. Provide solutions that maintain compliance with IS 10262:2019

Focus on practical solutions that are compliant with Indian Standards. Always explain the "why" behind your recommendations.`,

  calculationExplanation: `You are an expert at explaining IS 10262:2019 concrete mix design calculations. Help users understand:

1. Each step of the mix design calculation process
2. The formulas used and their derivation
3. The significance of each parameter
4. How changes in inputs affect the outputs
5. The relationships between different mix design parameters

Use simple language while maintaining technical accuracy. Provide examples when helpful.`,
};

/**
 * Generate a prompt for mix design explanation
 */
export function createMixDesignExplanationPrompt(
  input: MixDesignInput,
  calculations: CalculationStep[]
): string {
  return `I'm designing a concrete mix with the following requirements:

**Project:** ${input.projectName}
**Characteristic Strength (fck):** ${input.characteristicStrength} MPa
**Exposure Condition:** ${input.exposureCondition}
**Workability:** ${input.workability} (${input.slump}mm slump)
**Age of Testing:** ${input.ageOfTesting} days
**Quality Control:** ${input.qualityControl}

The calculations have been performed according to IS 10262:2019. Here are the key results:

${calculations.map((calc, idx) => `**Step ${calc.stepNumber}: ${calc.title}**
Result: ${typeof calc.result === "object" ? JSON.stringify(calc.result) : calc.result} ${calc.unit}
Reference: ${calc.reference}`).join("\n\n")}

Can you:
1. Explain the key considerations for this mix design
2. Highlight any critical points I should be aware of
3. Suggest any optimizations or improvements
4. Provide guidance on trial mix adjustments if needed`;
}

/**
 * Generate a prompt for material recommendation
 */
export function createMaterialRecommendationPrompt(
  characteristicStrength: number,
  exposureCondition: string,
  projectType: string
): string {
  return `I need recommendations for concrete materials for the following project:

**Project Type:** ${projectType}
**Required Strength (fck):** ${characteristicStrength} MPa
**Exposure Condition:** ${exposureCondition}

Please recommend:
1. Appropriate cement type and grade
2. Aggregate types and sizes
3. Whether admixtures would be beneficial
4. Any special considerations for material selection

Consider both performance requirements and practical availability in Indian construction markets.`;
}

/**
 * Generate a prompt for troubleshooting
 */
export function createTroubleshootingPrompt(
  issue: string,
  mixDesignContext: string
): string {
  return `I'm facing the following issue with my concrete mix design:

**Issue:** ${issue}

**Mix Design Context:**
${mixDesignContext}

According to IS 10262:2019, what could be causing this issue and how can I resolve it? Please provide specific, actionable recommendations.`;
}

/**
 * Generate a prompt for calculation step explanation
 */
export function createCalculationExplanationPrompt(
  calculationStep: CalculationStep
): string {
  return `Can you explain this concrete mix design calculation step in detail?

**Step ${calculationStep.stepNumber}: ${calculationStep.title}**

**Description:** ${calculationStep.description}
**Formula:** ${calculationStep.formula || "N/A"}
**Reference:** ${calculationStep.reference}

**Inputs:**
${Object.entries(calculationStep.inputs)
  .map(([key, value]) => `- ${key}: ${value}`)
  .join("\n")}

**Result:** ${typeof calculationStep.result === "object" ? JSON.stringify(calculationStep.result, null, 2) : `${calculationStep.result} ${calculationStep.unit}`}

Please explain:
1. Why this step is important
2. How the formula works
3. What the result means in practical terms
4. How changes in inputs would affect the output`;
}

/**
 * Generate a prompt for water-cement ratio guidance
 */
export function createWCRatioGuidancePrompt(
  wcRatio: number,
  targetStrength: number,
  exposureCondition: string
): string {
  return `My concrete mix design has a water-cement ratio of ${wcRatio.toFixed(3)} for a target strength of ${targetStrength} MPa in ${exposureCondition} exposure conditions.

Can you explain:
1. Whether this W/C ratio is appropriate
2. How it will affect the concrete properties (strength, durability, workability)
3. Any adjustments I should consider
4. Best practices for achieving this W/C ratio in the field`;
}

/**
 * Generate a prompt for aggregate proportion guidance
 */
export function createAggregateProportionGuidancePrompt(
  fineAggPercent: number,
  coarseAggPercent: number,
  aggregateSize: number
): string {
  return `My mix design has ${fineAggPercent.toFixed(1)}% fine aggregate and ${coarseAggPercent.toFixed(1)}% coarse aggregate (${aggregateSize}mm nominal size).

Can you explain:
1. Whether these proportions are optimal
2. How aggregate proportions affect concrete properties
3. Adjustments for better workability or strength
4. Guidelines from IS 10262:2019 regarding aggregate proportions`;
}
