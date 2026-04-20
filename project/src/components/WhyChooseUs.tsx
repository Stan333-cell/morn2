import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';

const FEATURES = [
  {
    id: 1,
    title: 'Detailing Without Shortcuts',
    description: 'I don’t rush through vehicles or rely on one-size-fits-all methods. Every paint correction is approached carefully, using the right techniques and products for your vehicle’s finish to achieve the best possible result.'
  },
  {
    id: 2,
    title: 'Products That Actually Last',
    description: 'Your vehicle is treated only with high-quality, paint-safe products. No cheap fillers or temporary shine, just proven solutions designed to protect your finish and keep your car looking better for longer.'
  },
  {
    id: 3,
    title: 'Your Approval Comes First',
    description: 'Before I wrap up, we walk through the results with you. If something doesn’t meet your expectations, it gets corrected on the spot. Your satisfaction isn’t a promise, it’s part of our process.'
  }
];

const STATS = [
  { number: '07+', label: 'Years Experience' },
  { number: '1k+', label: 'Vehicles Protected' },
];

export default function WhyChooseUs() {
  const [activeFeature, setActiveFeature] = useState(1);

  const toggleFeature = (id) => {
    setActiveFeature(activeFeature === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#0C0C0F] text-[#F0EDE8] overflow-hidden border-b border-[#1E1E23]/50 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* * ── HEADER ───────────────────────────────────────────────────────── */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 max-w-4xl"
        >
          <h2 className="text-[#CC1010] text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase mb-4 md:mb-6 block">
            Why Moreno?
          </h2>
          <h3 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-[0.9] tracking-tighter uppercase">
            <span className="block text-[#F0EDE8] pb-1 md:pb-2">
              Treated Like
            </span>
            <span 
              className="block animate-shimmer bg-[length:200%_auto] bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(120deg, #9E9E9E 0%, #E5E5E5 25%, #FFFFFF 50%, #E5E5E5 75%, #9E9E9E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              It's My Own.
            </span>
          </h3>
        </motion.div>

        {/* * ── THE GRID ─────────────────────────────────────────────────────── 
          * By removing items-start, the grid returns to "stretch" behavior.
          * Both the left and right invisible columns will be equal in height.
          */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
          
          {/* * ── LEFT: INVISIBLE WRAPPER ───────────────────────────────────────
            * This div stretches to match the right column. 
            */}
          <div className="relative w-full h-full">
            {/* The actual video is locked at a fixed height and sticks inside the wrapper */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="sticky top-24 lg:top-32 h-[400px] md:h-[500px] lg:h-[650px] w-full rounded-sm overflow-hidden border border-[#1E1E23] z-10"
            >
              <video
                className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
                autoPlay 
                loop 
                muted 
                playsInline
                poster="/images/why-us-poster.webp"
              >
                <source src="/videos/why.mp4" type="video/mp4" />
              </video>
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 pointer-events-none" />
            </motion.div>
          </div>

          {/* * ── RIGHT: FLEX COLUMN ────────────────────────────────────────────
            * h-full ensures this column knows it has the entire vertical space to use.
            */}
          <div className="flex flex-col h-full relative z-20">
            
            <div className="space-y-0 border-t border-[#1E1E23]">
              {FEATURES.map((feature, index) => (
                <motion.div 
                  key={feature.id} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                >
                  <div 
                    className={`border-b border-[#1E1E23] group cursor-pointer transition-colors duration-500 ${activeFeature === feature.id ? 'border-[#CC1010]/30 bg-[#141417]/30' : 'hover:bg-[#141417]/30'}`}
                    onClick={() => toggleFeature(feature.id)}
                  >
                    <div className="py-6 md:py-10 px-2 md:px-4 flex justify-between items-center transition-all duration-300 ease-out">
                      <div className="flex items-center gap-4 md:gap-6">
                        <span className={`text-[10px] md:text-xs font-mono font-bold transition-colors duration-300 ${activeFeature === feature.id ? 'text-[#CC1010]' : 'text-[#5A5A62]'}`}>
                          0{feature.id}
                        </span>
                        <h4 className={`text-lg md:text-2xl font-bold tracking-wide uppercase transition-colors duration-300 ${
                          activeFeature === feature.id ? 'text-[#F0EDE8]' : 'text-[#C0BEC4] group-hover:text-[#F0EDE8]'
                        }`}>
                          {feature.title}
                        </h4>
                      </div>
                      
                      <div className={`text-[#CC1010] transition-transform duration-500 shrink-0 ${
                         activeFeature === feature.id ? 'rotate-45' : 'rotate-0'
                      }`}>
                         <Plus size={20} strokeWidth={2} />
                      </div>
                    </div>
                    
                    <AnimatePresence>
                      {activeFeature === feature.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-[#C0BEC4] font-light text-sm md:text-base leading-relaxed max-w-lg mb-8 md:mb-10 pl-10 md:pl-14 border-l-2 border-[#CC1010]/40 ml-4 md:ml-6">
                            {feature.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* * ── BOTTOM: CTAS & STATS ────────────────────────────────────────── 
              * mt-auto mathematically forces this element to the very bottom of the flex container, 
              * perfectly anchoring it parallel to the bottom of the video.
              */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 lg:mt-auto pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 md:gap-10"
            >
              <a 
                href="#contact" 
                className="group flex items-center justify-center w-full sm:w-auto gap-3 px-8 py-4 md:px-10 md:py-5 bg-[#CC1010] text-[#F0EDE8] hover:bg-[#E8322A] transition-colors duration-300 shadow-[0_0_30px_rgba(204,16,16,0.2)] shrink-0"
              >
                <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold">
                  Book Appointment
                </span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </a>

              <div className="flex gap-8 md:gap-12 w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-[#1E1E23] pt-6 sm:pt-0 sm:pl-8 justify-between sm:justify-start">
                {STATS.map((stat, idx) => (
                  <div key={idx}>
                     <p className="text-3xl md:text-4xl font-black tracking-tighter text-[#F0EDE8] mb-0.5">{stat.number}</p>
                     <p className="text-[9px] md:text-[10px] text-[#5A5A62] uppercase tracking-[0.25em] font-bold">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}