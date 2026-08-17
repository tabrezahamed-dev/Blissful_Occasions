import React from 'react';
import { Link } from 'react-router-dom';

const CTASection: React.FC = () => {
  return (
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
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base px-6 py-3 rounded-[999px] shadow-md transition-all duration-300"
          style={{
            borderRadius: '999px',
            clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)',
          }}
        >
          GET STARTED
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
