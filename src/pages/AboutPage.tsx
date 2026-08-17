import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '../components/ui/Button';
import { FiStar, FiAward } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us | Blissful Occasions';
  }, []);

  const [ref, inView] = useInView({ threshold: 0.2 });
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const patternY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // Typing effect for quotes
  const TypingEffect: React.FC<{ text: string }> = ({ text }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [index, setIndex] = useState(0);

    useEffect(() => {
      if (index < text.length) {
        const timeout = setTimeout(() => {
          setDisplayedText((prev) => prev + text[index]);
          setIndex(index + 1);
        }, 50);
        return () => clearTimeout(timeout);
      }
    }, [index, text]);

    return <span>{displayedText}</span>;
  };

  // Continuous looping typing effect for hero headings
  const ContinuousTypingEffect: React.FC<{ texts: string[] }> = ({ texts }) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [index, setIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
      let timeout: NodeJS.Timeout;

      if (isTyping) {
        if (index < texts[currentTextIndex].length) {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev + texts[currentTextIndex][index]);
            setIndex(index + 1);
          }, 150);
        } else {
          timeout = setTimeout(() => {
            setIsTyping(false);
            setIndex(0);
            setDisplayedText('');
          }, 1500);
        }
      } else {
        timeout = setTimeout(() => {
          setIsTyping(true);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }, 100);
      }

      return () => clearTimeout(timeout);
    }, [index, isTyping, currentTextIndex, texts]);

    return (
      <span>
        {displayedText.split('').map((char, i) => (
          <motion.span
            key={`text-${currentTextIndex}-${char}-${i}`}
            className={`${char === 'T' && i === 9 && currentTextIndex === 0 ? 'text-goldenrod' : ''} ${char === 'E' && i === 9 && currentTextIndex === 1 ? 'text-goldenrod' : ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.1, delay: i * 0.05 }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    );
  };

  const heroTexts = ["Crafting Timeless Memories", "Blissful Events Await"];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={containerRef}
        className="relative h-[75vh] flex items-center justify-center bg-white overflow-hidden"
      >
        {/* Subtle Background Pattern */}
        <motion.div
          className="absolute inset-0 opacity-[0.05] bg-[url('/patterns/geometric-pattern.svg')] bg-repeat"
          style={{ y: patternY }}
          animate={{ opacity: [0.05, 0.07, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        ></motion.div>

        {/* Dynamic Background Layer */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute inset-0 bg-white"
            animate={{ 
              background: [
                "radial-gradient(circle at 50% 50%, rgba(255, 191, 0, 0.05), rgba(255, 255, 255, 0.95))",
                "radial-gradient(circle at 60% 40%, rgba(255, 191, 0, 0.07), rgba(255, 255, 255, 0.95))",
                "radial-gradient(circle at 50% 50%, rgba(255, 191, 0, 0.05), rgba(255, 255, 255, 0.95))"
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          ></motion.div>
          <motion.div
            className="absolute top-16 left-16 w-40 h-40 bg-goldenrod/10 rounded-[20px] rotate-45"
            animate={{ 
              y: [-40, 40, -40], 
              rotate: [45, 60, 45], 
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.2, rotate: 75 }}
          ></motion.div>
          <motion.div
            className="absolute bottom-16 right-16 w-52 h-52 bg-amber-100/10 rounded-full"
            animate={{ 
              scale: [1, 1.2, 1], 
              opacity: [0.5, 0.9, 0.5],
              x: [-20, 20, -20]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            whileHover={{ scale: 1.3 }}
          ></motion.div>
          <motion.div
            className="absolute top-1/3 left-1/4 w-28 h-28 bg-goldenrod/12 rounded-[16px]"
            animate={{ 
              y: [-30, 30, -30], 
              rotate: [0, 20, 0],
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            whileHover={{ rotate: 30, scale: 1.25 }}
          ></motion.div>
          <motion.div
            className="absolute top-1/4 right-1/3 w-24 h-24 bg-goldenrod/15 rounded-[12px]"
            animate={{ 
              x: [20, -20, 20], 
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            whileHover={{ scale: 1.3, rotate: 15 }}
          ></motion.div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto py-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-playfair font-bold text-gray-900 mb-6 leading-none tracking-tight"
              style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.05)' }}
            >
              <span className="inline-block">
                <ContinuousTypingEffect texts={heroTexts} />
              </span>
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-gray-500 max-w-4xl mx-auto mt-4 leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              whileHover={{ color: "#374151", transition: { duration: 0.2 } }}
            >
              Blissful Occasions transforms your vision into extraordinary experiences, blending creativity, precision, and heartfelt service. With a legacy of over 1,200 events across 18 countries, we specialize in crafting moments that resonate for a lifetime.
            </motion.p>
            <motion.p 
              className="text-base md:text-lg text-gray-500 max-w-4xl mx-auto mt-3 leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              whileHover={{ color: "#374151", transition: { duration: 0.2 } }}
            >
              Our dedicated team works closely with you to ensure every detail reflects your unique story, delivering seamless and unforgettable events that leave a lasting impression.
            </motion.p>
          </motion.div>

          {/* Micro-interaction Accent (Underlines) */}
          <motion.div
            className="flex justify-center space-x-2 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-8 h-0.5 bg-goldenrod rounded-full"
                animate={{ 
                  width: [20, 32, 20], 
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              ></motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-goldenrod z-20"
          animate={{ 
            y: [0, 10, 0], 
            scale: [1, 1.1, 1], 
            opacity: [0.8, 1, 0.8] 
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          <svg 
            className="w-8 h-8" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 24" 
            strokeWidth="2.5"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              d="M16 13l-4 4m0 0l-4-4m4 4V3" 
            />
          </svg>
        </motion.div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-amber-100/30 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-40 w-96 h-96 rounded-full bg-indigo-100/30 blur-3xl"></div>
        
        <div className="container mx-auto px-6">
          <motion.div 
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -50 },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  transition: { duration: 0.8, ease: "easeOut" }
                }
              }}
            >
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-6">
                Our <span className="text-goldenrod">Story</span>
              </h2>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                Founded in 2010, <span className="font-semibold text-gray-800">Blissful Occasions</span> began with a simple mission: to transform the event planning industry through creativity, precision, and heartfelt service. What started as a small team with big dreams has grown into one of India's most sought-after event curation agencies.
              </p>
              <p className="text-base text-gray-600 leading-relaxed mb-6">
                We've orchestrated over <span className="font-bold text-goldenrod">1,200 events</span> across 18 countries, each one bearing our signature blend of innovation and meticulous attention to detail. Our journey has been shaped by the trust of our clients and the dedication of our team.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block relative"
              >
                <Button 
                  to="/portfolio" 
                  className="px-8 py-3 text-base bg-goldenrod text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10">Explore Our Work</span>
                  <span className="absolute inset-0 bg-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { 
                  opacity: 1, 
                  scale: 1,
                  transition: { duration: 0.6, ease: "easeOut", delay: 0.3 }
                }
              }}
              className="relative h-[400px] flex items-center justify-center"
            >
              {/* Single image with hover animation */}
              <motion.div 
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img 
 
                  alt="Blissful Occasions team at work"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                
                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ 
                      y: 0, 
                      opacity: 1,
                      transition: { delay: 0.2 }
                    }}
                    className="text-white"
                  >
                    <FiAward className="w-8 h-8 mb-2 text-goldenrod" />
                    <p className="font-semibold">Award-winning team since 2015</p>
                  </motion.div>
                </div>
                
                {/* Floating decorative elements */}
                <motion.div
                  className="absolute -top-3 -right-3 bg-white p-2 rounded-full shadow-md z-10"
                  animate={{
                    rotate: [0, 15, 0, -15, 0],
                    transition: { duration: 8, repeat: Infinity }
                  }}
                >
                  <FiStar className="w-5 h-5 text-goldenrod" />
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-2 -left-2 w-3 h-3 rounded-full bg-goldenrod"
                  animate={{
                    scale: [1, 1.2, 1],
                    transition: { duration: 3, repeat: Infinity }
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-goldenrod">Us</span> ?
            </h2>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-6xl mx-auto">
            {/* First Card - Personalized Service */}
            <motion.div
              initial={{ opacity: 1 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden w-full md:w-1/3 transform md:rotate-[-2deg]"
            >
              <div className="h-64 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src="/images/ps.jpg" 
                  alt="People discussing at a meeting" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 text-center border-t">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Personalized Service</h3>
                <p className="text-gray-600 text-sm">
                  "We believe every event is unique, and we tailor our services to match your specific requirements. Our approach begins with understanding your vision and preferences"
                </p>
              </div>
            </motion.div>

            {/* Middle Card - Attention To Detail - Pops up on hover */}
            <motion.div
              initial={{ opacity: 1, y: 0, zIndex: 10 }}
              whileHover={{ 
                y: -25,
                scale: 1.05,
                zIndex: 20,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full md:w-1/3 z-10 md:mt-0 relative"
            >
              <div className="h-64 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src="/images/ad.png" 
                  alt="Person reviewing documents" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 text-center border-t">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Attention To Detail</h3>
                <p className="text-gray-600 text-sm">
                  "We believe every event is unique, and we tailor our services to match your specific requirements. Our dedicated team works closely with you to understand your vision, preferences, and goals."
                </p>
              </div>
            </motion.div>

            {/* Third Card - Transparency */}
            <motion.div
              initial={{ opacity: 1 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden w-full md:w-1/3 transform md:rotate-[2deg]"
            >
              <div className="h-64 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src="/images/trans.jpg" 
                  alt="People in a meeting" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 text-center border-t">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Transparency</h3>
                <p className="text-gray-600 text-sm">
                  "We prioritize transparency in all our interactions and operations. We believe that honesty and openness build trust and strengthen relationships with our clients, partners"
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Text Section */}
          <div className="text-center md:text-left max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-black font-inter">
              Secure Your Unforgettable Event Now<span className="ml-1">!</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-700 font-inter leading-relaxed">
              Take the first step towards creating an unforgettable experience with us. Whether it's a corporate event, wedding, or a social gathering, our expert team is ready to bring your vision to life
            </p>
          </div>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="bg-blue-600 text-white font-bold text-sm sm:text-base px-6 py-3 rounded-[999px] shadow-md"
            style={{
              borderRadius: '999px',
              clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)',
            }}
          >
            GET STARTED
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;