"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import { MixDesignInput } from "@/types/mixDesign";
import { BasicRequirementsStep } from "./steps/BasicRequirementsStep";
import { MaterialSelectionStep } from "./steps/MaterialSelectionStep";
import { CalculationStep } from "./steps/CalculationStep";
import { ResultsStep } from "./steps/ResultsStep";

const STEPS = [
  { id: 1, name: "Basic Requirements", description: "Strength, exposure & workability" },
  { id: 2, name: "Material Selection", description: "Choose your materials" },
  { id: 3, name: "Calculations", description: "Mix design calculations" },
  { id: 4, name: "Results", description: "Mix proportions & export" },
];

export function MixDesignWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [mixDesignInput, setMixDesignInput] = useState<Partial<MixDesignInput>>({});
  const [calculationResult, setCalculationResult] = useState<any>(null);

  const progress = (currentStep / STEPS.length) * 100;

  const handleNext = (data: Partial<MixDesignInput>) => {
    setMixDesignInput({ ...mixDesignInput, ...data });
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleCalculationComplete = (result: any) => {
    setCalculationResult(result);
    setCurrentStep(4);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setMixDesignInput({});
    setCalculationResult(null);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicRequirementsStep
            data={mixDesignInput}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <MaterialSelectionStep
            data={mixDesignInput}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <CalculationStep
            data={mixDesignInput as MixDesignInput}
            onComplete={handleCalculationComplete}
            onBack={handleBack}
          />
        );
      case 4:
        return (
          <ResultsStep
            result={calculationResult}
            onReset={handleReset}
            onBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <CardTitle>Concrete Mix Design Calculator</CardTitle>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>
        <CardContent>
          {/* Step Indicators */}
          <div className="grid grid-cols-4 gap-4">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center text-center ${
                  step.id === currentStep
                    ? "text-blue-600"
                    : step.id < currentStep
                    ? "text-green-600"
                    : "text-slate-400"
                }`}
              >
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 ${
                    step.id === currentStep
                      ? "bg-blue-100 border-2 border-blue-600"
                      : step.id < currentStep
                      ? "bg-green-100 border-2 border-green-600"
                      : "bg-slate-100 border-2 border-slate-300"
                  }`}
                >
                  {step.id < currentStep ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span className="font-semibold">{step.id}</span>
                  )}
                </div>
                <div className="text-sm font-medium">{step.name}</div>
                <div className="text-xs">{step.description}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Step Content */}
      {renderStep()}
    </div>
  );
}
