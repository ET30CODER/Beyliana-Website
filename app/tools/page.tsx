'use client';

import { useState } from 'react';
import HSCodeLookup from '@/components/HSCodeLookup';
import LandedCostCalculator from '@/components/LandedCostCalculator';

export type HSCodeItem = {
  itemName: string;
  hsCode: string;
  duty: number;
  excise: number;
  surtax: number;
  vat: number;
  wht: number;
  keywords?: string[];
};

type ActiveTab = 'calculator' | 'hscode';

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('calculator');
  const [selectedHSCode, setSelectedHSCode] = useState<HSCodeItem | null>(
    null
  );

  const handleUseInCalculator = (item: HSCodeItem) => {
    setSelectedHSCode(item);
    setActiveTab('calculator');
  };

  const handleChangeHSCode = () => {
    setSelectedHSCode(null);
    setActiveTab('hscode');
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            Beyliana Import Toolkit
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Import Tools
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Find the correct HS code and estimate the landed cost of importing
            goods into Ethiopia.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-slate-200">
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`border-b-2 px-1 pb-3 text-sm font-semibold transition ${
                activeTab === 'calculator'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
              }`}
            >
              Landed Cost Calculator
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('hscode')}
              className={`border-b-2 px-1 pb-3 text-sm font-semibold transition ${
                activeTab === 'hscode'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
              }`}
            >
              HS Code Lookup
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'calculator' ? (
          <LandedCostCalculator
            selectedHSCode={selectedHSCode}
            onClearHSCode={handleChangeHSCode}
          />
        ) : (
          <HSCodeLookup onUseCalculator={handleUseInCalculator} />
        )}
      </div>
    </main>
  );
}