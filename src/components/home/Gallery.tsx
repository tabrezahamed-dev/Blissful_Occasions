import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const images = [
  '/images/img1.jpg',
  '/images/img2.jpg',
  '/images/img3.jpg',
  '/images/img4.jpg',
  '/images/img5.jpg',
  '/images/img6.avif',
  '/images/img7.avif',
  '/images/img8.avif',
  '/images/img9.avif',
  '/images/img10.avif',
];

const Gallery: React.FC = () => {
  const [boxCount, setBoxCount] = useState(40);

  useEffect(() => {
    const updateBoxCount = () => {
      const width = window.innerWidth;
      // Calculate box count to fit within viewport, accounting for box width (2.5px) and gap (0.4px)
      const count = Math.max(40, Math.floor(width / (2.5 + 0.4))); // Adjust for box width + gap
      setBoxCount(count);
    };

    updateBoxCount();
    window.addEventListener('resize', updateBoxCount);
    return () => window.removeEventListener('resize', updateBoxCount);
  }, []);

  return (
    <section className="py-12 bg-white overflow-x-hidden">
      <div className="text-center mb-12 px-4">
        <motion.h2
          className="text-3xl sm:text-5xl font-semibold font-sf-pro text-gray-900 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ willChange: 'opacity, transform' }}
        >
          Memorable{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
            Moments
          </span>{' '}
          Captured
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 font-sf-pro max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          Showcasing Our Finest Events
        </motion.p>
        <motion.div
          className="flex justify-center space-x-2 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-8 h-0.5 bg-gray-400 rounded-full"
              animate={{ width: [20, 32, 20], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </motion.div>
      </div>

      {/* Top film strip */}
      <div className="w-full h-8 sm:h-10 bg-gray-900 flex items-center justify-start gap-0.5 sm:gap-1 px-2 film-strip">
        {Array(boxCount).fill(0).map((_, i) => (
          <div
            key={i}
            className="w-2 sm:w-3 h-4 sm:h-5 bg-ivory rounded-sm flex-shrink-0 shadow-inner"
          />
        ))}
      </div>

      {/* Image Scroller */}
      <div className="overflow-hidden">
        <div className="whitespace-nowrap animate-scroll px-2 py-4 bg-white relative z-10">
          {[...images, ...images].map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Event photography from past work ${index + 1}`}
              className="inline-block w-48 sm:w-64 h-64 sm:h-96 object-cover rounded-xl mx-2 shadow-md"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      {/* Bottom film strip */}
      <div className="w-full h-8 sm:h-10 bg-gray-900 flex items-center justify-start gap-0.5 sm:gap-1 px-2 film-strip">
        {Array(boxCount).fill(0).map((_, i) => (
          <div
            key={i}
            className="w-2 sm:w-3 h-4 sm:h-5 bg-ivory rounded-sm flex-shrink-0 shadow-inner"
          />
        ))}
      </div>

      <style>{`
        .font-sf-pro {
          font-family: 'SF Pro Display', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .film-strip {
          background: linear-gradient(to bottom, #1f1f1f, #2a2a2a);
          position: relative;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-wrap: nowrap;
          max-width: 100%; /* Prevent overflow */
          box-sizing: border-box; /* Include padding in width */
          overflow-x: hidden; /* Hide any potential overflow */
        }
        .film-strip::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJ0lEQVQImQXBsQ0AMADDsP7/Bw0uLBa4ODg4ODg4ODg4ODg4OP4B0UcF4bR1YRYAAAAASUVORK5CYII=') repeat;
          opacity: 0.15;
        }
        .bg-ivory {
          background-color: #fffff0; /* Ivory for retro effect */
        }
        .shadow-inner {
          box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);
        }
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        /* Responsive adjustments for mobile */
        @media (max-width: 640px) {
          .film-strip {
            gap: 0.4rem;
          }
          .film-strip div {
            width: 2.5px;
            height: 4px;
          }
        }
        /* Prevent page-level horizontal scrollbar */
        body {
          overflow-x: hidden;
        }
      `}</style>
    </section>
  );
};

export default Gallery;