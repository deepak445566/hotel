import React, { useState, useEffect } from 'react';

function Facilities() {
  const facilities = [
    {
      icon: "🌱",
      title: "Pure Vegetarian Meals",
      description: "Sattvik, hygienic meals and prasadam prepared for guests and sevaks."
    },
    {
      icon: "🛕",
      title: "Darshan Support",
      description: "Local guidance for temple timings, aarti schedules and nearby ghats."
    },
    {
      icon: "🚗",
      title: "Parking & Pickup",
      description: "On-site parking and local pickup can be arranged on request."
    },
    {
      icon: "🏠",
      title: "Bhakt Niwas Room",
      description: "Ac and Non-Ac Room Kept clean for comfortable rest after darshan"
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Update visible count based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, facilities.length, visibleCount]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= facilities.length - visibleCount ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? facilities.length - visibleCount : prevIndex - 1
    );
  };

  const visibleFacilities = facilities.slice(currentIndex, currentIndex + visibleCount);

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" id='faci'>
          <h2 className="text-4xl font-bold text-gray-800 mb-4 big">OUR FACILITIES</h2>
          <p className="text-xl text-gray-600">Facilities for Devotees & Visitors</p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-amber-500 hover:bg-amber-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Right Arrow */}
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-amber-500 hover:bg-amber-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Facilities Grid/Slider */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mx-8">
            {visibleFacilities.map((facility, index) => (
              <div 
                key={currentIndex + index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 text-center border border-amber-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">{facility.icon}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-4 big">
                  {facility.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: facilities.length - visibleCount + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-amber-500' : 'bg-amber-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Facilities;