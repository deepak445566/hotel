import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {

const navigate =useNavigate();


const handlebook = () =>{
  navigate("/ac")
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden" id='about'>
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200 rounded-full -translate-y-48 translate-x-48 opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-200 rounded-full translate-y-40 -translate-x-40 opacity-30"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4 big">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Sansthan — <span className="text-amber-700">Divine Bhakt</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-amber-600 font-semibold">
                Niwas near Omkareshwar Temple
              </h2>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <p className="text-md text-gray-700 leading-relaxed mont">
                Shree Gajanan Maharaj Sansthan provides peaceful, respectful accommodation for devotees visiting the Omkareshwar Jyotirlinga. Located on Mamleshwar Road in Brahmapuri, we offer simple, clean rooms, sativik meals, and warm seva close to the Narmada ghats for morning and evening aarti.
              </p>

              {/* Divider */}
              <div className="w-24 h-1 bg-amber-500 rounded-full"></div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pure Vegetarian Meals */}
                <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-100">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 text-lg">🌱</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 big">Pure Vegetarian Meals</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Hygienic, sativik meals and prasadam available for guests on request.
                  </p>
                </div>

                {/* Convenient Facilities */}
                <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-100">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-lg">🏨</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 big">Convenient Facilities</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Hot water, parking, daily housekeeping and supportive seva for devotees.
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <button onClick={handlebook} className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  View Rooms & Book Stay
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Image/Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-amber-100">
           
               <img src='/images/room1.jpg' className='rounded-xl'/>
              
              
              {/* Location Info */}
              <div className="space-y-4 mt-5">
                <div className="flex items-center space-x-3 text-amber-700">
                  <span className="text-xl">📍</span>
                  <span className="font-semibold">Mamleshwar Road, Brahmapuri</span>
                </div>
                <div className="flex items-center space-x-3 text-green-600">
                  <span className="text-xl">🌊</span>
                  <span className="font-semibold">Near Narmada Ghats</span>
                </div>
              
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;