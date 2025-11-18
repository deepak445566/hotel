import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Rooms() {
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const navigate = useNavigate();

  const rooms = [
    {
      id: 1,
      type: "Non-AC Room",
      price: "₹1,500/-",
      img:"/images/room3.jpg",
      description: "Comfortable non-AC rooms with all basic amenities for a pleasant stay. Perfect for budget-conscious travelers.",
      features: ["2 Guests", "Free WiFi", "Attached Bathroom", "TV"],
      popular: false,
      link: "/nonac"
    },
    {
      id: 2,
      type: "AC Room",
      price: "₹2,500/-",
      img:"/images/room5.jpg",
      description: "Premium AC rooms with modern amenities and climate control for ultimate comfort. Includes all luxury features.",
      features: ["2 Guests", "Free WiFi", "AC", "Attached Bathroom"],
      popular: true,
      link: "/ac"
    }
  ];

  const handleBookNow = (roomLink) => {
    navigate(roomLink);
  };

  return (
    <div className="bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Compact Header */}
        <div className="text-center mb-12" id='room'>
          <h2 className="text-5xl font-bold text-gray-800 mb-2 big">ROOMS & SUITES</h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-md mx-auto">
            Comfortable accommodations for every traveler
          </p>
        </div>

        {/* Compact Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {rooms.map((room) => (
            <div 
              key={room.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
              onMouseEnter={() => setHoveredRoom(room.id)}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              {/* Popular Badge */}
              {room.popular && (
                <div className="absolute top-3 left-3 z-10">
                  <div className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    POPULAR
                  </div>
                </div>
              )}

              {/* Room Image */}
              <div className="h-68 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                <div className="w-full h-full flex items-center justify-center">
                 <img src={room.img} className='h-full w-full object-cover' alt={room.type}/>
                </div>
                
                {/* Price Badge */}
                
              </div>

              {/* Room Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-bold text-gray-800">{room.type}</h4>
                  <div className="flex text-amber-400 text-sm">
                    {"★".repeat(4)}<span className="text-gray-300">★</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {room.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {room.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Book Button */}
                <button 
                  onClick={() => handleBookNow(room.link)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    hoveredRoom === room.id 
                      ? 'bg-[#B56952] text-white shadow-md transform -translate-y-0.5' 
                      : 'bg-[#B56952] text-white'
                  }`}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

      
      </div>
    </div>
  );
}

export default Rooms;