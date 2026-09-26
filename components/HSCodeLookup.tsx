'use client';

import { useState } from 'react';
import hsCodesData from '@/data/hsCodes.json';
import Link from 'next/link';

export default function HSCodeLookup() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);

  const filteredCodes = hsCodesData.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.itemName.toLowerCase().includes(term) ||
      item.keywords.some((keyword) => keyword.includes(term))
    );
  });

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#002060] mb-3">🇪🇹 Ethiopia Import Duty & HS Code Lookup</h2>
        <p className="text-gray-700 text-lg">
          Search for your product to find the official Harmonized System (HS) code and applicable Ethiopian customs tax rates.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto mb-8">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="e.g., 'ceramic tiles', 'laptop', 'BYD car'..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowResults(e.target.value.length > 0);
          }}
          onFocus={() => setShowResults(searchTerm.length > 0)}
          className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F05A28] focus:border-[#F05A28] text-lg text-gray-900 font-medium shadow-sm placeholder:text-gray-400"
        />
        
        {/* Dropdown Results */}
        {showResults && (
          <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-2xl max-h-[500px] overflow-y-auto">
            {filteredCodes.length > 0 ? (
              filteredCodes.map((item, index) => (
                <div key={index} className="p-5 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
                    <h3 className="font-bold text-[#002060] text-lg">{item.itemName}</h3>
                    <span className="bg-[#002060] text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                      HS: {item.hsCode}
                    </span>
                  </div>
                  
                  {/* Tax Grid */}
                  <div className="grid grid-cols-5 gap-2 text-center text-sm mb-4">
                    <div className="bg-gray-100 rounded-lg p-2">
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider font-semibold">Duty</p>
                      <p className="font-bold text-[#002060] text-base">{item.duty}%</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-2">
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider font-semibold">Excise</p>
                      <p className="font-bold text-[#002060] text-base">{item.excise}%</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-2">
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider font-semibold">Surtax</p>
                      <p className="font-bold text-[#002060] text-base">{item.surtax}%</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-2">
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider font-semibold">VAT</p>
                      <p className="font-bold text-[#002060] text-base">{item.vat}%</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-2">
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider font-semibold">WHT</p>
                      <p className="font-bold text-[#002060] text-base">{item.wht}%</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link 
                      href={`/tools`}
                      className="flex-1 text-center bg-[#F05A28] text-white py-2.5 rounded-lg text-sm font-bold hover:bg-[#d94e1f] transition-all"
                      onClick={() => setShowResults(false)}
                    >
                      Calculate Landed Cost →
                    </Link>
                    <a 
                      href="https://www.customs.erca.gov.et/taxation-simulation/?lang=en" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-gray-100 text-gray-900 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-all border border-gray-300"
                    >
                      Verify on ECC Portal ↗
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <p className="font-bold text-gray-900 text-lg mb-2">No exact match found in our database.</p>
                <p className="text-gray-700 text-sm mb-4">
                  HS codes can be highly specific. Don't worry!
                </p>
                <a 
                  href="https://www.customs.erca.gov.et/trade/?lang=en" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-[#002060] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-[#003080] transition-all mb-4"
                >
                  Search Official ECC Trade Portal ↗
                </a>
                <p className="text-sm text-gray-700">
                  Or, <Link href="/contact" className="text-[#F05A28] font-bold underline hover:text-[#d94e1f]">contact our team</Link> and we will identify the correct code and total cost for your specific product.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-2 border-amber-300 p-5 rounded-xl text-sm text-amber-900">
        <p className="font-bold mb-2 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Important Notice:
        </p>
        <p className="leading-relaxed">
          Estimates are provided for informational purposes based on standard Ethiopian Customs Commission regulations. 
          <strong> Always verify the applicable classification, taxes, and customs requirements directly with the Ethiopian Customs Commission before making a commercial import decision.</strong>
        </p>
      </div>
    </div>
  );
}