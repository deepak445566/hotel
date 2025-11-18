import React, { useState } from "react";

const TestimonialsCarousel = () => {
  const testimonials = [
    {
      id: 1,
      text: "Very helpful staff and clean rooms. We felt blessed during our stay.",
      author: "Suman",
      location: "Bhopal"
    },
    {
      id: 2,
      text: "Peaceful stay and warm seva — perfect location for darshan at Omkareshwar Temple.",
      author: "Ramesh",
      location: "Indore"
    },
    {
      id: 3,
      text: "Very helpful staff and clean rooms. We felt blessed during our stay.",
      author: "Suman",
      location: "Bhopal"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-12 px-4" style={{ backgroundColor: "#B56952" }}>
      <div className="max-w-xl mx-auto"> {/* Smaller width */}

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            What Devotees Say
          </h2>
          <p className="text-amber-100 text-base">Hear from our blessed guests</p>
        </div>

        {/* Carousel */}
        <div className="relative">

          {/* Card */}
          <div className="bg-white rounded-2xl p-6 shadow-xl transform hover:scale-[1.03] transition-all duration-300">
            <div className="text-center">

              {/* Stars */}
              <div className="flex justify-center mb-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="relative mb-6">
                <span className="absolute -top-3 -left-2 text-3xl text-amber-100">❝</span>
                <p className="text-gray-700 text-lg leading-relaxed italic px-4">
                  {testimonials[currentTestimonial].text}
                </p>
                <span className="absolute -bottom-3 -right-2 text-3xl text-amber-100">❞</span>
              </div>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900 text-lg">
                  {testimonials[currentTestimonial].author}
                </p>
                <p className="text-gray-500 text-xs flex items-center justify-center">
                  <span className="w-2 h-2 bg-[#B56952] rounded-full mr-2"></span>
                  {testimonials[currentTestimonial].location}
                </p>
              </div>
            </div>
          </div>

          {/* Arrow Buttons (Smaller) */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-3 w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-amber-50 transition"
          >
            <span className="text-xl text-[#B56952]">←</span>
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-3 w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-amber-50 transition"
          >
            <span className="text-xl text-[#B56952]">→</span>
          </button>

          {/* Dots */}
          <div className="flex justify-center space-x-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? "bg-white" : "bg-amber-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Note (Smaller) */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center space-x-2 text-amber-100">
            <span className="text-xl">🕉️</span>
            <span className="text-xs italic">Experience the divine comfort</span>
            <span className="text-xl">🙏</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsCarousel;