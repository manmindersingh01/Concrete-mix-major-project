"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, CheckCircle2, Loader2, Calculator } from "lucide-react";
import { MixDesignInput } from "@/types/mixDesign";
import { useMaterialStore } from "@/lib/store/materialStore";
import { useMixDesignStore } from "@/lib/store/mixDesignStore";
import { calculateMixDesign } from "@/lib/calculations/is10262";

interface CalculationStepProps {
  data: MixDesignInput;
  onComplete: (result: any) => void;
  onBack: () => void;
}

export function CalculationStep({ data, onComplete, onBack }: CalculationStepProps) {
  const [isCalculating, setIsCalculating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  const [error, setError] = useState<string | null>(null);

  const { getCementById, getFineAggregateById, getCoarseAggregateById, getAdmixtureById } = useMaterialStore();
  const { saveDesignResult } = useMixDesignStore();

  useEffect(() => {
    performCalculations();
  }, []);

  const performCalculations = async () => {
    setIsCalculating(true);
    setError(null);

    try {
      // Get materials
      const cement = getCementById(data.cementId);
      const fineAggregate = getFineAggregateById(data.fineAggregateId);
      const coarseAggregate = getCoarseAggregateById(data.coarseAggregateId);

      if (!cement || !fineAggregate || !coarseAggregate) {
        throw new Error("Selected materials not found");
      }

      const admixtures = (data.admixtureIds || [])
        .map((id) => getAdmixtureById(id))
        .filter((adm) => adm !== undefined) as any[];

      // Simulate step-by-step calculation with progress updates
      const steps = [
        { name: "Calculating target mean strength...", duration: 500 },
        { name: "Determining water-cement ratio...", duration: 600 },
        { name: "Estimating water content...", duration: 500 },
        { name: "Calculating cement content...", duration: 600 },
        { name: "Proportioning aggregates...", duration: 700 },
        { name: "Adjusting for moisture and absorption...", duration: 500 },
        { name: "Finalizing mix proportions...", duration: 400 },
      ];

      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(steps[i].name);
        setProgress(((i + 1) / steps.length) * 100);
        await new Promise((resolve) => setTimeout(resolve, steps[i].duration));
      }

      // Perform actual calculation
      const result = calculateMixDesign({
        input: data,
        cement,
        fineAggregate,
        coarseAggregate,
        admixtures,
      });

      // Save to store
      const savedResult = saveDesignResult(result);

      setIsCalculating(false);
      onComplete(savedResult);
    } catch (err) {
      setIsCalculating(false);
      setError(err instanceof Error ? err.message : "An error occurred during calculation");
      console.error("Calculation error:", err);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Step 3: Calculating Mix Design</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {error ? (
          <>
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <div className="flex justify-between">
              <Button onClick={onBack} variant="outline" size="lg">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={performCalculations} size="lg">
                Retry Calculation
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center py-8">
              {isCalculating ? (
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                      <Calculator className="h-8 w-8 text-blue-600 animate-pulse" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Performing IS 10262:2019 Calculations
                    </h3>
                    <p className="text-slate-600 text-sm">{currentStep}</p>
                  </div>

                  <div className="max-w-md mx-auto space-y-2">
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-slate-500">{Math.round(progress)}% complete</p>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 max-w-md mx-auto">
                    <div className="flex items-center gap-2 justify-start">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>Target strength calculation</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>Water-cement ratio determination</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>Water and cement content</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                      {progress >= 70 ? (
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      ) : (
                        <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                      )}
                      <span>Aggregate proportioning</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                      {progress >= 85 ? (
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-slate-300" />
                      )}
                      <span>Moisture adjustments</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold">Calculation Complete!</h3>
                  <p className="text-slate-600 text-sm">
                    Your concrete mix design has been calculated successfully.
                  </p>
                </div>
              )}
            </div>

            {!isCalculating && (
              <div className="flex justify-between">
                <Button onClick={onBack} variant="outline" size="lg">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
