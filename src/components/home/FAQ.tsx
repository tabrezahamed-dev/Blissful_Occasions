import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, Sparkles, Gem, Globe, Brush, CalendarClock, HeartHandshake } from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  icon: React.ReactNode;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: 'What sets Blissful Occasions apart?',
    answer: 'We craft emotion-driven experiences, seamlessly blending creativity, elegance, and personalization to create timeless memories.',
    icon: <Gem className="text-gray-600" size={24} />
  },
  {
    id: 2,
    question: 'Can I customize my event package?',
    answer: 'Absolutely, our packages are tailored to your vision, from minimalist elegance to opulent grandeur.',
    icon: <Brush className="text-gray-600" size={24} />
  },
  {
    id: 3,
    question: 'Do you accommodate last-minute bookings?',
    answer: 'Yes, subject to availability, we transform urgency into flawless execution with precision and care.',
    icon: <CalendarClock className="text-gray-600" size={24} />
  },
  {
    id: 4,
    question: 'Are bridal makeup trials available?',
    answer: 'Yes, our professional trials ensure your look is perfectly aligned with your vision and event theme.',
    icon: <Sparkles className="text-gray-600" size={24} />
  },
  {
    id: 5,
    question: 'Do you plan destination events?',
    answer: 'We excel in global events, orchestrating logistics and local details with unmatched expertise.',
    icon: <Globe className="text-gray-600" size={24} />
  },
  {
    id: 6,
    question: 'Who are your vendor partners?',
    answer: 'We partner with elite professionals, from renowned chefs to expert choreographers, to elevate every detail.',
    icon: <HeartHandshake className="text-gray-600" size={24} />
  }
];

const FAQSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className="relative px-6 py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
      aria-labelledby="faq-heading"
    >
      {/* Subtle frosted glass background effect */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm" />
      
      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2
            id="faq-heading"
            className="text-4xl md:text-5xl font-semibold text-gray-900 font-sf-pro tracking-tight animate-pulse-subtle"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-600 font-sf-pro max-w-md mx-auto">
            Discover everything you need for an extraordinary event.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={activeIndex === index}
              onToggle={() => toggleFAQ(index)}
              index={index}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes subtlePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.015); opacity: 0.98; }
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-pulse-subtle {
          animation: subtlePulse 4s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .font-sf-pro {
          font-family: 'SF Pro Display', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .underline-slide {
          position: relative;
          display: inline-block;
        }
        .underline-slide::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #374151;
          transition: width 0.3s ease-in-out;
        }
        .underline-slide:hover::after {
          width: 100%;
        }
      `}</style>
    </section>
  );
};

interface FAQItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const FAQItem: React.FC<FAQItemProps> = ({ faq, isOpen, onToggle, index }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div
      className={`relative bg-white/90 backdrop-blur-md rounded-2xl border border-gray-100/50 overflow-hidden transition-all duration-700 ease-in-out ${
        isOpen ? 'shadow-xl' : 'shadow-sm hover:shadow-lg hover:-translate-y-1'
      } animate-fade-in-up`}
      style={{ animationDelay: `${index * 100}ms` }}
      aria-expanded={isOpen}
    >
      <button
        className="w-full text-left px-6 py-5 flex items-center justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
        onClick={onToggle}
        aria-controls={`faq-content-${faq.id}`}
        aria-expanded={isOpen}
      >
        <div className="flex items-center space-x-4">
          <span
            className={`transition-transform duration-400 ease-in-out ${
              isOpen ? 'scale-110 text-gray-800' : 'text-gray-600'
            }`}
          >
            {faq.icon}
          </span>
          <h3
            className={`text-lg md:text-xl font-medium font-sf-pro ${
              isOpen ? 'text-gray-900' : 'text-gray-800'
            } transition-colors duration-300`}
          >
            {faq.question}
          </h3>
        </div>
        <div
          className={`transition-transform duration-400 ease-in-out ${
            isOpen ? 'rotate-180 text-gray-800' : 'text-gray-600'
          }`}
        >
          {isOpen ? (
            <ChevronUp size={24} className="transition-all duration-400" />
          ) : (
            <ChevronDown size={24} className="transition-all duration-400 group-hover:text-gray-800" />
          )}
        </div>
      </button>

      <div
        ref={contentRef}
        id={`faq-content-${faq.id}`}
        className="overflow-hidden transition-all duration-700 ease-in-out"
        style={{ height: `${height}px` }}
      >
        <div className="px-6 pb-6 text-gray-600 text-base font-sf-pro leading-relaxed">
          {faq.answer}
          {isOpen && (
            <div className="mt-4 pt-4 border-t border-gray-100/50">
              <a
                href="#contact"
                className="text-sm text-gray-500 hover:text-gray-800 underline-slide transition-colors duration-300"
              >
                Need more details? Contact us.
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQSection;