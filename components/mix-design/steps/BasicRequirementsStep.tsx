"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowRight, Info } from "lucide-react";
import { MixDesignInput, ExposureCondition, WorkabilityRequirement, QualityControl } from "@/types/mixDesign";
import { EXPOSURE_DESCRIPTIONS } from "@/data/constants/is10262Constants";

interface BasicRequirementsStepProps {
  data: Partial<MixDesignInput>;
  onNext: (data: Partial<MixDesignInput>) => void;
}

export function BasicRequirementsStep({ data, onNext }: BasicRequirementsStepProps) {
  const [formData, setFormData] = useState<Partial<MixDesignInput>>({
    projectName: data.projectName || "",
    characteristicStrength: data.characteristicStrength || 25,
    exposureCondition: data.exposureCondition || ExposureCondition.MODERATE,
    workability: data.workability || WorkabilityRequirement.MEDIUM,
    slump: data.slump || 75,
    ageOfTesting: data.ageOfTesting || 28,
    qualityControl: data.qualityControl || QualityControl.GOOD,
    methodOfPlacing: data.methodOfPlacing || "Manual",
    durabilityRequirement: data.durabilityRequirement || "Standard durability requirements",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.projectName) {
      newErrors.projectName = "Project name is required";
    }

    if (!formData.characteristicStrength || formData.characteristicStrength < 15 || formData.characteristicStrength > 100) {
      newErrors.characteristicStrength = "Characteristic strength must be between 15 and 100 MPa";
    }

    if (!formData.slump || formData.slump < 0 || formData.slump > 150) {
      newErrors.slump = "Slump must be between 0 and 150 mm";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onNext(formData);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Step 1: Basic Requirements</CardTitle>
        <CardDescription>
          Define the strength, exposure, and workability requirements for your concrete mix
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Project Name */}
        <div className="space-y-2">
          <Label htmlFor="projectName">Project Name *</Label>
          <Input
            id="projectName"
            placeholder="e.g., Residential Building - Floor Slab"
            value={formData.projectName}
            onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
          />
          {errors.projectName && (
            <p className="text-sm text-red-600">{errors.projectName}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Characteristic Strength */}
          <div className="space-y-2">
            <Label htmlFor="strength">Characteristic Compressive Strength (fck) *</Label>
            <div className="flex gap-2">
              <Input
                id="strength"
                type="number"
                min="15"
                max="100"
                value={formData.characteristicStrength}
                onChange={(e) => setFormData({ ...formData, characteristicStrength: Number(e.target.value) })}
              />
              <div className="flex items-center px-3 bg-slate-100 rounded-md text-sm">
                MPa
              </div>
            </div>
            {errors.characteristicStrength && (
              <p className="text-sm text-red-600">{errors.characteristicStrength}</p>
            )}
            <p className="text-xs text-slate-600">
              Common grades: M20 (20 MPa), M25 (25 MPa), M30 (30 MPa), M40 (40 MPa)
            </p>
          </div>

          {/* Age of Testing */}
          <div className="space-y-2">
            <Label htmlFor="age">Age of Testing</Label>
            <div className="flex gap-2">
              <Input
                id="age"
                type="number"
                min="7"
                max="90"
                value={formData.ageOfTesting}
                onChange={(e) => setFormData({ ...formData, ageOfTesting: Number(e.target.value) })}
              />
              <div className="flex items-center px-3 bg-slate-100 rounded-md text-sm">
                days
              </div>
            </div>
            <p className="text-xs text-slate-600">Standard: 28 days</p>
          </div>
        </div>

        {/* Exposure Condition */}
        <div className="space-y-2">
          <Label htmlFor="exposure">Exposure Condition *</Label>
          <Select
            value={formData.exposureCondition}
            onValueChange={(value) => setFormData({ ...formData, exposureCondition: value as ExposureCondition })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(ExposureCondition).map((condition) => (
                <SelectItem key={condition} value={condition}>
                  {condition}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {formData.exposureCondition && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription className="text-xs">
                {EXPOSURE_DESCRIPTIONS[formData.exposureCondition]}
              </AlertDescription>
            </Alert>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Workability */}
          <div className="space-y-2">
            <Label htmlFor="workability">Workability Requirement *</Label>
            <Select
              value={formData.workability}
              onValueChange={(value) => setFormData({ ...formData, workability: value as WorkabilityRequirement })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.values(WorkabilityRequirement).map((work) => (
                  <SelectItem key={work} value={work}>
                    {work}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Slump */}
          <div className="space-y-2">
            <Label htmlFor="slump">Target Slump *</Label>
            <div className="flex gap-2">
              <Input
                id="slump"
                type="number"
                min="0"
                max="150"
                value={formData.slump}
                onChange={(e) => setFormData({ ...formData, slump: Number(e.target.value) })}
              />
              <div className="flex items-center px-3 bg-slate-100 rounded-md text-sm">
                mm
              </div>
            </div>
            {errors.slump && (
              <p className="text-sm text-red-600">{errors.slump}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Quality Control */}
          <div className="space-y-2">
            <Label htmlFor="quality">Quality Control Level *</Label>
            <Select
              value={formData.qualityControl}
              onValueChange={(value) => setFormData({ ...formData, qualityControl: value as QualityControl })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.values(QualityControl).map((qc) => (
                  <SelectItem key={qc} value={qc}>
                    {qc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-600">
              Determines standard deviation for target strength
            </p>
          </div>

          {/* Method of Placing */}
          <div className="space-y-2">
            <Label htmlFor="method">Method of Placing *</Label>
            <Select
              value={formData.methodOfPlacing}
              onValueChange={(value) => setFormData({ ...formData, methodOfPlacing: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Manual">Manual</SelectItem>
                <SelectItem value="Pump">Pump</SelectItem>
                <SelectItem value="Conveyor">Conveyor</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Durability Requirements */}
        <div className="space-y-2">
          <Label htmlFor="durability">Durability Requirements</Label>
          <Input
            id="durability"
            placeholder="Special durability requirements or notes"
            value={formData.durabilityRequirement}
            onChange={(e) => setFormData({ ...formData, durabilityRequirement: e.target.value })}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end">
          <Button onClick={handleSubmit} size="lg">
            Next: Select Materials
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
