import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

// ─── Nav Links (Updated with exact route paths) ───────────────────────────────
const navLinks = [
  { path: '/about',    label: 'About'    },
  { path: '/services', label: 'Services' },
  { path: '/gallery',  label: 'Gallery'  },
  { path: '/contact',  label: 'Contact'  },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // ── Scroll detection (Optimized for Mobile Performance) ─────────────────────
  useEffect(() => {
    let isScrolled = false;
    
    const onScroll = () => {
      const currentScroll = window.scrollY > 20;
      if (currentScroll !== isScrolled) {
        isScrolled = currentScroll;
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Lock body scroll when mobile menu is open ───────────────────────────────
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileMenuOpen]);

  // ── Auto-Scroll to Top on Route Change ──────────────────────────────────────
  // React Router doesn't auto-scroll to the top by default when changing pages.
  // This effect ensures every new page loads at the very top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* ── BRAND ACCENT LINE ────────────────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-[#CC1010]" />

      {/* ── MAIN NAV ─────────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-[2px] left-0 right-0 z-50 transition-all duration-500 border-b ${
          mobileMenuOpen
            ? 'bg-[#0C0C0F] border-[#CC1010]/20 py-4'
            : scrolled
              ? 'bg-[#0C0C0F]/90 backdrop-blur-xl border-[#CC1010]/15 py-4 shadow-[0_8px_48px_rgba(0,0,0,0.7)]'
              : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* ── LOGO (Routes back to Home) ─────────────────────────────────── */}
            <Link
              to="/"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 cursor-pointer group"
              aria-label="Back to home"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#CC1010] blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full" />
                <img
                  src="/images/logo.webp"
                  alt="Moreno's Detailing"
                  fetchPriority="high"
                  loading="eager"
                  className="h-14 w-auto md:h-16 object-contain relative z-10 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* ── DESKTOP NAV LINKS ─────────────────────────────────────────── */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-[#C0BEC4] text-[10px] font-bold uppercase tracking-[0.22em] hover:text-[#F0EDE8] transition-colors duration-300 group py-1"
                >
                  {link.label}
                  {/* Subtle red underline indicates active page or hover */}
                  <span className={`absolute bottom-0 left-0 h-[1.5px] bg-[#CC1010] transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              ))}
            </div>

            {/* ── DESKTOP ACTIONS ───────────────────────────────────────────── */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                to="/booking"
                className="group bg-[#CC1010] text-[#F0EDE8] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-[#E8322A] transition-colors duration-300 flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(204,16,16,0.15)]"
              >
                Book Now
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* ── MOBILE TOGGLE ─────────────────────────────────────────────── */}
            <button
              className="lg:hidden text-[#F0EDE8] p-2 relative z-50 focus:outline-none"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{    rotate:  90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotate:  90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{    rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

          </div>
        </div>
      </nav>

      {/* ── MOBILE FULLSCREEN MENU ───────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0C0C0F] lg:hidden flex flex-col justify-center px-8 pb-12 pt-28"
          >
            <div className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x:   0 }}
                  exit={{    opacity: 0, x: -24 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Link
                    to={link.path}
                    onClick={handleLinkClick}
                    className="group text-left py-5 border-b border-[#1E1E23] flex items-center justify-between cursor-pointer"
                  >
                    <span className={`text-2xl font-light tracking-tight transition-colors duration-300 ${
                      location.pathname === link.path ? 'text-[#CC1010]' : 'text-[#F0EDE8] group-hover:text-[#CC1010]'
                    }`}>
                      {link.label}
                    </span>
                    <ArrowRight className="w-5 h-5 text-[#CC1010] opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y:  0 }}
              exit={{    opacity: 0, y: 16 }}
              transition={{ delay: 0.38 }}
              className="mt-10 flex flex-col gap-3"
            >
              <a
                href="tel:9516755587"
                className="flex items-center gap-3 text-[#C0BEC4] text-sm tracking-wider hover:text-[#F0EDE8] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-none bg-[#CC1010] shrink-0" />
                951-675-5587
              </a>
              <p className="flex items-center gap-3 text-[#5A5A62] text-sm tracking-wider">
                <span className="w-1.5 h-1.5 rounded-none bg-[#5A5A62] shrink-0" />
                Riverside, CA · By Appointment Only
              </p>
            </motion.div>

            {/* Mobile CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y:  0 }}
              exit={{    opacity: 0, y: 16 }}
              transition={{ delay: 0.44 }}
            >
              <Link
                to="/booking"
                onClick={handleLinkClick}
                className="mt-8 w-full bg-[#CC1010] text-[#F0EDE8] py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#E8322A] transition-colors duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}