"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight, AlertCircle, Package } from "lucide-react";
import { MixDesignInput } from "@/types/mixDesign";
import { useMaterialStore } from "@/lib/store/materialStore";

interface MaterialSelectionStepProps {
  data: Partial<MixDesignInput>;
  onNext: (data: Partial<MixDesignInput>) => void;
  onBack: () => void;
}

export function MaterialSelectionStep({ data, onNext, onBack }: MaterialSelectionStepProps) {
  const {
    cements,
    fineAggregates,
    coarseAggregates,
    admixtures,
    getCementById,
    getFineAggregateById,
    getCoarseAggregateById,
  } = useMaterialStore();

  const [formData, setFormData] = useState<Partial<MixDesignInput>>({
    cementId: data.cementId || "",
    fineAggregateId: data.fineAggregateId || "",
    coarseAggregateId: data.coarseAggregateId || "",
    admixtureIds: data.admixtureIds || [],
    water: data.water || {
      source: "Municipal supply",
      qualityCompliant: true,
      ph: 7.0,
      chlorideContent: 250,
      sulphateContent: 200,
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableCements = cements.filter((c) => c.available);
  const availableFineAgg = fineAggregates.filter((a) => a.available);
  const availableCoarseAgg = coarseAggregates.filter((a) => a.available);
  const availableAdmixtures = admixtures.filter((a) => a.available);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.cementId) {
      newErrors.cement = "Please select a cement";
    }
    if (!formData.fineAggregateId) {
      newErrors.fineAggregate = "Please select a fine aggregate";
    }
    if (!formData.coarseAggregateId) {
      newErrors.coarseAggregate = "Please select a coarse aggregate";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onNext(formData);
    }
  };

  const toggleAdmixture = (admId: string) => {
    const current = formData.admixtureIds || [];
    if (current.includes(admId)) {
      setFormData({
        ...formData,
        admixtureIds: current.filter((id) => id !== admId),
      });
    } else {
      setFormData({
        ...formData,
        admixtureIds: [...current, admId],
      });
    }
  };

  const selectedCement = formData.cementId ? getCementById(formData.cementId) : null;
  const selectedFineAgg = formData.fineAggregateId ? getFineAggregateById(formData.fineAggregateId) : null;
  const selectedCoarseAgg = formData.coarseAggregateId ? getCoarseAggregateById(formData.coarseAggregateId) : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Step 2: Material Selection</CardTitle>
        <CardDescription>
          Select the materials you'll use for this concrete mix
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* No Materials Warning */}
        {availableCements.length === 0 || availableFineAgg.length === 0 || availableCoarseAgg.length === 0 ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              You don't have all required materials in your inventory. Please add materials in the Material Management section before proceeding.
            </AlertDescription>
          </Alert>
        ) : null}

        {/* Cement Selection */}
        <div className="space-y-2">
          <Label htmlFor="cement">Cement Type *</Label>
          <Select
            value={formData.cementId}
            onValueChange={(value) => setFormData({ ...formData, cementId: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select cement..." />
            </SelectTrigger>
            <SelectContent>
              {availableCements.map((cement) => (
                <SelectItem key={cement.id} value={cement.id}>
                  {cement.name} - Grade {cement.grade} (SG: {cement.specificGravity})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.cement && (
            <p className="text-sm text-red-600">{errors.cement}</p>
          )}
          {selectedCement && (
            <div className="p-3 bg-blue-50 rounded-md text-sm">
              <div className="font-medium">{selectedCement.name}</div>
              <div className="text-slate-600 text-xs mt-1">
                Type: {selectedCement.type} | Grade: {selectedCement.grade} | SG: {selectedCement.specificGravity}
              </div>
              {selectedCement.notes && (
                <div className="text-xs text-slate-600 mt-1">{selectedCement.notes}</div>
              )}
            </div>
          )}
        </div>

        {/* Fine Aggregate Selection */}
        <div className="space-y-2">
          <Label htmlFor="fineAgg">Fine Aggregate (Sand) *</Label>
          <Select
            value={formData.fineAggregateId}
            onValueChange={(value) => setFormData({ ...formData, fineAggregateId: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select fine aggregate..." />
            </SelectTrigger>
            <SelectContent>
              {availableFineAgg.map((agg) => (
                <SelectItem key={agg.id} value={agg.id}>
                  {agg.name} - {agg.zone} (SG: {agg.specificGravity})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.fineAggregate && (
            <p className="text-sm text-red-600">{errors.fineAggregate}</p>
          )}
          {selectedFineAgg && (
            <div className="p-3 bg-green-50 rounded-md text-sm">
              <div className="font-medium">{selectedFineAgg.name}</div>
              <div className="text-slate-600 text-xs mt-1">
                Zone: {selectedFineAgg.zone} | SG: {selectedFineAgg.specificGravity} | Absorption: {selectedFineAgg.waterAbsorption}% | Moisture: {selectedFineAgg.moistureContent}%
              </div>
            </div>
          )}
        </div>

        {/* Coarse Aggregate Selection */}
        <div className="space-y-2">
          <Label htmlFor="coarseAgg">Coarse Aggregate *</Label>
          <Select
            value={formData.coarseAggregateId}
            onValueChange={(value) => setFormData({ ...formData, coarseAggregateId: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select coarse aggregate..." />
            </SelectTrigger>
            <SelectContent>
              {availableCoarseAgg.map((agg) => (
                <SelectItem key={agg.id} value={agg.id}>
                  {agg.name} - {agg.nominalSize}mm {agg.type} (SG: {agg.specificGravity})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.coarseAggregate && (
            <p className="text-sm text-red-600">{errors.coarseAggregate}</p>
          )}
          {selectedCoarseAgg && (
            <div className="p-3 bg-amber-50 rounded-md text-sm">
              <div className="font-medium">{selectedCoarseAgg.name}</div>
              <div className="text-slate-600 text-xs mt-1">
                Size: {selectedCoarseAgg.nominalSize}mm | Type: {selectedCoarseAgg.type} | SG: {selectedCoarseAgg.specificGravity} | Absorption: {selectedCoarseAgg.waterAbsorption}% | Moisture: {selectedCoarseAgg.moistureContent}%
              </div>
            </div>
          )}
        </div>

        {/* Admixtures Selection */}
        {availableAdmixtures.length > 0 && (
          <div className="space-y-2">
            <Label>Admixtures (Optional)</Label>
            <div className="space-y-3">
              {availableAdmixtures.map((adm) => (
                <div key={adm.id} className="flex items-start space-x-3 p-3 border rounded-md hover:bg-slate-50">
                  <Checkbox
                    id={adm.id}
                    checked={formData.admixtureIds?.includes(adm.id)}
                    onCheckedChange={() => toggleAdmixture(adm.id)}
                  />
                  <div className="flex-1">
                    <label
                      htmlFor={adm.id}
                      className="text-sm font-medium cursor-pointer"
                    >
                      {adm.name}
                    </label>
                    <p className="text-xs text-slate-600">
                      {adm.type} - Dosage: {adm.dosage}% of cement weight
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Water Information */}
        <div className="p-4 bg-blue-50 rounded-md">
          <div className="flex items-start gap-2">
            <Package className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-sm">Water Source</h4>
              <p className="text-xs text-slate-600 mt-1">
                Using potable water from municipal supply (pH: 7.0, Chloride: 250 mg/l, Sulphate: 200 mg/l)
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Water quantity will be calculated based on your mix requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={onBack} variant="outline" size="lg">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={handleSubmit}
            size="lg"
            disabled={availableCements.length === 0 || availableFineAgg.length === 0 || availableCoarseAgg.length === 0}
          >
            Next: Calculate Mix
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
