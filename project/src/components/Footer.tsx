import { motion } from 'framer-motion';
import { Instagram, Facebook, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0C0C0F] pt-16 md:pt-24 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative border-t border-[#CC1010]">
      
      {/* Subtle Technical Background Grid - Responsive Opacity */}
      <div 
        className="absolute inset-0 opacity-[0.02] md:opacity-[0.04] pointer-events-none"
        style={{
            backgroundImage: 'linear-gradient(#1E1E23 1px, transparent 1px), linear-gradient(90deg, #1E1E23 1px, transparent 1px)',
            backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* * ── 1. THE CLIMAX CTA ────────────────────────────────────────────── */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between mb-16 md:mb-24 gap-10">
          <div>
             <h2 className="text-[clamp(3rem,8vw,7rem)] font-black leading-[0.85] tracking-tighter uppercase whitespace-nowrap mb-6 md:mb-0">
                <span className="block text-[#F0EDE8] pb-1 md:pb-2">MAKE THEM</span>
                <span className="block text-[#CC1010]">LOOK TWICE.</span>
             </h2>
          </div>
          
          <div className="flex flex-col items-start xl:items-end gap-6 shrink-0 pb-2">
             <p className="text-[#C0BEC4] text-sm md:text-base max-w-sm font-light leading-relaxed xl:text-right border-l-2 xl:border-l-0 xl:border-r-2 border-[#CC1010] pl-4 xl:pl-0 xl:pr-4">
                Perfection isn't an accident. It’s a standard. Let’s get your car where it belongs.
             </p>
             <motion.a
               href="#contact"
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               className="group w-full sm:w-auto flex items-center justify-center gap-4 px-8 py-5 md:px-10 md:py-6 bg-[#CC1010] text-[#F0EDE8] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#E8322A] transition-colors duration-300 shadow-[0_0_40px_rgba(204,16,16,0.2)]"
             >
               <span>Book Appointment</span>
               <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
             </motion.a>
          </div>
        </div>

        {/* Separator Line */}
        <div className="w-full h-px bg-[#1E1E23] mb-12 md:mb-16" />

        {/* * ── 2. STREAMLINED GRID ──────────────────────────────────────────── 
          * Simplified from 4 columns to 3 crisp columns for maximum elegance.
          */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16 md:mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-4">
            <img 
              src="/images/logo.webp" 
              alt="Moreno's Detailing Logo" 
              className="h-10 md:h-12 w-auto object-contain mb-6 grayscale hover:grayscale-0 transition-all duration-500"
            />
            <p className="text-[#C0BEC4] text-xs md:text-sm leading-relaxed mb-8 font-light max-w-xs">
              Defining the standard of automotive preservation in Riverside. Certified precision, absolute perfection.
            </p>
            {/* Socials */}
            <div className="flex space-x-3">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-[#141417] border border-[#1E1E23] p-3 rounded-none hover:border-[#CC1010] hover:bg-[#CC1010] text-[#5A5A62] hover:text-[#F0EDE8] transition-all duration-300 group"
                  aria-label="Social Link"
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Clean Navigation Column */}
          <div className="md:col-span-3 lg:col-span-4 lg:pl-12">
            <h4 className="text-[#5A5A62] font-bold text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-8">Navigation</h4>
            <ul className="space-y-4 md:space-y-6">
              {['About', 'Services', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-[#F0EDE8] text-sm md:text-base font-bold uppercase tracking-widest hover:text-[#CC1010] transition-colors flex items-center gap-3 group">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-[#CC1010] transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 lg:col-span-4">
            <h4 className="text-[#5A5A62] font-bold text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-8">Direct Line</h4>
            <div className="space-y-6">
              <a href="tel:9516755587" className="flex items-center space-x-4 text-[#C0BEC4] hover:text-[#F0EDE8] transition-colors group">
                <div className="p-2.5 bg-[#141417] border border-[#1E1E23] group-hover:border-[#CC1010]/50 transition-colors">
                  <Phone className="w-4 h-4 text-[#CC1010]" />
                </div>
                <span className="text-sm md:text-base font-bold tracking-wide">951-675-5587</span>
              </a>
              <a href="mailto:morenoerik800@gmail.com" className="flex items-center space-x-4 text-[#C0BEC4] hover:text-[#F0EDE8] transition-colors group">
                <div className="p-2.5 bg-[#141417] border border-[#1E1E23] group-hover:border-[#CC1010]/50 transition-colors">
                  <Mail className="w-4 h-4 text-[#CC1010]" />
                </div>
                <span className="text-sm font-light tracking-wide break-all">morenoerik800@gmail.com</span>
              </a>
              <div className="flex items-start space-x-4 text-[#C0BEC4] group pt-2">
                <div className="p-2.5 bg-[#141417] border border-[#1E1E23]">
                  <MapPin className="w-4 h-4 text-[#CC1010]" />
                </div>
                <span className="text-sm font-light leading-relaxed pt-1">
                  3265 Van Buren Blvd, Unit H<br />
                  Riverside, CA 92503
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* * ── 3. BOTTOM SECTION: Legal & Credits ───────────────────────────── */}
        <div className="border-t border-[#1E1E23] pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-[#5A5A62] text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
            &copy; {currentYear} Moreno's Detailing. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
             <a href="#" className="text-[#5A5A62] text-[9px] md:text-[10px] uppercase tracking-widest font-bold hover:text-[#C0BEC4] transition-colors">Privacy Policy</a>
             <a href="#" className="text-[#5A5A62] text-[9px] md:text-[10px] uppercase tracking-widest font-bold hover:text-[#C0BEC4] transition-colors">Terms</a>
          </div>
          
          <p className="text-[#5A5A62] text-[9px] md:text-[10px] uppercase tracking-widest font-bold flex items-center gap-2">
             Built for <span className="text-[#CC1010]">Riverside, CA</span>
          </p>
        </div>

      </div>
    </footer>
  );
}