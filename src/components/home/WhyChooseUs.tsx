
export default function WhyChooseUsImages() {
  return (
    <div className="relative flex flex-col lg:flex-row justify-between items-center px-6 lg:px-24 py-16 bg-white">
      {/* Text Section */}
      <div className="lg:w-1/2 text-left">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          WHY SHOULD YOU CHOOSE <span className="text-yellow-500">US</span>?
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          Choosing <span className="font-semibold">Blissful Occasions</span> ensures an exceptional event
          Management experience. Our team brings unmatched expertise and creativity,
          turning your vision into reality with meticulous attention to detail. We offer
          personalized planning tailored to your unique needs and preferences,
          ensuring every event is a true reflection of your style. Our budget-friendly
          packages provide outstanding value without compromising on quality, allowing
          you to host memorable occasions within your budget.
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-md shadow-md font-semibold hover:bg-indigo-700 transition ">
          VIEW MORE
        </button>
      </div>

      {/* Image Section */}
      <div className="lg:w-1/2 mt-12 lg:mt-0 relative flex justify-center items-center">
        <div className="grid grid-cols-2 gap-4 relative z-10">
          <img
            src="/images/Rectangle40.jpg"
            alt="image1"
            className="rounded-lg w-40 h-40 object-cover shadow-lg"
          />
          <img
            src="/images/Rectangle41.jpg"
            alt="image2"
            className="rounded-lg w-40 h-40 object-cover shadow-lg"
          />
          <img
            src="/images/Rectangle42.jpg"
            alt="image3"
            className="rounded-lg w-40 h-45 object-cover shadow-lg"
          />
          <img
            src="/images/Rectangle43.jpg"
            alt="image4"
            className="rounded-lg w-44 h-46 object-cover shadow-lg"
          />
        </div>

        {/* Badge */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-black text-white rounded-full flex flex-col justify-center items-center shadow-xl border-4 border-white z-20">
          <span className="text-2xl font-bold">6+</span>
          <span className="text-xs text-center leading-tight">YEARS<br />EXPERIENCE</span>
        </div>
      </div>
    </div>
  );
}
//             </div>
//           ))}
//         </div>