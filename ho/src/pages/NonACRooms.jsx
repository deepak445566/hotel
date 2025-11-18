import React from 'react';

const NonACRooms = () => {
  const rooms = [
    {
      type: "2 Person Room",
      capacity: "2",
      image: "/images/room2.jpg",
      price: "₹1,250",
      features: ["Single Bed", "Study Table", "Wardrobe", "Free WiFi"],
      size: "120 sq ft"
    },
    {
      type: "4 Person Room",
      capacity: "4",
      image: "/images/room4.jpg",
      price: "₹2,150",
      features: ["2 Double Beds", "Study Area", "Storage Space", "Free WiFi"],
      size: "180 sq ft"
    },
    {
      type: "7 Person Room",
      capacity: "7",
      image: "/images/room3.jpg",
      price: "₹3,150",
      features: ["Multiple Beds", "Common Area", "Large Wardrobe", "Free WiFi"],
      size: "250 sq ft"
    }
  ];

  // BEST METHOD → Opens Phone Dialer
  const handleCallNow = () => {
    window.location.href = "tel:+918487913449";
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-4 big">
          Non-AC Rooms
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Comfortable and affordable accommodation options for students and working professionals
        </p>
        <div className="w-24 h-1 bg-[#B56952] mx-auto mt-6"></div>
      </div>

      {/* Rooms Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Room Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.type}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />

                {/* Capacity Badge */}
                <div className="absolute top-4 right-4 bg-[#B56952] text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {room.capacity} Person
                </div>
              </div>

              {/* Room Content */}
              <div className="p-6">
                {/* Room Type and Size */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-black mb-2">
                    {room.type}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Room Size: {room.size}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-black font-semibold mb-3">Room Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {room.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-[#B56952] rounded-full"></div>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price + Button */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-gray-600 text-sm">Starting from</p>
                    <p className="text-3xl font-bold text-[#B56952]">
                      {room.price}
                      <span className="text-sm text-gray-600 font-normal">/month</span>
                    </p>
                  </div>

                  {/* Call Now Button */}
                  <button
                    onClick={handleCallNow}
                    className="bg-[#B56952] hover:bg-[#A55A45] text-white px-4 lg:px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>Call Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Box */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-black mb-4">
                Why Choose Our Non-AC Rooms?
              </h2>

              <div className="space-y-3">
                {[
                  "Perfect natural ventilation and air circulation",
                  "Energy efficient and environmentally friendly",
                  "Comfortable in moderate weather conditions",
                  "Affordable pricing for budget-conscious individuals",
                  "Well-maintained and clean facilities",
                  "24/7 security and maintenance support",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#B56952] rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">Quick Contact</h3>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#B56952] rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm">Call us at</p>
                    <p className="text-black font-semibold">+91 8487913449</p>
                  </div>
                </div>

                <button
                  onClick={handleCallNow}
                  className="w-full bg-[#B56952] hover:bg-[#A55A45] text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Call Now for Booking
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            📞 <strong>Call now to check availability and book your room!</strong>
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Limited rooms available. Book in advance to secure your spot.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NonACRooms;