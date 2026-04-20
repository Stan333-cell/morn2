import Hero from '../components/Hero';
import SocialProof from '../components/SocialProof';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Gallery from '../components/Gallery';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import ServiceArea from '../components/ServiceArea';
import FAQ from '../components/FAQ';

export default function Home() {
  return (
    <div className="w-full bg-[#0C0C0F] flex flex-col">
      <Hero />
      <SocialProof />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Pricing />
      <Testimonials />
      <ServiceArea />
      <FAQ />
    </div>
  );
}