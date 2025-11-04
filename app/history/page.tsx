"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, FileText, Calendar, CheckCircle2, XCircle, Trash2 } from "lucide-react";
import { useMixDesignStore } from "@/lib/store/mixDesignStore";
import { formatDate } from "@/lib/utils/formatters";

export default function HistoryPage() {
  const { designHistory, deleteDesignResult } = useMixDesignStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Design History</h1>
              <p className="text-xs text-slate-600">Browse your previous mix designs</p>
            </div>
          </div>
          <Button asChild>
            <Link href="/mix-design">New Design</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {designHistory.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <FileText className="h-16 w-16 text-slate-300 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Design History</h3>
              <p className="text-slate-600 mb-6 text-center max-w-md">
                You haven't created any mix designs yet. Start by creating your first concrete mix design.
              </p>
              <Button asChild>
                <Link href="/mix-design">Create First Design</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {designHistory.map((design) => (
              <Card key={design.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{design.input.projectName}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(design.createdAt)}
                      </CardDescription>
                    </div>
                    {design.isCompliant ? (
                      <Badge className="bg-green-500">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Compliant
                      </Badge>
                    ) : (
                      <Badge variant="destructive">
                        <XCircle className="mr-1 h-3 w-3" />
                        Issues
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Strength:</span>
                      <span className="font-medium">{design.input.characteristicStrength} MPa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">W/C Ratio:</span>
                      <span className="font-medium">{design.waterCementRatio.toFixed(3)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Cement:</span>
                      <span className="font-medium">{design.cementContent} kg/m³</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Proportion:</span>
                      <span className="font-medium text-xs">{design.proportionByWeight}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Details
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this design?")) {
                          deleteDesignResult(design.id);
                        }
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
