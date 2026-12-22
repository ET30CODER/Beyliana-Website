'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';

import { calculateLandedCost } from '@/app/actions/calculate';
import type { CalculationResult } from '@/app/actions/calculate';

import specificProducts from '@/data/specificProducts.json';

import ShareMessage from '@/components/ShareMessage';
import type { HSCodeItem } from '@/components/HSCodeLookup';

type VehicleRecord = {
  id: string;
  make?: string;
  brand?: string;
  manufacturer?: string;
  model?: string;
  name?: string;
  modelName?: string;
  variant?: string;
  powertrain?: string;
  vehicleType?: string;
  seats?: number;
  year?: number;
  basePriceUsd: number;
  weightKg: number;
  cbm: number;
  priceType?: string;
  hsCode?: string;
  customsForm?: string;
  image?: string | null;
  note?: string;
  [key: string]: unknown;
};

type SelectedVehicle = {
  vehicle: VehicleRecord;
  quantity: number;
};

type CalculatorDetails = {
  fob: number;
  quantity: number;
  weightKg: number;
  cbm: number;
  shippingType: string;
  freight: number;
  destination: string;
  year: number;
  customPrice: number;
};

type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
  defaultFob?: number;
  duty?: number;
  excise?: number;
  surtax?: number;
  vat?: number;
  wht?: number;
};

const categories: Category[] = [
  {
    id: 'vehicles',
    name: 'Vehicles',
    description: 'Cars, EVs and commercial vehicles',
    icon: '🚘',
  },
  {
    id: 'machinery',
    name: 'Machinery',
    description: 'Construction and industrial machinery',
    icon: '🏗️',
  },
  {
    id: 'construction',
    name: 'Construction Materials',
    description: 'Tiles, doors, sanitary ware and steel',
    icon: '🧱',
    defaultFob: 5000,
  },
  {
    id: 'textiles',
    name: 'Textiles',
    description: 'Clothing and textile products',
    icon: '👕',
    defaultFob: 3000,
  },
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Phones, electronics and equipment',
    icon: '📱',
    defaultFob: 3000,
  },
  {
    id: 'lcl-shared',
    name: 'LCL / Shared Cargo',
    description: 'Small shipments and shared containers',
    icon: '📦',
  },
];

const vehicles = specificProducts.vehicles as VehicleRecord[];

const machinery = specificProducts.machinery as VehicleRecord[];

const constructionMaterials = specificProducts.constructionMaterials as Array<
  VehicleRecord & {
    name: string;
    defaultFob: number;
  }
>;

function getVehicleBrand(vehicle: VehicleRecord) {
  const brand = vehicle.brand ?? vehicle.make ?? vehicle.manufacturer;

  return typeof brand === 'string' && brand.trim()
    ? brand
    : 'Other';
}

function getVehicleModel(vehicle: VehicleRecord) {
  const model =
    vehicle.model ??
    vehicle.name ??
    vehicle.modelName;

  return typeof model === 'string' && model.trim()
    ? model
    : vehicle.id;
}

function getVehicleDisplayName(vehicle: VehicleRecord) {
  return `${getVehicleBrand(vehicle)} ${getVehicleModel(vehicle)}`;
}

function getVehicleImagePath(vehicle: VehicleRecord) {
  if (!vehicle.image) return '';

  const raw =
    typeof vehicle.image === 'string'
      ? vehicle.image
      : '';

  const sourceName = raw.split('/').pop() || '';

  const sourceBase = sourceName
    .replace(/\.(jpg|jpeg|png|webp)$/i, '')
    .replace(/-20\d{2}$/i, '');

  const idBase = vehicle.id.replace(/-20\d{2}$/i, '');

  const base = sourceBase || idBase;

  return `/images/${base}.webp`;
}

function getVehiclePowertrain(vehicle: VehicleRecord) {
  return typeof vehicle.powertrain === 'string'
    ? vehicle.powertrain
    : 'Vehicle';
}

function getVehicleType(vehicle: VehicleRecord) {
  return typeof vehicle.vehicleType === 'string'
    ? vehicle.vehicleType
    : 'Vehicle';
}

function getVehicleYear(vehicle: VehicleRecord) {
  return Number(vehicle.year) || 2025;
}

function formatUsd(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(value);
}

function VehicleImage({
  vehicle,
  className = '',
}: {
  vehicle: VehicleRecord;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [vehicle.id]);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-5xl opacity-40">🚘</span>
      </div>

      {!failed && getVehicleImagePath(vehicle) && (
        <img
          src={getVehicleImagePath(vehicle)}
          alt={getVehicleDisplayName(vehicle)}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>

      {children}
    </label>
  );
}

function Input({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${className}`}
    />
  );
}

function Select({
  className = '',
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${className}`}
    />
  );
}

export default function LandedCostCalculator({
  selectedHSCode,
  onClearHSCode,
}: {
  selectedHSCode?: HSCodeItem | null;
  onClearHSCode?: () => void;
}) {
  const [category, setCategory] = useState(() => {
    if (!selectedHSCode) return 'vehicles';
    if (selectedHSCode.hsCode.startsWith('8703.80')) return 'vehicles';
    const match = categories.find(
      (item) =>
        item.id !== 'vehicles' &&
        item.id === selectedHSCode.category,
    );
    return match ? match.id : 'lcl-shared';
  });

  const [selectedVehicles, setSelectedVehicles] = useState<
    SelectedVehicle[]
  >([]);

  const [vehicleSearch, setVehicleSearch] = useState('');
  const [vehicleBrand, setVehicleBrand] = useState('all');

  const [vehicleStep, setVehicleStep] = useState<
    'list' | 'details'
  >('list');

  const [selectedVehicleId, setSelectedVehicleId] =
    useState<string | null>(null);

  const [details, setDetails] =
    useState<CalculatorDetails>({
      fob: 0,
      quantity: 1,
      weightKg: 0,
      cbm: 0,
      shippingType: 'sea-fcl',
      freight: 0,
      destination: 'Addis Ababa',
      year: 2025,
      customPrice: 0,
    });

  const [shippingType, setShippingType] =
    useState(
      selectedHSCode ? 'sea-lcl' : 'sea-fcl',
    );

  const [loading, setLoading] = useState(false);

  const [result, setResult] =
    useState<CalculationResult | null>(null);

  const brands = useMemo(() => {
    return Array.from(
      new Set(vehicles.map(getVehicleBrand)),
    ).sort();
  }, []);

  const filteredVehicles = useMemo(() => {
    const search = vehicleSearch.trim().toLowerCase();

    return vehicles.filter((vehicle) => {
      const brand = getVehicleBrand(vehicle);
      const model = getVehicleModel(vehicle);

      const matchesBrand =
        vehicleBrand === 'all' ||
        brand === vehicleBrand;

      const matchesSearch =
        !search ||
        `${brand} ${model}`
          .toLowerCase()
          .includes(search);

      return matchesBrand && matchesSearch;
    });
  }, [vehicleSearch, vehicleBrand]);

  const isVehicleSelected = (vehicleId: string) => {
    return selectedVehicles.some(
      (item) => item.vehicle.id === vehicleId,
    );
  };

  const toggleVehicle = (vehicle: VehicleRecord) => {
    setResult(null);

    setSelectedVehicles((current) => {
      const exists = current.some(
        (item) => item.vehicle.id === vehicle.id,
      );

      if (exists) {
        return current.filter(
          (item) => item.vehicle.id !== vehicle.id,
        );
      }

      return [
        ...current,
        {
          vehicle,
          quantity: 1,
        },
      ];
    });
  };

  const clearVehicleSelection = () => {
    setSelectedVehicles([]);
    setSelectedVehicleId(null);
    setVehicleStep('list');
    setResult(null);
  };

  const selectedVehicle =
    selectedVehicles.find(
      (item) => item.vehicle.id === selectedVehicleId,
    )?.vehicle ??
    selectedVehicles[0]?.vehicle ??
    null;

  const updateDetails = (
    updates: Partial<CalculatorDetails>,
  ) => {
    setResult(null);
    setDetails((current) => ({
      ...current,
      ...updates,
    }));
  };

  const continueToVehicleDetails = () => {
    if (!selectedVehicles.length) return;

    const first = selectedVehicles[0].vehicle;

    setSelectedVehicleId(first.id);

    setDetails((current) => ({
      ...current,
      fob: first.basePriceUsd,
      customPrice: first.basePriceUsd,
      quantity: 1,
      weightKg: first.weightKg,
      cbm: first.cbm,
      year: getVehicleYear(first),
      shippingType,
    }));

    setVehicleStep('details');

    window.setTimeout(() => {
      document
        .getElementById('vehicle-details')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
    }, 50);
  };

  const chooseVehicleForDetails = (
    vehicleId: string,
  ) => {
    const item = selectedVehicles.find(
      (selected) => selected.vehicle.id === vehicleId,
    );

    if (!item) return;

    setResult(null);
    setSelectedVehicleId(vehicleId);

    setDetails((current) => ({
      ...current,
      fob: item.vehicle.basePriceUsd,
      customPrice: item.vehicle.basePriceUsd,
      quantity: item.quantity,
      weightKg: item.vehicle.weightKg,
      cbm: item.vehicle.cbm,
      year: getVehicleYear(item.vehicle),
    }));
  };

  const updateVehicleQuantity = (
    vehicleId: string,
    quantity: number,
  ) => {
    const safeQuantity = Math.max(
      1,
      Math.floor(Number(quantity) || 1),
    );

    setSelectedVehicles((current) =>
      current.map((item) =>
        item.vehicle.id === vehicleId
          ? {
              ...item,
              quantity: safeQuantity,
            }
          : item,
      ),
    );

    if (vehicleId === selectedVehicleId) {
      updateDetails({
        quantity: safeQuantity,
      });
    }
  };

  const handleCalculate = async () => {
    if (
      category === 'vehicles' &&
      !selectedVehicle
    ) {
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const calculation =
        await calculateLandedCost({
          category,
          modelId:
            category === 'vehicles'
              ? selectedVehicle?.id
              : undefined,
          customPrice:
            category === 'vehicles'
              ? details.customPrice ||
                details.fob
              : details.customPrice ||
                undefined,
          quantity: details.quantity,
          weightKg: details.weightKg,
          cbm: details.cbm,
          shippingType,
          freight: details.freight,
          year: details.year,
          ...(category !== 'vehicles' && selectedHSCode
          ? {
              hsCode: selectedHSCode.hsCode,
              hsItemName: selectedHSCode.itemName,
              hsDuty: selectedHSCode.duty,
              hsExcise: selectedHSCode.excise ?? 0,
              hsSurtax: selectedHSCode.surtax,
              hsVat: selectedHSCode.vat,
              hsWht: selectedHSCode.wht ?? 3,
            }
          : {}),
        });

      setResult(calculation);
    } catch (error) {
      console.error(error);

      setResult({
        success: false,
        error:
          'Unable to calculate landed cost. Please check your inputs.',
      } as CalculationResult);
    } finally {
      setLoading(false);
    }
  };

  const switchCategory = (id: string) => {
    setCategory(id);
    setResult(null);
    setShippingType(
      id === 'construction' || id === 'machinery'
        ? 'sea-fcl'
        : 'sea-lcl',
    );

    if (id !== 'vehicles') {
      setVehicleStep('list');
      setSelectedVehicleId(null);
      setSelectedVehicles([]);
    }
  };

  return (
    <div className="space-y-8">
      {/* CATEGORY SELECTOR */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-slate-900">
            What are you importing?
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Select a product category to start your
            landed-cost estimate.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => {
            const active = category === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchCategory(item.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-2xl">
                    {item.icon}
                  </div>

                  <div>
                    <div className="font-semibold text-slate-900">
                      {item.name}
                    </div>

                    <div className="mt-1 text-xs text-slate-500">
                      {item.description}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {category === 'vehicles' ? (
        <>
          {vehicleStep === 'list' && (
            <section id="vehicle-list">
              <div className="mb-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      Choose vehicles
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Select one or multiple vehicles to
                      compare or calculate.
                    </p>
                  </div>

                  <div className="text-sm font-medium text-blue-600">
                    {selectedVehicles.length} selected
                  </div>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px]">
                  <Input
                    value={vehicleSearch}
                    onChange={(e) =>
                      setVehicleSearch(e.target.value)
                    }
                    placeholder="Search vehicle or model..."
                  />

                  <Select
                    value={vehicleBrand}
                    onChange={(e) =>
                      setVehicleBrand(e.target.value)
                    }
                  >
                    <option value="all">
                      All brands
                    </option>

                    {brands.map((brand) => (
                      <option
                        key={brand}
                        value={brand}
                      >
                        {brand}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredVehicles.map((vehicle) => {
                  const selected =
                    isVehicleSelected(vehicle.id);

                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      onClick={() =>
                        toggleVehicle(vehicle)
                      }
                      className={`group overflow-hidden rounded-2xl border bg-white text-left transition ${
                        selected
                          ? 'border-blue-500 ring-2 ring-blue-100'
                          : 'border-slate-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg'
                      }`}
                    >
                      <div className="relative">
                        <VehicleImage
                          vehicle={vehicle}
                          className="h-48 w-full"
                        />

                        <div className="absolute left-3 top-3">
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg border shadow-sm ${
                              selected
                                ? 'border-blue-600 bg-blue-600 text-white'
                                : 'border-white/80 bg-white/90 text-transparent'
                            }`}
                          >
                            ✓
                          </div>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                          {getVehicleBrand(vehicle)}
                        </div>

                        <div className="mt-1 text-lg font-bold text-slate-900">
                          {getVehicleModel(vehicle)}
                        </div>

                        {vehicle.variant && (
                          <div className="mt-1 line-clamp-1 text-xs text-slate-500">
                            {vehicle.variant}
                          </div>
                        )}

                        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                          <div className="rounded-lg bg-slate-50 p-2">
                            <div className="text-slate-400">
                              FOB estimate
                            </div>

                            <div className="mt-1 font-semibold text-slate-800">
                              {formatUsd(
                                vehicle.basePriceUsd,
                              )}
                            </div>
                          </div>

                          <div className="rounded-lg bg-slate-50 p-2">
                            <div className="text-slate-400">
                              Weight
                            </div>

                            <div className="mt-1 font-semibold text-slate-800">
                              {formatNumber(
                                vehicle.weightKg,
                              )}{' '}
                              kg
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                            {getVehiclePowertrain(
                              vehicle,
                            )}
                          </span>

                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                            {getVehicleType(vehicle)}
                          </span>

                          {vehicle.seats && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                              {vehicle.seats} seats
                            </span>
                          )}
                        </div>

                        <div
                          className={`mt-4 text-sm font-semibold ${
                            selected
                              ? 'text-blue-600'
                              : 'text-slate-500 group-hover:text-blue-600'
                          }`}
                        >
                          {selected
                            ? 'Selected ✓'
                            : 'Select vehicle'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {!filteredVehicles.length && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                  <div className="text-lg font-semibold text-slate-800">
                    No vehicles found
                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    Try another model name or brand.
                  </p>
                </div>
              )}
            </section>
          )}

          {vehicleStep === 'details' && (
            <section
              id="vehicle-details"
              className="scroll-mt-6"
            >
              <VehicleShipmentDetails
                details={details}
                shippingType={shippingType}
                setShippingType={setShippingType}
                updateDetails={updateDetails}
                onCalculate={handleCalculate}
                loading={loading}
                result={result}
                selectedVehicle={selectedVehicle}
                selectedVehicles={selectedVehicles}
                selectedVehicleId={selectedVehicleId}
                onSelectVehicle={
                  chooseVehicleForDetails
                }
                onUpdateQuantity={
                  updateVehicleQuantity
                }
                onBack={() => {
                  setVehicleStep('list');
                  setResult(null);

                  window.setTimeout(() => {
                    document
                      .getElementById('vehicle-list')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                  }, 50);
                }}
              />
            </section>
          )}

          {/* STICKY VEHICLE SELECTION BAR */}
          {vehicleStep === 'list' &&
            selectedVehicles.length > 0 && (
              <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 shadow-[0_-10px_30px_rgba(0,0,0,0.08)] backdrop-blur">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between lg:px-8">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900">
                      {selectedVehicles.length}{' '}
                      vehicle
                      {selectedVehicles.length !== 1
                        ? 's'
                        : ''}{' '}
                      selected
                    </div>

                    <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {selectedVehicles
                        .map(({ vehicle }) =>
                          getVehicleDisplayName(
                            vehicle,
                          ),
                        )
                        .join(' • ')}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={clearVehicleSelection}
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Clear
                    </button>

                    <button
                      type="button"
                      onClick={
                        continueToVehicleDetails
                      }
                      className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                      Continue to details →
                    </button>
                  </div>
                </div>
              </div>
            )}
        </>
      ) : (
        <GenericCategoryCalculator
          category={category}
          details={details}
          updateDetails={updateDetails}
          shippingType={shippingType}
          setShippingType={setShippingType}
          selectedHSCode={selectedHSCode}
          onClearHSCode={onClearHSCode}
          onCalculate={handleCalculate}
          loading={loading}
          result={result}
          machinery={machinery}
          constructionMaterials={
            constructionMaterials
          }
        />
      )}
    </div>
  );
}

function VehicleShipmentDetails({
  details,
  shippingType,
  setShippingType,
  updateDetails,
  onCalculate,
  loading,
  result,
  selectedVehicle,
  selectedVehicles,
  selectedVehicleId,
  onSelectVehicle,
  onUpdateQuantity,
  onBack,
}: {
  details: CalculatorDetails;
  shippingType: string;
  setShippingType: (value: string) => void;
  updateDetails: (
    updates: Partial<CalculatorDetails>,
  ) => void;
  onCalculate: () => void;
  loading: boolean;
  result: CalculationResult | null;
  selectedVehicle: VehicleRecord | null;
  selectedVehicles: SelectedVehicle[];
  selectedVehicleId: string | null;
  onSelectVehicle: (vehicleId: string) => void;
  onUpdateQuantity: (
    vehicleId: string,
    quantity: number,
  ) => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            ← Select different vehicles
          </button>

          <h2 className="text-2xl font-bold text-slate-900">
            Shipment details
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Adjust the shipment assumptions before
            calculating your landed cost.
          </p>
        </div>
      </div>

      {selectedVehicle?.note && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <strong>Check before you order:</strong>{' '}
          {selectedVehicle.note}
        </div>
      )}

      {selectedVehicle &&
        getVehiclePowertrain(selectedVehicle) !== 'BEV' && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            <strong>Check before you order:</strong> this
            is a plug-in hybrid with a petrol engine.
            Ethiopia bans petrol and diesel car imports, so
            a hybrid may not be accepted. Tax rates here
            are for battery-electric cars. Confirm with
            customs first.
          </div>
        )}

      {selectedVehicles.length > 1 && (
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <div className="mb-3 text-sm font-bold text-slate-900">
            Selected vehicles
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {selectedVehicles.map(
              ({ vehicle, quantity }) => {
                const active =
                  selectedVehicleId === vehicle.id;

                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    onClick={() =>
                      onSelectVehicle(vehicle.id)
                    }
                    className={`flex items-center gap-3 rounded-xl border bg-white p-3 text-left ${
                      active
                        ? 'border-blue-500 ring-2 ring-blue-100'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                      <VehicleImage
                        vehicle={vehicle}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-blue-600">
                        {getVehicleBrand(vehicle)}
                      </div>

                      <div className="truncate text-sm font-bold text-slate-900">
                        {getVehicleModel(vehicle)}
                      </div>

                      <div className="text-xs text-slate-500">
                        Qty: {quantity}
                      </div>
                    </div>
                  </button>
                );
              },
            )}
          </div>
        </div>
      )}

      {selectedVehicle && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="grid lg:grid-cols-[300px_1fr]">
            <VehicleImage
              vehicle={selectedVehicle}
              className="h-56 w-full lg:h-full"
            />

            <div className="p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                {getVehicleBrand(selectedVehicle)}
              </div>

              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                {getVehicleModel(selectedVehicle)}
              </h3>

              {selectedVehicle.variant && (
                <p className="mt-1 text-sm text-slate-500">
                  {selectedVehicle.variant}
                </p>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <div className="text-xs text-slate-400">
                    China FOB
                  </div>

                  <div className="mt-1 font-semibold text-slate-800">
                    {formatUsd(
                      selectedVehicle.basePriceUsd,
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-400">
                    Weight
                  </div>

                  <div className="mt-1 font-semibold text-slate-800">
                    {formatNumber(
                      selectedVehicle.weightKg,
                    )}{' '}
                    kg
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-400">
                    Volume
                  </div>

                  <div className="mt-1 font-semibold text-slate-800">
                    {selectedVehicle.cbm} CBM
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-400">
                    Powertrain
                  </div>

                  <div className="mt-1 font-semibold text-slate-800">
                    {getVehiclePowertrain(
                      selectedVehicle,
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-lg font-bold text-slate-900">
          Shipment assumptions
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Sea freight to Djibouti is estimated from the car&apos;s volume.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Quantity">
            <Input
              type="number"
              min={1}
              value={details.quantity}
              onChange={(e) => {
                const quantity = Math.max(
                  1,
                  Number(e.target.value) || 1,
                );

                updateDetails({
                  quantity,
                });

                if (selectedVehicle) {
                  onUpdateQuantity(
                    selectedVehicle.id,
                    quantity,
                  );
                }
              }}
            />
          </Field>

          <Field label="Vehicle year">
            <Select
              value={details.year}
              onChange={(e) =>
                updateDetails({
                  year:
                    Number(e.target.value) || 2025,
                })
              }
            >
              <option value={2025}>2025</option>
              <option value={2026}>2026</option>
            </Select>
          </Field>

          <Field label="China FOB estimate (USD)">
            <Input
              type="number"
              min={0}
              value={details.customPrice}
              onChange={(e) =>
                updateDetails({
                  customPrice:
                    Number(e.target.value) || 0,
                })
              }
            />

            <p className="mt-1 text-xs text-slate-400">
              Planning estimate. Replace with your
              actual supplier quotation.
            </p>
          </Field>

          <Field label="Additional freight (USD)">
            <Input
              type="number"
              min={0}
              value={details.freight}
              onChange={(e) =>
                updateDetails({
                  freight:
                    Number(e.target.value) || 0,
                })
              }
            />
          </Field>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={loading || !selectedVehicle}
          onClick={onCalculate}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? 'Calculating...'
            : 'Calculate landed cost'}
        </button>
      </div>

      {result && (
        <CalculationResultView
          result={result}
          itemLabel={`${details.quantity} x ${selectedVehicle ? getVehicleDisplayName(selectedVehicle) : 'vehicle'} (${details.year})`}
        />
      )}
    </div>
  );
}

function GenericCategoryCalculator({
  category,
  details,
  updateDetails,
  shippingType,
  setShippingType,
  selectedHSCode,
  onClearHSCode,
  onCalculate,
  loading,
  result,
  machinery,
  constructionMaterials,
}: {
  category: string;
  details: CalculatorDetails;
  updateDetails: (
    updates: Partial<CalculatorDetails>,
  ) => void;
  shippingType: string;
  setShippingType: (value: string) => void;
  selectedHSCode?: HSCodeItem | null;
  onClearHSCode?: () => void;
  onCalculate: () => void;
  loading: boolean;
  result: CalculationResult | null;
  machinery: VehicleRecord[];
  constructionMaterials: Array<
    VehicleRecord & {
      name: string;
      defaultFob: number;
    }
  >;
}) {
  const [selectedProductId, setSelectedProductId] =
    useState('');

  const products =
    category === 'machinery'
      ? machinery
      : constructionMaterials;

  const selectedProduct = products.find(
    (item) => item.id === selectedProductId,
  );

  useEffect(() => {
    if (!selectedProduct) return;

    const price =
      Number(selectedProduct.basePriceUsd) ||
      Number(
        (selectedProduct as { defaultFob?: number })
          .defaultFob,
      ) ||
      0;

    updateDetails({
      fob: price,
      customPrice: price,
      weightKg:
        Number(selectedProduct.weightKg) || 0,
      cbm: Number(selectedProduct.cbm) || 0,
    });
  }, [selectedProductId]);

  return (
    <div className="space-y-6">
      {selectedHSCode && (
        <div className="flex items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 p-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              HS code selected
            </div>

            <div className="mt-1 font-bold text-slate-900">
              {selectedHSCode.hsCode}
            </div>

            <div className="text-sm text-slate-600">
              {selectedHSCode.itemName}
            </div>
          </div>

          {onClearHSCode && (
            <button
              type="button"
              onClick={onClearHSCode}
              className="text-sm font-semibold text-blue-600"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {category === 'machinery' && (
        <section>
          <h2 className="text-xl font-bold text-slate-900">
            Choose machinery
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {machinery.map((item) => {
              const active =
                selectedProductId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setSelectedProductId(item.id)
                  }
                  className={`rounded-2xl border p-4 text-left ${
                    active
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="font-semibold text-slate-900">
                    {String(
                      item.type || 'Machinery',
                    )}
                  </div>

                  <div className="mt-1 text-sm text-slate-500">
                    {String(
                      item.model ||
                        item.name ||
                        item.id,
                    )}
                  </div>

                  <div className="mt-3 font-bold text-slate-800">
                    {formatUsd(
                      Number(
                        item.basePriceUsd,
                      ) || 0,
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {category === 'construction' && (
        <section>
          <h2 className="text-xl font-bold text-slate-900">
            Choose construction material
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {constructionMaterials.map(
              (item) => {
                const active =
                  selectedProductId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedProductId(
                        item.id,
                      )
                    }
                    className={`rounded-2xl border p-4 text-left ${
                      active
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="font-semibold text-slate-900">
                      {item.name}
                    </div>

                    <div className="mt-2 font-bold text-slate-800">
                      {formatUsd(
                        item.defaultFob,
                      )}
                    </div>
                  </button>
                );
              },
            )}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-lg font-bold text-slate-900">
          Shipment details
        </h3>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="FOB value (USD)">
            <Input
              type="number"
              min={0}
              value={details.customPrice}
              onChange={(e) =>
                updateDetails({
                  customPrice:
                    Number(e.target.value) || 0,
                })
              }
            />
          </Field>

          <Field label="Quantity">
            <Input
              type="number"
              min={1}
              value={details.quantity}
              onChange={(e) =>
                updateDetails({
                  quantity:
                    Number(e.target.value) || 1,
                })
              }
            />
          </Field>

          <Field label="Weight (kg)">
            <Input
              type="number"
              min={0}
              value={details.weightKg}
              onChange={(e) =>
                updateDetails({
                  weightKg:
                    Number(e.target.value) || 0,
                })
              }
            />
          </Field>

          <Field label="Volume (CBM)">
            <Input
              type="number"
              min={0}
              value={details.cbm}
              onChange={(e) =>
                updateDetails({
                  cbm:
                    Number(e.target.value) || 0,
                })
              }
            />
          </Field>

          <Field label="Shipping method">
            <Select
              value={shippingType}
              onChange={(e) => {
                setShippingType(e.target.value);

                updateDetails({
                  shippingType: e.target.value,
                });
              }}
            >
              <option value="sea-fcl">
                Sea — Full Container
              </option>

              <option value="sea-lcl">
                Sea — LCL / Shared
              </option>

              <option value="air">
                Air Freight
              </option>
            </Select>
          </Field>

          <Field label="Additional freight (USD)">
            <Input
              type="number"
              min={0}
              value={details.freight}
              onChange={(e) =>
                updateDetails({
                  freight:
                    Number(e.target.value) || 0,
                })
              }
            />
          </Field>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={loading}
          onClick={onCalculate}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
        >
          {loading
            ? 'Calculating...'
            : 'Calculate landed cost'}
        </button>
      </div>

      {result && (
        <CalculationResultView
          result={result}
          itemLabel={`${details.quantity} x ${selectedHSCode?.itemName ?? String(selectedProduct?.name ?? selectedProduct?.model ?? categories.find((item) => item.id === category)?.name ?? 'goods')}`}
        />
      )}
    </div>
  );
}

function CalculationResultView({
  result,
  itemLabel,
}: {
  result: CalculationResult;
  itemLabel: string;
}) {
  const [rate, setRate] = useState(
    result.breakdown?.exchangeRate ?? 0,
  );

  if (!result.success || !result.breakdown) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
        {result.error ||
          'Unable to calculate landed cost.'}
      </div>
    );
  }

  const breakdown = result.breakdown;
  const etb = breakdown.totalUsd * rate;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-slate-900 p-6 text-white">
        <div className="text-sm text-slate-300">
          Estimated landed cost
        </div>

        <div className="mt-2 text-4xl font-bold">
          {formatUsd(breakdown.totalUsd)}
        </div>

        <div className="mt-1 text-sm text-slate-400">
≈ {formatNumber(etb)} ETB
        </div>

        <label className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-300">
          Your bank&apos;s rate (ETB per USD)
          <input
            type="number"
            min={0}
            step="any"
            value={rate || ''}
            onChange={(e) =>
              setRate(Number(e.target.value) || 0)
            }
            className="w-28 rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-white"
          />
          <span className="text-xs text-slate-400">
            Starts at the CBE cash selling rate of 22 Dec 2026
          </span>
        </label>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900">
          Cost breakdown
        </h3>

        <div className="mt-4 divide-y divide-slate-100">
          <ResultRow
            label="Item / FOB"
            value={breakdown.itemCost}
          />

          <ResultRow
            label="Freight"
            value={breakdown.freightCost}
          />

          <ResultRow
            label="Insurance"
            value={breakdown.insurance}
          />

          <ResultRow
            label="Local charges"
            value={breakdown.localCharges}
          />

          <ResultRow
            label="CIF"
            value={breakdown.cifTotal}
            strong
          />

          <ResultRow
            label={`Customs duty (${breakdown.dutyRate}%)`}
            value={breakdown.customsDuty}
          />

          <ResultRow
            label={`Excise (${breakdown.exciseRate}%)`}
            value={breakdown.exciseDuty}
          />

          <ResultRow
            label={`VAT (${breakdown.vatRate}%)`}
            value={breakdown.vat}
          />

          <ResultRow
            label={`Surtax (${breakdown.surtaxRate}%)`}
            value={breakdown.surtax}
          />

          <ResultRow
            label={`WHT (${breakdown.whtRate}%)`}
            value={breakdown.wht}
          />

          <ResultRow
            label="License fee"
            value={breakdown.licenseFee}
          />

          <div className="flex items-center justify-between pt-4">
            <span className="font-bold text-slate-900">
              Total landed cost
            </span>

            <span className="text-xl font-bold text-blue-600">
              {formatUsd(breakdown.totalUsd)}
            </span>
          </div>
        </div>

        <ShareMessage
          message={[
            'Hi Beyliana, I would like a real quote for this estimate.',
            '',
            `Item: ${itemLabel}`,
            `FOB total: ${formatUsd(breakdown.itemCost)}`,
            `Estimated landed cost: ${formatUsd(breakdown.totalUsd)} (about ${formatNumber(etb)} ETB)`,
          ].join('\n')}
        />

        <div className="mt-6 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">
          This is a planning estimate, not a quote. Delivery
          from the dry port to your address is not included.
          Tax rates change and customs decides the final
          classification and value. The 3% social welfare
          levy may also apply and is not included. For
          electric vehicles, published duty and VAT rates
          differ, so confirm them with a customs broker.
          Withholding tax can normally be credited against
          your income tax.
        </div>
      </div>
    </section>
  );
}

function ResultRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: number;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 ${
        strong ? 'font-semibold' : ''
      }`}
    >
      <span className="text-sm text-slate-600">
        {label}
      </span>

      <span
        className={`text-sm ${
          strong
            ? 'text-slate-900'
            : 'text-slate-700'
        }`}
      >
        {formatUsd(value)}
      </span>
    </div>
  );
}