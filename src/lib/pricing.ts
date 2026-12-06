import materialsData from "@/data/fence-materials.json";
import regionsData from "@/data/regional-rates.json";
import pricingData from "@/data/pricing.json";

export interface FenceMaterial {
  slug: string;
  name: string;
  shortName: string;
  categoryGroup: string;
  materialCostPerLf: { "4ft": number; "6ft": number; "8ft": number };
  laborCostPerLf: { "4ft": number; "6ft": number; "8ft": number };
  installedRangePerLf: string;
  walkGateAddedCost: number;
  doubleDriveGateAddedCost: number;
  lifespanYears: number;
  maintenanceIntervalYears: number;
  maintenanceCostPerLf: number;
  postSpacingFt: number;
  concreteBags80lbPerPost: number;
  windRatingMph: number;
  hoaFriendly: boolean;
  poolCodeEligible: boolean;
  bestAmazonCategory: string;
}

export interface RegionalRate {
  slug: string;
  name: string;
  stateCode: string;
  laborMultiplier: number;
  frostLineDepthInches: number;
  requiredPostHoleDepthInches: number;
  soilProfile: string;
  windZoneNotes: string;
  permitThresholdHeightFt: number;
  typicalSurveyCostRange: string;
}

export type FenceHeightKey = "4ft" | "6ft" | "8ft";
export type SlopeKey = "flat" | "moderate" | "steep";
export type SoilKey = "loam" | "clay" | "rock";

export const FENCE_MATERIALS: FenceMaterial[] = materialsData as FenceMaterial[];
export const REGIONAL_RATES: RegionalRate[] = regionsData as RegionalRate[];
export const PRICING_DATA = pricingData;

export interface FenceCostEstimate {
  linearFeet: number;
  height: FenceHeightKey;
  material: FenceMaterial;
  region: RegionalRate;
  materialCost: number;
  laborCost: number;
  gatesCost: number;
  tearOutCost: number;
  permitAndSurveyCost: number;
  totalInstalledCost: number;
  installedPerLf: number;
  diyTotalCost: number;
  diyPerLf: number;
  diySavings: number;
  postCount: number;
  concreteBags80lb: number;
}

export function calculateInstalledVsDiyCost(params: {
  materialSlug: string;
  regionSlug: string;
  linearFeet: number;
  height: FenceHeightKey;
  walkGates: number;
  doubleGates: number;
  slope: SlopeKey;
  soil: SoilKey;
  tearOutOldFence: boolean;
  includePermitAndSurvey: boolean;
}): FenceCostEstimate {
  const material =
    FENCE_MATERIALS.find((m) => m.slug === params.materialSlug) ||
    FENCE_MATERIALS[0];
  const region =
    REGIONAL_RATES.find((r) => r.slug === params.regionSlug) ||
    REGIONAL_RATES[0];

  const lf = Math.max(20, Math.min(2000, params.linearFeet));
  const slopeMult = pricingData.slopeFactors[params.slope].multiplier;
  const soilMult = pricingData.soilFactors[params.soil].multiplier;

  const baseMatLf = material.materialCostPerLf[params.height];
  const baseLabLf = material.laborCostPerLf[params.height];

  const materialCost = Math.round(lf * baseMatLf * (params.slope === "steep" ? 1.06 : 1));
  const laborCost = Math.round(lf * baseLabLf * region.laborMultiplier * slopeMult * soilMult);
  const gatesCost = Math.round(
    params.walkGates * material.walkGateAddedCost +
      params.doubleGates * material.doubleDriveGateAddedCost
  );
  const tearOutCost = params.tearOutOldFence
    ? Math.round(lf * pricingData.addOns.tearOutPerLf)
    : 0;
  const permitAndSurveyCost = params.includePermitAndSurvey
    ? pricingData.addOns.permitAllowance + pricingData.addOns.surveyAllowance
    : 0;

  const totalInstalledCost =
    materialCost + laborCost + gatesCost + tearOutCost + permitAndSurveyCost;
  const installedPerLf = Number((totalInstalledCost / lf).toFixed(2));

  const diyGateMat =
    params.walkGates * Math.round(material.walkGateAddedCost * 0.55) +
    params.doubleGates * Math.round(material.doubleDriveGateAddedCost * 0.55);
  const diyTotalCost = materialCost + diyGateMat + (params.includePermitAndSurvey ? pricingData.addOns.permitAllowance : 0);
  const diyPerLf = Number((diyTotalCost / lf).toFixed(2));
  const diySavings = Math.max(0, totalInstalledCost - diyTotalCost);

  const postCount = Math.ceil(lf / material.postSpacingFt) + 1 + params.walkGates + params.doubleGates * 2;
  const frostFactor = region.requiredPostHoleDepthInches >= 40 ? 1.35 : region.requiredPostHoleDepthInches >= 32 ? 1.15 : 1.0;
  const concreteBags80lb = Math.ceil(postCount * material.concreteBags80lbPerPost * frostFactor);

  return {
    linearFeet: lf,
    height: params.height,
    material,
    region,
    materialCost,
    laborCost,
    gatesCost,
    tearOutCost,
    permitAndSurveyCost,
    totalInstalledCost,
    installedPerLf,
    diyTotalCost,
    diyPerLf,
    diySavings,
    postCount,
    concreteBags80lb,
  };
}

export interface MaterialTakeoffResult {
  linearFeet: number;
  heightFt: number;
  postSpacingFt: number;
  linePosts: number;
  terminalAndGatePosts: number;
  totalPosts: number;
  railsCount: number;
  picketsCount: number;
  concrete80lbBags: number;
  expandingFoamPouches: number;
  fastenerBoxes: number;
  stainGallonsBothSides: number;
  estimatedMaterialsTotalUsd: number;
}

export function calculateMaterialTakeoff(params: {
  linearFeet: number;
  heightFt: 4 | 6 | 8;
  postSpacingFt: 6 | 8;
  style: "standard" | "board-on-board" | "shadowbox";
  walkGates: number;
  doubleGates: number;
  holeDepthInches: number;
}): MaterialTakeoffResult {
  const lf = Math.max(20, Math.min(2000, params.linearFeet));
  const bays = Math.ceil(lf / params.postSpacingFt);
  const terminalAndGatePosts = 2 + params.walkGates * 2 + params.doubleGates * 2;
  const linePosts = Math.max(0, bays + 1 - 2);
  const totalPosts = linePosts + terminalAndGatePosts;

  const railsPerBay = params.heightFt === 4 ? 2 : params.heightFt === 8 ? 4 : 3;
  const railsCount = bays * railsPerBay + params.walkGates * 2 + params.doubleGates * 4;

  const inchesTotal = lf * 12;
  let picketsCount = 0;
  if (params.style === "board-on-board") {
    picketsCount = Math.ceil(inchesTotal / (5.5 - 1.5)) + 10;
  } else if (params.style === "shadowbox") {
    picketsCount = Math.ceil((inchesTotal / 4.25) * 1.15) + 8;
  } else {
    picketsCount = Math.ceil(inchesTotal / 5.55) + 6;
  }

  const depthFactor = params.holeDepthInches >= 42 ? 1.45 : params.holeDepthInches >= 36 ? 1.25 : 1.0;
  const concrete80lbBags = Math.ceil(totalPosts * 2.0 * depthFactor);
  const expandingFoamPouches = Math.ceil(totalPosts * (params.holeDepthInches >= 36 ? 1.5 : 1.0));
  const fastenerBoxes = Math.max(1, Math.ceil((picketsCount * railsPerBay * 2) / 1000));

  const sqFtBothSides = lf * params.heightFt * 2 * (params.style === "board-on-board" ? 1.25 : 1.0);
  const stainGallonsBothSides = Math.max(1, Math.ceil(sqFtBothSides / pricingData.takeoffConstants.stainSqFtPerGallon));

  const c = pricingData.takeoffConstants;
  const estimatedMaterialsTotalUsd = Math.round(
    totalPosts * c.post4x4PriceUsd +
      railsCount * c.rail2x4PriceUsd +
      picketsCount * c.cedarPicketPriceUsd +
      concrete80lbBags * c.concrete80lbPriceUsd +
      fastenerBoxes * c.screwBoxPriceUsd +
      params.walkGates * pricingData.addOns.walkGateHardwareKit +
      params.doubleGates * pricingData.addOns.driveGateHardwareKit
  );

  return {
    linearFeet: lf,
    heightFt: params.heightFt,
    postSpacingFt: params.postSpacingFt,
    linePosts,
    terminalAndGatePosts,
    totalPosts,
    railsCount,
    picketsCount,
    concrete80lbBags,
    expandingFoamPouches,
    fastenerBoxes,
    stainGallonsBothSides,
    estimatedMaterialsTotalUsd,
  };
}

export interface LifespanPoint {
  year: number;
  costA: number;
  costB: number;
}

export interface LifespanTcoResult {
  materialA: FenceMaterial;
  materialB: FenceMaterial;
  series: LifespanPoint[];
  year0A: number;
  year0B: number;
  year20A: number;
  year20B: number;
  breakEvenYear: number | null;
  cheaper20YrName: string;
  net20YrSavings: number;
}

export function calculate20YearLifespanTco(params: {
  materialASlug: string;
  materialBSlug: string;
  linearFeet: number;
  height: FenceHeightKey;
  diyStaining: boolean;
}): LifespanTcoResult {
  const matA = FENCE_MATERIALS.find((m) => m.slug === params.materialASlug) || FENCE_MATERIALS[0];
  const matB = FENCE_MATERIALS.find((m) => m.slug === params.materialBSlug) || FENCE_MATERIALS[6];
  const lf = Math.max(40, Math.min(1000, params.linearFeet));

  const upA = Math.round(lf * (matA.materialCostPerLf[params.height] + matA.laborCostPerLf[params.height]) + matA.walkGateAddedCost);
  const upB = Math.round(lf * (matB.materialCostPerLf[params.height] + matB.laborCostPerLf[params.height]) + matB.walkGateAddedCost);

  const maintMult = params.diyStaining ? 0.55 : 1.0;
  let cumA = upA;
  let cumB = upB;
  const series: LifespanPoint[] = [{ year: 0, costA: cumA, costB: cumB }];
  let breakEvenYear: number | null = null;

  for (let yr = 1; yr <= 20; yr++) {
    if (matA.maintenanceIntervalYears > 0 && yr % matA.maintenanceIntervalYears === 0) {
      cumA += Math.round(lf * matA.maintenanceCostPerLf * maintMult);
    }
    if (yr === matA.lifespanYears) {
      cumA += Math.round(upA * 0.85);
    } else if (matA.categoryGroup === "Wood" && (yr === 10 || yr === 15)) {
      cumA += Math.round(lf * 2.2);
    }

    if (matB.maintenanceIntervalYears > 0 && yr % matB.maintenanceIntervalYears === 0) {
      cumB += Math.round(lf * matB.maintenanceCostPerLf * maintMult);
    }
    if (yr === matB.lifespanYears) {
      cumB += Math.round(upB * 0.85);
    } else if (matB.categoryGroup === "Wood" && (yr === 10 || yr === 15)) {
      cumB += Math.round(lf * 2.2);
    }

    series.push({ year: yr, costA: cumA, costB: cumB });
    if (breakEvenYear === null && upB > upA && cumB <= cumA) {
      breakEvenYear = yr;
    } else if (breakEvenYear === null && upA > upB && cumA <= cumB) {
      breakEvenYear = yr;
    }
  }

  const cheaper20YrName = cumB <= cumA ? matB.name : matA.name;
  const net20YrSavings = Math.abs(cumA - cumB);

  return {
    materialA: matA,
    materialB: matB,
    series,
    year0A: upA,
    year0B: upB,
    year20A: cumA,
    year20B: cumB,
    breakEvenYear,
    cheaper20YrName,
    net20YrSavings,
  };
}
