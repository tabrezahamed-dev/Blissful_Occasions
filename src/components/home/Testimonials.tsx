import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Karthik",
      role: "CEO",
      quote: "We entrusted Blissful Occasions with our company's annual gala, and they exceeded our expectations in every way. From the initial planning stages to the final execution, their team was professional, attentive, and incredibly creative.",
      rating: 5,
      image: "/images/test3.avif"
    },
    {
      id: 2,
      name: "Ragnar",
      role: "Wedding Planner",
      quote: "Blissful Occasions made our wedding dreams come true! Their team handled every detail with such care and precision. The decor was breathtaking, the timeline flawless.",
      rating: 5,
      image: "/images/testt.avif"
    },
    {
      id: 3,
      name: "Daemon",
      role: "Marketing Director",
      quote: "Our product launch event was a massive success thanks to Blissful Occasions. Their innovative concepts and military-precision execution left our clients thoroughly impressed.",
      rating: 5,
      image: "/images/daemon.jpg"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  // Removed unused 'direction' state
  const [isHovering, setIsHovering] = useState(false);

  const handlePrev = () => {
    // Removed 'setDirection' call
    setActiveIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    // Removed 'setDirection' call
    setActiveIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovering) handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <section className="relative py-24 md:py-32 bg-[#F5F5F5] overflow-hidden font-sf-pro">
      {/* Decorative elements with parallax-like effect */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-gray-200 rounded-full filter blur-3xl opacity-20 animate-float-slow" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-gray-200 rounded-full filter blur-3xl opacity-20 animate-float" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold text-[#1F2937] leading-tight">
            <span className="block">Let Our Clients</span>
            <span className="block mt-2 text-[#1F2937]">Speak for Us</span>
          </h2>
        </div>

        <div
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Navigation Buttons */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 z-20 group"
            aria-label="Previous testimonial"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 shadow-lg flex items-center justify-center text-[#1F2937] group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
              <ChevronLeft size={24} strokeWidth={2} />
            </div>
          </button>

          {/* Testimonial Card */}
          <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white bg-opacity-70 backdrop-blur-md border border-gray-100 p-16 min-h-[500px]">
            {/* Subtle Watermark Pattern */}
            <div className="absolute inset-0 opacity-5 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1" className="repeat-pattern">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>

            <div className={`flex flex-col items-center justify-center text-center space-y-8 animate-slideIn`}>
              {/* Headshot */}
              <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-gray-200 shadow-md">
                <img
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Quote */}
              <blockquote className="text-xl font-light text-[#1F2937] max-w-3xl leading-relaxed">
                “{testimonials[activeIndex].quote}”
              </blockquote>

              {/* Rating */}
              <div className="flex items-center justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#D4AF37" stroke="#D4AF37" strokeWidth="1">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Name and Role */}
              <div>
                <h3 className="text-2xl font-semibold text-[#1F2937] tracking-wide">
                  {testimonials[activeIndex].name}
                </h3>
                <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 z-20 group"
            aria-label="Next testimonial"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 shadow-lg flex items-center justify-center text-[#1F2937] group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
              <ChevronRight size={24} strokeWidth={2} />
            </div>
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-10 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  // Removed 'setDirection' call
                  setActiveIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'bg-[#D4AF37] scale-125' : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        @keyframes slideIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(10px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(10px) translateX(-10px); }
        }
        .animate-slideIn {
          animation: slideIn 0.8s ease-out forwards;
        }
        .animate-float-slow {
          animation: floatSlow 12s ease-in-out infinite;
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .font-sf-pro {
          font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .repeat-pattern {
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23D4AF37' stroke-width='1'%3E%3Cpath d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/%3E%3C/svg%3E");
          background-repeat: repeat;
          background-size: 40px 40px;
          width: 100%;
          height: 100%;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;