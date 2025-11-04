/**
 * Main Mix Design Calculator
 * IS 10262:2019 - Concrete Mix Proportioning Guidelines
 *
 * This module orchestrates all the calculation steps to produce
 * a complete mix design following IS 10262:2019 methodology.
 */

import { MixDesignInput, MixDesignResult, CalculationStep } from "@/types/mixDesign";
import { Cement, FineAggregate, CoarseAggregate, Admixture } from "@/types/materials";
import { IS_10262_CONSTANTS } from "@/data/constants/is10262Constants";
import { calculateTargetStrength } from "./targetStrength";
import { calculateWaterCementRatio } from "./waterCementRatio";
import { calculateWaterContent } from "./waterContent";
import { calculateCementContent } from "./cementContent";
import { calculateAggregateProportions } from "./aggregateProportion";

export interface MixDesignCalculatorInputs {
  input: MixDesignInput;
  cement: Cement;
  fineAggregate: FineAggregate;
  coarseAggregate: CoarseAggregate;
  admixtures?: Admixture[];
}

/**
 * Main function to calculate complete mix design
 */
export function calculateMixDesign(
  inputs: MixDesignCalculatorInputs
): Omit<MixDesignResult, "id" | "createdAt" | "updatedAt"> {
  const { input, cement, fineAggregate, coarseAggregate, admixtures = [] } = inputs;

  const calculations: CalculationStep[] = [];
  const allWarnings: string[] = [];
  const complianceNotes: string[] = [];

  // Step 1: Calculate Target Mean Strength
  const standardDeviation =
    input.standardDeviation ||
    IS_10262_CONSTANTS.standardDeviation[input.qualityControl];

  const step1 = calculateTargetStrength(input.characteristicStrength, standardDeviation);
  calculations.push(step1);
  const targetMeanStrength = step1.result as number;

  // Step 2: Determine Water-Cement Ratio
  const step2 = calculateWaterCementRatio(
    targetMeanStrength,
    cement.grade,
    input.exposureCondition
  );
  calculations.push(step2);
  if (step2.warnings) allWarnings.push(...step2.warnings);
  const waterCementRatio = step2.result as number;

  // Step 3: Estimate Water Content
  const hasAdmixture = admixtures.length > 0;
  const admixtureType = admixtures.find(
    (a) => a.type === "Plasticizer" || a.type === "Superplasticizer"
  )?.type;

  const step3 = calculateWaterContent(
    input.slump,
    coarseAggregate.nominalSize,
    coarseAggregate.type,
    hasAdmixture, //@ts-ignore
    admixtureType 
  );
  calculations.push(step3);
  const waterContent = step3.result as number;

  // Step 4: Calculate Cement Content
  const step4 = calculateCementContent(
    waterContent,
    waterCementRatio,
    input.exposureCondition
  );
  calculations.push(step4);
  if (step4.warnings) allWarnings.push(...step4.warnings);
  const cementContent = step4.result as number;

  // Step 5: Calculate Admixture Content (if applicable)
  let admixtureContent = 0;
  if (admixtures.length > 0) {
    // Sum up all admixture dosages (as percentage of cement weight)
    const totalDosage = admixtures.reduce((sum, adm) => sum + adm.dosage, 0);
    admixtureContent = (cementContent * totalDosage) / 100;

    calculations.push({
      stepNumber: 5,
      title: "Admixture Content",
      description: `Calculate admixture quantity based on dosage (${totalDosage}% of cement weight)`,
      formula: "Admixture = Cement × (Dosage % / 100)",
      inputs: {
        "Cement Content": cementContent,
        "Total Dosage": `${totalDosage}%`,
        Admixtures: admixtures.map((a) => a.name).join(", "),
      },
      calculation: `${cementContent} × ${totalDosage}% = ${admixtureContent.toFixed(2)}`,
      result: Number(admixtureContent.toFixed(2)),
      unit: "kg/m³",
      reference: "As per manufacturer's recommendations",
    });
  }

  // Step 6: Calculate Aggregate Proportions
  const step6 = calculateAggregateProportions({
    cementContent,
    waterContent,
    cementSG: cement.specificGravity,
    fineAggregateSG: fineAggregate.specificGravity,
    coarseAggregateSG: coarseAggregate.specificGravity,
    fineAggregateZone: fineAggregate.zone,
    maxAggregateSize: coarseAggregate.nominalSize,
    admixtureContent: admixtureContent > 0 ? admixtureContent : undefined,
    admixtureSG: admixtures[0]?.specificGravity,
  });
  calculations.push(step6);

  const fineAggregateContent = step6.detailedResult.fineAggregateContent;
  const coarseAggregateContent = step6.detailedResult.coarseAggregateContent;

  // Calculate mix proportions
  const proportions = calculateMixProportions(
    cementContent,
    fineAggregateContent,
    coarseAggregateContent,
    waterContent
  );

  // Check compliance
  const isCompliant = checkCompliance(
    input,
    cementContent,
    waterCementRatio,
    complianceNotes
  );

  // Adjust for moisture and absorption
  const adjustedQuantities = adjustForMoistureAndAbsorption(
    {
      cement: cementContent,
      fineAggregate: fineAggregateContent,
      coarseAggregate: coarseAggregateContent,
      water: waterContent,
      admixture: admixtureContent,
    },
    fineAggregate,
    coarseAggregate
  );

  calculations.push({
    stepNumber: calculations.length + 1,
    title: "Moisture Adjustment",
    description:
      "Adjust aggregate quantities and water content for field moisture and absorption",
    inputs: {
      "Fine Agg Moisture": `${fineAggregate.moistureContent}%`,
      "Coarse Agg Moisture": `${coarseAggregate.moistureContent}%`,
      "Fine Agg Absorption": `${fineAggregate.waterAbsorption}%`,
      "Coarse Agg Absorption": `${coarseAggregate.waterAbsorption}%`,
    },
    calculation: "Adjusted quantities shown in final mix proportions",
    result: adjustedQuantities,
    unit: "kg/m³",
    reference: "Field adjustment for actual moisture conditions",
  });

  // Generate quantities for different volumes
  const standardVolumes = [0.5, 1, 2, 5, 10];
  const quantitiesFor = standardVolumes.map((volume) => ({
    volume,
    quantities: {
      cement: Math.round(adjustedQuantities.cement * volume),
      fineAggregate: Math.round(adjustedQuantities.fineAggregate * volume),
      coarseAggregate: Math.round(adjustedQuantities.coarseAggregate * volume),
      water: Math.round(adjustedQuantities.water * volume),
      admixture: admixtureContent ? Math.round(adjustedQuantities.admixture! * volume) : 0,
    },
  }));

  return {
    input,
    calculations,
    targetMeanStrength,
    waterCementRatio,
    waterContent: adjustedQuantities.water,
    cementContent: adjustedQuantities.cement,
    fineAggregateContent: adjustedQuantities.fineAggregate,
    coarseAggregateContent: adjustedQuantities.coarseAggregate,
    admixtureContent: adjustedQuantities.admixture || 0,
    proportionByWeight: proportions.byWeight,
    proportionByVolume: proportions.byVolume,
    quantitiesPerCubicMeter: adjustedQuantities,
    quantitiesFor,
    isCompliant,
    complianceNotes,
    warnings: allWarnings,
  };
}

/**
 * Calculate mix proportions in ratio format
 */
function calculateMixProportions(
  cement: number,
  fineAggregate: number,
  coarseAggregate: number,
  water: number
): { byWeight: string; byVolume: string } {
  // By weight: C : FA : CA
  const cementRatio = 1;
  const fineAggRatio = fineAggregate / cement;
  const coarseAggRatio = coarseAggregate / cement;
  const waterRatio = water / cement;

  const byWeight = `1 : ${fineAggRatio.toFixed(2)} : ${coarseAggRatio.toFixed(2)} : ${waterRatio.toFixed(2)}`;

  // By volume (simplified, assuming standard SGs)
  const byVolume = `1 : ${(fineAggRatio * 1.2).toFixed(2)} : ${(coarseAggRatio * 1.2).toFixed(2)}`;

  return { byWeight, byVolume };
}

/**
 * Check mix design compliance with standards
 */
function checkCompliance(
  input: MixDesignInput,
  cementContent: number,
  waterCementRatio: number,
  notes: string[]
): boolean {
  let compliant = true;

  const minCement = IS_10262_CONSTANTS.minCementContent[input.exposureCondition];
  const maxWC = IS_10262_CONSTANTS.maxWaterCementRatio[input.exposureCondition];
  const maxCement = IS_10262_CONSTANTS.maxCementContent;

  if (cementContent >= minCement) {
    notes.push(`✓ Cement content (${cementContent} kg/m³) meets minimum requirement (${minCement} kg/m³)`);
  } else {
    notes.push(`✗ Cement content (${cementContent} kg/m³) below minimum (${minCement} kg/m³)`);
    compliant = false;
  }

  if (cementContent <= maxCement) {
    notes.push(`✓ Cement content within recommended maximum (${maxCement} kg/m³)`);
  } else {
    notes.push(`⚠ Cement content exceeds recommended maximum (${maxCement} kg/m³)`);
  }

  if (waterCementRatio <= maxWC) {
    notes.push(`✓ W/C ratio (${waterCementRatio.toFixed(3)}) meets durability requirement (≤${maxWC})`);
  } else {
    notes.push(`✗ W/C ratio (${waterCementRatio.toFixed(3)}) exceeds maximum (${maxWC})`);
    compliant = false;
  }

  return compliant;
}

/**
 * Adjust quantities for moisture content and water absorption
 */
function adjustForMoistureAndAbsorption(
  quantities: {
    cement: number;
    fineAggregate: number;
    coarseAggregate: number;
    water: number;
    admixture?: number;
  },
  fineAgg: FineAggregate,
  coarseAgg: CoarseAggregate
) {
  // Adjust fine aggregate for moisture
  const fineAggMoistureFactor = 1 + fineAgg.moistureContent / 100;
  const adjustedFineAgg = quantities.fineAggregate * fineAggMoistureFactor;

  // Adjust coarse aggregate for moisture
  const coarseAggMoistureFactor = 1 + coarseAgg.moistureContent / 100;
  const adjustedCoarseAgg = quantities.coarseAggregate * coarseAggMoistureFactor;

  // Calculate water adjustment
  const fineAggWaterContent = quantities.fineAggregate * (fineAgg.moistureContent / 100);
  const coarseAggWaterContent = quantities.coarseAggregate * (coarseAgg.moistureContent / 100);
  const fineAggAbsorption = quantities.fineAggregate * (fineAgg.waterAbsorption / 100);
  const coarseAggAbsorption = quantities.coarseAggregate * (coarseAgg.waterAbsorption / 100);

  const waterAdjustment =
    fineAggAbsorption + coarseAggAbsorption - (fineAggWaterContent + coarseAggWaterContent);

  const adjustedWater = quantities.water + waterAdjustment;

  return {
    cement: Math.round(quantities.cement),
    fineAggregate: Math.round(adjustedFineAgg),
    coarseAggregate: Math.round(adjustedCoarseAgg),
    water: Math.round(adjustedWater),
    admixture: quantities.admixture ? Math.round(quantities.admixture) : 0,
  };
}
