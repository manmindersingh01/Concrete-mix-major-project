/**
 * PDF Export Utility
 * Generates professional PDF reports for concrete mix designs
 */

import jsPDF from "jspdf";
import { MixDesignResult } from "@/types/mixDesign";
import { formatDate, formatNumber } from "./formatters";

export function exportMixDesignToPDF(result: MixDesignResult) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;

  // Header
  doc.setFillColor(37, 99, 235); // Blue
  doc.rect(0, 0, pageWidth, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Concrete Mix Design Report", pageWidth / 2, 15, { align: "center" });

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Based on IS 10262:2019 Standards", pageWidth / 2, 25, { align: "center" });

  yPosition = 45;

  // Project Information
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Project Information", 15, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Project Name: ${result.input.projectName}`, 15, yPosition);
  yPosition += 6;
  doc.text(`Date: ${formatDate(result.createdAt)}`, 15, yPosition);
  yPosition += 6;
  doc.text(`Design ID: ${result.id}`, 15, yPosition);
  yPosition += 10;

  // Design Parameters
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Design Parameters", 15, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const params = [
    [`Characteristic Strength (fck):`, `${result.input.characteristicStrength} MPa`],
    [`Target Mean Strength (fck'):`, `${formatNumber(result.targetMeanStrength, 2)} MPa`],
    [`Exposure Condition:`, result.input.exposureCondition],
    [`Workability:`, result.input.workability],
    [`Slump:`, `${result.input.slump} mm`],
    [`Age of Testing:`, `${result.input.ageOfTesting} days`],
    [`Quality Control:`, result.input.qualityControl],
    [`Method of Placing:`, result.input.methodOfPlacing],
  ];

  params.forEach(([label, value]) => {
    doc.text(label, 15, yPosition);
    doc.text(value, 120, yPosition);
    yPosition += 6;
  });

  yPosition += 5;

  // Mix Design Results
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Mix Design Results", 15, yPosition);
  yPosition += 8;

  // Highlight box for key results
  doc.setFillColor(239, 246, 255);
  doc.rect(15, yPosition - 3, pageWidth - 30, 40, "F");

  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text(`Water-Cement Ratio: ${formatNumber(result.waterCementRatio, 3)}`, 20, yPosition + 5);
  doc.text(`Cement Content: ${result.cementContent} kg/m³`, 20, yPosition + 13);
  doc.text(`Water Content: ${result.waterContent} kg/m³`, 20, yPosition + 21);
  doc.text(`Mix Proportion: ${result.proportionByWeight}`, 20, yPosition + 29);

  yPosition += 48;

  // Material Quantities
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Material Quantities per Cubic Meter", 15, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  const materials = [
    ["Cement:", `${result.quantitiesPerCubicMeter.cement} kg`],
    ["Fine Aggregate:", `${result.quantitiesPerCubicMeter.fineAggregate} kg`],
    ["Coarse Aggregate:", `${result.quantitiesPerCubicMeter.coarseAggregate} kg`],
    ["Water:", `${result.quantitiesPerCubicMeter.water} liters`],
  ];

  if (result.admixtureContent > 0) {
    materials.push(["Admixture:", `${result.quantitiesPerCubicMeter.admixture} kg`]);
  }

  materials.forEach(([label, value]) => {
    doc.text(label, 15, yPosition);
    doc.text(value, 120, yPosition);
    yPosition += 6;
  });

  // Check if we need a new page
  if (yPosition > pageHeight - 60) {
    doc.addPage();
    yPosition = 20;
  } else {
    yPosition += 10;
  }

  // Quantities for Different Volumes
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Quantities for Different Volumes", 15, yPosition);
  yPosition += 10;

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("Volume", 15, yPosition);
  doc.text("Cement", 50, yPosition);
  doc.text("Fine Agg", 85, yPosition);
  doc.text("Coarse Agg", 120, yPosition);
  doc.text("Water", 165, yPosition);
  yPosition += 6;

  doc.setFont("helvetica", "normal");
  result.quantitiesFor.forEach((q) => {
    doc.text(`${q.volume} m³`, 15, yPosition);
    doc.text(`${q.quantities.cement} kg`, 50, yPosition);
    doc.text(`${q.quantities.fineAggregate} kg`, 85, yPosition);
    doc.text(`${q.quantities.coarseAggregate} kg`, 120, yPosition);
    doc.text(`${q.quantities.water} L`, 165, yPosition);
    yPosition += 5;
  });

  // Check if we need a new page for calculations
  if (yPosition > pageHeight - 80) {
    doc.addPage();
    yPosition = 20;
  } else {
    yPosition += 10;
  }

  // Compliance Status
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Compliance Status", 15, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  if (result.isCompliant) {
    doc.setTextColor(34, 197, 94); // Green
    doc.text("✓ Design is compliant with IS 10262:2019 and IS 456:2000", 15, yPosition);
  } else {
    doc.setTextColor(239, 68, 68); // Red
    doc.text("✗ Design has compliance issues - Review warnings", 15, yPosition);
  }
  doc.setTextColor(0, 0, 0);
  yPosition += 8;

  result.complianceNotes.forEach((note) => {
    if (yPosition > pageHeight - 20) {
      doc.addPage();
      yPosition = 20;
    }
    doc.setFontSize(9);
    const lines = doc.splitTextToSize(note, pageWidth - 40);
    doc.text(lines, 20, yPosition);
    yPosition += lines.length * 5;
  });

  // Warnings
  if (result.warnings.length > 0) {
    yPosition += 5;
    if (yPosition > pageHeight - 30) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(234, 88, 12); // Orange
    doc.text("Warnings", 15, yPosition);
    yPosition += 8;

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);

    result.warnings.forEach((warning) => {
      if (yPosition > pageHeight - 20) {
        doc.addPage();
        yPosition = 20;
      }
      const lines = doc.splitTextToSize(`⚠ ${warning}`, pageWidth - 40);
      doc.text(lines, 20, yPosition);
      yPosition += lines.length * 5;
    });
  }

  // New page for detailed calculations
  doc.addPage();
  yPosition = 20;

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("Detailed Calculations", 15, yPosition);
  yPosition += 10;

  doc.setFontSize(9);
  result.calculations.forEach((calc, index) => {
    if (yPosition > pageHeight - 50) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont("helvetica", "bold");
    doc.text(`Step ${calc.stepNumber}: ${calc.title}`, 15, yPosition);
    yPosition += 6;

    doc.setFont("helvetica", "normal");
    doc.text(`Reference: ${calc.reference}`, 15, yPosition);
    yPosition += 5;

    if (calc.formula) {
      doc.setFont("courier", "normal");
      doc.text(`Formula: ${calc.formula}`, 15, yPosition);
      yPosition += 5;
      doc.setFont("helvetica", "normal");
    }

    doc.text(`Result: ${typeof calc.result === "object" ? JSON.stringify(calc.result) : calc.result} ${calc.unit}`, 15, yPosition);
    yPosition += 8;
  });

  // Footer on last page
  doc.setFontSize(8);
  doc.setTextColor(128, 128, 128);
  doc.text(
    "Generated by Concrete Mix Designer | IS 10262:2019 | " + new Date().toLocaleDateString(),
    pageWidth / 2,
    pageHeight - 10,
    { align: "center" }
  );

  // Save the PDF
  const fileName = `Mix_Design_${result.input.projectName.replace(/[^a-z0-9]/gi, '_')}_${formatDate(result.createdAt).replace(/\s/g, '_')}.pdf`;
  doc.save(fileName);
}
