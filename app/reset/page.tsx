"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { useMaterialStore } from "@/lib/store/materialStore";
import { useMixDesignStore } from "@/lib/store/mixDesignStore";

export default function ResetPage() {
  const [isResetting, setIsResetting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const router = useRouter();

  const { clearAllMaterials, initializeSampleMaterials, cements } = useMaterialStore();
  const { clearHistory } = useMixDesignStore();

  const handleReset = () => {
    setIsResetting(true);

    // Clear all materials and history
    clearAllMaterials();
    clearHistory();

    // Wait a bit then reinitialize
    setTimeout(() => {
      initializeSampleMaterials();
      setIsResetting(false);
      setIsComplete(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Reset Materials & Data
          </CardTitle>
          <CardDescription>
            Clear old data and load the new expanded material library
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isComplete ? (
            <>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Current materials:</strong> {cements.length} cement types
                  <br />
                  <br />
                  This will:
                  <ul className="list-disc ml-4 mt-2">
                    <li>Clear all existing materials</li>
                    <li>Load 10+ cement types (UltraTech, ACC, Ambuja, etc.)</li>
                    <li>Load 6 fine aggregate options (River Sand, M-Sand, etc.)</li>
                    <li>Load 6 coarse aggregate options (Granite, Basalt, etc.)</li>
                    <li>Load 7 admixture options (Fosroc, BASF, Sika brands)</li>
                    <li>Clear design history</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleReset}
                disabled={isResetting}
                size="lg"
                className="w-full"
              >
                {isResetting ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reset & Load New Materials
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={() => router.push("/")}
                className="w-full"
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-900">
                  <strong>Success!</strong> Materials have been reset.
                  <br />
                  <br />
                  You now have:
                  <ul className="list-disc ml-4 mt-2">
                    <li>10 cement options (UltraTech, ACC, Ambuja, Birla, JK, etc.)</li>
                    <li>6 fine aggregate options (Natural Sand, M-Sand)</li>
                    <li>6 coarse aggregate options (Granite, Basalt, Gravel)</li>
                    <li>7 admixture options (Fosroc, BASF, Sika)</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <Button
                onClick={() => router.push("/materials")}
                size="lg"
                className="w-full"
              >
                View Materials
              </Button>

              <Button
                variant="outline"
                onClick={() => router.push("/mix-design")}
                className="w-full"
              >
                Start Mix Design
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
