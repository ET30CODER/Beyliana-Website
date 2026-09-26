'use server';

import tariffsData from '@/data/tariffs.json';
import freightData from '@/data/freightRates.json';
import specificProducts from '@/data/specificProducts.json';

export interface CalculationResult {
  success: boolean;
  breakdown?: {
    itemCost: number;
    freightCost: number;
    localCharges: number;
    insurance: number;
    licenseFee: number;
    cifTotal: number;
    customsDuty: number;
    surtax: number;
    vat: number;
    wht: number;
    totalUsd: number;
    totalEtb: number;
    exchangeRate: number;
  };
  error?: string;
}

export async function calculateLandedCost(
  categoryId: string,
  shippingType: string,
  details: any
): Promise<CalculationResult> {
  try {
    const category = tariffsData.categories.find((c) => c.id === categoryId);
    if (!category) return { success: false, error: `Category "${categoryId}" not found.` };

    let itemCost = 0;
    let totalWeightKg = 0;
    let totalCbm = 0;
    const quantity = details.quantity || 1;
    const selectedYear = details.year || 2025;
    const yearMultiplier = specificProducts.yearMultipliers?.[String(selectedYear)] || 1.00;

    // 1. Vehicles
    if (categoryId === 'vehicles' && details.modelId) {
      const vehicle = specificProducts.vehicles.find((v) => v.id === details.modelId);
      if (!vehicle) return { success: false, error: 'Vehicle model not found.' };
      itemCost = vehicle.basePriceUsd * yearMultiplier * quantity;
      totalWeightKg = vehicle.weightKg * quantity;
      totalCbm = vehicle.cbm * quantity;
    } 
    // 2. Machinery
    else if (categoryId === 'machinery' && details.modelId) {
      const machine = specificProducts.machinery.find((m) => m.id === details.modelId);
      if (!machine) return { success: false, error: 'Machine model not found.' };
      itemCost = machine.basePriceUsd * quantity;
      totalWeightKg = machine.weightKg * quantity;
      totalCbm = machine.cbm * quantity;
    }
    // 3. Construction Materials
    else if (categoryId === 'construction' && details.materialId) {
      const material = specificProducts.constructionMaterials.find((m) => m.id === details.materialId);
      if (material) {
        itemCost = material.defaultFob * quantity;
        totalWeightKg = material.weightKg * quantity;
        totalCbm = material.cbm * quantity;
      } else {
        itemCost = details.customPrice || category.defaultFob;
        totalCbm = details.quantity || 5;
        totalWeightKg = totalCbm * 1000;
      }
    }
    // 4. Fallback for Textiles, Electronics, LCL
    else {
      itemCost = details.customPrice && details.customPrice > 0 ? details.customPrice : category.defaultFob;
      totalCbm = details.quantity || 5;
      totalWeightKg = totalCbm * 200; // rough fallback
    }

    const exchangeRate = tariffsData.exchangeRate.usdToEtb;
    let freightCost = 0;
    let localCharges = 0;

    if (categoryId === 'vehicles' || categoryId === 'machinery') {
      freightCost = totalCbm * 150;
      localCharges = totalCbm * 60;
    } else if (shippingType === 'lcl') {
      freightCost = totalCbm * freightData.seaFreight.lclPerCbm;
      localCharges = totalCbm * freightData.seaFreight.localHandlingPerCbm;
    } else if (shippingType === 'fcl20') {
      freightCost = freightData.seaFreight.fcl20ft * quantity;
      localCharges = freightData.seaFreight.fcl20ftLocal * quantity;
    } else if (shippingType === 'fcl40') {
      freightCost = freightData.seaFreight.fcl40ft * quantity;
      localCharges = freightData.seaFreight.fcl40ftLocal * quantity;
    } else if (shippingType === 'air') {
      freightCost = Math.max(totalWeightKg * freightData.airFreight.perKg, freightData.airFreight.minCharge);
      localCharges = totalWeightKg * 0.50;
    } else {
      freightCost = totalCbm * freightData.seaFreight.lclPerCbm;
      localCharges = totalCbm * freightData.seaFreight.localHandlingPerCbm;
    }

    const insurance = itemCost * 0.01;
    const licenseFee = categoryId === 'vehicles' ? (specificProducts.importLicenseFeeUsd * quantity) : 0;
    const cifTotal = itemCost + freightCost + localCharges + insurance;

    const customsDuty = cifTotal * (category.duty / 100);
    const surtax = (cifTotal + customsDuty) * (category.surtax / 100);
    const vat = (cifTotal + customsDuty + surtax) * (category.vat / 100);
    const wht = cifTotal * (category.wht / 100);

    const totalUsd = cifTotal + customsDuty + surtax + vat + wht + licenseFee;
    const totalEtb = totalUsd * exchangeRate;

    return {
      success: true,
      breakdown: { itemCost, freightCost, localCharges, insurance, licenseFee, cifTotal, customsDuty, surtax, vat, wht, totalUsd, totalEtb, exchangeRate },
    };
  } catch (error) {
    console.error('Calculation error:', error);
    return { success: false, error: 'Calculation failed. Please try again.' };
  }
}