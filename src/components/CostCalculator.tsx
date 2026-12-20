import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Info,
  DollarSign,
  Layers,
  Home
} from 'lucide-react';

interface CostCalculatorProps {
  onOpenConsultation: () => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({ onOpenConsultation }) => {
  const [bhkType, setBhkType] = useState<'2bhk' | '3bhk' | '4bhk' | 'villa'>('3bhk');
  const [finishTier, setFinishTier] = useState<'essential' | 'premium' | 'luxury'>('premium');

  const [scopes, setScopes] = useState({
    kitchen: true,
    wardrobes: true,
    livingTv: true,
    ceilingLighting: true,
    crockeryPooja: true,
    paintingCleaning: true,
  });

  const toggleScope = (key: keyof typeof scopes) => {
    setScopes(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Base costs per scope in Hyderabad lakhs for 3BHK (base)
  const baseRates = {
    kitchen: { essential: 1.8, premium: 2.8, luxury: 4.5 },
    wardrobes: { essential: 2.2, premium: 3.5, luxury: 5.8 },
    livingTv: { essential: 1.0, premium: 1.8, luxury: 3.2 },
    ceilingLighting: { essential: 0.9, premium: 1.6, luxury: 2.8 },
    crockeryPooja: { essential: 0.6, premium: 1.1, luxury: 2.0 },
    paintingCleaning: { essential: 0.5, premium: 0.9, luxury: 1.5 },
  };

  const bhkMultipliers = {
    '2bhk': 0.75,
    '3bhk': 1.0,
    '4bhk': 1.45,
    'villa': 2.1,
  };

  const mult = bhkMultipliers[bhkType];

  let totalEstimate = 0;
  if (scopes.kitchen) totalEstimate += baseRates.kitchen[finishTier] * mult;
  if (scopes.wardrobes) totalEstimate += baseRates.wardrobes[finishTier] * mult;
  if (scopes.livingTv) totalEstimate += baseRates.livingTv[finishTier] * mult;
  if (scopes.ceilingLighting) totalEstimate += baseRates.ceilingLighting[finishTier] * mult;
  if (scopes.crockeryPooja) totalEstimate += baseRates.crockeryPooja[finishTier] * mult;
  if (scopes.paintingCleaning) totalEstimate += baseRates.paintingCleaning[finishTier] * mult;

  // Format to 2 decimal places in Lakhs
  const formattedLow = (totalEstimate * 0.95).toFixed(1);
  const formattedHigh = (totalEstimate * 1.08).toFixed(1);

  return (
    <div className="bg-white rounded-3xl border border-sand-300 shadow-elevated overflow-hidden p-6 sm:p-8 lg:p-10">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-sand-200">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3 py-1 rounded-full mb-2">
            <Calculator className="w-3.5 h-3.5 text-bronze-600" />
            Transparent Pricing Tool
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-teal-950">
            Instant Hyderabad Interior Cost Estimator
          </h3>
          <p className="text-teal-800 text-xs sm:text-sm mt-1">
            Get an instant, realistic budget estimate tailored to Hyderabad real-estate floor sizes and material specifications.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-sand-100 p-2 rounded-2xl border border-sand-300 shrink-0">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-xs font-semibold text-teal-950">
            Zero Hidden Charges • 10-Yr Warranty
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        
        {/* Controls Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Property Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-2.5">
              1. Select Property Configuration
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: '2bhk', label: '2 BHK', sub: '~1,250 sq.ft' },
                { id: '3bhk', label: '3 BHK', sub: '~1,850 sq.ft' },
                { id: '4bhk', label: '4 BHK', sub: '~2,600 sq.ft' },
                { id: 'villa', label: 'Villa / Duplex', sub: '~3,800+ sq.ft' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBhkType(item.id as any)}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    bhkType === item.id
                      ? 'bg-teal-900 text-white border-teal-900 shadow-sm'
                      : 'bg-sand-50 border-sand-300 text-teal-900 hover:bg-sand-100'
                  }`}
                >
                  <span className="block font-serif text-base font-bold">{item.label}</span>
                  <span className={`block text-[11px] mt-0.5 ${bhkType === item.id ? 'text-sand-200' : 'text-teal-700'}`}>
                    {item.sub}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Finish Tier */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-2.5">
              2. Select Material Finish Package
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { 
                  id: 'essential', 
                  title: 'Essential', 
                  desc: 'BWP Marine ply + 1mm Anti-scratch laminates + Soft-close hardware' 
                },
                { 
                  id: 'premium', 
                  title: 'Premium', 
                  desc: 'Acrylic/PU finishes + Fluted panelling + Quartz countertops + Profile lighting' 
                },
                { 
                  id: 'luxury', 
                  title: 'Luxury', 
                  desc: 'Smoked veneers + Italian marble + Blum servo-drive + Bronze glass walk-in closets' 
                },
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setFinishTier(tier.id as any)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    finishTier === tier.id
                      ? 'bg-bronze-50 border-bronze-500 shadow-xs ring-1 ring-bronze-400'
                      : 'bg-sand-50 border-sand-300 hover:bg-sand-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif text-sm font-bold text-teal-950">
                      {tier.title}
                    </span>
                    {finishTier === tier.id && (
                      <span className="w-4 h-4 rounded-full bg-bronze-500 text-white flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-teal-800 leading-tight">
                    {tier.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Included Work Scopes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-2.5">
              3. Customize Included Scope of Work
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { key: 'kitchen', label: 'Modular Kitchen' },
                { key: 'wardrobes', label: 'Wardrobes & Lofts' },
                { key: 'livingTv', label: 'Living & TV Unit' },
                { key: 'ceilingLighting', label: 'False Ceiling & Lights' },
                { key: 'crockeryPooja', label: 'Pooja & Crockery' },
                { key: 'paintingCleaning', label: 'Painting & Deep Clean' },
              ].map((scope) => {
                const isSelected = scopes[scope.key as keyof typeof scopes];
                return (
                  <button
                    key={scope.key}
                    type="button"
                    onClick={() => toggleScope(scope.key as keyof typeof scopes)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-teal-900 text-white border-teal-900 shadow-xs'
                        : 'bg-sand-50 border-sand-300 text-teal-600 line-through opacity-60'
                    }`}
                  >
                    <span>{scope.label}</span>
                    {isSelected ? (
                      <span className="text-bronze-300 text-xs">✓</span>
                    ) : (
                      <span className="text-sand-400 text-xs">✕</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Output Column (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-teal-900 via-teal-925 to-teal-950 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl border border-teal-800">
          
          <div className="space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-300">
              Estimated Investment
            </span>

            <div>
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                ₹{formattedLow} — ₹{formattedHigh} <span className="text-xl sm:text-2xl font-normal text-bronze-300">Lakhs</span>
              </div>
              <p className="text-xs text-sand-200 mt-1">
                Estimated turnkey interior cost for {bhkType.toUpperCase()} ({finishTier.toUpperCase()} tier).
              </p>
            </div>

            {/* Breakdown summary */}
            <div className="bg-teal-950/70 rounded-2xl p-4 border border-teal-800 space-y-2 text-xs">
              <div className="text-sand-200 font-medium mb-1">Package Includes:</div>
              <div className="flex items-center justify-between text-sand-300">
                <span>Off-site CNC Factory Production</span>
                <span className="text-emerald-400 font-semibold">Included</span>
              </div>
              <div className="flex items-center justify-between text-sand-300">
                <span>Dedicated Project Manager</span>
                <span className="text-emerald-400 font-semibold">Included</span>
              </div>
              <div className="flex items-center justify-between text-sand-300">
                <span>3D Visualisations & Floor Plans</span>
                <span className="text-emerald-400 font-semibold">Free</span>
              </div>
              <div className="flex items-center justify-between text-sand-300">
                <span>Snag-Free Handover Audit</span>
                <span className="text-emerald-400 font-semibold">Included</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-teal-800 space-y-3">
            <button
              onClick={onOpenConsultation}
              className="w-full py-3.5 px-6 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm shadow-md hover:shadow-brand transition-all flex items-center justify-center gap-2"
            >
              <span>Book Consultation With This Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-center text-[11px] text-sand-300">
              Exact quotation provided post site measurements & material selections.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
