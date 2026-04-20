import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

// Using the actual client reviews provided for Moreno's Detailing
const testimonials = [
  {
    id: 1,
    name: 'Luis',
    role: 'Verified Customer',
    service: 'Paint Correction & Restoration',
    text: 'Quality work goes above and beyond expectations to bring cars back to life. My car came out like new & at a great price.',
    rating: 5,
  },
  {
    id: 2,
    name: 'O.E.M Garage',
    role: 'Industry Partner',
    service: 'Custom Detailing',
    text: 'THE BEST HANDS DOWN. SATISFACTION x100.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Julie',
    role: 'Verified Customer',
    service: 'Premium Detailing',
    text: 'Excellent service. Both customer and repair fair prices and great work! I would highly recommend the business.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="bg-[#0C0C0F] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1E1E23] overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* * ── LEFT COLUMN: The "Trust Authority" ─────────────────────────── */}
          <div className="lg:col-span-4 lg:border-r border-[#1E1E23] lg:pr-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              
              {/* Brutalist Headline */}
              <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-black leading-[0.9] tracking-tighter uppercase mb-8">
                <span className="block text-[#F0EDE8] pb-1">The Results</span>
                <span className="block text-[#CC1010]">Speak Loudest.</span>
              </h2>

              {/* Spec-Plate Star Rating */}
              <div className="inline-flex items-center gap-4 mb-8 px-4 py-2 border border-[#1E1E23] bg-[#141417]/50 backdrop-blur-sm">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#CC1010] fill-[#CC1010]" />
                  ))}
                </div>
                <div className="h-4 w-[1px] bg-[#1E1E23]" />
                <p className="text-[#F0EDE8] text-[10px] md:text-xs tracking-widest font-bold uppercase">
                  5.0 <span className="text-[#5A5A62] ml-1 font-normal tracking-wide">Average</span>
                </p>
              </div>

              {/* Commitment Card */}
              <div className="p-5 md:p-6 bg-[#141417] border border-[#1E1E23]">
                 <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="w-5 h-5 text-[#CC1010] shrink-0" />
                    <span className="text-[#F0EDE8] font-bold text-[11px] md:text-xs uppercase tracking-widest">Our Commitment</span>
                 </div>
                 <p className="text-[#C0BEC4] text-xs font-light leading-relaxed">
                    Every service ends with a final walk-around. If something doesn’t meet expectations, it gets addressed on the spot.
                 </p>
              </div>
            </motion.div>
          </div>

          {/* * ── RIGHT COLUMN: The Editorial Slider ─────────────────────────── */}
          <div className="lg:col-span-8 relative mt-4 lg:mt-0">
            
            {/* Background Decor */}
            <Quote className="absolute -top-4 -left-2 md:-top-8 md:-left-6 w-24 h-24 md:w-32 md:h-32 text-[#1E1E23]/40 rotate-180 pointer-events-none -z-10" />

            <div className="relative z-10 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full"
                >
                  {/* The Quote - Fixed min-height stops button jumping */}
                  <div className="min-h-[150px] md:min-h-[200px] flex items-center mb-8 md:mb-10">
                    <h3 className="text-xl md:text-2xl lg:text-3xl leading-relaxed font-light italic text-[#C0BEC4]">
                      "{testimonials[currentIndex].text}"
                    </h3>
                  </div>

                  {/* The Author Details */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:gap-8 border-t border-[#1E1E23] pt-6 md:pt-8">
                    <div>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="text-[#F0EDE8] font-bold text-base md:text-lg tracking-wide uppercase">
                          {testimonials[currentIndex].name}
                        </span>
                        <span className="text-[#CC1010] text-[9px] font-bold uppercase tracking-widest px-2 py-1 bg-[#CC1010]/10 border border-[#CC1010]/20">
                           Verified
                        </span>
                      </div>
                      <p className="text-[#5A5A62] text-[10px] md:text-xs uppercase tracking-widest font-bold mb-2">
                        {testimonials[currentIndex].role}
                      </p>
                      <p className="text-[#C0BEC4] text-[9px] md:text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-none bg-[#CC1010]" />
                         {testimonials[currentIndex].service}
                      </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 md:gap-4 pb-1">
                      <button 
                        onClick={prev}
                        className="p-3 md:p-4 border border-[#1E1E23] bg-[#141417] hover:bg-[#CC1010] hover:border-[#CC1010] hover:text-[#F0EDE8] active:scale-95 transition-all duration-300 text-[#5A5A62]"
                        aria-label="Previous Review"
                      >
                        <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                      </button>
                      <button 
                        onClick={next}
                        className="p-3 md:p-4 border border-[#1E1E23] bg-[#141417] hover:bg-[#CC1010] hover:border-[#CC1010] hover:text-[#F0EDE8] active:scale-95 transition-all duration-300 text-[#5A5A62]"
                        aria-label="Next Review"
                      >
                        <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Bar */}
            <div className="absolute -bottom-8 md:-bottom-12 left-0 w-full h-[2px] bg-[#1E1E23]">
               <motion.div 
                 className="h-full bg-[#CC1010]"
                 initial={{ width: "0%" }}
                 animate={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
                 transition={{ duration: 0.3 }}
               />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}