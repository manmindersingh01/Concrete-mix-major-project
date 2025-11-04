"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Download,
  RotateCcw,
  AlertCircle,
  FileText,
  Loader2,
} from "lucide-react";
import { MixDesignResult } from "@/types/mixDesign";
import { formatNumber, formatDate } from "@/lib/utils/formatters";
import { exportMixDesignToPDF } from "@/lib/utils/exportPDF";
import { exportMixDesignToCSV } from "@/lib/utils/exportCSV";
import { toast } from "sonner";

interface ResultsStepProps {
  result: MixDesignResult;
  onReset: () => void;
  onBack: () => void;
}

export function ResultsStep({ result, onReset, onBack }: ResultsStepProps) {
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [isExportingCSV, setIsExportingCSV] = useState(false);

  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    try {
      exportMixDesignToPDF(result);
      toast.success("PDF exported successfully!");
    } catch (error) {
      console.error("PDF export error:", error);
      toast.error("Failed to export PDF. Please try again.");
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleExportCSV = async () => {
    setIsExportingCSV(true);
    try {
      exportMixDesignToCSV(result);
      toast.success("CSV exported successfully!");
    } catch (error) {
      console.error("CSV export error:", error);
      toast.error("Failed to export CSV. Please try again.");
    } finally {
      setIsExportingCSV(false);
    }
  };

  if (!result) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-slate-600">No calculation results available</p>
          <Button onClick={onBack} className="mt-4">
            Go Back
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Mix Design Results</CardTitle>
              <CardDescription>
                {result.input.projectName} - {result.input.characteristicStrength} MPa
              </CardDescription>
            </div>
            {result.isCompliant ? (
              <Badge className="bg-green-500">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Compliant
              </Badge>
            ) : (
              <Badge variant="destructive">
                <XCircle className="mr-1 h-3 w-3" />
                Non-Compliant
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {/* Quick Summary */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-xs text-slate-600 mb-1">Water-Cement Ratio</div>
              <div className="text-2xl font-bold text-blue-900">
                {result.waterCementRatio.toFixed(3)}
              </div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-xs text-slate-600 mb-1">Cement Content</div>
              <div className="text-2xl font-bold text-green-900">
                {result.cementContent} <span className="text-base">kg/m³</span>
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg">
              <div className="text-xs text-slate-600 mb-1">Water Content</div>
              <div className="text-2xl font-bold text-amber-900">
                {result.waterContent} <span className="text-base">kg/m³</span>
              </div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-xs text-slate-600 mb-1">Mix Proportion</div>
              <div className="text-xl font-bold text-purple-900">
                {result.proportionByWeight}
              </div>
            </div>
          </div>

          {/* Compliance Status */}
          {result.complianceNotes.length > 0 && (
            <Alert className={result.isCompliant ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  {result.complianceNotes.map((note, idx) => (
                    <div key={idx} className="text-xs">
                      {note}
                    </div>
                  ))}
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Warnings */}
          {result.warnings.length > 0 && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  {result.warnings.map((warning, idx) => (
                    <div key={idx} className="text-xs">
                      ⚠️ {warning}
                    </div>
                  ))}
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Detailed Results Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Information</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="quantities">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="quantities">Quantities</TabsTrigger>
              <TabsTrigger value="calculations">Calculations</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
            </TabsList>

            {/* Quantities Tab */}
            <TabsContent value="quantities" className="space-y-4">
              <div>
                <h4 className="font-semibold mb-3">Material Quantities per Cubic Meter</h4>
                <div className="space-y-2">
                  <div className="flex justify-between p-3 bg-slate-50 rounded">
                    <span className="text-slate-700">Cement</span>
                    <span className="font-medium">{result.quantitiesPerCubicMeter.cement} kg</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded">
                    <span className="text-slate-700">Fine Aggregate</span>
                    <span className="font-medium">{result.quantitiesPerCubicMeter.fineAggregate} kg</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded">
                    <span className="text-slate-700">Coarse Aggregate</span>
                    <span className="font-medium">{result.quantitiesPerCubicMeter.coarseAggregate} kg</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded">
                    <span className="text-slate-700">Water</span>
                    <span className="font-medium">{result.quantitiesPerCubicMeter.water} kg (liters)</span>
                  </div>
                  {result.admixtureContent > 0 && (
                    <div className="flex justify-between p-3 bg-slate-50 rounded">
                      <span className="text-slate-700">Admixture</span>
                      <span className="font-medium">{result.quantitiesPerCubicMeter.admixture} kg</span>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">Quantities for Different Volumes</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Volume</th>
                        <th className="text-right p-2">Cement</th>
                        <th className="text-right p-2">Fine Agg</th>
                        <th className="text-right p-2">Coarse Agg</th>
                        <th className="text-right p-2">Water</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.quantitiesFor.map((q, idx) => (
                        <tr key={idx} className="border-b hover:bg-slate-50">
                          <td className="p-2 font-medium">{q.volume} m³</td>
                          <td className="text-right p-2">{q.quantities.cement} kg</td>
                          <td className="text-right p-2">{q.quantities.fineAggregate} kg</td>
                          <td className="text-right p-2">{q.quantities.coarseAggregate} kg</td>
                          <td className="text-right p-2">{q.quantities.water} L</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            {/* Calculations Tab */}
            <TabsContent value="calculations" className="space-y-4">
              <div className="space-y-4">
                {result.calculations.map((calc, idx) => (
                  <div key={idx} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">
                          Step {calc.stepNumber}: {calc.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">{calc.description}</p>
                      </div>
                      <Badge variant="outline">{calc.unit}</Badge>
                    </div>

                    {calc.formula && (
                      <div className="bg-slate-50 p-2 rounded text-xs font-mono mb-2">
                        {calc.formula}
                      </div>
                    )}

                    <div className="space-y-1 text-sm">
                      <div className="text-slate-600 text-xs">Inputs:</div>
                      {Object.entries(calc.inputs).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-xs">
                          <span className="text-slate-600">{key}:</span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 p-3 bg-blue-50 rounded">
                      <div className="text-xs text-slate-600 mb-1">Result:</div>
                      <div className="font-semibold">
                        {typeof calc.result === "object"
                          ? JSON.stringify(calc.result, null, 2)
                          : `${calc.result} ${calc.unit}`}
                      </div>
                    </div>

                    <div className="mt-2 text-xs text-slate-500">
                      Reference: {calc.reference}
                    </div>

                    {calc.warnings && calc.warnings.length > 0 && (
                      <Alert variant="destructive" className="mt-2">
                        <AlertDescription className="text-xs">
                          {calc.warnings.map((w, i) => (
                            <div key={i}>{w}</div>
                          ))}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Specifications Tab */}
            <TabsContent value="specifications" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-3">Design Parameters</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Characteristic Strength:</span>
                      <span className="font-medium">{result.input.characteristicStrength} MPa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Target Mean Strength:</span>
                      <span className="font-medium">{formatNumber(result.targetMeanStrength)} MPa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Exposure Condition:</span>
                      <span className="font-medium">{result.input.exposureCondition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Workability:</span>
                      <span className="font-medium">{result.input.workability}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Slump:</span>
                      <span className="font-medium">{result.input.slump} mm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Quality Control:</span>
                      <span className="font-medium">{result.input.qualityControl}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Mix Proportions</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">By Weight:</span>
                      <span className="font-medium">{result.proportionByWeight}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">By Volume:</span>
                      <span className="font-medium">{result.proportionByVolume}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">W/C Ratio:</span>
                      <span className="font-medium">{formatNumber(result.waterCementRatio, 3)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardContent className="py-4">
          <div className="flex flex-wrap gap-3 justify-between">
            <div className="flex gap-3">
              <Button onClick={onBack} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={onReset} variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                New Design
              </Button>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleExportCSV}
                disabled={isExportingCSV}
              >
                {isExportingCSV ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <FileText className="mr-2 h-4 w-4" />
                )}
                Export CSV
              </Button>
              <Button
                onClick={handleExportPDF}
                disabled={isExportingPDF}
              >
                {isExportingPDF ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Download className="mr-2 h-4 w-4" />
                )}
                Download PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
