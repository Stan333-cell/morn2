import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Unlock } from 'lucide-react';
import { useState } from 'react';

export default function StudioLocation() {
  const [mapInteractive, setMapInteractive] = useState(false);

  return (
    <section id="location" className="bg-[#0C0C0F] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1E1E23] overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        {/* * ── EDITORIAL HEADER ───────────────────────────────────────────── 
          * Tag removed. Massive, left-aligned typography injected.
          */}
        <div className="mb-10 md:mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black tracking-tighter leading-[0.9] uppercase whitespace-nowrap mb-6 md:mb-8">
              <span className="block text-[#F0EDE8] pb-1">Where The</span>
              <span className="block text-[#CC1010]">Magic Happens.</span>
            </h2>
            <p className="text-[#C0BEC4] text-base md:text-lg font-light max-w-xl border-l-2 border-[#CC1010] pl-5 md:pl-6 leading-relaxed">
              Flawless restoration requires a perfect environment. All work is performed exclusively inside our private, climate-controlled studio.
            </p>
          </motion.div>
        </div>

        {/* * ── THE MONOCHROME LIVE MAP (Full Width) ────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[450px] md:h-[650px] w-full rounded-sm overflow-hidden border border-[#1E1E23] group shadow-2xl bg-[#141417]"
        >
          
          {/* CRITICAL FIX: The Map Overlay Shield. 
              This div intercepts scroll events on mobile so the user doesn't get stuck in the map.
              We toggle the iframe's pointer-events based on the mapInteractive state.
          */}
          <iframe
            src="https://maps.google.com/maps?q=3265%20Van%20Buren%20Blvd,%20Riverside,%20CA%2092503&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ 
                border: 0, 
                filter: 'grayscale(100%) invert(92%) contrast(83%)',
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Moreno's Detailing Studio Location"
            className={`opacity-80 transition-opacity duration-700 ${mapInteractive ? 'opacity-100 pointer-events-auto' : 'pointer-events-none md:pointer-events-auto group-hover:opacity-100'}`}
          />
          
          {/* Map Overlay Gradient (Vignette) */}
          <div className={`absolute inset-0 bg-gradient-to-t from-[#0C0C0F]/90 via-transparent to-[#0C0C0F]/10 pointer-events-none transition-opacity duration-500 ${mapInteractive ? 'opacity-0' : 'opacity-100'}`} />
          <div className="absolute inset-0 ring-1 ring-inset ring-[#1E1E23] pointer-events-none" />

          {/* Mobile Map Unlock Button */}
          {!mapInteractive && (
            <button 
              onClick={() => setMapInteractive(true)}
              className="md:hidden absolute top-4 right-4 bg-[#141417]/90 backdrop-blur-md border border-[#1E1E23] text-[#F0EDE8] px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm flex items-center gap-2 shadow-xl z-20"
            >
              <Unlock className="w-3 h-3 text-[#CC1010]" />
              Unlock Map
            </button>
          )}
          
          {/* Floating Studio Info Box - Fluid width for mobile */}
          <AnimatePresence>
            {(!mapInteractive || window.innerWidth >= 768) && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-4 inset-x-4 md:inset-x-auto md:bottom-12 md:left-12 bg-[#141417]/95 backdrop-blur-md border border-[#1E1E23] p-5 md:p-8 shadow-2xl md:max-w-sm pointer-events-auto"
              >
                
                <div className="flex items-center gap-3 mb-4 md:mb-6 border-b border-[#1E1E23] pb-3 md:pb-4">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#CC1010] shrink-0" />
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold text-[#5A5A62] uppercase tracking-[0.2em] mb-0.5">Private Studio</p>
                    <p className="text-[#F0EDE8] text-sm md:text-base font-bold tracking-wide">3265 Van Buren Blvd, Unit H</p>
                    <p className="text-[#C0BEC4] text-[11px] md:text-xs mt-0.5">Riverside, CA 92503</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-4 md:mb-6 border-b border-[#1E1E23] pb-3 md:pb-4">
                  <Clock className="w-4 h-4 md:w-5 md:h-5 text-[#CC1010] shrink-0" />
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold text-[#5A5A62] uppercase tracking-[0.2em] mb-0.5">Availability</p>
                    <p className="text-[#F0EDE8] text-xs md:text-sm tracking-wide uppercase">By Appointment Only</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-[#CC1010] shrink-0" />
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold text-[#5A5A62] uppercase tracking-[0.2em] mb-0.5">Direct Line</p>
                    <a href="tel:9516755587" className="text-[#F0EDE8] text-xs md:text-sm tracking-wide hover:text-[#CC1010] transition-colors block">
                      951-675-5587
                    </a>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>

      </div>
    </section>
  );
}