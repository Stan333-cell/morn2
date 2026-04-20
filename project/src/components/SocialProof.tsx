import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Sparkles, Star, Quote } from 'lucide-react';
import { useRef } from 'react';

// ─── Real Review (The Brand Anthem) ───────────────────────────────────────────
const heroReview = {
  quote:
    "Quality work goes above and beyond expectations to bring cars back to life. My car came out like new, and at a great price.",
  author: "Luis",
  detail: "Verified Customer",
};

// ─── Premium Trust Badges ─────────────────────────────────────────────────────
const trustBadges = [
  {
    icon: ShieldCheck,
    label: "Permanent Protection",
    sub: "Advanced Ceramic & PPF",
  },
  {
    icon: Sparkles,
    label: "Flawless Finish",
    sub: "Meticulous Paint Correction",
  },
];

export default function SocialProof() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Parallax scaled for smooth mobile & desktop feel
  const y = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      ref={containerRef}
      className="bg-[#0C0C0F] py-16 md:py-32 px-4 sm:px-6 lg:px-8 border-b border-[#1E1E23] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/*
           * ── CONTENT COLUMN ──────────────────────────────────────────────────
           */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Kicker */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-8 bg-[#CC1010]" />
                <span className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#5A5A62] font-bold">
                  Honest Experience
                </span>
              </div>

              {/* Aggressive, Brutalist Headline */}
              <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black mb-8 leading-[0.9] tracking-tighter uppercase">
                <span
                  className="block animate-shimmer bg-[length:200%_auto] bg-clip-text text-transparent pb-1"
                  style={{
                    backgroundImage: 'linear-gradient(120deg, #9E9E9E 0%, #E5E5E5 25%, #FFFFFF 50%, #E5E5E5 75%, #9E9E9E 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  The Proof Is In
                </span>
                <span className="block text-[#CC1010]">
                  The Reflection.
                </span>
              </h2>

              {/* High-End Star Rating Badge */}
              <div className="inline-flex items-center gap-4 mb-12 px-4 py-2 border border-[#1E1E23] bg-[#141417]/50 backdrop-blur-sm rounded-sm shadow-xl">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#CC1010] fill-[#CC1010]" />
                  ))}
                </div>
                <div className="h-4 w-[1px] bg-[#1E1E23]" />
                <p className="text-[#F0EDE8] text-[10px] md:text-xs tracking-widest font-bold uppercase">
                  5.0 <span className="text-[#5A5A62] ml-1 font-normal tracking-wide">Google Rating</span>
                </p>
              </div>

              {/*
               * ── EDITORIAL TESTIMONIAL (The Brand Anthem) ────────────────────
               */}
              <div className="relative mb-12 md:mb-16 z-10 pl-2">
                <Quote className="absolute -top-4 -left-2 md:-top-8 md:-left-6 w-20 h-20 md:w-28 md:h-28 text-[#1E1E23]/40 -z-10 rotate-180 pointer-events-none" />
                <blockquote className="relative">
                  <p className="text-[#C0BEC4] text-lg md:text-xl lg:text-2xl font-light italic leading-relaxed mb-6">
                    "{heroReview.quote}"
                  </p>
                  <footer className="flex items-center gap-4">
                    <span className="w-4 h-[1px] bg-[#CC1010]" />
                    <div>
                      <cite className="not-italic text-[#F0EDE8] text-sm md:text-base font-bold uppercase tracking-wider block mb-0.5">
                        {heroReview.author}
                      </cite>
                      <span className="text-[#5A5A62] text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold">
                        {heroReview.detail}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </div>

              {/*
               * ── MECHANICAL TRUST BADGES ─────────────────────────────────────
               */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 border-t border-[#1E1E23] pt-8">
                {trustBadges.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="p-2.5 bg-[#141417] border border-[#1E1E23] group-hover:border-[#CC1010]/50 transition-colors duration-300 shrink-0">
                      <item.icon className="w-5 h-5 text-[#CC1010]" />
                    </div>
                    <div className="pt-0.5">
                      <p className="text-[#F0EDE8] text-[11px] md:text-xs font-bold tracking-widest uppercase mb-1">
                        {item.label}
                      </p>
                      <p className="text-[#5A5A62] text-[10px] leading-relaxed">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>

          {/*
           * ── MEDIA COLUMN ────────────────────────────────────────────────────
           */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex flex-col items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-square md:aspect-[4/5] overflow-hidden rounded-sm w-full border border-[#1E1E23] shadow-2xl"
            >
              <motion.img
                style={{ y }}
                src="/images/social.jpg"
                alt="Detail work by Moreno's Detailing, Riverside CA"
                className="absolute inset-0 w-full h-full object-cover scale-110 grayscale-[20%]"
              />

              {/* Heavy Vignette for dramatic lighting */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-black/10 to-transparent opacity-90 pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 pointer-events-none" />

              {/* Telemetry Stat Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-[#141417]/90 border border-[#1E1E23] p-4 md:p-6 backdrop-blur-md flex flex-col items-end text-right shadow-2xl"
              >
                <div className="w-4 h-[2px] bg-[#CC1010] mb-2" />
                <p className="text-[#F0EDE8] text-2xl md:text-4xl font-black tracking-tighter mb-0.5">1000+</p>
                <p className="text-[#5A5A62] text-[8px] md:text-[9px] uppercase tracking-[0.3em] font-bold">
                  Vehicles Protected
                </p>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}