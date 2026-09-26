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
    exciseDuty: number;
    surtax: number;
    vat: number;
    wht: number;

    totalUsd: number;
    totalEtb: number;
    exchangeRate: number;

    dutyRate: number;
    exciseRate: number;
    surtaxRate: number;
    vatRate: number;
    whtRate: number;

    hsCode?: string | null;
    hsItemName?: string | null;
  };

  error?: string;
}

type CalculationDetails = {
  quantity?: number;
  customPrice?: number;

  /*
   * IMPORTANT:
   * Only 2025 and 2026 are supported.
   */
  year?: number;

  modelId?: string;
  materialId?: string;

  weightKg?: number;
  cbm?: number;
  freight?: number;
  destination?: string;

  hsCode?: string | null;
  hsItemName?: string | null;

  hsDuty?: number | null;
  hsExcise?: number | null;
  hsSurtax?: number | null;
  hsVat?: number | null;
  hsWht?: number | null;
};

/*
 * The current UI calls the action using an object.
 *
 * We also support the old:
 *
 * calculateLandedCost(
 *   categoryId,
 *   shippingType,
 *   details
 * )
 *
 * This prevents the "[object Object]" category error.
 */
type CalculationRequest = {
  category?: string | { id?: string; value?: string };
  categoryId?: string;

  shippingType?: string;

  modelId?: string;
  materialId?: string;

  customPrice?: number;
  quantity?: number;
  weightKg?: number;
  cbm?: number;
  freight?: number;
  destination?: string;

  year?: number;

  hsCode?: string | null;
  hsItemName?: string | null;

  hsDuty?: number | null;
  hsExcise?: number | null;
  hsSurtax?: number | null;
  hsVat?: number | null;
  hsWht?: number | null;
};

function safeNumber(
  value: unknown,
  fallback = 0
): number {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

/*
 * -------------------------------------------------------
 * CATEGORY NORMALIZATION
 * -------------------------------------------------------
 */

function normalizeCategory(
  value: unknown
): string {
  if (typeof value === 'string') {
    return value;
  }

  if (
    value &&
    typeof value === 'object'
  ) {
    const category =
      value as {
        id?: unknown;
        value?: unknown;
      };

    if (typeof category.id === 'string') {
      return category.id;
    }

    if (
      typeof category.value === 'string'
    ) {
      return category.value;
    }
  }

  return '';
}

/*
 * -------------------------------------------------------
 * SHIPPING TYPE NORMALIZATION
 * -------------------------------------------------------
 */

function normalizeShippingType(
  value: unknown
): string {
  if (typeof value !== 'string') {
    return 'lcl';
  }

  switch (value) {
    case 'sea-lcl':
      return 'lcl';

    case 'sea-fcl':
      return 'fcl20';

    case 'sea-fcl40':
      return 'fcl40';

    case 'air':
      return 'air';

    case 'lcl':
    case 'fcl20':
    case 'fcl40':
      return value;

    default:
      return 'lcl';
  }
}

/*
 * -------------------------------------------------------
 * YEAR NORMALIZATION
 * -------------------------------------------------------
 *
 * The calculator intentionally supports ONLY:
 *
 * 2025
 * 2026
 *
 * Anything else should go through the custom request.
 * -------------------------------------------------------
 */

function normalizeYear(
  value: unknown
): 2025 | 2026 {
  const year = Number(value);

  return year === 2025
    ? 2025
    : 2026;
}

/*
 * -------------------------------------------------------
 * MAIN CALCULATOR
 * -------------------------------------------------------
 */

export async function calculateLandedCost(
  requestOrCategory:
    | CalculationRequest
    | string,

  shippingTypeOrUndefined?:
    | string,

  detailsOrUndefined?:
    | CalculationDetails
): Promise<CalculationResult> {
  try {
    /*
     * ---------------------------------------------------
     * NORMALIZE REQUEST
     * ---------------------------------------------------
     */

    let categoryId = '';
    let shippingType = 'lcl';
    let details: CalculationDetails = {};

    /*
     * CURRENT OBJECT-STYLE API
     *
     * calculateLandedCost({
     *   category,
     *   modelId,
     *   ...
     * })
     */

    if (
      typeof requestOrCategory === 'object' &&
      requestOrCategory !== null
    ) {
      const request =
        requestOrCategory;

      categoryId =
        normalizeCategory(
          request.category ??
            request.categoryId
        );

      shippingType =
        normalizeShippingType(
          request.shippingType
        );

      details = {
        quantity:
          request.quantity,

        customPrice:
          request.customPrice,

        year:
          request.year,

        modelId:
          request.modelId,

        materialId:
          request.materialId,

        weightKg:
          request.weightKg,

        cbm:
          request.cbm,

        freight:
          request.freight,

        destination:
          request.destination,

        hsCode:
          request.hsCode,

        hsItemName:
          request.hsItemName,

        hsDuty:
          request.hsDuty,

        hsExcise:
          request.hsExcise,

        hsSurtax:
          request.hsSurtax,

        hsVat:
          request.hsVat,

        hsWht:
          request.hsWht,
      };
    }

    /*
     * OLD POSITIONAL API
     *
     * calculateLandedCost(
     *   'vehicles',
     *   'lcl',
     *   details
     * )
     */

    else {
      categoryId =
        normalizeCategory(
          requestOrCategory
        );

      shippingType =
        normalizeShippingType(
          shippingTypeOrUndefined
        );

      details =
        detailsOrUndefined || {};
    }

    /*
     * ---------------------------------------------------
     * CATEGORY VALIDATION
     * ---------------------------------------------------
     */

    if (!categoryId) {
      return {
        success: false,
        error:
          'Please select a valid category.',
      };
    }

    const category =
      tariffsData.categories.find(
        (item) =>
          item.id === categoryId
      );

    if (!category) {
      return {
        success: false,
        error:
          `Category "${categoryId}" not found.`,
      };
    }

    /*
     * ---------------------------------------------------
     * YEAR
     * ---------------------------------------------------
     *
     * Default is 2025.
     *
     * 2026 simply applies the 1.04 multiplier
     * from specificProducts.json.
     * ---------------------------------------------------
     */

    const selectedYear =
      normalizeYear(
        details.year ?? 2025
      );

    const yearMultiplier =
      safeNumber(
        specificProducts
          .yearMultipliers?.[
          String(selectedYear)
        ],
        selectedYear === 2026
          ? 1.04
          : 1
      );

    /*
     * ---------------------------------------------------
     * QUANTITY
     * ---------------------------------------------------
     */

    const quantity =
      Math.max(
        1,
        safeNumber(
          details.quantity,
          1
        )
      );

    let itemCost = 0;
    let totalWeightKg = 0;
    let totalCbm = 0;

    /*
     * ---------------------------------------------------
     * VEHICLE
     * ---------------------------------------------------
     */

    if (
      categoryId === 'vehicles' &&
      details.modelId
    ) {
      const vehicle =
        specificProducts.vehicles.find(
          (item) =>
            item.id === details.modelId
        );

      if (!vehicle) {
        return {
          success: false,
          error:
            'Vehicle model not found.',
        };
      }

      /*
       * 2025:
       *
       * base price × 1.00
       *
       * 2026:
       *
       * base price × 1.04
       */

      itemCost =
        safeNumber(
          details.customPrice,
          0
        ) > 0
          ? safeNumber(
              details.customPrice
            ) * quantity
          : safeNumber(
              vehicle.basePriceUsd
            ) *
            yearMultiplier *
            quantity;

      totalWeightKg =
        safeNumber(
          vehicle.weightKg
        ) * quantity;

      totalCbm =
        safeNumber(
          vehicle.cbm
        ) * quantity;
    }

    /*
     * ---------------------------------------------------
     * MACHINERY
     * ---------------------------------------------------
     */

    else if (
      categoryId === 'machinery' &&
      details.modelId
    ) {
      const machine =
        specificProducts.machinery.find(
          (item) =>
            item.id === details.modelId
        );

      if (!machine) {
        return {
          success: false,
          error:
            'Machine model not found.',
        };
      }

      itemCost =
        safeNumber(
          machine.basePriceUsd
        ) * quantity;

      totalWeightKg =
        safeNumber(
          machine.weightKg
        ) * quantity;

      totalCbm =
        safeNumber(
          machine.cbm
        ) * quantity;
    }

    /*
     * ---------------------------------------------------
     * CONSTRUCTION
     * ---------------------------------------------------
     */

    else if (
      categoryId === 'construction' &&
      details.materialId
    ) {
      const material =
        specificProducts
          .constructionMaterials
          .find(
            (item) =>
              item.id ===
              details.materialId
          );

      if (material) {
        itemCost =
          safeNumber(
            material.defaultFob
          ) * quantity;

        totalWeightKg =
          safeNumber(
            material.weightKg
          ) * quantity;

        totalCbm =
          safeNumber(
            material.cbm
          ) * quantity;
      }
    }

    /*
     * ---------------------------------------------------
     * GENERIC PRODUCTS
     * ---------------------------------------------------
     */

    if (itemCost <= 0) {
      const customPrice =
        safeNumber(
          details.customPrice,
          0
        );

      const categoryDefaultFob =
        safeNumber(
          category.defaultFob,
          0
        );

      itemCost =
        customPrice > 0
          ? customPrice *
            quantity
          : categoryDefaultFob *
            quantity;
    }

    /*
     * ---------------------------------------------------
     * USER-PROVIDED DIMENSIONS
     * ---------------------------------------------------
     */

    if (
      safeNumber(details.cbm) > 0
    ) {
      totalCbm =
        safeNumber(
          details.cbm
        ) * quantity;
    }

    if (
      safeNumber(
        details.weightKg
      ) > 0
    ) {
      totalWeightKg =
        safeNumber(
          details.weightKg
        ) * quantity;
    }

    /*
     * ---------------------------------------------------
     * FALLBACK DIMENSIONS
     * ---------------------------------------------------
     */

    if (totalCbm <= 0) {
      totalCbm =
        Math.max(
          quantity,
          1
        );
    }

    if (totalWeightKg <= 0) {
      totalWeightKg =
        totalCbm * 200;
    }

    /*
     * ---------------------------------------------------
     * EXCHANGE RATE
     * ---------------------------------------------------
     */

    const exchangeRate =
      safeNumber(
        tariffsData
          .exchangeRate
          ?.usdToEtb,
        1
      );

    /*
     * ---------------------------------------------------
     * FREIGHT
     * ---------------------------------------------------
     */

    let freightCost = 0;
    let localCharges = 0;

    /*
     * VEHICLES / MACHINERY
     */

    if (
      categoryId === 'vehicles' ||
      categoryId === 'machinery'
    ) {
      freightCost =
        totalCbm * 150;

      localCharges =
        totalCbm * 60;
    }

    /*
     * SEA LCL
     */

    else if (
      shippingType === 'lcl'
    ) {
      freightCost =
        totalCbm *
        safeNumber(
          freightData
            .seaFreight
            ?.lclPerCbm,
          0
        );

      localCharges =
        totalCbm *
        safeNumber(
          freightData
            .seaFreight
            ?.localHandlingPerCbm,
          0
        );
    }

    /*
     * FCL 20FT
     */

    else if (
      shippingType === 'fcl20'
    ) {
      freightCost =
        safeNumber(
          freightData
            .seaFreight
            ?.fcl20ft,
          0
        ) * quantity;

      localCharges =
        safeNumber(
          freightData
            .seaFreight
            ?.fcl20ftLocal,
          0
        ) * quantity;
    }

    /*
     * FCL 40FT
     */

    else if (
      shippingType === 'fcl40'
    ) {
      freightCost =
        safeNumber(
          freightData
            .seaFreight
            ?.fcl40ft,
          0
        ) * quantity;

      localCharges =
        safeNumber(
          freightData
            .seaFreight
            ?.fcl40ftLocal,
          0
        ) * quantity;
    }

    /*
     * AIR
     */

    else if (
      shippingType === 'air'
    ) {
      const airRate =
        safeNumber(
          freightData
            .airFreight
            ?.perKg,
          0
        );

      const minimumCharge =
        safeNumber(
          freightData
            .airFreight
            ?.minCharge,
          0
        );

      freightCost =
        Math.max(
          totalWeightKg *
            airRate,
          minimumCharge
        );

      localCharges =
        totalWeightKg * 0.5;
    }

    /*
     * ---------------------------------------------------
     * USER FREIGHT OVERRIDE
     * ---------------------------------------------------
     */

    if (
      safeNumber(details.freight) >
      0
    ) {
      freightCost +=
        safeNumber(
          details.freight
        );
    }

    /*
     * ---------------------------------------------------
     * INSURANCE
     * ---------------------------------------------------
     */

    const insurance =
      itemCost * 0.01;

    /*
     * ---------------------------------------------------
     * VEHICLE LICENSE FEE
     * ---------------------------------------------------
     */

    const licenseFee =
      categoryId === 'vehicles'
        ? safeNumber(
            specificProducts
              .importLicenseFeeUsd,
            0
          ) * quantity
        : 0;

    /*
     * ---------------------------------------------------
     * CIF
     * ---------------------------------------------------
     */

    const cifTotal =
      itemCost +
      freightCost +
      localCharges +
      insurance;

    /*
     * ---------------------------------------------------
     * TAX RATES
     * ---------------------------------------------------
     */

    const hasHSCode =
      Boolean(details.hsCode);

    const dutyRate =
      hasHSCode
        ? safeNumber(
            details.hsDuty,
            0
          )
        : safeNumber(
            category.duty,
            0
          );

    const exciseRate =
      hasHSCode
        ? safeNumber(
            details.hsExcise,
            0
          )
        : safeNumber(
            category.excise,
            0
          );

    const surtaxRate =
      hasHSCode
        ? safeNumber(
            details.hsSurtax,
            0
          )
        : safeNumber(
            category.surtax,
            0
          );

    const vatRate =
      hasHSCode
        ? safeNumber(
            details.hsVat,
            15
          )
        : safeNumber(
            category.vat,
            15
          );

    const whtRate =
      hasHSCode
        ? safeNumber(
            details.hsWht,
            0
          )
        : safeNumber(
            category.wht,
            0
          );

    /*
     * ---------------------------------------------------
     * CUSTOMS DUTY
     * ---------------------------------------------------
     */

    const customsDuty =
      cifTotal *
      (dutyRate / 100);

    /*
     * ---------------------------------------------------
     * EXCISE
     * ---------------------------------------------------
     */

    const exciseTaxBase =
      cifTotal +
      customsDuty;

    const exciseDuty =
      exciseTaxBase *
      (exciseRate / 100);

    /*
     * ---------------------------------------------------
     * VAT
     * ---------------------------------------------------
     */

    const vatTaxBase =
      cifTotal +
      customsDuty +
      exciseDuty;

    const vat =
      vatTaxBase *
      (vatRate / 100);

    /*
     * ---------------------------------------------------
     * SURTAX
     * ---------------------------------------------------
     */

    const surtaxTaxBase =
      cifTotal +
      customsDuty +
      exciseDuty +
      vat;

    const surtax =
      surtaxTaxBase *
      (surtaxRate / 100);

    /*
     * ---------------------------------------------------
     * WITHHOLDING TAX
     * ---------------------------------------------------
     */

    const wht =
      cifTotal *
      (whtRate / 100);

    /*
     * ---------------------------------------------------
     * FINAL TOTAL
     * ---------------------------------------------------
     */

    const totalUsd =
      cifTotal +
      customsDuty +
      exciseDuty +
      surtax +
      vat +
      wht +
      licenseFee;

    const totalEtb =
      totalUsd *
      exchangeRate;

    /*
     * ---------------------------------------------------
     * RESULT
     * ---------------------------------------------------
     */

    return {
      success: true,

      breakdown: {
        itemCost,

        freightCost,

        localCharges,

        insurance,

        licenseFee,

        cifTotal,

        customsDuty,

        exciseDuty,

        surtax,

        vat,

        wht,

        totalUsd,

        totalEtb,

        exchangeRate,

        dutyRate,

        exciseRate,

        surtaxRate,

        vatRate,

        whtRate,

        hsCode:
          details.hsCode ||
          null,

        hsItemName:
          details.hsItemName ||
          null,
      },
    };
  } catch (error) {
    console.error(
      'Landed cost calculation error:',
      error
    );

    return {
      success: false,

      error:
        'Calculation failed. Please check your inputs and try again.',
    };
  }
}