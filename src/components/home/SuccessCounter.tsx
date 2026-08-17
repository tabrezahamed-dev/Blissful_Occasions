import { useState, useEffect } from 'react';

const SuccessCounter = () => {
  const [counters, setCounters] = useState([
    { value: 0, target: 7, label: "Years Experience" },
    { value: 0, target: 50, label: "Annual Events" },
    { value: 0, target: 1000, label: "Projects" },
    { value: 0, target: 100, label: "Happy Clients" }
  ]);
  const [cycle, setCycle] = useState(0); // Track animation cycles

  // Counter animation with easing function
  useEffect(() => {
    const duration = 1800; // Animation duration for each cycle
    const resetDelay = 5000; // Delay between cycles
    let startTime = performance.now();
    let isResetting = false;

    const animateCounters = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (!isResetting) {
        setCounters(prev => prev.map(counter => {
          const easeValue = Math.floor(easeOutQuad(progress) * counter.target);
          return {
            ...counter,
            value: easeValue
          };
        }));
      }

      if (progress >= 1 && !isResetting) {
        isResetting = true;
        setTimeout(() => {
          // Reset counters to 0
          setCounters(prev => prev.map(counter => ({ ...counter, value: 0 })));
          // Start a new cycle
          startTime = performance.now();
          setCycle(prev => prev + 1);
          isResetting = false;
        }, resetDelay);
      }

      requestAnimationFrame(animateCounters);
    };

    requestAnimationFrame(animateCounters);

    const easeOutQuad = (t: number) => {
      return t * (2 - t);
    };

    // Cleanup animation on unmount
    return () => cancelAnimationFrame(requestAnimationFrame(animateCounters));
  }, [cycle]);

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden font-poppins">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-1/3 h-64 bg-gradient-to-r from-yellow-100 to-transparent opacity-40 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 right-0 w-1/3 h-64 bg-gradient-to-l from-orange-100 to-transparent opacity-40 rounded-full filter blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main heading section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            SUCCESSFULLY COMPLETED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
              1000+ PROJECTS
            </span>
          </h2>

          {/* Event categories with outline boxes */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 mb-16">
            {["Corporate Events", "Wedding Events", "Outdoor Events", "Collaboration"].map((item) => (
              <div 
                key={item}
                className="group relative transition-all duration-300"
              >
                <div className="px-5 py-3 border-2 border-gray-200 rounded-lg bg-white bg-opacity-70 backdrop-blur-sm 
                              transition-all duration-300 group-hover:border-yellow-400 group-hover:bg-opacity-90
                              shadow-sm group-hover:shadow-md">
                  <span className="text-lg font-medium text-gray-800 tracking-wide">
                    {item}
                  </span>
                </div>
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-yellow-400 rounded-lg opacity-0 group-hover:opacity-10 
                              transition-opacity duration-500 -z-10" />
              </div>
            ))}
          </div>
        </div>

        {/* Animated counters grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {counters.map((counter, index) => (
            <div 
              key={index}
              className="relative bg-white p-8 md:p-10 rounded-xl border border-gray-100 shadow-lg
                        hover:shadow-xl hover:bg-gray-50 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Counter value */}
              <div className="text-4xl md:text-5xl font-bold text-center mb-3 text-gray-900">
                {counter.value >= counter.target ? `${counter.target}+` : `${counter.value}`}
              </div>
              
              {/* Counter label */}
              <div className="text-lg font-medium text-center text-gray-600">
                {counter.label}
              </div>
              
              {/* Decorative corner elements */}
              <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#1E3A8A]" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#1E3A8A]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessCounter;