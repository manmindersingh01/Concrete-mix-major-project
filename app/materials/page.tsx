"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { FileText, ArrowLeft, Plus, Trash2, CheckCircle2, XCircle } from "lucide-react";
import { useMaterialStore } from "@/lib/store/materialStore";
import { formatDate } from "@/lib/utils/formatters";

export default function MaterialsPage() {
  const {
    cements,
    fineAggregates,
    coarseAggregates,
    admixtures,
    deleteCement,
    deleteFineAggregate,
    deleteCoarseAggregate,
    deleteAdmixture,
  } = useMaterialStore();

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
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Material Management</h1>
              <p className="text-xs text-slate-600">Manage your construction materials inventory</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="cement" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="cement">
              Cement ({cements.length})
            </TabsTrigger>
            <TabsTrigger value="fine">
              Fine Aggregate ({fineAggregates.length})
            </TabsTrigger>
            <TabsTrigger value="coarse">
              Coarse Aggregate ({coarseAggregates.length})
            </TabsTrigger>
            <TabsTrigger value="admixture">
              Admixtures ({admixtures.length})
            </TabsTrigger>
          </TabsList>

          {/* Cement Tab */}
          <TabsContent value="cement">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {cements.map((cement) => (
                <Card key={cement.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{cement.name}</CardTitle>
                        <CardDescription>{cement.type}</CardDescription>
                      </div>
                      {cement.available ? (
                        <Badge variant="default" className="bg-green-500">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <XCircle className="mr-1 h-3 w-3" />
                          Unavailable
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Grade:</span>
                        <span className="font-medium">{cement.grade}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Specific Gravity:</span>
                        <span className="font-medium">{cement.specificGravity}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Added:</span>
                        <span>{formatDate(cement.createdAt)}</span>
                      </div>
                      {cement.notes && (
                        <p className="text-xs text-slate-600 mt-2 pt-2 border-t">
                          {cement.notes}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this cement?")) {
                            deleteCement(cement.id);
                          }
                        }}
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {cements.length === 0 && (
                <div className="col-span-full">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <p className="text-slate-600 mb-4">No cement materials added yet</p>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Cement
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Fine Aggregate Tab */}
          <TabsContent value="fine">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {fineAggregates.map((agg) => (
                <Card key={agg.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{agg.name}</CardTitle>
                        <CardDescription>{agg.zone}</CardDescription>
                      </div>
                      {agg.available ? (
                        <Badge variant="default" className="bg-green-500">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <XCircle className="mr-1 h-3 w-3" />
                          Unavailable
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Specific Gravity:</span>
                        <span className="font-medium">{agg.specificGravity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Water Absorption:</span>
                        <span className="font-medium">{agg.waterAbsorption}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Moisture Content:</span>
                        <span className="font-medium">{agg.moistureContent}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Fineness Modulus:</span>
                        <span className="font-medium">{agg.fineness}</span>
                      </div>
                      {agg.notes && (
                        <p className="text-xs text-slate-600 mt-2 pt-2 border-t">
                          {agg.notes}
                        </p>
                      )}
                    </div>
                    <div className="mt-4">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this fine aggregate?")) {
                            deleteFineAggregate(agg.id);
                          }
                        }}
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {fineAggregates.length === 0 && (
                <div className="col-span-full">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <p className="text-slate-600 mb-4">No fine aggregates added yet</p>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Fine Aggregate
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Coarse Aggregate Tab */}
          <TabsContent value="coarse">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {coarseAggregates.map((agg) => (
                <Card key={agg.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{agg.name}</CardTitle>
                        <CardDescription>{agg.nominalSize}mm - {agg.type}</CardDescription>
                      </div>
                      {agg.available ? (
                        <Badge variant="default" className="bg-green-500">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <XCircle className="mr-1 h-3 w-3" />
                          Unavailable
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Specific Gravity:</span>
                        <span className="font-medium">{agg.specificGravity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Water Absorption:</span>
                        <span className="font-medium">{agg.waterAbsorption}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Moisture Content:</span>
                        <span className="font-medium">{agg.moistureContent}%</span>
                      </div>
                      {agg.notes && (
                        <p className="text-xs text-slate-600 mt-2 pt-2 border-t">
                          {agg.notes}
                        </p>
                      )}
                    </div>
                    <div className="mt-4">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this coarse aggregate?")) {
                            deleteCoarseAggregate(agg.id);
                          }
                        }}
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {coarseAggregates.length === 0 && (
                <div className="col-span-full">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <p className="text-slate-600 mb-4">No coarse aggregates added yet</p>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Coarse Aggregate
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Admixture Tab */}
          <TabsContent value="admixture">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {admixtures.map((adm) => (
                <Card key={adm.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{adm.name}</CardTitle>
                        <CardDescription>{adm.type}</CardDescription>
                      </div>
                      {adm.available ? (
                        <Badge variant="default" className="bg-green-500">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <XCircle className="mr-1 h-3 w-3" />
                          Unavailable
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Dosage:</span>
                        <span className="font-medium">{adm.dosage}% of cement</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Specific Gravity:</span>
                        <span className="font-medium">{adm.specificGravity}</span>
                      </div>
                      {adm.notes && (
                        <p className="text-xs text-slate-600 mt-2 pt-2 border-t">
                          {adm.notes}
                        </p>
                      )}
                    </div>
                    <div className="mt-4">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this admixture?")) {
                            deleteAdmixture(adm.id);
                          }
                        }}
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {admixtures.length === 0 && (
                <div className="col-span-full">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <p className="text-slate-600 mb-4">No admixtures added yet</p>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Admixture
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
