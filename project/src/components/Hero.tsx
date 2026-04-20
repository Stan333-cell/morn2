import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  // Mouse glow tracking (Subtle Moreno Red atmosphere)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const lightX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const lightY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-[100dvh] w-full flex items-center overflow-hidden bg-[#0C0C0F]">

      {/* ── 1. BACKGROUND ──────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {/* Dimmer */}
        <div className="absolute inset-0 bg-black/55 z-10" />

        {/* Top nav bleed */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0F]/80 via-transparent to-transparent z-20" />

        {/*
         * Bottom fade — melts into the next section.
         * Slightly taller than original so the transition is completely
         * invisible regardless of what section comes after.
         */}
        <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-[#0C0C0F] to-transparent z-20 pointer-events-none" />

        <video
          autoPlay 
          loop 
          muted 
          playsInline
          poster="/images/hero-poster.webp" // CRITICAL for mobile load speeds
          className="w-full h-full object-cover scale-105"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* ── 2. MAIN CONTENT (Hard Left-Aligned) ────────────────────────────── */}
      <div className="relative z-30 w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 pt-32 md:pt-40 pb-16 flex flex-col items-start text-left">

        {/*
         * ── HEADLINE ────────────────────────────────────────────────────────
         *
         * whitespace-nowrap guarantees the text will NEVER break into 3 lines.
         * clamp(2.25rem, 9vw, 9rem) ensures it shrinks enough to fit tiny screens.
         */}
        <div className="overflow-hidden mb-8 md:mb-12 w-full">
          <motion.h1
            className="text-[clamp(2.25rem,9vw,9rem)] font-black leading-[0.88] tracking-tighter uppercase whitespace-nowrap"
          >
            {/* Line 1 — Chrome shimmer */}
            <motion.span
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="block animate-shimmer bg-[length:200%_auto] bg-clip-text text-transparent pb-1 md:pb-3"
              style={{
                backgroundImage:
                  'linear-gradient(120deg, #9E9E9E 0%, #E5E5E5 25%, #FFFFFF 50%, #E5E5E5 75%, #9E9E9E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Proper Care.
            </motion.span>

            {/* Line 2 — Moreno Red. */}
            <motion.span
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
              className="block text-[#CC1010]"
            >
              Nothing Less.
            </motion.span>
          </motion.h1>
        </div>

        {/*
         * ── SUBTEXT + CTAs ──────────────────────────────────────────────────
         */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.58 }}
          className="flex flex-col gap-8 w-full"
        >
          {/* One-liner subtext */}
          <p className="text-[#C0BEC4] text-base md:text-lg font-light leading-relaxed max-w-md lg:max-w-xl pr-4">
            Riverside's premier detailing shop, ceramic coating, paint
            correction, PPF &amp; more. Any make or model.
          </p>

          {/* CTA pair */}
          <div className="flex flex-col sm:flex-row items-start gap-4">

            {/* Primary */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center justify-center sm:justify-start gap-3 px-8 py-4 md:px-10 md:py-5 bg-[#CC1010] hover:bg-[#E8322A] text-[#F0EDE8] transition-colors duration-300 shadow-[0_0_50px_rgba(204,16,16,0.35)] w-full sm:w-auto"
            >
              <span className="text-[10px] md:text-xs font-bold tracking-[0.22em] uppercase">
                Book an Appointment
              </span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
            </motion.a>

            {/* Secondary */}
            <motion.a
              href="#services"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center justify-center sm:justify-start gap-3 px-8 py-4 md:px-10 md:py-5 border border-[#1E1E23] hover:border-[#CC1010]/50 text-[#C0BEC4] hover:text-[#F0EDE8] transition-all duration-300 w-full sm:w-auto bg-[#141417]/50 backdrop-blur-sm"
            >
              <span className="text-[10px] md:text-xs font-bold tracking-[0.22em] uppercase">
                Our Services
              </span>
            </motion.a>
          </div>

          {/*
           * ── BOTTOM CREDENTIAL TAG ────────────────────────────────────────
           * Flex-wrap added so it stacks gracefully on super narrow phones.
           */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#CC1010] shrink-0" />
            <span className="text-[9px] md:text-[10px] text-[#5A5A62] uppercase tracking-[0.3em] font-bold">
              Certified Installer
            </span>
            <span className="w-px h-3 bg-[#1E1E23] hidden sm:block" />
            <span className="text-[9px] md:text-[10px] text-[#5A5A62] uppercase tracking-[0.3em] font-bold">
              Licensed &amp; Insured
            </span>
            <span className="w-px h-3 bg-[#1E1E23] hidden sm:block" />
            <span className="text-[9px] md:text-[10px] text-[#5A5A62] uppercase tracking-[0.3em] font-bold">
              Riverside, CA
            </span>
          </motion.div>
        </motion.div>

      </div>

      {/* ── 3. MOUSE GLOW ──────────────────────────────────────────────────── */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 md:opacity-40"
        style={{
          background: useTransform(
            [lightX, lightY],
            ([x, y]) =>
              `radial-gradient(800px circle at ${x}px ${y}px, rgba(204, 16, 16, 0.12), transparent 80%)`
          ),
        }}
      />
    </section>
  );
}