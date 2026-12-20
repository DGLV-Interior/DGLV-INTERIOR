import React, { useState } from 'react';
import { PageId, GalleryItem, ConsultationFormData } from '../types';
import { PageHeader } from '../components/PageHeader';
import { 
  HYDERABAD_AREAS, 
  PROPERTY_TYPES, 
  INTERIOR_REQUIREMENTS, 
  BUDGET_RANGES, 
  TIMELINES 
} from '../data/mockData';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  savedIdeas: GalleryItem[];
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, savedIdeas }) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phone: '',
    email: '',
    location: HYDERABAD_AREAS[0],
    propertyType: PROPERTY_TYPES[1], // 3BHK
    approxArea: '1850',
    requirements: ['Full Home Interiors'],
    estimatedBudget: BUDGET_RANGES[2],
    preferredStartDate: TIMELINES[1],
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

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
    const text = `*Interior Consultation Request - DGLV Hyderabad*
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
${savedIdeas.length > 0 ? `❤️ *Saved Inspirations (${savedIdeas.length}):* ${savedIdeas.map(i => i.title).join('; ')}` : ''}`;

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
    <div className="pb-20 space-y-16 sm:space-y-24 selection:bg-bronze-200 selection:text-teal-950">
      
      {/* 1. PAGE TITLE BACKGROUND HEADER */}
      <PageHeader
        badge="Get in Touch • Hyderabad Studio"
        title="Contact DGLV Interior Design:"
        highlightText="Let's Talk About Your Space"
        italicSubtitle="Turnkey Consultations • Modular Kitchens • Complete Homes"
        description="Planning a new home interior, renovating an existing villa, or designing an office space? Tell us about your project and our senior design team will guide you through the next steps."
        bgImage="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=2400&q=85"
      />


      {/* 2. FORM & CONTACT DETAILS SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-sand-300 shadow-soft space-y-6">
            
            <div className="border-b border-sand-200 pb-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700 block mb-1">
                Consultation Request
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-black text-teal-950">
                Start Your Interior Design Journey
              </h2>
              <p className="text-teal-800 text-xs sm:text-sm mt-1">
                Share a few details about your property in Hyderabad.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-10 text-center space-y-5 animate-in fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-teal-950">
                    Thank You, {formData.fullName || 'Valued Client'}!
                  </h3>
                  <p className="text-teal-800 max-w-md mx-auto text-sm leading-relaxed">
                    Your request has been successfully submitted. Our senior interior designer will contact you within 24 business hours.
                  </p>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`https://wa.me/919121056789?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-sand-200 hover:bg-sand-300 text-teal-950 font-semibold text-sm"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Saved Ideas Notification */}
                {savedIdeas.length > 0 && (
                  <div className="bg-sand-100 border border-sand-300 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4 fill-rose-600" />
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-teal-950 block">
                        {savedIdeas.length} Saved Design Ideas from your moodboard will be shared with the designer.
                      </span>
                    </div>
                  </div>
                )}

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Rao"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    />
                  </div>
                </div>

                {/* Email & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="vikram@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Location (in Hyderabad) *
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    >
                      {HYDERABAD_AREAS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Property Type & Approx Area */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Property Type *
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    >
                      {PROPERTY_TYPES.map((pt) => (
                        <option key={pt} value={pt}>
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Approximate Area (sq. ft.)
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 2100"
                      value={formData.approxArea}
                      onChange={(e) => setFormData({ ...formData, approxArea: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    />
                  </div>
                </div>

                {/* Interior Requirements */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-2">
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
                          className={`text-left px-3 py-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-between ${
                            isChecked
                              ? 'bg-teal-900 text-white border-teal-900 shadow-xs'
                              : 'bg-sand-50 border-sand-300 text-teal-900 hover:border-sand-400'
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
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Estimated Budget *
                    </label>
                    <select
                      value={formData.estimatedBudget}
                      onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    >
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5">
                      Preferred Start Date *
                    </label>
                    <select
                      value={formData.preferredStartDate}
                      onChange={(e) => setFormData({ ...formData, preferredStartDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 bg-sand-50/50 text-sm text-teal-950 focus:outline-none focus:ring-2 focus:ring-bronze-400"
                    >
                      {TIMELINES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm shadow-md hover:shadow-brand transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request a Consultation</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppSubmit}
                    className="py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Contact Details & What Happens Next (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Direct Connect Box */}
            <div className="bg-teal-950 text-white rounded-3xl p-7 sm:p-8 border border-teal-850 shadow-xl space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-300 block mb-2">
                  Direct Contact
                </span>
                <div className="bg-white/95 rounded-xl p-2.5 inline-block mb-3 shadow-xs">
                  <img src={`${import.meta.env.BASE_URL}logo.png`} alt="DGLV Interior™" className="h-7 w-auto object-contain" />
                </div>
                <h3 className="font-serif text-2xl font-bold">
                  DGLV Interior Design
                </h3>
                <p className="text-xs text-sand-300">
                  Hyderabad, Telangana
                </p>
              </div>

              <div className="space-y-4 text-sm text-sand-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-bronze-400 shrink-0 mt-0.5" />
                  <span>
                    Road No. 36, Jubilee Hills & Hitec City Hub, Hyderabad, Telangana 500033
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-bronze-400 shrink-0" />
                  <a href="tel:+919121056789" className="hover:text-bronze-300 transition-colors">
                    +91 91210 56789 / +91 80088 12345
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-bronze-400 shrink-0" />
                  <a href="mailto:hello@dglvinteriors.com" className="hover:text-bronze-300 transition-colors">
                    hello@dglvinteriors.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-bronze-400 shrink-0 mt-0.5" />
                  <span>
                    Monday – Saturday: 9:30 AM – 7:30 PM<br />
                    Sunday by appointment
                  </span>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919121056789"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-teal-900 hover:bg-bronze-500 hover:text-teal-950 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 border border-teal-800"
                >
                  <Phone className="w-3.5 h-3.5 text-bronze-300" />
                  <span>Call Us</span>
                </a>
                <a
                  href="https://wa.me/919121056789?text=Hi%20DGLV%20Interiors,%20I%20would%20like%20to%20discuss%20my%20interior%20project%20in%20Hyderabad."
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="https://maps.google.com/?q=Jubilee+Hills+Hyderabad"
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-teal-900 hover:bg-teal-800 text-sand-200 text-xs font-medium transition-colors flex items-center justify-center gap-1 border border-teal-800"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* What Happens Next? Box */}
            <div className="bg-white rounded-3xl p-7 border border-sand-300 shadow-soft space-y-5">
              <h3 className="font-serif text-xl font-bold text-teal-950">
                What Happens Next?
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-bronze-100 text-bronze-700 flex items-center justify-center font-bold text-xs shrink-0">
                    01
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-teal-950">
                      We Contact You
                    </h4>
                    <p className="text-xs text-teal-800 mt-0.5 leading-relaxed">
                      Our team gets in touch to understand your requirements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-bronze-100 text-bronze-700 flex items-center justify-center font-bold text-xs shrink-0">
                    02
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-teal-950">
                      We Discuss Your Space
                    </h4>
                    <p className="text-xs text-teal-800 mt-0.5 leading-relaxed">
                      We learn more about your property, preferences and expectations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-bronze-100 text-bronze-700 flex items-center justify-center font-bold text-xs shrink-0">
                    03
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-teal-950">
                      We Plan the Next Step
                    </h4>
                    <p className="text-xs text-teal-800 mt-0.5 leading-relaxed">
                      Based on your project, we guide you through the consultation, site visit and design process.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hyderabad Service Overview Pill */}
            <div className="bg-sand-100 p-6 rounded-2xl border border-sand-300 text-xs text-teal-900 space-y-2">
              <h4 className="font-bold text-teal-950">
                Looking for Interior Designers in Hyderabad?
              </h4>
              <p className="leading-relaxed">
                DGLV Interior Design provides residential and commercial interior design solutions across Hyderabad. Whether you need a complete home interior, modular kitchen, wardrobe, bedroom, living room or office interior, we'd love to hear about your project.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 3. BOTTOM BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-sand-100 rounded-3xl p-8 sm:p-12 border border-sand-300 shadow-soft max-w-4xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-teal-950">
            Have a Project in Mind?
          </h2>
          <p className="font-serif italic text-xl text-bronze-600">
            Let's turn your ideas into a space you will love.
          </p>
          <div className="pt-2">
            <a
              href="tel:+919121056789"
              className="px-8 py-3.5 rounded-full bg-teal-900 hover:bg-bronze-500 hover:text-teal-950 text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-bronze-300" />
              <span>Call Us: +91 91210 56789</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
