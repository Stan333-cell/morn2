import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Ceramic Coating',
    description: 'Permanent liquid glass protection offering extreme gloss, hydrophobic properties, and chemical resistance against the elements.',
    image: '/images/ceramic.jpg',
    span: 'lg:col-span-8',
    aspect: 'aspect-[4/4] sm:aspect-[4/3] lg:aspect-[2/1]',
  },
  {
    title: 'Paint Correction',
    description: 'Multi-stage machine compounding and polishing to eliminate swirls, scratches, and oxidation. True perfection.',
    image: '/images/paint.jpg',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/5]',
  },
  {
    title: 'PPF Installation',
    description: 'Self-healing, invisible shield defending your clear coat against rock chips, road debris, and physical abrasions.',
    image: '/images/ppf.jpg',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/5]',
  },
  {
    title: 'Vinyl Wrapping',
    description: 'Complete color transformations using premium cast vinyl. Protect your original paint while securing a completely custom aesthetic.',
    image: '/images/vinyl.jpg',
    span: 'lg:col-span-8',
    aspect: 'aspect-[4/4] sm:aspect-[4/3] lg:aspect-[2/1]',
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-[#0C0C0F] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1E1E23]/50">
      <div className="max-w-[1440px] mx-auto">
        
        {/* * ── HEADER ───────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16"
        >
          <div className="max-w-2xl">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.9] tracking-tighter uppercase whitespace-nowrap mb-3 md:mb-4">
              <span className="text-[#F0EDE8]">WHAT I </span>
              <span className="text-[#CC1010]">HANDLE.</span>
            </h2>
            <p className="text-[#C0BEC4] text-sm md:text-base font-light border-l-2 border-[#CC1010] pl-4">
              Premium treatments your vehicle will thank you for at Moreno's.
            </p>
          </div>
          
          {/* DESKTOP BUTTON - Hidden on mobile screens */}
          <a 
            href="/services" 
            className="hidden md:flex group items-center justify-center gap-3 px-8 py-4 border border-[#1E1E23] bg-[#141417] hover:border-[#CC1010]/50 text-[#C0BEC4] hover:text-[#F0EDE8] transition-all duration-300 shrink-0"
          >
            <span className="text-xs font-bold tracking-[0.2em] uppercase">
              View All Services
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* * ── ASYMMETRICAL BENTO GRID ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              className={`${service.span} relative group overflow-hidden bg-[#141417] border border-[#1E1E23] cursor-pointer`}
            >
              {/* Background Image */}
              <div className={`absolute inset-0 w-full h-full ${service.aspect} lg:aspect-auto`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                />
                {/* Heavy gradient overlay so white text always pops */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* * ── CONTENT OVERLAY ─────────────────────────────────────────── */}
              <div className="relative h-full w-full p-6 md:p-8 flex flex-col justify-end min-h-[300px] md:min-h-[380px] z-20">
                
                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold text-[#F0EDE8] uppercase tracking-wide transition-all duration-500 ease-out group-hover:mb-3 group-hover:text-[#FFFFFF]">
                  {service.title}
                </h3>
                
                {/* Hidden Expanding Content */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                  <div className="overflow-hidden">
                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <p className="text-[#C0BEC4] text-xs md:text-sm font-light leading-relaxed mb-4 max-w-md">
                        {service.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[#CC1010] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em]">
                        Explore Service <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Interactive hit area link */}
              <a href="/services" className="absolute inset-0 z-30" aria-label={`View ${service.title} details`}>
                 <span className="sr-only">View {service.title}</span>
              </a>

            </motion.div>
          ))}
        </div>

        {/* * ── MOBILE BUTTON ──────────────────────────────────────────────────
          * This only appears below the grid on mobile screens.
          */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex md:hidden"
        >
          <a 
            href="/services" 
            className="group flex items-center justify-center gap-3 px-6 py-4 border border-[#1E1E23] bg-[#141417] hover:border-[#CC1010]/50 text-[#C0BEC4] hover:text-[#F0EDE8] transition-all duration-300 w-full shrink-0"
          >
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">
              View All Services
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}