import React from 'react';

function SpecialFeatures() {
  const features = [
    {
      icon: "📍",
      title: "Peaceful Location",
      description: "Close to the temple & Narmada ghats — perfect for aarti and morning prayers."
    },
    {
      icon: "❤️",
      title: "Seva & Hospitality",
      description: "Warm, respectful seva focused on devotion and comfort."
    },
    {
      icon: "🧹",
      title: "Clean & Hygienic",
      description: "Daily housekeeping and attention to hygiene..."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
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
                What Makes Our <span className="text-amber-700">Bhakt Niwas</span> Special
              </h1>
            </div>

            {/* Features Grid */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-amber-100">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">
                      {feature.icon}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800 big mb-2">
                        {feature.title}
                      </h2>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image/Visual */}
          <div className="relative">
           
                
                 <img src='/images/img14.jpg' className='p-3 rounded-[10vh]'/>
              
              
           
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpecialFeatures;