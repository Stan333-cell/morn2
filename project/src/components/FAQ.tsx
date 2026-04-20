import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { useState } from 'react';

// Using Erik Moreno's actual business FAQs
const faqs = [
  {
    id: '01',
    question: 'How much do your services cost?',
    answer: 'Pricing depends entirely on your vehicle’s current condition and the level of perfection you are looking for. 90% of the time, we give out custom quotes to ensure you get exactly what your car needs without paying for things it doesn\'t.',
  },
  {
    id: '02',
    question: 'When are you available? Can I just stop by?',
    answer: 'We operate strictly by appointment only. To ensure every vehicle gets our undivided attention, please DM, call, or text us to book your consultation or service.',
  },
  {
    id: '03',
    question: 'Where is the work performed?',
    answer: 'All work is done inside our own personal, climate-controlled shop in Riverside, CA. Our address is 3265 Van Buren Blvd, Unit H, Zip: 92503.',
  },
  {
    id: '04',
    question: 'When will my car be done?',
    answer: 'The length of work depends on the service you booked and how many clients we have at a time. As an example: Ceramic Coatings take 3-5 days, Paint Correction takes 2 days, and a Mini Detail takes 2-3 hours.',
  },
  {
    id: '05',
    question: 'What is the difference between PPF and Ceramic Coating?',
    answer: 'PPF (Paint Protection Film) is a physical, self-healing shield that protects against rock chips and deep scratches. Ceramic Coating is a liquid polymer that chemically bonds to your paint, providing extreme gloss, UV protection, and a self-cleaning effect. For ultimate protection, we often layer them together.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // Default first one open

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-[#0C0C0F] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1E1E23]/50 relative">
      <div className="max-w-[1440px] mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
          
          {/* * ── LEFT COLUMN: Sticky Header & Support CTA ───────────────────── */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                
                {/* Brutalist Headline (No Kicker Tag) */}
                <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-black leading-[0.9] tracking-tighter uppercase mb-6 md:mb-8">
                  <span className="block text-[#F0EDE8] pb-1">Questions?</span>
                  <span className="block text-[#CC1010]">Answers.</span>
                </h2>
                
                <p className="text-[#C0BEC4] text-base md:text-lg font-light leading-relaxed mb-10 md:mb-12 border-l-2 border-[#CC1010] pl-5 md:pl-6 max-w-sm">
                  Everything you need to know about our process, pricing, and scheduling at the Riverside studio.
                </p>

                {/* "Still have questions?" Technical Box */}
                <div className="p-6 md:p-8 bg-[#141417] border border-[#1E1E23] inline-block w-full max-w-sm">
                  <p className="text-[#F0EDE8] font-bold text-xs md:text-sm mb-2 tracking-wide uppercase">Still have questions?</p>
                  <p className="text-[#5A5A62] text-[11px] md:text-xs mb-8">Skip the wait and send your project details directly to Erik.</p>
                  
                  {/* Heavy Action Button */}
                  <a 
                    href="#contact" 
                    className="group flex items-center justify-between gap-3 px-6 py-4 md:px-8 md:py-5 bg-[#CC1010] text-[#F0EDE8] hover:bg-[#E8322A] transition-colors duration-300 shadow-[0_0_30px_rgba(204,16,16,0.15)] w-full"
                  >
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                      Contact Us
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* * ── RIGHT COLUMN: The Accordion List ───────────────────────────── */}
          <div className="lg:col-span-7">
            <div className="flex flex-col mt-8 lg:mt-0">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-[#1E1E23]"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-6 md:py-8 flex items-start justify-between text-left group"
                  >
                    <div className="flex gap-4 md:gap-6 pr-4">
                      <span className={`text-[10px] md:text-sm font-mono font-bold pt-1 transition-colors duration-300 ${openIndex === index ? 'text-[#CC1010]' : 'text-[#5A5A62]'}`}>
                        0{index + 1}
                      </span>
                      <span className={`text-base md:text-xl font-light tracking-wide transition-colors duration-300 ${openIndex === index ? 'text-[#F0EDE8]' : 'text-[#C0BEC4] group-hover:text-[#F0EDE8]'}`}>
                        {faq.question}
                      </span>
                    </div>
                    
                    {/* Animated Icon */}
                    <div className={`flex-shrink-0 ml-2 md:ml-4 p-1.5 border transition-all duration-300 ${
                      openIndex === index 
                        ? 'border-[#CC1010] bg-[#CC1010] text-[#F0EDE8] rotate-45' 
                        : 'border-[#1E1E23] text-[#5A5A62] group-hover:border-[#5A5A62] rotate-0 bg-[#141417]'
                    }`}>
                      <Plus className="w-3 h-3 md:w-4 md:h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pl-8 md:pl-12 pb-6 md:pb-8 pr-4">
                          <p className="text-[#C0BEC4] text-sm md:text-base font-light leading-relaxed border-l-2 border-[#CC1010]/40 pl-4 md:pl-6">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}