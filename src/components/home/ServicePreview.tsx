import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Service } from '../../types';

const ServicePreview: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: "Corporate Events",
      description: "Professional planning for conferences, meetings, and team-building events.",
      image: "/images/corporate.jpg",
      link: "/services",
    },
    {
      id: 2,
      title: "Wedding Events",
      description: "Creating magical moments for your special day from planning to execution.",
      image: "/images/wedding.jpg",
      link: "/services",
    },
    {
      id: 3,
      title: "Outdoor Events",
      description: "Spectacular events in beautiful outdoor settings with expert coordination.",
      image: "/images/outdoor.jpg",
      link: "/Services",
    },
    {
      id: 4,
      title: "Collaborations",
      description: "Partnerships with top vendors and venues for comprehensive event solutions.",
      image: "/images/collabrations.jpg",
      link: "/services",
    }
  ];

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [sparklePositions, setSparklePositions] = useState<Array<{x: number, y: number}>>([]);

  // Create random sparkle positions
  useEffect(() => {
    const positions = Array.from({ length: 12 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100
    }));
    setSparklePositions(positions);
  }, []);

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Floating decorative elements */}
      {sparklePositions.map((pos, i) => (
        <div 
          key={i}
          className="absolute text-[#1E3A8A] opacity-50 animate-float"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            animationDuration: `${15 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 5}s`,
            fontSize: `${Math.random() > 0.7 ? '1.5rem' : '1rem'}`
          }}
        >
          <Sparkles size={20} />
        </div>
      ))}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 font-poppins">
        {/* Headline with professional styling */}
        <div className="text-center mb-20">
          <div className="inline-block relative mb-8">
            <span className="relative z-10 text-sm font-semibold text-[#6B7280] px-4 py-2">
              PREMIUM EVENT SERVICES
            </span>
            <span className="absolute -bottom-1 left-1/2 w-16 h-[2px] bg-[#1E3A8A] transform -translate-x-1/2"></span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-extrabold text-[#1F2937] mb-6 leading-tight tracking-tight [text-shadow:_0_2px_4px_rgba(0,0,0,0.1)] relative">
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">Dream Events</span><br />Become Reality
            <span className="absolute -bottom-2 left-1/2 w-24 h-1 bg-[#1E3A8A] transform -translate-x-1/2 animate-underline"></span>
          </h2>
          
          <p className="text-lg text-[#6B7280] max-w-3xl mx-auto leading-relaxed animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            Trusted by <span className="font-semibold text-[#6B7280]">500+ clients</span> worldwide to create unforgettable experiences.
          </p>
        </div>

        {/* Premium service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              isHovered={hoveredCard === service.id}
              onHover={() => setHoveredCard(service.id)}
              onLeave={() => setHoveredCard(null)}
            />
          ))}
        </div>

        {/* Irresistible CTA button with subtle gray animation */}
        <div className="text-center">
          <Link 
            to="/services" 
            className="relative inline-flex items-center justify-center px-8 py-4 font-bold text-gray-700 border border-gray-300 rounded-lg group hover:border-yellow-600 hover:text-yellow-600 hover:bg-gray-200 transition-all duration-300 overflow-hidden group-hover:scale-105"
          >
            {/* Background fill animation */}
            <span className="absolute inset-0 bg-gray-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
            
            {/* Text content */}
            <span className="relative flex items-center text-lg md:text-xl">
              <span className="mr-3">Explore All Services</span>
              <ArrowRight className="transition-all duration-300 group-hover:translate-x-2" size={20} />
            </span>
          </Link>
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(5deg); }
          50% { transform: translateY(-10px) rotate(-5deg); }
          75% { transform: translateY(-15px) rotate(3deg); }
        }
        @keyframes underline {
          0% { width: 0; }
          100% { width: 6rem; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-underline {
          animation: underline 1s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
    </section>
  );
};

interface ServiceCardProps {
  service: Service;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, isHovered, onHover, onLeave }) => {
  return (
    <div 
      className="relative h-[450px] group cursor-pointer"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Card container */}
      <div className={`relative h-full bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col justify-between ${
        isHovered ? 'shadow-xl scale-[1.03] border-blue-200' : 'group-hover:shadow-md'
      } transition-all duration-500 ease-out`}>
        {/* Image with parallax effect */}
        <div className="h-64 overflow-hidden relative">
          <div 
            className={`h-full w-full bg-cover bg-center transition-all duration-700 ease-out ${
              isHovered ? 'scale-110 brightness-110' : 'scale-100 brightness-100'
            }`} 
            style={{ backgroundImage: `url(${service.image})` }}
          ></div>
        </div>
        
        {/* Content */}
        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-2xl font-bold text-[#1F2937] mb-3 group-hover:text-blue-600 transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-gray-600 mb-6">
              {service.description}
            </p>
          </div>
          
          {/* Animated button */}
          <Link 
            to={service.link} 
            className="inline-flex items-center font-semibold text-gray-600 hover:text-gray-800 hover:underline underline-offset-4 transition-all duration-300 group/button"
          >
            <span className="mr-2">
              Discover More
            </span>
            <ChevronRight 
              size={20} 
              className="transition-all duration-300 group-hover/button:translate-x-2 group-hover/button:text-gray-800" 
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServicePreview;