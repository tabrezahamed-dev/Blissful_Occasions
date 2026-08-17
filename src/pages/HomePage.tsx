import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ServicePreview from '../components/home/ServicePreview';
import SuccessCounter from '../components/home/SuccessCounter';
import Gallery from '../components/home/Gallery';
import Testimonials from '../components/home/Testimonials';
import FAQSection from '../components/home/FAQ';
import CTASection from '../components/home/CTASection';

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Blissful Occasions | Premium Event Management';
  }, []);

  const handleScrollToTop = () => {
    if (heroRef.current) {
      heroRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const sections = [
    { component: HeroSection, delay: 0, ref: heroRef },
    { component: WhyChooseUs, delay: 0.2 },
    { component: SuccessCounter, delay: 0.4 },
    { component: ServicePreview, delay: 0.6 },
    { component: Gallery, delay: 0.8 },
    { component: Testimonials, delay: 1.0 },
    { component: FAQSection, delay: 1.2 },
    { component: CTASection, delay: 1.4 },
  ];

  return (
    <main className="w-full min-h-screen m-0 p-0 overflow-x-hidden">
      {sections.map(({ component: Component, delay,}, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay }}
          style={{ willChange: 'opacity, transform' }}
          ref={index === 0 ? heroRef : undefined}
        >
          <Component />
        </motion.div>
      ))}

      <motion.button
        onClick={handleScrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-gray-800 hover:bg-goldenrod hover:text-white focus:outline-none focus:ring-2 focus:ring-goldenrod transition-all duration-300 z-30"
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>

      <style>{`
        html {
          scroll-behavior: smooth;
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow-x: hidden;
        }
        body {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow-x: hidden;
        }
        main {
          margin: 0;
          padding: 0;
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }
        .to-peach-400 {
          --tw-gradient-to: #ffdab9;
        }
        .to-peach-500 {
          --tw-gradient-to: #ffc107;
        }
        .text-goldenrod {
          color: #D4A017;
        }
      `}</style>
    </main>
  );
};

export default HomePage;