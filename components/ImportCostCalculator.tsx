'use client';

import { useState } from 'react';
import hsCodesData from '@/data/hsCodes.json';
import Link from 'next/link';

export default function ImportCostCalculator() {
  const [step, setStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHS, setSelectedHS] = useState<any>(null);
  const [formData, setFormData] = useState({
    price: '',
    freight: '',
    insurance: '',
    exchangeRate: '118.50' // Current approximate rate, can be made dynamic later
  });

  const filteredCodes = hsCodesData.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.itemName.toLowerCase().includes(term) ||
      item.keywords.some((keyword) => keyword.includes(term))
    );
  });

  const calculateTaxes = () => {
    if (!selectedHS || !formData.price) return null;

    const price = parseFloat(formData.price) || 0;
    const freight = parseFloat(formData.freight) || 0;
    const insurance = parseFloat(formData.insurance) || 0;
    const exchangeRate = parseFloat(formData.exchangeRate) || 118.50;

    const cif = price + freight + insurance;
    
    // Ethiopian Customs Calculation Logic
    const duty = cif * (selectedHS.duty / 100);
    const excise = cif * (selectedHS.excise / 100);
    const surtax = (cif + duty) * (selectedHS.surtax / 100);
    const vat = (cif + duty + excise + surtax) * (selectedHS.vat / 100);
    const wht = cif * (selectedHS.wht / 100);

    const totalTaxesUSD = duty + excise + surtax + vat + wht;
    const totalLandedUSD = cif + totalTaxesUSD;
    const totalLandedETB = totalLandedUSD * exchangeRate;

    return { cif, duty, excise, surtax, vat, wht, totalTaxesUSD, totalLandedUSD, totalLandedETB, exchangeRate };
  };

  const results = calculateTaxes();

  const formatCurrency = (val: number, isEtb = false) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: isEtb ? 'ETB' : 'USD',
      maximumFractionDigits: 0 
    }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
      
      {/* Progress Steps */}
      <div className="bg-gray-50 px-8 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className={`flex items-center gap-3 ${step >= 1 ? 'text-[#002060]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-[#002060] text-white' : 'bg-gray-200'}`}>1</div>
            <span className="font-semibold text-sm hidden sm:block">Select HS Code</span>
          </div>
          <div className={`flex-1 h-1 mx-4 rounded-full ${step >= 2 ? 'bg-[#002060]' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center gap-3 ${step >= 2 ? 'text-[#002060]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-[#002060] text-white' : 'bg-gray-200'}`}>2</div>
            <span className="font-semibold text-sm hidden sm:block">Enter Costs</span>
          </div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        {/* STEP 1: HS Code Search */}
        {step === 1 && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#002060] mb-3">🇪🇹 Find Your Product's HS Code</h2>
            <p className="text-gray-600 mb-8">Search for your product to apply the correct Ethiopian customs tax rates.</p>
            
            <div className="relative max-w-2xl mx-auto mb-6">
              <input
                type="text"
                placeholder="e.g., 'ceramic tiles', 'laptop', 'BYD car'..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-6 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F05A28] focus:border-[#F05A28] text-lg text-gray-900 font-medium shadow-sm placeholder:text-gray-400"
              />
            </div>

            <div className="max-w-2xl mx-auto text-left space-y-3 max-h-96 overflow-y-auto pr-2">
              {searchTerm.length > 0 && filteredCodes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => { setSelectedHS(item); setStep(2); }}
                  className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 bg-gray-50 hover:bg-[#002060] hover:text-white rounded-xl border border-gray-200 hover:border-[#002060] transition-all group text-left"
                >
                  <div>
                    <p className="font-bold text-lg group-hover:text-white text-[#002060]">{item.itemName}</p>
                    <p className="text-sm text-gray-500 group-hover:text-gray-300">Keywords: {item.keywords.slice(0, 3).join(', ')}</p>
                  </div>
                  <span className="mt-2 sm:mt-0 bg-[#002060] group-hover:bg-[#F05A28] text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                    HS: {item.hsCode}
                  </span each>
                </button>
              ))}
              {searchTerm.length > 0 && filteredCodes.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p className="font-semibold mb-2">No exact match found.</p>
                  <Link href="/contact" className="text-[#F05A28] font-bold underline">Contact us</Link> to identify your code.
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: Cost Calculation */}
        {step === 2 && selectedHS && results && (
          <div>
            <button onClick={() => setStep(1)} className="text-gray-500 hover:text-[#F05A28] font-semibold mb-6 flex items-center gap-2">
              ← Change Product
            </button>

            <div className="bg-[#002060] text-white p-6 rounded-xl mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <p className="text-gray-300 text-sm uppercase tracking-wider font-semibold mb-1">Selected Product</p>
                <h3 className="text-2xl font-bold">{selectedHS.itemName}</h3>
                <p className="text-[#F05A28] font-bold mt-1">HS Code: {selectedHS.hsCode}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-300 text-sm uppercase tracking-wider font-semibold mb-1">Exchange Rate</p>
                <input 
                  type="number" 
                  value={formData.exchangeRate}
                  onChange={(e) => setFormData({...formData, exchangeRate: e.target.value})}
                  className="bg-white/10 border border-white/30 rounded px-3 py-1 text-right font-bold w-32 focus:outline-none focus:border-[#F05A28]"
                />
                <p className="text-xs text-gray-400 mt-1">ETB per 1 USD</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#002060] text-lg mb-4">Enter Your Costs (in USD)</h4>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Product Price (FOB)</label>
                  <input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28]" placeholder="e.g., 5000" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">International Freight</label>
                  <input type="number" value={formData.freight} onChange={(e) => setFormData({...formData, freight: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28]" placeholder="e.g., 800" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Insurance (Optional)</label>
                  <input type="number" value={formData.insurance} onChange={(e) => setFormData({...formData, insurance: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28]" placeholder="e.g., 50" />
                </div>
              </div>

              {/* Results Breakdown */}
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-[#002060] text-lg mb-4">Estimated Tax Breakdown</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-gray-600">CIF Value (Base for Tax)</span><span className="font-semibold">{formatCurrency(results.cif)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Customs Duty ({selectedHS.duty}%)</span><span className="font-semibold">{formatCurrency(results.duty)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Excise Tax ({selectedHS.excise}%)</span><span className="font-semibold">{formatCurrency(results.excise)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Surtax ({selectedHS.surtax}%)</span><span className="font-semibold">{formatCurrency(results.surtax)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">VAT ({selectedHS.vat}%)</span><span className="font-semibold">{formatCurrency(results.vat)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Withholding Tax ({selectedHS.wht}%)</span><span className="font-semibold">{formatCurrency(results.wht)}</span></div>
                  
                  <div className="border-t border-gray-300 my-3 pt-3 flex justify-between text-base font-bold text-[#002060]">
                    <span>Estimated Total Taxes</span>
                    <span>{formatCurrency(results.totalTaxesUSD)}</span>
                  </div>
                  <div className="bg-[#002060] text-white p-4 rounded-lg flex justify-between items-center">
                    <span className="font-bold text-lg">Estimated Landed Cost</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#F05A28]">{formatCurrency(results.totalLandedUSD)}</div>
                      <div className="text-sm font-semibold text-gray-300">{formatCurrency(results.totalLandedETB, true)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Official Disclaimer */}
      <div className="bg-amber-50 border-t-2 border-amber-300 p-5 text-sm text-amber-900">
        <p className="font-bold mb-1 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Important Notice:
        </p>
        <p>Estimates are provided for informational purposes. <strong>Always verify the applicable classification, taxes, and customs requirements directly with the Ethiopian Customs Commission before making a commercial import decision.</strong></p>
      </div>
    </div>
  );
}