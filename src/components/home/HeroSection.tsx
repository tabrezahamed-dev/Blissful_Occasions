import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection = () => {
  // Typing effect state
  const phrases = ["Crafting Moments, Creating Legacies"];
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (isTyping) {
      if (displayedText.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
      } else {
        setIsTyping(true);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, currentPhraseIndex]);

  return (
    <section className="relative w-full h-screen flex flex-col overflow-hidden">
      
      {/* Full-screen Video Background */}
      <video
        src="/videos/wedding.mp4" // Path to video in public folder
        autoPlay
        loop
        
        muted
        playsInline
        className="absolute inset-0 w-full h-full scale-110 object-cover z-0"
      >
        {/* <source src="/videos/hero2.mp4" type="video/mp4" /> */}
        Your browser does not support the video tag.
      </video>
      
      {/* Subtle Gradient Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 to-transparent z-10 pointer-events-none" /> */}

      {/* Content */}
      <div className="flex-1 flex items-center justify-center relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 text-shadow">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentPhraseIndex}
                  className="inline-block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {displayedText.split('').map((char, i) => (
                    <motion.span
                      key={`${char}-${i}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.1, delay: i * 0.05 }}
                    >
                      {char}
                    </motion.span>
                  ))}
                  {/* <motion.span
                    className="inline-block w-1 h-8 bg-blush-600 align-middle ml-1"
                    animate={{ opacity: [1, 0, 1], boxShadow: ['0 0 8px rgba(236, 72, 153, 0.5)', '0 0 0 rgba(236, 72, 153, 0)'] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  /> */}
                </motion.span>
              </AnimatePresence>
            </h1>
            <motion.p
              className="text-lg text-white/90 mb-8 leading-relaxed font-sans max-w-2xl mx-auto text-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              whileHover={{ color: '#14b8a6', transition: { duration: 0.2 } }}
            >
              We plan, design, and execute unforgettable events with creativity and precision, turning your vision into timeless memories.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-1/4 right-0 w-64 h-64 bg-blush-100 rounded-full opacity-20 blur-3xl z-10"
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 left-10 w-48 h-48 bg-gold-100 rounded-full opacity-30 blur-3xl z-10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4 w-32 h-32 bg-teal-100 rounded-full opacity-25 blur-2xl z-10"
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        .animate-float { animation: float 8s infinite ease-in-out; }
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        .bg-blush-100 { background-color: #fce7f3; }
        .bg-blush-400 { background-color: #f9a8d4; }
        .bg-gold-100 { background-color: #fef3c7; }
        .bg-teal-100 { background-color: #ccfbf1; }
        .text-charcoal-600 { color: #4b5563; }
        .text-charcoal-800 { color: #1f2937; }
        .bg-charcoal-900 { background-color: #111827; }
        .text-shadow { text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
        .min-h-screen { min-height: 100vh; }
        @media (max-width: 768px) {
          .text-4xl { font-size: 2.25rem; }
          .text-5xl { font-size: 3rem; }
          .text-lg { font-size: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
