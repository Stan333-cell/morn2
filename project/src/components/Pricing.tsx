import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const packages = [
  {
    id: 'mini-detail',
    name: 'Mini Detail',
    price: 'Custom',
    subtitle: 'Maintenance Wash',
    description: 'The essential reset. A thorough exterior wash and interior refresh to maintain your vehicle’s gloss.',
    features: [
      'Foam Bath & Spray Wax',
      'Deep Clean Rims & Tires',
      'Interior Vacuum & Wipe Down'
    ],
    cta: 'View Details',
    popular: false,
  },
  {
    id: 'interior-cleanse',
    name: 'Interior Cleanse',
    price: 'Custom',
    subtitle: 'Deep Restoration',
    description: 'Complete interior decontamination. Eliminates odors, stains, and protects against excessive wear.',
    features: [
      'Steam Clean & Shampooing',
      'Stain Removal & Prevention',
      'Upholstery Protection'
    ],
    cta: 'View Details',
    popular: true, // The "Best Value" highlight
  },
  {
    id: '1-step-polish',
    name: '1-Step Polish',
    price: 'Custom',
    subtitle: 'Paint Enhancement',
    description: 'Level up your paintwork. Removes light swirl marks, oxidation, and deeply conditions the clear coat.',
    features: [
      'Machine Polish & Correction',
      'Removes Swirls & Oxidation',
      'Extends Paint Life'
    ],
    cta: 'View Details',
    popular: false,
  }
];

function PricingCard({ pkg, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group h-full"
    >
      {/* CARD CONTAINER */}
      <div 
        className={`relative z-10 flex flex-col h-full bg-[#141417] border transition-all duration-500 group-hover:-translate-y-2 ${
          pkg.popular ? 'border-[#CC1010]' : 'border-[#1E1E23] group-hover:border-[#5A5A62]'
        }`}
        style={{ 
          boxShadow: pkg.popular ? '0 20px 40px -10px rgba(204, 16, 16, 0.15)' : 'none'
        }}
      >
        
        {/* POPULAR TAG */}
        {pkg.popular && (
          <div className="absolute top-0 right-0 z-20">
            <div className="bg-[#CC1010] text-[#F0EDE8] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] px-3 md:px-4 py-1.5 md:py-2 rounded-bl-sm shadow-sm">
              Most Popular
            </div>
          </div>
        )}

        {/* GLOW EFFECT ON HOVER */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: pkg.popular 
              ? 'radial-gradient(circle at top right, rgba(204, 16, 16, 0.08), transparent 60%)'
              : 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.03), transparent 60%)'
          }}
        />

        {/* Padding adjusted for tighter mobile view */}
        <div className="p-6 md:p-8 flex flex-col h-full">

          {/* 1. HEADER: NAME & SUBTITLE */}
          <div className="mb-6 mt-2 md:mt-4">
            <h3 className="text-2xl md:text-3xl font-bold mb-2 tracking-wide uppercase text-[#F0EDE8]">
              {pkg.name}
            </h3>
            <p className="text-[#CC1010] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-4 md:w-6 h-[1px] bg-[#CC1010]" />
              {pkg.subtitle}
            </p>
          </div>

          {/* 2. DESCRIPTION */}
          <p className="text-[#C0BEC4] text-xs md:text-sm leading-relaxed mb-6 md:mb-8 min-h-[50px] md:min-h-[60px] font-light pr-4">
            {pkg.description}
          </p>

          {/* 3. PRICE (Upgraded Custom Quote typography) */}
          <div className="mb-6 md:mb-8 flex items-baseline">
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-[#F0EDE8] uppercase">
              {pkg.price}
            </span>
            <span className="text-[#5A5A62] text-[9px] md:text-[10px] font-bold ml-3 uppercase tracking-[0.2em]">
              Quote Based
            </span>
          </div>

          {/* DIVIDER */}
          <div className="w-full h-px bg-[#1E1E23] mb-6 md:mb-8" />

          {/* 4. FEATURES */}
          <div className="w-full space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow">
            {pkg.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 group/item">
                <Check className="w-3.5 h-3.5 md:w-4 md:h-4 mt-0.5 md:mt-1 text-[#CC1010] shrink-0" />
                <span className="text-[#C0BEC4] text-xs md:text-sm font-light tracking-wide group-hover/item:text-[#F0EDE8] transition-colors">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* 5. BUTTON */}
          <a 
            href="/packages"
            className={`w-full mt-auto py-3.5 md:py-4 rounded-none font-bold uppercase tracking-[0.2em] text-[9px] md:text-[10px] transition-all duration-300 flex items-center justify-center gap-2 ${
              pkg.popular 
                ? 'bg-[#CC1010] text-[#F0EDE8] hover:bg-[#E8322A]' 
                : 'border border-[#1E1E23] text-[#C0BEC4] hover:text-[#F0EDE8] hover:border-[#5A5A62] hover:bg-[#141417]'
            }`}
          >
            {pkg.cta}
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
          </a>

        </div>
      </div>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#0C0C0F] py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-b border-[#1E1E23]/50">
      
      {/* Background Glow (Shifted to Moreno Red) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#CC1010]/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* * ── EDITORIAL HEADER ───────────────────────────────────────────── 
          * Left-aligned, aggressive typography matching the Hero & Services.
          */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16"
        >
          <div className="max-w-2xl">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.9] tracking-tighter uppercase whitespace-nowrap mb-3 md:mb-4">
              <span className="text-[#F0EDE8] block pb-1">SPECIAL</span>
              <span className="text-[#CC1010] block">PACKAGES.</span>
            </h2>
            <p className="text-[#C0BEC4] text-sm md:text-base font-light border-l-2 border-[#CC1010] pl-4 max-w-lg">
              Professionally structured services based on your vehicle’s condition and your ultimate goals.
            </p>
          </div>
        </motion.div>

        {/* * ── GRID ───────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <PricingCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </div>

        {/* * ── CUSTOM QUOTE CTA ───────────────────────────────────────────── */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 md:mt-16 flex justify-center"
        >
          <a 
             href="#contact" 
             className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 md:py-5 border border-[#1E1E23] bg-[#141417] text-[#C0BEC4] hover:border-[#CC1010]/50 hover:text-[#F0EDE8] transition-all duration-300 rounded-sm"
          >
             <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
                <span className="text-[#5A5A62]">Have a highly specific project?</span>
                <span className="text-[#CC1010] group-hover:text-[#F0EDE8] transition-colors">Request a Custom Quote</span>
             </span>
             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hidden sm:block text-[#CC1010]" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}