import { motion } from 'framer-motion';
import { useState, useRef, useEffect, useCallback } from 'react';
import { MoveHorizontal, ArrowRight } from 'lucide-react';

// Placeholder high-res images - replace with Erik's actual Before/Afters
const galleryImages = [
  {
    before: '/images/before.jpg', 
    after: '/images/after.jpg', 
    title: 'Paint Correction',
    desc: 'Stage 2 Correction / 85% Defect Removal'
  },
  {
    before: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=2000&auto=format&fit=crop', 
    after: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2000&auto=format&fit=crop', 
    title: 'Interior Restoration',
    desc: 'Deep Steam Clean & Conditioning'
  },
  {
    before: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2000&auto=format&fit=crop', 
    after: 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2000&auto=format&fit=crop', 
    title: 'Ceramic Coating',
    desc: 'Permanent High-Gloss Protection'
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Stop dragging if mouse leaves window or touch ends
  useEffect(() => {
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
        window.removeEventListener('mouseup', handleUp);
        window.removeEventListener('touchend', handleUp);
    };
  }, []);

  // Core movement logic isolated for smooth performance
  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const onMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <section id="gallery" className="bg-[#0C0C0F] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1E1E23]/50">
      <div className="max-w-[1440px] mx-auto">
        
        {/* * ── EDITORIAL HEADER ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16"
        >
          <div className="max-w-2xl">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.9] tracking-tighter uppercase whitespace-nowrap mb-3 md:mb-4">
              <span className="text-[#F0EDE8]">NIGHT & </span>
              <span className="text-[#CC1010]">DAY.</span>
            </h2>
            <p className="text-[#C0BEC4] text-sm md:text-base font-light border-l-2 border-[#CC1010] pl-4">
              A clear difference you can see, feel, and appreciate. Slide to reveal the difference.
            </p>
          </div>
        </motion.div>

        {/* * ── THE SLIDER COMPONENT ───────────────────────────────────────── */}
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image Container 
                touch-action: pan-y ensures mobile users can scroll vertically past this without getting stuck
            */}
            <div 
              ref={containerRef}
              className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[21/9] rounded-sm overflow-hidden border border-[#1E1E23] select-none cursor-ew-resize group shadow-2xl"
              style={{ touchAction: 'pan-y' }} 
              onMouseDown={() => setIsDragging(true)}
              onMouseMove={onMouseMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchMove={onTouchMove}
            >
              {/* "AFTER" Image (Background) */}
              <img
                src={galleryImages[activeIndex].after}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* "BEFORE" Image (Foreground - Clipped) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={galleryImages[activeIndex].before}
                  alt="Before"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                 {/* Extremely subtle dark overlay on "Before" side to emphasize the "After" pop */}
                 <div className="absolute inset-0 bg-black/10" />
              </div>

              {/* The Drag Handle Line */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#CC1010] z-20 shadow-[0_0_15px_rgba(204,16,16,0.5)] flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* INVISIBLE HITBOX: Easy to grab on mobile */}
                <div className="absolute w-16 h-full cursor-ew-resize -translate-x-1/2" />

                {/* The Center Button */}
                <div className="absolute w-10 h-10 md:w-12 md:h-12 bg-[#CC1010] flex items-center justify-center shadow-[0_0_25px_rgba(204,16,16,0.6)] border-2 border-[#E8322A] transition-transform duration-200 group-hover:scale-110 pointer-events-none">
                  <MoveHorizontal className="w-5 h-5 md:w-6 md:h-6 text-[#F0EDE8]" />
                </div>
              </div>

              {/* Sleek Labels - Top Corners */}
              <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-[#0C0C0F]/60 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/10 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[#C0BEC4] pointer-events-none">
                Before
              </div>
              <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#CC1010]/80 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/20 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[#F0EDE8] pointer-events-none shadow-lg">
                After
              </div>
              
              {/* * ── GLASSMORPHISM INFO CARD (Bottom Left) ────────────────────── */}
              <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-10 max-w-[260px] md:max-w-sm pointer-events-none">
                <div className="bg-[#0C0C0F]/40 backdrop-blur-md border border-white/10 p-4 md:p-6 shadow-2xl rounded-sm">
                  <h3 className="text-lg md:text-2xl font-bold text-[#F0EDE8] mb-1 drop-shadow-md">
                    {galleryImages[activeIndex].title}
                  </h3>
                  <p className="text-[#CC1010] text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold drop-shadow-md">
                    {galleryImages[activeIndex].desc}
                  </p>
                </div>
              </div>

            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-3 md:gap-4 mt-8 md:mt-12">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveIndex(index);
                    setSliderPosition(50); // Reset slider to middle when changing image
                  }}
                  className={`h-1.5 md:h-1 transition-all duration-300 rounded-none ${
                    activeIndex === index
                      ? 'bg-[#CC1010] w-10 md:w-12 shadow-[0_0_15px_rgba(204,16,16,0.6)]'
                      : 'bg-[#5A5A62] w-5 md:w-6 hover:bg-[#C0BEC4]'
                  }`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>

          </motion.div>

          {/* * ── BOTTOM CTA ───────────────────────────────────────────────── */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
             className="mt-12 md:mt-16 flex justify-center"
          >
             <a 
               href="/gallery" 
               className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#1E1E23] bg-[#141417] text-[#C0BEC4] hover:border-[#CC1010]/50 hover:text-[#F0EDE8] transition-all duration-300 rounded-sm"
             >
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em]">
                   View Full Gallery
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}