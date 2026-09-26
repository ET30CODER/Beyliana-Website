'use client';

import { useState } from 'react';
import { calculateLandedCost, CalculationResult } from '@/app/actions/calculate';
import specificProducts from '@/data/specificProducts.json';

export default function LandedCostCalculator() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<any>(null);
  const [shippingType, setShippingType] = useState('lcl');
  const [details, setDetails] = useState<any>({ quantity: 1, year: 2025 });
  const [selectedBrand, setSelectedBrand] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState('');

  const availableBrands = Array.from(new Set(specificProducts.vehicles.map(v => v.make)));

  const commonColors = [
    { name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#000000' },
    { name: 'Silver', hex: '#C0C0C0' }, { name: 'Grey', hex: '#808080' },
    { name: 'Red', hex: '#DC143C' }, { name: 'Blue', hex: '#0000FF' },
    { name: 'Gold', hex: '#FFD700' }, { name: 'Green', hex: '#228B22' },
  ];

  const categories = [
    { id: 'vehicles', label: 'Electric Vehicles (EVs)', icon: '⚡', desc: 'BYD, VW, Mercedes, Leopard' },
    { id: 'machinery', label: 'Construction Machinery', icon: '🏗️', desc: 'Excavators, Loaders, Cranes' },
    { id: 'construction', label: 'Finishing Materials', icon: '🧱', desc: 'For Developers: Ceramics, doors' },
    { id: 'textiles', label: 'Textiles & Shoes', icon: '👕', desc: 'Clothing, fabrics, footwear' },
    { id: 'electronics', label: 'Electronics', icon: '📱', desc: 'Phones, laptops, appliances' },
    { id: 'lcl-shared', label: 'LCL / Shared Container', icon: '📦', desc: 'Small businesses: Pay by CBM' },
  ];

  const handleCalculate = async () => {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await calculateLandedCost(category.id, shippingType, details);
      if (res.success && res.breakdown) {
        setResult(res);
        setStep(3);
      } else {
        setError(res.error || 'Calculation failed. Please check your inputs.');
      }
    } catch (err) {
      console.error('Calculation error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val: number, isEtb = false) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: isEtb ? 'ETB' : 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12">
      {/* Progress Bar */}
      <div className="flex items-center justify-center gap-2 mb-10">
        <div className={`h-2 w-16 rounded-full transition-colors ${step >= 1 ? 'bg-[#F05A28]' : 'bg-gray-200'}`}></div>
        <div className={`h-2 w-16 rounded-full transition-colors ${step >= 2 ? 'bg-[#F05A28]' : 'bg-gray-200'}`}></div>
        <div className={`h-2 w-16 rounded-full transition-colors ${step >= 3 ? 'bg-[#F05A28]' : 'bg-gray-200'}`}></div>
      </div>

      {/* STEP 1: Category */}
      {step === 1 && (
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#002060] mb-2">What are you importing?</h2>
          <p className="text-gray-600 mb-8">Select a category to see the specific requirements.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => { setCategory(cat); setStep(2); }}
                className="flex flex-col items-center p-6 bg-gray-50 border-2 border-gray-100 rounded-xl hover:border-[#F05A28] hover:bg-orange-50 transition-all cursor-pointer">
                <span className="text-4xl mb-2">{cat.icon}</span>
                <span className="font-bold text-[#002060]">{cat.label}</span>
                <span className="text-xs text-[#F05A28] font-semibold mt-1">{cat.desc}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Dynamic Details Form */}
      {step === 2 && category && (
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#002060] mb-2">Shipment Details</h2>
          <p className="text-gray-600 mb-8">Configuring for: <span className="font-bold text-[#F05A28]">{category.label}</span></p>
          
          <div className="max-w-lg mx-auto text-left space-y-6 bg-gray-50 p-6 rounded-xl border border-gray-200">
            
            {/* VEHICLES */}
            {category.id === 'vehicles' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">1. Select Brand</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {availableBrands.map((brand) => (
                      <button key={brand} type="button" onClick={() => { setSelectedBrand(brand); setDetails({...details, modelId: ''}); }}
                        className={`p-3 rounded-lg border-2 text-sm font-bold transition-all cursor-pointer ${selectedBrand === brand ? 'border-[#F05A28] bg-orange-50 text-[#F05A28]' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'}`}>
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
                {selectedBrand && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">2. Select {selectedBrand} Model</label>
                    <select value={details.modelId || ''} onChange={(e) => setDetails({...details, modelId: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] bg-white text-gray-900 font-medium">
                      <option value="">-- Choose a Model --</option>
                      {specificProducts.vehicles.filter(v => v.make === selectedBrand).map((v) => (
                        <option key={v.id} value={v.id}>{v.model} (Est. ${v.basePriceUsd.toLocaleString()})</option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">3. Model Year</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setDetails({...details, year: 2025})} className={`p-3 rounded-lg border-2 text-sm font-bold transition-all cursor-pointer ${details.year === 2025 ? 'border-[#F05A28] bg-orange-50 text-[#F05A28]' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'}`}>2025 Model</button>
                    <button type="button" onClick={() => setDetails({...details, year: 2026})} className={`p-3 rounded-lg border-2 text-sm font-bold transition-all cursor-pointer ${details.year === 2026 ? 'border-[#F05A28] bg-orange-50 text-[#F05A28]' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'}`}>2026 Model</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">4. Quantity (Cars)</label>
                    <input type="number" value={details.quantity || 1} onChange={(e) => setDetails({...details, quantity: parseInt(e.target.value)})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">5. Color</label>
                    <select value={details.color || ''} onChange={(e) => setDetails({...details, color: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] bg-white text-gray-900 font-medium">
                      <option value="">-- Choose Color --</option>
                      {commonColors.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-[#002060] to-[#003080] rounded-lg text-white text-center">
                  <p className="font-bold text-sm mb-2">Can't find the vehicle you're looking for?</p>
                  <p className="text-xs text-gray-200 mb-3">We can source ANY electric vehicle from China - including custom orders and exclusive models.</p>
                  <a href="https://wa.me/8615258994802?text=Hi Beyliana, I'm looking for a specific EV that wasn't listed in your calculator. Can you help me source it?" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#F05A28] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#d94e1f] transition-all">Message Us - We'll Find It! 💬</a>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                  <strong>📋 Note:</strong> Importing vehicles requires a valid Import License. We have included an estimated license processing fee in your final quote.
                </div>
              </>
            )}

            {/* MACHINERY */}
            {category.id === 'machinery' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">1. Select Equipment Type</label>
                  <select value={details.modelId || ''} onChange={(e) => setDetails({...details, modelId: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] bg-white text-gray-900 font-medium">
                    <option value="">-- Choose Equipment --</option>
                    {specificProducts.machinery.map((m) => <option key={m.id} value={m.id}>{m.type} - {m.model} (Est. ${m.basePriceUsd.toLocaleString()})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">2. Quantity (Units)</label>
                  <input type="number" value={details.quantity || 1} onChange={(e) => setDetails({...details, quantity: parseInt(e.target.value)})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                </div>
              </>
            )}

            {/* CONSTRUCTION MATERIALS */}
            {category.id === 'construction' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">1. Select Material Type</label>
                  <select value={details.materialId || ''} onChange={(e) => setDetails({...details, materialId: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] bg-white text-gray-900 font-medium">
                    <option value="">-- Choose Material --</option>
                    {specificProducts.constructionMaterials.map((m) => <option key={m.id} value={m.id}>{m.name} (Avg. ${m.defaultFob} / {m.cbm} CBM)</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">2. Number of Batches/Loads</label>
                  <input type="number" value={details.quantity || 1} onChange={(e) => setDetails({...details, quantity: parseInt(e.target.value)})} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                  <strong>💡 Tip for Developers:</strong> Select your material type above, and we will auto-estimate the average CBM and weight for a standard shipment. You can override this in the "Custom Price" field if you have exact supplier quotes.
                </div>
              </>
            )}

            {/* LCL / SHARED CONTAINER */}
            {category.id === 'lcl-shared' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">1. What are you shipping? (Optional Helper)</label>
                  <select value={details.lclItemId || ''} onChange={(e) => {
                    const item = specificProducts.lclCommonItems.find(i => i.id === e.target.value);
                    if (item) {
                      setDetails({...details, lclItemId: e.target.value, quantity: 10}); // Default to 10 units
                    } else {
                      setDetails({...details, lclItemId: e.target.value});
                    }
                  }} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] bg-white text-gray-900 font-medium">
                    <option value="">-- Select to auto-estimate CBM --</option>
                    {specificProducts.lclCommonItems.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">2. Total Volume (CBM)</label>
                    <input type="number" value={details.quantity || ''} onChange={(e) => setDetails({...details, quantity: parseFloat(e.target.value)})} placeholder="e.g., 5" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">3. Supplier Price (USD)</label>
                    <input type="number" value={details.customPrice || ''} onChange={(e) => setDetails({...details, customPrice: parseFloat(e.target.value)})} placeholder="Total USD value" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                  </div>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800">
                  <strong>🤝 Shared Container (LCL):</strong> Perfect for small businesses! You only pay for the space (CBM) you use. We combine your goods with others to save you money.
                </div>
              </>
            )}

            {/* GENERIC FALLBACK (Textiles, Electronics) */}
            {!['vehicles', 'machinery', 'construction', 'lcl-shared'].includes(category.id) && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['lcl', 'fcl20', 'fcl40', 'air'].map((type) => (
                    <button key={type} onClick={() => setShippingType(type)} className={`p-3 border-2 rounded-xl transition-all cursor-pointer text-center ${shippingType === type ? 'border-[#F05A28] bg-orange-50' : 'border-gray-200 bg-white'}`}>
                      <span className="text-xl block mb-1">{type === 'lcl' ? '📦' : type === 'air' ? '✈️' : '🚢'}</span>
                      <span className="font-bold text-[#002060] text-xs block uppercase">{type}</span>
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{shippingType === 'lcl' ? 'Volume (CBM)' : shippingType === 'air' ? 'Weight (KG)' : 'Containers'}</label>
                  <input type="number" value={details.quantity || ''} onChange={(e) => setDetails({...details, quantity: parseFloat(e.target.value)})} placeholder={shippingType === 'lcl' ? 'e.g., 5' : '1'} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Supplier Price (USD) - Optional</label>
                  <input type="number" value={details.customPrice || ''} onChange={(e) => setDetails({...details, customPrice: parseFloat(e.target.value)})} placeholder={`Market avg: ~$${category.defaultFob}`} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F05A28] text-gray-900" />
                </div>
              </>
            )}
          </div>

          {error && <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm"><strong>Error:</strong> {error}</div>}

          <button onClick={handleCalculate} disabled={loading || (category.id === 'vehicles' && !details.modelId) || (category.id === 'machinery' && !details.modelId) || (category.id === 'construction' && !details.materialId)}
            className="mt-8 bg-[#F05A28] text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
            {loading ? 'Calculating...' : 'Calculate Landed Cost'}
          </button>
          <button onClick={() => setStep(1)} className="block mx-auto mt-4 text-gray-500 hover:text-[#F05A28] underline cursor-pointer">← Go back</button>
        </div>
      )}

      {/* STEP 3: The Receipt */}
      {step === 3 && result?.breakdown && (
        <div className="text-left">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#002060] mb-2">Your Landed Cost Estimate</h2>
            <p className="text-gray-600">For {category.label} {details.modelId ? `(${details.modelId})` : ''} {details.materialId ? `(${details.materialId})` : ''} {details.year ? `- ${details.year}` : ''} {details.color ? `- ${details.color}` : ''}</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 space-y-3">
            <div className="flex justify-between text-gray-600"><span>Item Cost (FOB)</span><span className="font-semibold">{formatCurrency(result.breakdown.itemCost)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Sea/Air Freight</span><span className="font-semibold">{formatCurrency(result.breakdown.freightCost)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Local/Port Charges</span><span className="font-semibold">{formatCurrency(result.breakdown.localCharges)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Insurance (1%)</span><span className="font-semibold">{formatCurrency(result.breakdown.insurance)}</span></div>
            {result.breakdown.licenseFee > 0 && <div className="flex justify-between text-gray-600 bg-yellow-50 p-2 rounded"><span>📋 Import License Fee</span><span className="font-semibold">{formatCurrency(result.breakdown.licenseFee)}</span></div>}
            <div className="border-t border-gray-300 my-2"></div>
            <div className="flex justify-between text-gray-800 font-bold"><span>CIF Value (Tax Base)</span><span>{formatCurrency(result.breakdown.cifTotal)}</span></div>
            <div className="border-t border-dashed border-gray-300 my-2 pt-2 space-y-2">
              <div className="flex justify-between text-sm text-gray-600"><span>Customs Duty ({category.duty}%)</span><span>{formatCurrency(result.breakdown.customsDuty)}</span></div>
              <div className="flex justify-between text-sm text-gray-600"><span>Surtax ({category.surtax}%)</span><span>{formatCurrency(result.breakdown.surtax)}</span></div>
              <div className="flex justify-between text-sm text-gray-600"><span>VAT (15%)</span><span>{formatCurrency(result.breakdown.vat)}</span></div>
              <div className="flex justify-between text-sm text-gray-600"><span>Withholding Tax (2%)</span><span>{formatCurrency(result.breakdown.wht)}</span></div>
            </div>
            <div className="border-t-2 border-[#002060] my-4 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-[#002060]">Total Landed Cost</span>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[#F05A28]">{formatCurrency(result.breakdown.totalUsd)}</div>
                  <div className="text-sm font-semibold text-gray-600">{formatCurrency(result.breakdown.totalEtb, true)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
            <strong>💡 Important:</strong> This estimate is based on our regularly updated market data. For real-time, exact pricing (including current exchange rates and freight fluctuations), our team will provide a precise quote when you contact us.
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href={`https://wa.me/8615258994802?text=Hi Beyliana, I calculated a landed cost for ${category.label} ${details.modelId || details.materialId || ''} ${details.year ? `(${details.year})` : ''} ${details.color || ''}. Total est: ${formatCurrency(result.breakdown.totalUsd)}. Let's discuss next steps.`}
              target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#25D366] text-white text-center px-6 py-4 rounded-lg font-bold hover:bg-[#128C7E] transition-all">
              Start Importing via WhatsApp
            </a>
            <button onClick={() => { setStep(1); setDetails({ quantity: 1, year: 2025 }); setSelectedBrand(''); setResult(null); setError(''); }} className="flex-1 bg-gray-100 text-gray-700 px-6 py-4 rounded-lg font-bold hover:bg-gray-200 transition-all cursor-pointer">
              Calculate Another Item
            </button>
          </div>
        </div>
      )}
    </div>
  );
}