/**
 * Type definitions for concrete materials
 * Based on IS 10262:2019 standards
 */

export enum CementType {
  OPC33 = "OPC 33 Grade",
  OPC43 = "OPC 43 Grade",
  OPC53 = "OPC 53 Grade",
  PPC = "Portland Pozzolana Cement",
  PSC = "Portland Slag Cement",
  SRC = "Sulphate Resistant Cement"
}

export enum AggregateType {
  ANGULAR = "Angular",
  ROUNDED = "Rounded",
  IRREGULAR = "Irregular"
}

export enum FineAggregateZone {
  ZONE_I = "Zone I",
  ZONE_II = "Zone II",
  ZONE_III = "Zone III",
  ZONE_IV = "Zone IV"
}

export interface Cement {
  id: string;
  name: string;
  type: CementType;
  specificGravity: number;
  grade: number; // 33, 43, or 53
  available: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FineAggregate {
  id: string;
  name: string;
  specificGravity: number;
  zone: FineAggregateZone;
  waterAbsorption: number; // percentage
  bulkDensity: number; // kg/m³
  moistureContent: number; // percentage
  fineness: number; // fineness modulus
  available: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CoarseAggregate {
  id: string;
  name: string;
  specificGravity: number;
  nominalSize: number; // in mm (10, 20, 40)
  type: AggregateType;
  waterAbsorption: number; // percentage
  bulkDensity: number; // kg/m³
  moistureContent: number; // percentage
  available: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Admixture {
  id: string;
  name: string;
  type: "Plasticizer" | "Superplasticizer" | "Retarder" | "Accelerator" | "Air-Entraining";
  dosage: number; // percentage of cement weight
  specificGravity: number;
  available: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Water {
  source: string;
  qualityCompliant: boolean;
  ph?: number;
  chlorideContent?: number; // mg/l
  sulphateContent?: number; // mg/l
}

export type MaterialType = Cement | FineAggregate | CoarseAggregate | Admixture;
