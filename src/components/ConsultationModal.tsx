import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Phone, 
  MessageSquare, 
  Send, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  Clock, 
  Calendar,
  Building,
  MapPin
} from 'lucide-react';
import { GalleryItem, ConsultationFormData } from '../types';
import { 
  HYDERABAD_AREAS, 
  PROPERTY_TYPES, 
  INTERIOR_REQUIREMENTS, 
  BUDGET_RANGES, 
  TIMELINES 
} from '../data/mockData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedIdeas?: GalleryItem[];
  prefilledRequirement?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  savedIdeas = [],
  prefilledRequirement,
}) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phone: '',
    email: '',
    location: HYDERABAD_AREAS[0],
    propertyType: PROPERTY_TYPES[1], // 3BHK Apartment
    approxArea: '1850',
    requirements: prefilledRequirement ? [prefilledRequirement] : ['Full Home Interiors'],
    estimatedBudget: BUDGET_RANGES[2],
    preferredStartDate: TIMELINES[1],
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledRequirement) {
      setFormData(prev => ({
        ...prev,
        requirements: [prefilledRequirement]
      }));
    }
  }, [prefilledRequirement]);

  if (!isOpen) return null;

  const handleRequirementToggle = (req: string) => {
    setFormData((prev) => {
      const exists = prev.requirements.includes(req);
      if (exists) {
        return { ...prev, requirements: prev.requirements.filter((r) => r !== req) };
      } else {
        return { ...prev, requirements: [...prev.requirements, req] };
      }
    });
  };

  const generateWhatsAppMessage = () => {
    const text = `*New Interior Consultation Request - DGLV Hyderabad*
👤 *Name:* ${formData.fullName || 'Not provided'}
📞 *Phone:* ${formData.phone || 'Not provided'}
✉️ *Email:* ${formData.email || 'Not provided'}
📍 *Location:* ${formData.location}
🏠 *Property Type:* ${formData.propertyType}
📐 *Approx Area:* ${formData.approxArea} sq.ft.
✨ *Requirements:* ${formData.requirements.join(', ')}
💰 *Budget:* ${formData.estimatedBudget}
🗓️ *Start Date:* ${formData.preferredStartDate}
${formData.message ? `📝 *Notes:* ${formData.message}` : ''}
${savedIdeas.length > 0 ? `❤️ *Saved Moodboard Ideas:* ${savedIdeas.map(i => i.title).join('; ')}` : ''}`;

    return encodeURIComponent(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/919121056789?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-teal-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-[#FAF8F5] border border-sand-300 w-full max-w-3xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Bar */}
        <div className="bg-teal-900 text-white p-5 sm:p-6 flex items-start justify-between relative shrink-0 border-b border-teal-800">
          <div>
            <div className="bg-white/95 rounded-xl px-3 py-1.5 inline-block mb-3 shadow-xs">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="DGLV Interior™" className="h-7 w-auto object-contain" />
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-black text-white">
              Start Your Interior Design Journey
            </h2>
            <p className="text-sand-200 text-xs sm:text-sm mt-0.5">
              Tell us about your home or workspace in Hyderabad. Our designers will guide you through the next steps.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-sand-300 hover:text-white hover:bg-teal-800 transition-colors focus:outline-none"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-teal-950">
                  Thank You, {formData.fullName || 'Valued Client'}!
                </h3>
                <p className="text-teal-800 max-w-md mx-auto text-sm leading-relaxed">
                  Your interior consultation request has been received. Our senior design team in Hyderabad will review your details and contact you within 24 business hours.
                </p>
              </div>

              {/* What Happens Next Card */}
              <div className="bg-sand-100 border border-sand-300 rounded-2xl p-5 text-left max-w-lg mx-auto space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900">
                  What Happens Next?
                </h4>
                <div className="space-y-2.5 text-xs text-teal-800">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-bronze-500 text-teal-950 flex items-center justify-center font-bold shrink-0 text-[10px]">1</span>
                    <span><strong>We Contact You:</strong> Our team calls or messages to verify project scope and answer preliminary questions.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-bronze-500 text-teal-950 flex items-center justify-center font-bold shrink-0 text-[10px]">2</span>
                    <span><strong>We Discuss Your Space:</strong> We schedule a site measurement visit or design studio consultation.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-bronze-500 text-teal-950 flex items-center justify-center font-bold shrink-0 text-[10px]">3</span>
                    <span><strong>We Plan the Next Step:</strong> You receive 2D layouts, preliminary 3D concepts, and an itemized transparent quote.</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={`https://wa.me/919121056789?text=${generateWhatsAppMessage()}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-teal-900 hover:bg-teal-800 text-white text-sm font-medium transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Saved Ideas Banner if any */}
              {savedIdeas.length > 0 && (
                <div className="bg-sand-200/90 border border-sand-300 rounded-xl p-3 sm:p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4 fill-rose-600" />
                    </div>
                    <div className="text-xs">
                      <span className="font-semibold text-teal-950 block">
                        {savedIdeas.length} Saved Design Idea{savedIdeas.length > 1 ? 's' : ''} Attached
                      </span>
                      <span className="text-teal-800">
                        {savedIdeas.map(i => i.title).slice(0, 2).join(', ')}{savedIdeas.length > 2 ? '...' : ''}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-bronze-700 bg-sand-100 px-2.5 py-1 rounded-md shrink-0">
                    Included with request
                  </span>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Reddy"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rajesh@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Property Location (Hyderabad) *
                  </label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  >
                    {HYDERABAD_AREAS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Property Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Property Type *
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  >
                    {PROPERTY_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Approximate Area (sq. ft.)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 2100"
                    value={formData.approxArea}
                    onChange={(e) => setFormData({ ...formData, approxArea: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  />
                </div>
              </div>

              {/* Interior Requirements Checkboxes */}
              <div>
                <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-2">
                  Interior Requirements (Select all that apply) *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {INTERIOR_REQUIREMENTS.map((req) => {
                    const isChecked = formData.requirements.includes(req);
                    return (
                      <button
                        type="button"
                        key={req}
                        onClick={() => handleRequirementToggle(req)}
                        className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-between ${
                          isChecked
                            ? 'bg-teal-900 text-white border-teal-900 shadow-xs'
                            : 'bg-white text-teal-900 border-sand-300 hover:border-sand-400'
                        }`}
                      >
                        <span className="truncate mr-1">{req}</span>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-bronze-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Estimated Budget *
                  </label>
                  <select
                    value={formData.estimatedBudget}
                    onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                    Preferred Start Date *
                  </label>
                  <select
                    value={formData.preferredStartDate}
                    onChange={(e) => setFormData({ ...formData, preferredStartDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                  >
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optional message */}
              <div>
                <label className="block text-xs font-semibold text-teal-900 uppercase tracking-wider mb-1.5">
                  Specific Requests or Ideas (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us if you have architectural drawings ready, possession date, or specific style preferences..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-white text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                ></textarea>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm transition-all shadow-md hover:shadow-brand flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Request a Consultation</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="py-3 px-5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[11px] text-teal-700 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-bronze-600" />
                  100% Free Consultation
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-bronze-600" />
                  Response within 24 Hours
                </span>
                <span>•</span>
                <span>Zero Obligation</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
