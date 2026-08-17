import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  VideoIcon, Camera, Building2, Music, Landmark, Store, Sparkles, Heart, Star, Zap,
  UserCircle2, Mic2, Smile, Sun, Volume2, Shield, Settings, BadgeCheck, Film, Clapperboard,
  Presentation, Users, Globe, Coffee, BarChart, ArrowUp
} from 'lucide-react';
import { motion, useScroll, useTransform, } from 'framer-motion';

interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  highlight: string;
  subServices?: SubService[];
  relatedHeading?: string;
}

interface SubService {
  label: string;
  icon: JSX.Element;
}

const relatedPhotography: SubService[] = [
  { label: "Candid", icon: <Smile size={18} className="text-pink-500" /> },
  { label: "Traditional", icon: <Camera size={18} className="text-yellow-500" /> },
  { label: "Pre-Wedding", icon: <Heart size={18} className="text-red-500" /> },
];

const relatedVideography: SubService[] = [
  { label: "Cinematic Films", icon: <Film size={18} className="text-purple-500" /> },
  { label: "Drone Shots", icon: <Zap size={18} className="text-blue-500" /> },
  { label: "Documentary Style", icon: <Clapperboard size={18} className="text-orange-500" /> },
];

const relatedMakeup: SubService[] = [
  { label: "HD Bridal Makeup", icon: <Sparkles size={18} className="text-red-400" /> },
  { label: "Airbrush Makeup", icon: <Sun size={18} className="text-orange-400" /> },
  { label: "Saree Draping", icon: <UserCircle2 size={18} className="text-pink-500" /> },
];

const relatedCorporate: SubService[] = [
  { label: "Conferences", icon: <Presentation size={18} className="text-blue-500" /> },
  { label: "Team Building", icon: <Users size={18} className="text-green-500" /> },
  { label: "Product Launches", icon: <Globe size={18} className="text-indigo-500" /> },
  { label: "Corporate Retreats", icon: <Coffee size={18} className="text-amber-500" /> },
  { label: "Annual Meetings", icon: <BarChart size={18} className="text-teal-500" /> },
];

const relatedEntertainment: SubService[] = [
  { label: "Live Bands", icon: <Mic2 size={18} className="text-yellow-500" /> },
  { label: "DJs & VJs", icon: <Volume2 size={18} className="text-purple-500" /> },
  { label: "Dance Troupes", icon: <Smile size={18} className="text-pink-500" /> },
];

const relatedExhibitions: SubService[] = [
  { label: "Stall Fabrication", icon: <Building2 size={18} className="text-indigo-500" /> },
  { label: "Branding Displays", icon: <Settings size={18} className="text-blue-500" /> },
  { label: "AV Setup", icon: <VideoIcon size={18} className="text-purple-400" /> },
];

const relatedGovtEvents: SubService[] = [
  { label: "Security Arrangements", icon: <Shield size={18} className="text-green-600" /> },
  { label: "Stage Setup", icon: <Store size={18} className="text-blue-400" /> },
  { label: "Protocol Handling", icon: <BadgeCheck size={18} className="text-gray-600" /> },
];

const services: Service[] = [
  {
    id: 1,
    title: 'Photography',
    description: 'Capture the Moments, Create the Memories – Our lens transforms fleeting instants into timeless treasures.',
    image: '/images/photography.jpg',
    link: '/contact',
    highlight: '50+ Premium Cameras',
    subServices: relatedPhotography,
    relatedHeading: "Related Photography Services",
  },
  {
    id: 2,
    title: 'Videography',
    description: 'Capture the Action, Create the Narrative – Our videography brings your story to life with cinematic brilliance.',
    image: '/images/videography.jpg',
    link: '/contact',
    highlight: '4K/8K Resolution',
    subServices: relatedVideography,
    relatedHeading: "Videography Specialties"
  },
  {
    id: 3,
    title: 'Bridal Makeup',
    description: 'Radiant Beauty for Your Special Day – Our expert bridal makeup artists ensure you look breathtaking.',
    image: '/images/bridal.avif',
    link: '/contact',
    highlight: 'HD Makeup Experts',
    subServices: relatedMakeup,
    relatedHeading: "Bridal Makeup Services"
  },
  {
    id: 4,
    title: 'Corporate Events',
    description: 'We ensure every corporate event is seamless, sophisticated, and impactful with professional execution.',
    image: '/images/corp.jpg',
    link: '/contact',
    highlight: '500+ Companies Served',
    subServices: relatedCorporate,
    relatedHeading: "Corporate Event Types"
  },
  {
    id: 5,
    title: 'Entertainment Events',
    description: 'Our entertainment events captivate and delight, creating unforgettable moments that resonate.',
    image: '/images/ent.jpg',
    link: '/contact',
    highlight: '100+ Performers',
    subServices: relatedEntertainment,
    relatedHeading: "Entertainment Add-ons"
  },
  {
    id: 6,
    title: 'Exhibitions',
    description: 'Our exhibitions highlight your brilliance, captivating audiences and creating lasting impressions.',
    image: '/images/exh.jpg',
    link: '/contact',
    highlight: 'Interactive Displays',
    subServices: relatedExhibitions,
    relatedHeading: "Exhibition Services"
  },
  {
    id: 7,
    title: 'Government Protocol Events',
    description: 'Government events executed with precision, elegance, and utmost respect for protocol requirements.',
    image: '/images/gov.jpg',
    link: '/contact',
    highlight: 'Security Certified',
    subServices: relatedGovtEvents,
    relatedHeading: "Government Protocol Services"
  },
];

const iconMap: Record<string, JSX.Element> = {
  Photography: <Camera className="text-pink-500" size={32} />,
  Videography: <VideoIcon className="text-purple-500" size={32} />,
  'Bridal Makeup': <Sparkles className="text-red-400" size={32} />,
  'Corporate Events': <Building2 className="text-blue-500" size={32} />,
  'Entertainment Events': <Music className="text-yellow-400" size={32} />,
  Exhibitions: <Store className="text-indigo-400" size={32} />,
  'Government Protocol Events': <Landmark className="text-green-400" size={32} />,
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
        }, 150); // Slower typing speed
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
          setIndex(0);
          setDisplayedText('');
        }, 1500); // Longer pause before clearing
      }
    } else {
      timeout = setTimeout(() => {
        setIsTyping(true);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length); // Cycle through texts
      }, 100); // Short delay before starting next text
    }

    return () => clearTimeout(timeout);
  }, [index, isTyping, currentTextIndex, texts]);

  return (
    <span>
      {displayedText.split('').map((char, i) => (
        <motion.span
          key={`text-${currentTextIndex}-${char}-${i}`}
          className={`${
            (char === 'E' && i === 11 && currentTextIndex === 0) ||
            (char === 'M' && i === 9 && currentTextIndex === 1) ||
            (char === 'V' && i === 9 && currentTextIndex === 2)
              ? 'text-goldenrod'
              : ''
          }`}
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

const ServicesPage: React.FC = () => {
  const [visibleServices, setVisibleServices] = useState<number[]>([]);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const patternY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    document.title = 'Services | Blissful Occasions';

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = Number(entry.target.getAttribute('data-service-id'));
          setVisibleServices(prev => [...prev, id]);
        }
      });
    }, { threshold: 0.1 });

    services.forEach(service => {
      const element = document.querySelector(`[data-service-id="${service.id}"]`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const heroTexts = ["Delivering Exceptional Services", "Creating Memorable Events", "Elevating Your Vision"];

  return (
    <section className="relative bg-white pt-0 pb-28 overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={containerRef}
        className="relative min-h-[75vh] flex items-center justify-center bg-white overflow-hidden pt-16 sm:pt-20"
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
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.15, 1]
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
        <div className="relative z-10 text-center px-6 sm:px-8 max-w-7xl mx-auto py-4">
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
              Blissful Occasions offers a comprehensive suite of event services, from photography to government protocol events, designed to bring your vision to life with creativity and precision.
            </motion.p>
            <motion.p 
              className="text-base md:text-lg text-gray-500 max-w-4xl mx-auto mt-3 leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              whileHover={{ color: "#374151", transition: { duration: 0.2 } }}
            >
              With over a decade of expertise and a global presence, our team ensures every service is executed flawlessly, crafting experiences that captivate and inspire.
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
            viewBox="0 0 24 24" 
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

      {/* Services */}
      <div className="relative max-w-7xl mx-auto px-6 grid gap-12">
        {services.map((service, idx) => (
          <div
            key={service.id}
            data-service-id={service.id}
            className={`relative rounded-[2.5rem] overflow-hidden transition-all duration-1000 ${visibleServices.includes(service.id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ 
              transitionDelay: `${idx * 100}ms`, 
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
              willChange: 'transform, opacity'
            }}
          >
            <div className={`flex flex-col lg:flex-row items-stretch min-h-[400px] bg-white group ${idx % 2 === 0 ? '' : 'lg:flex-row-reverse'} hover:shadow-xl transition-shadow duration-300`}>
              <div className="relative lg:w-1/2 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2">
                    <Star className="fill-yellow-400 text-yellow-400" size={18} />
                    <span className="font-medium">{service.highlight}</span>
                  </div>
                </div>
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg transition-transform duration-500 group-hover:rotate-12">
                  {iconMap[service.title]}
                </div>
              </div>
              <div className="lg:w-1/2 p-10 flex flex-col justify-center relative">
                <div className="absolute top-6 left-6 text-rose-400 animate-bounce-slow">
                  <Heart className="opacity-20" size={24} />
                </div>
                <div className="absolute bottom-6 right-6 text-blue-400 animate-bounce-slow" style={{ animationDelay: '1s' }}>
                  <Star className="opacity-20" size={20} />
                </div>
                <h2 className="text-3xl font-extrabold mb-4 font-inter text-gray-900">{service.title}</h2>
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">{service.description}</p>
                {service.subServices && (
                  <div className="mb-6">
                    <h4 className="text-lg font-extrabold mb-3 text-gray-700 font-inter whitespace-normal" style={{ whiteSpace: 'normal' }}>{service.relatedHeading}</h4>
                    <ul className="flex flex-wrap gap-3">
                      {service.subServices.map((sub, i) => (
                        <li 
                          key={i} 
                          className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 text-sm text-gray-800 font-medium hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600 transition-all cursor-default hover:shadow-sm"
                        >
                          {sub.icon}
                          {sub.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Link
                    to="/About"
                    className="relative overflow-hidden px-6 py-3 rounded-full border border-gray-800 font-medium group hover:border-indigo-500 w-full sm:w-auto text-center"
                  >
                    <span className="relative z-10 group-hover:text-white transition-colors">Know More →</span>
                    <span className="absolute inset-0 bg-gray-800 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </Link>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="w-full sm:w-auto"
                  >
                    <Link
                      to={service.link}
                      className="block px-6 py-3 rounded-full bg-indigo-900 text-white font-bold font-inter hover:bg-indigo-800 transition-all text-base shadow-sm text-center"
                      aria-label={`Book ${service.title} service`}
                    >
                      Book Now
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={handleScrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-gray-800 hover:bg-goldenrod hover:text-white focus:outline-none focus:ring-2 focus:ring-goldenrod transition-all duration-300 z-30"
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>

      {/* Font Styles and Animations */}
      <style>{`
        @keyframes sparkle {
          0% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(0.5); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes ripple {
          0% { transform: scale(0); opacity: 0.3; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        .animate-sparkle { animation: sparkle infinite ease-in-out; }
        .animate-bounce-slow { animation: bounce-slow 4s infinite ease-in-out; }
        .animate-float { animation: float 8s infinite ease-in-out; }
        .animate-pulse { animation: pulse 2s infinite ease-in-out; }
        .animate-ripple { animation: ripple 0.6s ease-out; }
        .animate-wiggle { animation: wiggle 1s infinite ease-in-out; }
        .font-inter {
          font-family: 'Inter', system-ui, sans-serif;
        }
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
        .text-goldenrod {
          color: #D4A017;
        }
      `}</style>
    </section>
  );
};

export default ServicesPage;