"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Database, History, Lightbulb, FileText, Sparkles } from "lucide-react";
import { useMaterialStore } from "@/lib/store/materialStore";

export default function Home() {
  const { cements, fineAggregates, coarseAggregates, initializeSampleMaterials } = useMaterialStore();

  // Initialize sample materials on first load
  useEffect(() => {
    if (cements.length === 0 && fineAggregates.length === 0 && coarseAggregates.length === 0) {
      initializeSampleMaterials();
    }
  }, [cements.length, fineAggregates.length, coarseAggregates.length, initializeSampleMaterials]);

  const features = [
    {
      icon: Calculator,
      title: "Mix Design Calculator",
      description: "Calculate concrete mix proportions following IS 10262:2019 methodology",
      href: "/mix-design",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Database,
      title: "Material Management",
      description: "Manage your inventory of cements, aggregates, and admixtures",
      href: "/materials",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: History,
      title: "Design History",
      description: "Browse and compare your previous mix design calculations",
      href: "/history",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Sparkles,
      title: "AI Assistant",
      description: "Get expert guidance from Claude AI on mix design decisions",
      href: "/mix-design",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Concrete Mix Designer</h1>
              <p className="text-xs text-slate-600">IS 10262:2019</p>
            </div>
          </div>
          <Button asChild>
            <Link href="/mix-design">
              <Calculator className="mr-2 h-4 w-4" />
              New Mix Design
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Professional Concrete Mix Design
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Calculate accurate concrete mix proportions according to IS 10262:2019 Indian Standard.
            Get AI-powered recommendations and maintain complete design history.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/mix-design">
                <Calculator className="mr-2 h-5 w-5" />
                Start Mix Design
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/materials">
                <Database className="mr-2 h-5 w-5" />
                Manage Materials
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className={`h-12 w-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-3`}>
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>

        {/* Key Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-600" />
              Key Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">IS 10262:2019 Compliant</h3>
                <p className="text-slate-600 text-sm">
                  Complete implementation of Indian Standard concrete mix design methodology with
                  all standard tables and formulas.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Step-by-Step Calculations</h3>
                <p className="text-slate-600 text-sm">
                  Detailed breakdown of every calculation step including target strength, W/C ratio,
                  cement content, and aggregate proportions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">AI-Powered Assistance</h3>
                <p className="text-slate-600 text-sm">
                  Get expert guidance from Claude AI for material selection, troubleshooting,
                  and optimization recommendations.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Material Inventory</h3>
                <p className="text-slate-600 text-sm">
                  Maintain a database of your available cements, fine aggregates, coarse aggregates,
                  and admixtures with detailed properties.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Design History</h3>
                <p className="text-slate-600 text-sm">
                  Save all your mix designs with complete calculations, compare different mixes,
                  and export results to PDF.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Moisture Adjustment</h3>
                <p className="text-slate-600 text-sm">
                  Automatic adjustment of aggregate quantities and water content based on field
                  moisture and absorption values.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-slate-600 text-sm">
          <p>© 2024 Concrete Mix Designer. Built with Next.js and Claude AI.</p>
          <p className="mt-2">Based on IS 10262:2019 - Concrete Mix Proportioning Guidelines</p>
        </div>
      </footer>
    </div>
  );
}
