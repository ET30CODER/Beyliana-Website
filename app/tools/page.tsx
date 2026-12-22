'use client';

import { useState } from 'react';
import HSCodeLookup, {
  type HSCodeItem,
} from '@/components/HSCodeLookup';
import ContainerCalculator from '@/components/ContainerCalculator';
import ImportChecklist from '@/components/ImportChecklist';
import LandedCostCalculator from '@/components/LandedCostCalculator';

type ActiveTab = 'calculator' | 'hscode' | 'container' | 'checklist';

const tabs: { id: ActiveTab; label: string }[] = [
  { id: 'calculator', label: 'Landed Cost Calculator' },
  { id: 'container', label: 'CBM & Container' },
  { id: 'hscode', label: 'HS Code Lookup' },
  { id: 'checklist', label: 'Import Checklist' },
];

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('calculator');

  const [selectedHSCode, setSelectedHSCode] =
    useState<HSCodeItem | null>(null);

  const handleUseInCalculator = (item: HSCodeItem) => {
    setSelectedHSCode(item);
    setActiveTab('calculator');
  };

  const handleChangeHSCode = () => {
    setSelectedHSCode(null);
    setActiveTab('hscode');
  };

  return (
    <div className="min-h-screen bg-slate-50">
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
            Estimate your landed cost, work out container space, look up HS codes
            and prepare your documents.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-slate-200">
          <div className="flex gap-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {activeTab === 'calculator' ? (
          <LandedCostCalculator
            selectedHSCode={selectedHSCode}
            onClearHSCode={handleChangeHSCode}
          />
        ) : activeTab === 'container' ? (
          <ContainerCalculator />
        ) : activeTab === 'checklist' ? (
          <ImportChecklist />
        ) : (
          <HSCodeLookup onUseCalculator={handleUseInCalculator} />
        )}
      </div>
    </div>
  );
}