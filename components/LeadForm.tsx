'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, HTMLMotionProps, Variants } from 'motion/react';
import { Loader2, ArrowRight, User, Phone, MapPin, Mail, Sparkles, ChevronDown, X, ShieldCheck, Receipt, Home, Dog, Cat, Calendar, Check, ArrowLeft, Lock, CheckCircle, Tag, Info, Clock, Box, FileCheck, Gem, CalendarDays, Gift } from 'lucide-react';
import { LeadFormData } from '../types';

// --- Types & Constants within Component ---

const STEPS = {
  CONTACT: 1,
  HOME_DETAILS: 2,
  SERVICE_SELECTION: 3,
};

// Simplified options without pricing logic
const ONE_TIME_SERVICES = [
  { id: 'design-time', label: 'Standard Clean', desc: 'Maintenance.' },
  { id: 'deep-clean', label: 'Deep Clean', tag: 'High Demand', desc: 'Thorough scrub.' },
  { id: 'move-in-out', label: 'Move-In/Out', desc: 'Empty home.' },
];

const RECURRING_SERVICES = [
  { id: 'weekly', label: 'Weekly', tag: '💎 Max Savings', desc: 'Spotless effortless.' },
  { id: 'bi-weekly', label: 'Every 2 Wks', tag: '🔥 Popular', desc: 'Perfect balance.' },
  { id: 'monthly', label: 'Every 4 Wks', desc: 'Consistent clean.' },
];

// --- Helper Components ---

// Premium Input Component with Focus Animation & Success State
const FocusInput = ({ 
  icon: Icon, 
  label, 
  error,
  isSuccess,
  ...props 
}: { 
  icon: any, 
  label: string, 
  error?: boolean,
  isSuccess?: boolean
} & HTMLMotionProps<"input">) => {
  return (
    <div className="space-y-1 md:space-y-2 group">
      <label className="text-[10px] md:text-[11px] font-extrabold text-slate-500 ml-1 uppercase tracking-wider group-focus-within:text-brand-blue transition-colors flex justify-between">
        {label}
        {isSuccess && <span className="text-green-600 flex items-center gap-1 text-[10px] normal-case bg-green-50 px-2 rounded-full"><CheckCircle className="w-3 h-3" /> Valid</span>}
      </label>
      <motion.div 
        whileTap={{ scale: 0.995 }}
        className={`relative flex items-center bg-slate-50 border transition-all duration-300 ease-out rounded-xl md:rounded-2xl
          ${error 
            ? 'border-red-300 bg-red-50 ring-2 ring-red-100' 
            : isSuccess
              ? 'border-green-400 bg-green-50/20'
              : 'border-slate-200 group-hover:border-slate-300 group-focus-within:border-brand-blue group-focus-within:bg-white group-focus-within:shadow-[0_0_0_4px_rgba(14,165,233,0.1)]'
          }
        `}
      >
        <div className={`absolute left-3 md:left-4 transition-colors duration-300 ${error ? 'text-red-400' : isSuccess ? 'text-green-500' : 'text-slate-400 group-focus-within:text-brand-blue'}`}>
          <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
        </div>
        <motion.input
          layout
          className="w-full pl-10 md:pl-12 pr-4 h-11 md:h-14 bg-transparent outline-none text-slate-900 font-bold placeholder:text-slate-300 text-sm md:text-base rounded-xl md:rounded-2xl"
          {...props}
        />
      </motion.div>
    </div>
  );
};

// IMPROVED SUCCESS MODAL
const SuccessModal: React.FC<{ onClose: () => void; name: string }> = ({ onClose, name }) => {
  const refId = `REF-${Math.floor(1000 + Math.random() * 9000)}`;
  const firstName = name.split(' ')[0] || "Customer";

  const modalContainerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        type: "spring",
        duration: 0.6,
        bounce: 0.3
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md"
    >
      <motion.div
        variants={modalContainerVariants}
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-brand-blue to-blue-600"></div>
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors z-20"
        >
            <X className="w-5 h-5" />
        </button>

        <div className="relative pt-8 px-8 pb-8">
            <div className="mx-auto w-24 h-24 bg-white rounded-full p-2 shadow-xl mb-6 relative z-10 flex items-center justify-center">
                <div className="w-full h-full bg-green-50 rounded-full flex items-center justify-center border-4 border-green-100">
                    <Check className="w-10 h-10 text-green-600 stroke-[3]" />
                </div>
            </div>

            <div className="text-center mb-8">
                <h3 className="text-3xl font-extrabold text-slate-900 mb-2">Quote Requested!</h3>
                <p className="text-slate-500 font-medium text-lg">Thanks, {firstName}. We'll send your custom price shortly.</p>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 mb-6 relative overflow-hidden">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-200 border-dashed">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reference ID</span>
                    <span className="text-sm font-mono font-bold text-slate-700 bg-white px-2 py-1 rounded border border-slate-200">{refId}</span>
                </div>
                
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <Gift className="w-5 h-5 text-brand-blue" strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">Discount Applied</p>
                            <p className="text-xs text-slate-500 leading-snug">Your offer has been attached to your profile.</p>
                        </div>
                    </div>
                    
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-5 h-5 text-amber-600" strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">Confirmation Call</p>
                            <p className="text-xs text-slate-500 leading-snug">Look for a call from <strong>(843) 297-9935</strong>.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <button 
                    onClick={onClose} 
                    className="w-full p-4 rounded-xl border-2 border-slate-100 font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all text-sm"
                >
                    Close
                </button>
                <a 
                    href="tel:8432979935" 
                    className="flex items-center justify-center gap-2 w-full p-4 rounded-xl bg-brand-blue text-white font-bold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm group"
                >
                    <Phone className="w-4 h-4 group-hover:animate-pulse" /> Call Now
                </a>
            </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const LeadForm: React.FC = () => {
  const [step, setStep] = useState(STEPS.CONTACT);
  const [direction, setDirection] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Location State
  const [city, setCity] = useState<string | null>(null);
  const [isCheckingZip, setIsCheckingZip] = useState(false);
  const [bookingsNearby, setBookingsNearby] = useState(0);

  // Form State
  const [formData, setFormData] = useState<LeadFormData>({
    name: '', email: '', phone: '', zipCode: '',
    bedrooms: 1, bathrooms: 1, sqFt: 1000, people: 1,
    pets: { dogs: false, cats: false, none: true },
    cleaningType: 'one-time',
    serviceDetail: 'design-time',
    estimatedPrice: 0,
  });
  
  // City Lookup Logic
  useEffect(() => {
    if (formData.zipCode.length === 5) {
      const fetchCity = async () => {
        setIsCheckingZip(true);
        try {
          const response = await fetch(`https://api.zippopotam.us/us/${formData.zipCode}`);
          if (response.ok) {
            const data = await response.json();
            const place = data.places[0];
            setCity(place['place name']);
            setBookingsNearby(Math.floor(Math.random() * 12) + 8);
          } else {
            setCity(null);
          }
        } catch (e) {
          setCity(null);
        } finally {
          setIsCheckingZip(false);
        }
      };
      fetchCity();
    } else {
      setCity(null);
    }
  }, [formData.zipCode]);

  // Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.replace(/\D/g, '');
    let formatted = input;
    if (input.length > 6) formatted = `(${input.slice(0, 3)}) ${input.slice(3, 6)}-${input.slice(6, 10)}`;
    else if (input.length > 3) formatted = `(${input.slice(0, 3)}) ${input.slice(3)}`;
    setFormData({ ...formData, phone: formatted });
    if (error) setError(null);
  };

  const togglePet = (type: 'dogs' | 'cats' | 'none') => {
    if (type === 'none') {
      setFormData({ ...formData, pets: { dogs: false, cats: false, none: true } });
    } else {
      setFormData(prev => ({
        ...prev,
        pets: { ...prev.pets, [type]: !prev.pets[type], none: false }
      }));
    }
  };

  const nextStep = () => {
    if (step === STEPS.CONTACT) {
      if (!formData.name || !formData.email || !formData.phone || !formData.zipCode) {
        setError('Please fill in all contact details to continue.');
        return;
      }
      if (formData.phone.length < 10) {
        setError('Please enter a valid phone number.');
        return;
      }
    }
    setError(null);
    setDirection(1);
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setDirection(-1);
    setStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    const WEBHOOK_URL = 'https://webhook.infra-remakingautomacoes.cloud/webhook/sc';

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, cityDetected: city }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      if (typeof window !== 'undefined' && (window as any).fbq) {
          // Track Lead (No value sent as it is an inquiry)
          (window as any).fbq('track', 'Lead', {
            content_name: 'Quote Inquiry',
            currency: 'USD',
          });
          
          // Track Subscribe
          (window as any).fbq('track', 'Subscribe', {
            content_name: 'Quote Inquiry',
            currency: 'USD',
          });
      }
      setShowSuccessModal(true);
    } catch (err) {
      console.error("Webhook submission error:", err);
      setError("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animation Variants
  const variants = {
    enter: (direction: number) => ({ x: direction > 0 ? 20 : -20, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction < 0 ? 20 : -20, opacity: 0 }),
  };

  return (
    <>
      <AnimatePresence>{showSuccessModal && <SuccessModal onClose={() => setShowSuccessModal(false)} name={formData.name} />}</AnimatePresence>

      <div className="relative group perspective-1000 w-full max-w-lg lg:max-w-lg 2xl:max-w-xl mx-auto">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 to-blue-600 rounded-[2.5rem] blur-xl opacity-30 lg:opacity-40 group-hover:opacity-50 transition duration-1000"></div>
        
        {/* Main Card Container - Adjusted height for mobile */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl md:rounded-[2.5rem] border border-white/80 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden relative min-h-[420px] md:min-h-[580px] flex flex-col transition-all duration-300">
          
          {/* Header Progress - Compact on mobile */}
          <div className="px-4 md:px-6 pt-5 md:pt-8 pb-3 md:pb-4 relative z-10">
            <div className="flex items-center justify-between mb-4 md:mb-6">
               <div className="flex items-center gap-2">
                 {step > 1 && (
                    <button 
                      onClick={prevStep} 
                      className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                 )}
               </div>
               
               <div className="flex gap-2">
                 {[1, 2, 3].map(i => (
                   <motion.div 
                    key={i} 
                    layout
                    className={`h-1 md:h-1.5 rounded-full transition-colors duration-500 ${i <= step ? 'bg-brand-blue shadow-[0_0_10px_rgba(14,165,233,0.5)]' : 'bg-slate-100'}`}
                    animate={{ width: i === step ? 24 : 6 }} 
                   />
                 ))}
               </div>
               
               <div className="w-8 md:w-9" /> 
            </div>
            
            <div className="text-center space-y-1 md:space-y-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight">
                    {step === 1 && "Get Your Free Quote"}
                    {step === 2 && "Home Details"}
                    {step === 3 && "Select Service"}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-medium">
                    {step === 1 && "Takes less than 30 seconds."}
                    {step === 2 && "We'll tailor the team size."}
                    {step === 3 && "Choose the best plan."}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Scrollable Content Area - Adjusted padding */}
          <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-24 md:pb-32 scrollbar-hide">
             <AnimatePresence custom={direction} mode="wait">
               
               {/* STEP 1: CONTACT */}
               {step === 1 && (
                 <motion.div
                   key="step1"
                   custom={direction}
                   variants={variants}
                   initial="enter"
                   animate="center"
                   exit="exit"
                   transition={{ type: "spring", stiffness: 300, damping: 30 }}
                   className="space-y-3 md:space-y-5 pt-1 md:pt-2"
                 >
                    <FocusInput 
                      icon={User} 
                      label="Full Name" 
                      name="name" 
                      placeholder="e.g., John Doe" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      error={!!error && !formData.name}
                    />

                    <FocusInput 
                      icon={Mail} 
                      label="Email Address" 
                      name="email" 
                      type="email"
                      placeholder="john@example.com" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      error={!!error && !formData.email}
                    />

                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <FocusInput 
                        icon={Phone} 
                        label="Phone Number" 
                        name="phone" 
                        type="tel"
                        placeholder="(555) 123-4567" 
                        value={formData.phone} 
                        onChange={handlePhoneChange} 
                        error={!!error && !formData.phone}
                      />
                      <div className="relative">
                        <FocusInput 
                          icon={MapPin} 
                          label="Zip Code" 
                          name="zipCode" 
                          placeholder="29401" 
                          maxLength={5}
                          value={formData.zipCode} 
                          onChange={handleInputChange} 
                          error={!!error && !formData.zipCode}
                          isSuccess={!!city}
                        />
                        {isCheckingZip && (
                          <div className="absolute right-3 top-[32px] md:top-[38px]">
                            <Loader2 className="w-4 h-4 animate-spin text-brand-blue" />
                          </div>
                        )}
                      </div>
                    </div>

                    <AnimatePresence>
                      {city && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, scale: 0.95 }}
                          animate={{ opacity: 1, height: 'auto', scale: 1 }}
                          exit={{ opacity: 0, height: 0 }}
                          className="bg-green-50 border border-green-100 rounded-xl p-2 md:p-3 flex items-start gap-3 shadow-sm"
                        >
                          <div className="bg-white p-1 md:p-1.5 rounded-full mt-0.5 shadow-sm">
                            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-green-600 fill-green-100" />
                          </div>
                          <div>
                            <p className="text-xs md:text-sm font-bold text-slate-800">
                              Available in <span className="text-green-600">{city}</span>!
                            </p>
                            <p className="text-[10px] md:text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                              High demand: <span className="font-bold text-slate-700">{bookingsNearby} neighbors</span> booked this week.
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="p-2 md:p-3 bg-red-50 text-red-600 text-[10px] md:text-xs font-bold rounded-xl text-center border border-red-100 flex items-center justify-center gap-2"
                      >
                        <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" /> {error}
                      </motion.div>
                    )}
                    
                    <div className="flex justify-center gap-6 pt-2 md:pt-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
                       <div className="flex items-center gap-1.5">
                         <Lock className="w-3 h-3 md:w-3.5 md:h-3.5 text-green-500" />
                         <span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-wider">SSL Encrypted</span>
                       </div>
                       <div className="flex items-center gap-1.5">
                         <Receipt className="w-3 h-3 md:w-3.5 md:h-3.5 text-brand-blue" />
                         <span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-wider">No Spam Promise</span>
                       </div>
                    </div>
                 </motion.div>
               )}

               {/* STEP 2: HOME DETAILS */}
               {step === 2 && (
                 <motion.div
                   key="step2"
                   custom={direction}
                   variants={variants}
                   initial="enter"
                   animate="center"
                   exit="exit"
                   transition={{ type: "spring", stiffness: 300, damping: 30 }}
                   className="space-y-4 md:space-y-6 pt-1 md:pt-2"
                 >
                    {/* Bedrooms */}
                    <div className="space-y-1 md:space-y-2">
                       <label className="flex items-center gap-2 text-[10px] md:text-[11px] font-extrabold text-slate-500 uppercase tracking-wider"><Home className="w-3 h-3 md:w-4 md:h-4 text-brand-blue" /> Bedrooms</label>
                       <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map(num => (
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              key={num}
                              onClick={() => setFormData({...formData, bedrooms: num})}
                              className={`flex-1 h-10 md:h-14 rounded-xl md:rounded-2xl text-sm md:text-base font-bold border transition-all duration-200 ${formData.bedrooms === num ? 'bg-brand-blue text-white border-brand-blue shadow-lg shadow-blue-500/30 ring-2 ring-blue-200' : 'bg-slate-50 text-slate-500 border-slate-100 hover:border-slate-300 hover:bg-white'}`}
                            >
                              {num}{num === 5 ? '+' : ''}
                            </motion.button>
                          ))}
                       </div>
                    </div>

                    {/* Bathrooms */}
                    <div className="space-y-1 md:space-y-2">
                       <label className="flex items-center gap-2 text-[10px] md:text-[11px] font-extrabold text-slate-500 uppercase tracking-wider"><Sparkles className="w-3 h-3 md:w-4 md:h-4 text-brand-blue" /> Bathrooms</label>
                       <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map(num => (
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              key={num}
                              onClick={() => setFormData({...formData, bathrooms: num})}
                              className={`flex-1 h-10 md:h-14 rounded-xl md:rounded-2xl text-sm md:text-base font-bold border transition-all duration-200 ${formData.bathrooms === num ? 'bg-brand-blue text-white border-brand-blue shadow-lg shadow-blue-500/30 ring-2 ring-blue-200' : 'bg-slate-50 text-slate-500 border-slate-100 hover:border-slate-300 hover:bg-white'}`}
                            >
                              {num}{num === 5 ? '+' : ''}
                            </motion.button>
                          ))}
                       </div>
                    </div>

                    {/* Sq Ft */}
                    <div className="space-y-2 md:space-y-3 p-3 md:p-5 bg-slate-50/50 rounded-xl md:rounded-2xl border border-slate-100">
                       <div className="flex justify-between items-center">
                         <label className="text-[10px] md:text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">Approx. Size</label>
                         <span className="text-xs md:text-sm font-bold text-brand-blue bg-blue-50 px-2 py-0.5 md:px-3 md:py-1 rounded-lg border border-blue-100">{formData.sqFt.toLocaleString()} sq ft</span>
                       </div>
                       <input 
                          type="range" min="500" max="5000" step="100" 
                          value={formData.sqFt} 
                          onChange={(e) => setFormData({...formData, sqFt: Number(e.target.value)})}
                          className="w-full h-1.5 md:h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                       />
                       <div className="flex justify-between text-[9px] md:text-[10px] text-slate-400 font-bold uppercase">
                          <span>Small Apt</span>
                          <span>Large Home</span>
                       </div>
                    </div>

                    {/* Pets */}
                    <div className="space-y-1 md:space-y-2">
                       <label className="text-[10px] md:text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">Pets in Home</label>
                       <div className="flex gap-2 md:gap-3">
                          <motion.button whileTap={{ scale: 0.95 }} onClick={() => togglePet('dogs')} className={`flex-1 py-3 md:py-4 px-2 md:px-3 rounded-xl md:rounded-2xl border flex items-center justify-center gap-1.5 md:gap-2 transition-all ${formData.pets.dogs ? 'bg-blue-50 border-brand-blue text-brand-blue shadow-sm' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'}`}>
                             <Dog className="w-4 h-4 md:w-5 md:h-5" /> <span className="text-[10px] md:text-xs font-bold">Dogs</span>
                          </motion.button>
                          <motion.button whileTap={{ scale: 0.95 }} onClick={() => togglePet('cats')} className={`flex-1 py-3 md:py-4 px-2 md:px-3 rounded-xl md:rounded-2xl border flex items-center justify-center gap-1.5 md:gap-2 transition-all ${formData.pets.cats ? 'bg-blue-50 border-brand-blue text-brand-blue shadow-sm' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'}`}>
                             <Cat className="w-4 h-4 md:w-5 md:h-5" /> <span className="text-[10px] md:text-xs font-bold">Cats</span>
                          </motion.button>
                          <motion.button whileTap={{ scale: 0.95 }} onClick={() => togglePet('none')} className={`flex-1 py-3 md:py-4 px-2 md:px-3 rounded-xl md:rounded-2xl border flex items-center justify-center gap-1.5 md:gap-2 transition-all ${formData.pets.none ? 'bg-slate-800 border-slate-800 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'}`}>
                             <span className="text-[10px] md:text-xs font-bold">None</span>
                          </motion.button>
                       </div>
                    </div>
                 </motion.div>
               )}

               {/* STEP 3: SERVICE (SIMPLIFIED - NO PRICE) */}
               {step === 3 && (
                 <motion.div
                   key="step3"
                   custom={direction}
                   variants={variants}
                   initial="enter"
                   animate="center"
                   exit="exit"
                   transition={{ type: "spring", stiffness: 300, damping: 30 }}
                   className="space-y-3 md:space-y-4 pt-1 md:pt-2"
                 >
                   {/* Custom Tab Switcher */}
                   <div className="flex p-1 bg-slate-100/80 rounded-xl md:rounded-2xl mb-2 md:mb-4 overflow-hidden">
                      <button 
                        onClick={() => { setFormData({...formData, cleaningType: 'one-time', serviceDetail: ONE_TIME_SERVICES[0].id}) }}
                        className={`flex-1 py-2 md:py-3 px-2 text-[10px] md:text-xs font-bold rounded-lg md:rounded-xl transition-all duration-300 ${formData.cleaningType === 'one-time' ? 'bg-white text-brand-blue shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        One-Time
                      </button>
                      <button 
                        onClick={() => { setFormData({...formData, cleaningType: 'recurring', serviceDetail: RECURRING_SERVICES[0].id}) }}
                        className={`flex-1 py-2 md:py-3 px-2 text-[10px] md:text-xs font-bold rounded-lg md:rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${formData.cleaningType === 'recurring' ? 'bg-white text-brand-blue shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        Recurring
                      </button>
                   </div>

                   {/* Options List - Compact padding on mobile */}
                   <div className="space-y-2 md:space-y-3">
                        {(formData.cleaningType === 'one-time' ? ONE_TIME_SERVICES : RECURRING_SERVICES).map((option) => (
                        <motion.div 
                            key={option.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setFormData({...formData, serviceDetail: option.id})}
                            className={`relative p-3 md:p-4 rounded-xl md:rounded-2xl border-2 cursor-pointer transition-all duration-300 grid grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-4 overflow-hidden ${
                            formData.serviceDetail === option.id 
                            ? 'border-brand-blue bg-white shadow-xl shadow-blue-500/10' 
                            : 'border-slate-100 bg-white hover:border-blue-200'
                            }`}
                        >
                            {/* Selection Effect */}
                            <div className={`absolute inset-0 bg-blue-50/50 transition-opacity duration-300 pointer-events-none ${formData.serviceDetail === option.id ? 'opacity-100' : 'opacity-0'}`} />

                            {/* Tags */}
                            {option.tag && (
                            <div className={`absolute top-0 right-0 px-2 md:px-3 py-0.5 md:py-1 rounded-bl-xl md:rounded-bl-2xl text-[9px] md:text-[10px] font-bold uppercase tracking-wider z-10 shadow-sm ${
                                option.tag.includes('Best') || option.tag.includes('Popular') || option.tag.includes('Max')
                                ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white' 
                                : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                            }`}>
                                {option.tag}
                            </div>
                            )}
                            
                            <div className={`relative z-10 w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center transition-all duration-300 ${
                            formData.serviceDetail === option.id 
                            ? 'bg-brand-blue text-white shadow-md shadow-blue-500/30 rotate-3 scale-110' 
                            : 'bg-slate-50 text-slate-400'
                            }`}>
                                {option.id === 'design-time' ? <Clock className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} /> :
                                option.id === 'deep-clean' ? <Gem className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} /> :
                                option.id === 'move-in-out' ? <Box className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} /> :
                                <CalendarDays className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                                }
                            </div>

                            <div className={`relative z-10 min-w-0 ${option.tag ? 'pr-2' : ''}`}>
                                <h4 className={`text-sm md:text-base font-bold transition-colors ${formData.serviceDetail === option.id ? 'text-brand-blue' : 'text-slate-900'}`}>
                                    {option.label}
                                </h4>
                                <p className="text-[10px] md:text-xs text-slate-500 font-medium mt-0.5 truncate">
                                    {option.desc}
                                </p>
                            </div>

                            <div className={`relative z-10 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            formData.serviceDetail === option.id 
                            ? 'border-brand-blue bg-brand-blue scale-110' 
                            : 'border-slate-200 bg-transparent'
                            }`}>
                                {formData.serviceDetail === option.id && <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-white stroke-[3]" />}
                            </div>
                        </motion.div>
                        ))}
                    </div>

                    {/* Friendly Note */}
                    <div className="mt-2 md:mt-4 p-3 md:p-4 bg-blue-50 rounded-xl md:rounded-2xl flex items-start gap-2 md:gap-3">
                         <Info className="w-4 h-4 md:w-5 md:h-5 text-brand-blue flex-shrink-0 mt-0.5" />
                         <p className="text-[10px] md:text-xs text-slate-600 leading-relaxed">
                            <strong>Note:</strong> Pricing depends on home condition. We'll provide a custom quote immediately.
                         </p>
                    </div>

                 </motion.div>
               )}

             </AnimatePresence>
          </div>

          {/* Sticky Action Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-white/95 backdrop-blur-xl border-t border-slate-100 z-20 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
             {step < 3 ? (
                <button 
                  onClick={nextStep}
                  className="w-full h-12 md:h-14 bg-gradient-to-r from-brand-blue to-blue-600 text-white font-bold rounded-xl md:rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:brightness-105 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span className="text-base md:text-lg">Next Step</span> <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                </button>
             ) : (
               <div className="flex gap-4 items-center">
                  <button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 h-12 md:h-14 bg-gradient-to-r from-brand-blue to-blue-600 text-white font-bold rounded-xl md:rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:brightness-105 active:scale-[0.98] transition-all duration-300 flex flex-col items-center justify-center relative overflow-hidden group"
                  >
                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out skew-x-12" />
                    
                    <span className="relative z-10 flex items-center gap-2 text-base md:text-lg">
                       {isSubmitting ? <Loader2 className="animate-spin w-4 h-4 md:w-5 md:h-5" /> : "Claim Offer & Get Quote"}
                    </span>
                    {!isSubmitting && <span className="relative z-10 text-[9px] md:text-[10px] opacity-80 font-medium tracking-wide">Lock in your rate today</span>}
                  </button>
               </div>
             )}
          </div>

        </div>
      </div>
    </>
  );
};