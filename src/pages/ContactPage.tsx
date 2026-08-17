import React, { useState, useEffect, useRef } from 'react';
import { Facebook, Instagram, Send, Mail, Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_999z6ns';
const EMAILJS_TEMPLATE_ID = 'template_75kxqor';
const EMAILJS_PUBLIC_KEY = 'rJgMfAXpbEF-7jMQK';

// Sample country codes
const countryCodes = [
  { code: '+1', name: 'USA' },
  { code: '+44', name: 'UK' },
  { code: '+91', name: 'India' },
  { code: '+86', name: 'China' },
  { code: '+61', name: 'Australia' },
];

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
          className={`${
            (char === 'T' && i === 7 && currentTextIndex === 0) ||
            (char === 'U' && i === 10 && currentTextIndex === 1) ||
            (char === 'Y' && i === 11 && currentTextIndex === 2)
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

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
    countryCode: '+91'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inputStates, setInputStates] = useState({
    firstName: { isFocused: false, hasValue: false },
    lastName: { isFocused: false, hasValue: false },
    phone: { isFocused: false, hasValue: false },
    message: { isFocused: false, hasValue: false }
  });
  const [submissionState, setSubmissionState] = useState<'success' | 'error' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name !== 'email' && name !== 'countryCode') {
      setInputStates(prev => ({
        ...prev,
        [name as keyof typeof inputStates]: { ...prev[name as keyof typeof inputStates], hasValue: value.length > 0 }
      }));
    }
  };

  const handleFocus = (name: keyof typeof inputStates) => {
    setInputStates(prev => ({
      ...prev,
      [name]: { ...prev[name], isFocused: true }
    }));
  };

  const handleBlur = (name: keyof typeof inputStates) => {
    setInputStates(prev => ({
      ...prev,
      [name]: { ...prev[name], isFocused: false }
    }));
  };

  const handlePhoneKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const char = e.key;
    if (char !== 'Backspace' && !/^[0-9]$/.test(char)) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionState(null);

    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: `${formData.countryCode}${formData.phone}`,
          email: formData.email,
          message: formData.message
        }
      );

      if (response.status === 200) {
        setSubmissionState('success');
        setTimeout(() => {
          setSubmissionState(null);
          setFormData({
            firstName: '',
            lastName: '',
            phone: '',
            email: '',
            message: '',
            countryCode: '+91'
          });
          setInputStates({
            firstName: { isFocused: false, hasValue: false },
            lastName: { isFocused: false, hasValue: false },
            phone: { isFocused: false, hasValue: false },
            message: { isFocused: false, hasValue: false }
          });
          setIsSubmitting(false);
        }, 5000);
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      setSubmissionState('error');
      setTimeout(() => {
        setSubmissionState(null);
        setIsSubmitting(false);
      }, 5000);
    }
  };

  // Hero Section Scroll Animation
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const patternY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // Sparkle and orb particles for right panel
  const sparkles = Array.from({ length: window.innerWidth < 640 ? 5 : 8 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    size: Math.random() * 2 + 1,
    isStar: Math.random() > 0.5,
    color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#6366f1' : '#facc15'
  }));
  const orbs = Array.from({ length: window.innerWidth < 640 ? 2 : 4 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    size: Math.random() * 10 + 10,
    color: i % 3 === 0 ? 'rgba(79, 70, 229, 0.3)' : i % 3 === 1 ? 'rgba(255, 255, 255, 0.3)' : 'rgba(250, 204, 21, 0.3)'
  }));

  const heroTexts = ["Get in Touch", "Connect with Us", "We’re Here for You"];

  return (
    <div className="min-h-screen bg-white flex flex-col">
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
        <div className="relative z-10 text-center px-6 sm:px-8 max-w-5xl mx-auto py-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-playfair font-bold text-gray-900 mb-6 leading-none tracking-tight"
              style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.05)' }}
            >
              <span className="inline-block">
                <ContinuousTypingEffect texts={heroTexts} />
              </span>
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mt-4 leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              whileHover={{ color: "#374151", transition: { duration: 0.2 } }}
            >
              Reach out to our team for personalized event solutions. Let’s make your vision a reality.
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

      {/* Contact Section */}
      <div className="px-4 sm:px-6 py-10 flex flex-col items-center justify-center">
        <div className="max-w-6xl w-full flex flex-col md:flex-row gap-6 md:gap-12 items-start">
          {/* Contact Form */}
          <div className="w-full md:w-7/12">
            <form onSubmit={handleSubmit} className="mx-auto max-w-[calc(100%-2rem)] md:max-w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <label className="block font-medium text-sm sm:text-base text-gray-800 mb-2">First Name<span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleChange}
                    onFocus={() => handleFocus('firstName')}
                    onBlur={() => handleBlur('firstName')}
                    required 
                    placeholder="" 
                    className="w-full px-2.5 md:px-3 py-2.5 md:py-3.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500 min-h-[48px] md:min-h-[56px] text-base md:text-lg placeholder-opacity-50 focus:placeholder-opacity-0"
                  />
                </div>

                <div>
                  <label className="block font-medium text-sm sm:text-base text-gray-800 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName" 
                    value={formData.lastName} 
                    onChange={handleChange}
                    onFocus={() => handleFocus('lastName')}
                    onBlur={() => handleBlur('lastName')}
                    placeholder="" 
                    className="w-full px-2.5 md:px-3 py-2.5 md:py-3.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500 min-h-[48px] md:min-h-[56px] text-base md:text-lg placeholder-opacity-50 focus:placeholder-opacity-0"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <label className="block font-medium text-sm sm:text-base text-gray-800 mb-2">Phone Number<span className="text-red-500">*</span></label>
                  <div className="flex">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-l-md px-2 py-2.5 md:py-3.5 focus:outline-none focus:border-indigo-500 text-base md:text-lg bg-white"
                    >
                      {countryCodes.map(({ code, name }) => (
                        <option key={code} value={code}>{`${code} (${name})`}</option>
                      ))}
                    </select>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange}
                      onFocus={() => handleFocus('phone')}
                      onBlur={() => handleBlur('phone')}
                      onKeyPress={handlePhoneKeyPress}
                      required 
                      pattern="[0-9]*"
                      inputMode="numeric"
                      placeholder="Enter Phone Number" 
                      className="flex-1 px-2.5 md:px-3 py-2.5 md:py-3.5 border border-l-0 border-gray-300 rounded-r-md focus:outline-none focus:border-indigo-500 min-h-[48px] md:min-h-[56px] text-base md:text-lg placeholder-opacity-50 focus:placeholder-opacity-0"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-medium text-sm sm:text-base text-gray-800 mb-2">E-Mail<span className="text-red-500">*</span></label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange}
                    required 
                    placeholder=""
                    className="w-full px-2.5 md:px-3 py-2.5 md:py-3.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500 min-h-[48px] md:min-h-[56px] text-base md:text-lg placeholder-opacity-50 focus:placeholder-opacity-0"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block font-medium text-sm sm:text-base text-gray-800 mb-2">Your Message<span className="text-red-500">*</span></label>
                <textarea 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  rows={5} 
                  required 
                  placeholder="Enter Here." 
                  className="w-full px-2.5 md:px-3 py-2.5 md:py-3.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500 text-base md:text-lg placeholder-opacity-50 focus:placeholder-opacity-0"
                />
              </div>
              <div className="flex justify-center relative">
                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="relative overflow-hidden w-full max-w-sm sm:w-72 px-8 py-3 bg-indigo-800 text-white font-semibold font-sans tracking-tight rounded-md group transition-all min-h-[56px] flex items-center justify-center text-lg disabled:opacity-50"
                  style={{ boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.1)' }}
                >
                  <span className="relative z-10 flex items-center gap-2" >
                    {submissionState === 'success' ? (
                      <>
                        Thank you! <Check size={20} />
                      </>
                    ) : submissionState === 'error' ? (
                      <>
                        Failed, try again <Check size={20} />
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Panel */}
          <div className="w-full md:w-5/12 relative">
            <div className="rounded-lg shadow-md overflow-hidden">
              <div className="bg-[#061c3d] text-white p-4 sm:p-6 rounded-t-lg relative">
                <motion.div
                  className="absolute inset-0 opacity-15"
                  animate={{
                    background: [
                      'radial-gradient(circle at 30% 30%, rgba(79, 70, 229, 0.1), rgba(255, 255, 255, 0.1))',
                      'radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.1), rgba(79, 70, 229, 0.1))',
                      'radial-gradient(circle at 30% 30%, rgba(79, 70, 229, 0.1), rgba(255, 255, 255, 0.1))'
                    ]
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
                {sparkles.map(sparkle => (
                  <motion.div
                    key={sparkle.id}
                    className={`absolute ${sparkle.isStar ? 'star-shape' : 'rounded-full'}`}
                    style={{
                      left: `${sparkle.x}%`,
                      top: `${sparkle.y}%`,
                      width: `${sparkle.size}px`,
                      height: `${sparkle.size}px`,
                      backgroundColor: sparkle.color
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 0.8, 0]
                    }}
                    transition={{
                      duration: window.innerWidth < 640 ? 1.2 : 1.5,
                      repeat: Infinity,
                      delay: sparkle.delay,
                      ease: 'easeInOut'
                    }}
                  />
                ))}
                {orbs.map(orb => (
                  <motion.div
                    key={orb.id}
                    className="absolute rounded-full"
                    style={{
                      left: `${orb.x}%`,
                      top: `${orb.y}%`,
                      width: `${orb.size}px`,
                      height: `${orb.size}px`,
                      backgroundColor: orb.color
                    }}
                    animate={{
                      translateX: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50],
                      translateY: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      delay: orb.delay,
                      ease: 'easeInOut'
                    }}
                  />
                ))}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
                  style={{ width: window.innerWidth < 640 ? '6rem' : '12rem', height: window.innerWidth < 640 ? '6rem' : '12rem' }}
                  animate={{
                    scale: [0, 2],
                    opacity: [0.2, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: 'easeOut'
                  }}
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.05, color: '#c7d2fe' }}
                  className="transition-colors"
                >
                  <h3 className="text-lg sm:text-xl font-bold mb-4">Address</h3>
                  <p className="mb-4 sm:mb-6 text-sm sm:text-base">33rd Street, GKM Colony,<br />Kolathur, Chennai-600082, Tamilnadu</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  whileHover={{ scale: 1.05, color: '#c7d2fe' }}
                  className="transition-colors"
                >
                  <h3 className="text-lg sm:text-xl font-bold mb-2">Phone Number</h3>
                  <p className="mb-4 sm:mb-6 text-sm sm:text-base">+91 7358569113</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  whileHover={{ scale: 1.05, color: '#c7d2fe' }}
                  className="transition-colors"
                >
                  <h3 className="text-lg sm:text-xl font-bold mb-2">Email</h3>
                  <p className="text-sm sm:text-base">Blissfuloccasions@gmail.com</p>
                </motion.div>
                <div className="absolute top-4 right-4 opacity-30">
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" className="w-6 sm:w-8 h-6 sm:h-8">
                    <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="p-4 sm:p-6 rounded-b-lg" style={{ backgroundColor: '#FAB440' }}>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="text-center text-white font-bold text-lg sm:text-xl mb-4"
                >
                  Stay Connected
                </motion.h3>
                <div className="flex justify-center gap-3 sm:gap-4">
                  {[
                    { Icon: Facebook, href: 'https://www.facebook.com/blissfuloccasions' },
                    { Icon: Instagram, href: 'https://www.instagram.com/blissfuloccasions' },
                    { Icon: Send, href: 'https://t.me/blissfuloccasions' },
                    { Icon: Mail, href: 'mailto:dummy@blissfuloccasions.com' }
                  ].map(({ Icon, href }, idx) => (
                    <motion.a
                      key={idx}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: [0, -5, 0], transition: { duration: 4, repeat: Infinity, delay: idx * 0.2 } }}
                      whileHover={{ scale: 1.1, rotate: 15, boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)' }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="w-10 sm:w-12 h-10 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-white/80"
                    >
                      <Icon size={window.innerWidth < 640 ? 18 : 20} className="text-gray-800" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Font Styles and Animations */}
      <style>{`
        @keyframes sparkle {
          0% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(0.5); }
        }
        @keyframes aurora-glow {
          0% { background: radial-gradient(circle at 30% 30%, rgba(79, 70, 229, 0.1), rgba(255, 255, 255, 0.1)); }
          50% { background: radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.1), rgba(79, 70, 229, 0.1)); }
          100% { background: radial-gradient(circle at 30% 30%, rgba(79, 70, 229, 0.1), rgba(255, 255, 255, 0.1)); }
        }
        @keyframes floating-orb {
          0% { transform: translateX(0) translateY(0); }
          50% { transform: translateX(25px) translateY(-25px); }
          100% { transform: translateX(0) translateY(0); }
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
        .animate-sparkle { animation: sparkle infinite ease-in-out; }
        .animate-aurora-glow { animation: aurora-glow 10s infinite ease-in-out; }
        .animate-floating-orb { animation: floating-orb 8s infinite ease-in-out; }
        .animate-bounce-slow { animation: bounce-slow 4s infinite ease-in-out; }
        .animate-float { animation: float 8s infinite ease-in-out; }
        .animate-pulse { animation: pulse 2s infinite ease-in-out; }
        .star-shape {
          clip-path: polygon(
            50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%,
            50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%
          );
        }
        .triangle-shape {
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
        input:focus, textarea:focus { transition: border-color 0.2s ease-in-out; }
        input:placeholder-shown, textarea:placeholder-shown { transition: opacity 0.2s ease-in-out; }
        select { appearance: none; background-image: url("data:image/svg+xml;utf8,<svg fill='black' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>"); background-repeat: no-repeat; background-position: right 0.7em top 50%; background-size: 1em; }
        @media (max-width: 640px) {
          .w-24 { width: 5rem; height: 5rem; }
          .w-32 { width: 6rem; height: 6rem; }
          .w-20 { width: 4rem; height: 4rem; }
          .w-16 { width: 3.5rem; height: 3.5rem; }
          button { font-size: 0.9rem; }
        }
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
    </div>
  );
};

export default ContactPage;