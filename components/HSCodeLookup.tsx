'use client';

import { useMemo, useState } from 'react';
import hsCodesData from '@/data/hsCodes.json';

export type HSCodeItem = {
  itemName: string;
  hsCode: string;
  duty: number;
  excise?: number;
  surtax: number;
  vat: number;
  wht?: number;
  keywords?: string[];
  category?: string;
};

type HSCodeLookupProps = {
  onUseCalculator: (item: HSCodeItem) => void;
};

export default function HSCodeLookup({
  onUseCalculator,
}: HSCodeLookupProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const results = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) {
      return [];
    }

    return hsCodesData
      .filter((item) => {
        const itemName = String(
          item.itemName || ''
        ).toLowerCase();

        const hsCode = String(
          item.hsCode || ''
        ).toLowerCase();

        const keywords = Array.isArray(item.keywords)
          ? item.keywords
              .filter(Boolean)
              .map((keyword) =>
                String(keyword).toLowerCase()
              )
          : [];

        return (
          itemName.includes(term) ||
          hsCode.includes(term) ||
          keywords.some((keyword) =>
            keyword.includes(term)
          )
        );
      })
      .slice(0, 30) as HSCodeItem[];
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      {/* Search */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Ethiopian HS Code Lookup
          </h2>

          <p className="mt-1 text-sm leading-6 text-slate-500">
            Search by product name, HS code, or keyword.
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            placeholder="e.g. office chair, laptop, cement, 9403..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {!searchTerm.trim() && (
          <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
            Start typing a product name or HS code to
            search the tariff database.
          </div>
        )}
      </section>

      {/* Results */}
      {searchTerm.trim() && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">
              Search Results
            </h3>

            <span className="text-sm text-slate-500">
              {results.length} result
              {results.length === 1 ? '' : 's'}
            </span>
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="text-3xl">🔎</div>

              <h3 className="mt-3 font-semibold text-slate-900">
                No matching products found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try a different product name, keyword, or
                HS code.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {results.map((item) => (
                <div
                  key={`${item.hsCode}-${item.itemName}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-sm font-semibold text-blue-700">
                          {item.hsCode}
                        </span>
                      </div>

                      <h4 className="mt-3 text-lg font-bold text-slate-900">
                        {item.itemName}
                      </h4>

                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                        <Rate
                          label="Duty"
                          value={item.duty}
                        />

                        <Rate
                          label="Excise"
                          value={item.excise ?? 0}
                        />

                        <Rate
                          label="Surtax"
                          value={item.surtax}
                        />

                        <Rate
                          label="VAT"
                          value={item.vat}
                        />

                        <Rate
                          label="WHT"
                          value={item.wht ?? 0}
                        />
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col gap-2 lg:w-48">
                      <button
                        type="button"
                        onClick={() =>
                          onUseCalculator(item)
                        }
                        className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
                      >
                        Use in Calculator
                      </button>

                      <a
                        href="https://customs.erca.gov.et/trade/?lang=en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        Verify with Customs
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Information */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
        <h3 className="font-bold text-amber-900">
          Important
        </h3>

        <p className="mt-2 text-sm leading-6 text-amber-800">
          HS classification and applicable tax rates can
          depend on the exact product specifications,
          customs assessment and applicable Ethiopian
          regulations. Use this tool as an estimate and
          verify the final classification with Ethiopian
          Customs before making an import decision.
        </p>
      </section>
    </div>
  );
}

function Rate({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <div className="text-xs font-medium text-slate-500">
        {label}
      </div>

      <div className="mt-1 text-sm font-bold text-slate-900">
        {Number(value || 0).toFixed(2)}%
      </div>
    </div>
  );
}