'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* ─────────────────────────────────────────────────────────────────────────
   TheStandard — stacking card data
   ───────────────────────────────────────────────────────────────────────── */
const STANDARD_CARDS = [
  {
    number: '01',
    line1: 'No daily quotas.',
    line2: 'No rushing.',
    body: 'Time is a tool, not a constraint. A vehicle leaves my bay when the finish is mathematically and visually flawless, not when the shift ends. It takes exactly as long as it takes.',
  },
  {
    number: '02',
    line1: 'Uncompromising',
    line2: 'Chemistry.',
    body: 'I refuse to apply inferior substrates or temporary glazes that wash away in a month. Every ceramic and film applied in this studio is lab-tested for permanent, multi-year protection.',
  },
  {
    number: '03',
    line1: 'Zero hand-offs.',
    line2: 'My hands only.',
    body: 'When you commission this studio, you commission the founder. There are no junior technicians. Every inch of clear coat is leveled, corrected, and sealed by me.',
  },
]

/* ─────────────────────────────────────────────────────────────────────────
   TheStandard — inline component
   ───────────────────────────────────────────────────────────────────────── */
function TheStandard() {
  const containerRef = useRef<HTMLElement>(null)
 
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
 
  /*
    SCROLL TIMELINE  (desktop section = 400vh → 300vh of actual scroll travel)
    ─────────────────────────────────────────────────────────────────────────
    Card 0  Already visible. Scales + dims as card 1 arrives, then again for card 2.
    Card 1  Slides in [0.05 → 0.40]. Scales + dims as card 2 arrives.
    Card 2  Slides in [0.52 → 0.82]. Final card, never pushes back.
  */
  const c0Scale   = useTransform(scrollYProgress, [0.05, 0.38, 0.52, 0.76], [1, 0.91, 0.91, 0.84])
  const c0Opacity = useTransform(scrollYProgress, [0.08, 0.40, 0.52, 0.76], [1, 0.55, 0.55, 0.22])
 
  const c1Y       = useTransform(scrollYProgress, [0.05, 0.40], ['108%', '0%'])
  const c1Scale   = useTransform(scrollYProgress, [0.52, 0.80], [1, 0.92])
  const c1Opacity = useTransform(scrollYProgress, [0.55, 0.82], [1, 0.42])
 
  const c2Y = useTransform(scrollYProgress, [0.52, 0.82], ['108%', '0%'])
 
  const motions = [
    { y: undefined, scale: c0Scale, opacity: c0Opacity, z: 20 },
    { y: c1Y,       scale: c1Scale, opacity: c1Opacity, z: 30 },
    { y: c2Y,       scale: undefined, opacity: undefined, z: 40 },
  ]
 
  // Shared card shell styles — used by both mobile and desktop
  const shellStyle: React.CSSProperties = {
    background: 'rgb(16, 16, 20)',
    border: '1px solid rgba(240, 237, 232, 0.07)',
    boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
    transform: 'translateZ(0)',
  }
  const crownStyle: React.CSSProperties = {
    position: 'absolute', top: 0, left: 0, right: 0, height: '1.5px',
    background: 'linear-gradient(90deg, transparent, #CC1010 40%, #FF3030 60%, transparent)',
    opacity: 0.75,
  }
  const baselineStyle: React.CSSProperties = {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(240,237,232,0.06) 50%, transparent)',
  }
 
  return (
    <>
      {/* ── MOBILE: static cards, no sticky ─────────────────────────────
          Below md breakpoint the 400vh desktop section is display:none,
          so it contributes zero height to the mobile layout.
      ───────────────────────────────────────────────────────────────── */}
      <section className="md:hidden w-full bg-[#0C0C0F] border-t border-[#1E1E23] px-4 sm:px-8 py-20">
        <h2 className="text-[clamp(2.5rem,10vw,4rem)] font-black leading-[0.85] tracking-tighter uppercase text-[#F0EDE8] mb-12">
          <span className="block pb-1">The</span>
          <span className="block text-[#CC1010]">Standard.</span>
        </h2>
 
        <div className="flex flex-col gap-4">
          {STANDARD_CARDS.map((card) => (
            <div key={card.number} className="relative overflow-hidden" style={shellStyle}>
              <div aria-hidden="true" style={crownStyle} />
              <div className="p-6 sm:p-8">
                <span className="text-[#CC1010] font-mono text-[10px] tracking-[0.35em] uppercase block mb-4">
                  {card.number}
                </span>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-[#F0EDE8] leading-[0.95] mb-5">
                  {card.line1}<br />
                  <span className="text-[#CC1010]">{card.line2}</span>
                </h3>
                <p className="text-[#9A9AA2] font-light text-sm sm:text-base leading-relaxed border-l-2 border-[#CC1010]/20 pl-4">
                  {card.body}
                </p>
              </div>
              <div aria-hidden="true" style={baselineStyle} />
            </div>
          ))}
        </div>
      </section>
 
      {/* ── DESKTOP: sticky stacking parallax ───────────────────────────
          Section is 400vh tall → 300vh of scroll travel → 2 card transitions.
          The sticky child pins to the viewport and fills it with flex column:
          heading (shrink-0) on top, card area (flex-1) below.
      ───────────────────────────────────────────────────────────────── */}
      <section
        ref={containerRef}
        className="hidden md:block relative w-full bg-[#0C0C0F] border-t border-[#1E1E23]"
        style={{ height: '400vh' }}
      >
        <div
          className="sticky top-0 flex flex-col overflow-hidden"
          style={{ height: '100vh', contain: 'layout paint' }}
        >
 
          {/* ── Heading — static, no parallax ──────────────────────────
              Matches the "How It Started." heading style from section 2:
              same font-black, tracking-tighter, uppercase, [#F0EDE8].
              A subtle red gradient line separates it from the card area.
          ──────────────────────────────────────────────────────────── */}
          <div className="shrink-0 z-[100] px-8 md:px-16 xl:px-24 pt-12 md:pt-16 pb-4 md:pb-5">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[0.85] tracking-tighter uppercase text-[#F0EDE8]">
              <span className="block pb-1">The</span>
              <span className="block text-[#CC1010]">Standard.</span>
            </h2>
            <div
              className="mt-4 h-px"
              style={{
                background:
                  'linear-gradient(90deg, rgba(204,16,16,0.35), rgba(204,16,16,0.08) 40%, transparent)',
              }}
            />
          </div>
 
          {/* ── Card stacking area — fills remaining viewport ─────────── */}
          <div className="flex-1 relative">
            {motions.map(({ y, scale, opacity, z }, i) => (
              <motion.div
                key={i}
                style={{
                  y,
                  scale,
                  opacity,
                  zIndex: z,
                  /*
                    willChange: 'transform' only — not opacity.
                    This promotes each card to its own GPU compositing layer
                    without creating extra stacking contexts from opacity.
                  */
                  willChange: 'transform',
                }}
                className="absolute inset-0 flex items-center justify-center
                           px-8 md:px-16 xl:px-20 py-4"
              >
                <div
                  className="w-full max-w-[1440px] relative overflow-hidden"
                  style={shellStyle}
                >
                  <div aria-hidden="true" style={crownStyle} />
 
                  <div className="p-8 md:p-10 lg:p-12 flex items-center">
                    {/* Ghost number — decorative, xl+ only to save space */}
                    <div
                      aria-hidden="true"
                      className="hidden xl:block shrink-0 font-black text-[#F0EDE8] select-none"
                      style={{
                        fontSize: 'clamp(4.5rem, 7.5vw, 7rem)',
                        lineHeight: 1,
                        opacity: 0.035,
                        letterSpacing: '-0.05em',
                        marginRight: '2.5rem',
                      }}
                    >
                      {STANDARD_CARDS[i].number}
                    </div>
 
                    <h3
                      className="font-black uppercase tracking-tighter text-[#F0EDE8]
                                 leading-[0.95] shrink-0"
                      style={{ fontSize: 'clamp(1.6rem, 3vw, 3.5rem)', width: '40%' }}
                    >
                      {STANDARD_CARDS[i].line1}
                      <br />
                      <span className="text-[#CC1010]">{STANDARD_CARDS[i].line2}</span>
                    </h3>
 
                    <p
                      className="text-[#9A9AA2] font-light leading-relaxed"
                      style={{
                        fontSize: 'clamp(0.85rem, 1.05vw, 1rem)',
                        borderLeft: '2px solid rgba(204,16,16,0.22)',
                        paddingLeft: 'clamp(1rem, 2vw, 2rem)',
                        marginLeft: 'clamp(1rem, 2vw, 2rem)',
                      }}
                    >
                      {STANDARD_CARDS[i].body}
                    </p>
                  </div>
 
                  <div aria-hidden="true" style={baselineStyle} />
                </div>
              </motion.div>
            ))}
          </div>
 
        </div>
      </section>
    </>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
   About page
   ───────────────────────────────────────────────────────────────────────── */
export default function About() {
  return (
    <main className="w-full bg-[#0C0C0F]">

      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative pt-36 md:pt-48 pb-20 md:pb-28 w-full flex items-center px-4 sm:px-8 lg:px-16 xl:px-24">
        <div className="max-w-[1440px] mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-6xl"
          >
            <h1 className="text-[clamp(3rem,6vw,6rem)] font-black leading-[0.85] tracking-tighter uppercase text-[#F0EDE8]">
              <span className="block pb-2">Not a shop.</span>
              <span className="block text-[#CC1010]">A standard.</span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-[#5A5A62] font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase mt-8 md:mt-12 ml-1"
            >
              — Est. 2019
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. THE ORIGIN ───────────────────────────────────────────────── */}
      <section className="relative w-full border-t border-[#1E1E23] overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 px-4 sm:px-8 lg:px-16 xl:px-24 py-24 md:py-36">

          {/* Left: prose */}
          <div className="lg:col-span-5 flex flex-col justify-center lg:pr-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-[#F0EDE8] mb-10">
                How It <span className="text-[#CC1010]">Started.</span>
              </h2>

              <div className="space-y-6 text-[#C0BEC4] font-light text-[17px] md:text-[18px] leading-[2.2] max-w-lg">
                <p>The first car I ever corrected properly took me eleven hours. The owner expected it in three.</p>
                <p>I called him, told him it wasn't ready, and offered to refund his deposit if he wanted it back early. He waited. When he picked it up, he cried.</p>
                <p>That was the moment I understood what this work actually was. It isn't cleaning. It is the restoration of pride.</p>
              </div>

              <div className="mt-16 pt-8 border-t border-[#1E1E23] max-w-sm">
                <span
                  className="text-[#F0EDE8] text-4xl md:text-5xl block mb-4"
                  style={{ fontFamily: "'Caveat', 'Brush Script MT', cursive, serif" }}
                >
                  Erik Moreno
                </span>
                <span className="block text-[#5A5A62] text-[10px] font-mono tracking-[0.25em] uppercase">
                  Founder, Moreno's Detailing<br />Est. Riverside, CA.
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: photo */}
          <div className="lg:col-span-6 lg:col-start-7 flex justify-center lg:justify-end items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative w-full max-w-lg aspect-[3/4] lg:-translate-y-12"
            >
              <div className="absolute -top-4 -right-4 w-full h-full border border-[#CC1010]/20 pointer-events-none" aria-hidden="true" />
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1000&auto=format&fit=crop&q=80"
                  alt="Erik Moreno inspecting paint correction"
                  className="w-full h-full object-cover grayscale-[30%] contrast-[1.1] brightness-[0.8]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F]/50 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ── 3. THE STANDARD — stacking card parallax ────────────────────── */}
      <TheStandard />

    </main>
  )
}