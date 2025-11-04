/**
 * CSV Export Utility
 * Exports concrete mix design data to CSV format
 */

import { MixDesignResult } from "@/types/mixDesign";
import { formatDate, formatNumber } from "./formatters";

export function exportMixDesignToCSV(result: MixDesignResult) {
  const rows: string[][] = [];

  // Header
  rows.push(["Concrete Mix Design Report"]);
  rows.push(["Based on IS 10262:2019 Standards"]);
  rows.push([]);

  // Project Information
  rows.push(["PROJECT INFORMATION"]);
  rows.push(["Project Name", result.input.projectName]);
  rows.push(["Date", formatDate(result.createdAt)]);
  rows.push(["Design ID", result.id]);
  rows.push([]);

  // Design Parameters
  rows.push(["DESIGN PARAMETERS"]);
  rows.push(["Parameter", "Value"]);
  rows.push(["Characteristic Strength (fck)", `${result.input.characteristicStrength} MPa`]);
  rows.push(["Target Mean Strength (fck')", `${formatNumber(result.targetMeanStrength, 2)} MPa`]);
  rows.push(["Exposure Condition", result.input.exposureCondition]);
  rows.push(["Workability", result.input.workability]);
  rows.push(["Slump", `${result.input.slump} mm`]);
  rows.push(["Age of Testing", `${result.input.ageOfTesting} days`]);
  rows.push(["Quality Control", result.input.qualityControl]);
  rows.push(["Method of Placing", result.input.methodOfPlacing]);
  rows.push([]);

  // Mix Design Results
  rows.push(["MIX DESIGN RESULTS"]);
  rows.push(["Parameter", "Value"]);
  rows.push(["Water-Cement Ratio", formatNumber(result.waterCementRatio, 3)]);
  rows.push(["Cement Content", `${result.cementContent} kg/m³`]);
  rows.push(["Water Content", `${result.waterContent} kg/m³`]);
  rows.push(["Fine Aggregate Content", `${result.fineAggregateContent} kg/m³`]);
  rows.push(["Coarse Aggregate Content", `${result.coarseAggregateContent} kg/m³`]);
  if (result.admixtureContent > 0) {
    rows.push(["Admixture Content", `${result.admixtureContent} kg/m³`]);
  }
  rows.push(["Mix Proportion (By Weight)", result.proportionByWeight]);
  rows.push(["Mix Proportion (By Volume)", result.proportionByVolume]);
  rows.push([]);

  // Material Quantities per Cubic Meter
  rows.push(["MATERIAL QUANTITIES PER CUBIC METER"]);
  rows.push(["Material", "Quantity"]);
  rows.push(["Cement", `${result.quantitiesPerCubicMeter.cement} kg`]);
  rows.push(["Fine Aggregate", `${result.quantitiesPerCubicMeter.fineAggregate} kg`]);
  rows.push(["Coarse Aggregate", `${result.quantitiesPerCubicMeter.coarseAggregate} kg`]);
  rows.push(["Water", `${result.quantitiesPerCubicMeter.water} liters`]);
  if (result.admixtureContent > 0) {
    rows.push(["Admixture", `${result.quantitiesPerCubicMeter.admixture} kg`]);
  }
  rows.push([]);

  // Quantities for Different Volumes
  rows.push(["QUANTITIES FOR DIFFERENT VOLUMES"]);
  rows.push(["Volume (m³)", "Cement (kg)", "Fine Aggregate (kg)", "Coarse Aggregate (kg)", "Water (L)", "Admixture (kg)"]);
  result.quantitiesFor.forEach((q) => {
    rows.push([
      q.volume.toString(),
      q.quantities.cement.toString(),
      q.quantities.fineAggregate.toString(),
      q.quantities.coarseAggregate.toString(),
      q.quantities.water.toString(),
      q.quantities.admixture ? q.quantities.admixture.toString() : "0",
    ]);
  });
  rows.push([]);

  // Compliance Status
  rows.push(["COMPLIANCE STATUS"]);
  rows.push(["Status", result.isCompliant ? "COMPLIANT" : "NON-COMPLIANT"]);
  rows.push([]);
  rows.push(["Compliance Notes"]);
  result.complianceNotes.forEach((note) => {
    rows.push([note]);
  });
  rows.push([]);

  // Warnings
  if (result.warnings.length > 0) {
    rows.push(["WARNINGS"]);
    result.warnings.forEach((warning) => {
      rows.push([warning]);
    });
    rows.push([]);
  }

  // Detailed Calculations
  rows.push(["DETAILED CALCULATIONS"]);
  rows.push([]);
  result.calculations.forEach((calc) => {
    rows.push([`Step ${calc.stepNumber}: ${calc.title}`]);
    rows.push(["Description", calc.description]);
    if (calc.formula) {
      rows.push(["Formula", calc.formula]);
    }
    rows.push(["Reference", calc.reference]);
    rows.push(["Result", `${typeof calc.result === "object" ? JSON.stringify(calc.result) : calc.result} ${calc.unit}`]);
    rows.push([]);
  });

  // Convert to CSV string
  const csvContent = rows
    .map((row) => row.map((cell) => `"${cell.toString().replace(/"/g, '""')}"`).join(","))
    .join("\n");

  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  const fileName = `Mix_Design_${result.input.projectName.replace(/[^a-z0-9]/gi, '_')}_${formatDate(result.createdAt).replace(/\s/g, '_')}.csv`;

  link.setAttribute("href", url);
  link.setAttribute("download", fileName);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
