import React from 'react';

function Images() {
  const [stopScroll, setStopScroll] = React.useState(false);
  
  const galleryData = [
    {
        title: "Temple View",
        image: "/images/room1.jpg",
    },
    {
        title: "Narmada Ghats",
        image: "/images/img3.jpg",
    },
    {
        title: "Peaceful Rooms",
        image: "/images/room3.jpg",
    },
    {
        title: "Morning Aarti",
        image: "/images/img5.jpg",
    },
    {
        title: "Sattvik Meals",
        image: "/images/img13.jpg",
    },
    {
        title: "Devotee Stay",
        image: "/images/img14.jpg",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-20 pb-16">
        
        {/* Header - UPPER */}
        <div className="text-center mb-16" id='image'>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight big">
           Hotel & Temple Moments
          </h1>
        </div>

        {/* Content - NICHE */}
        <div className=" items-center">
          
        

          {/* Right Side - Auto Scroll Gallery */}
          <div className="relative">
            <style>{`
              .marquee-inner {
                animation: marqueeScroll linear infinite;
              }

              @keyframes marqueeScroll {
                0% {
                  transform: translateX(0%);
                }
                100% {
                  transform: translateX(-50%);
                }
              }
            `}</style>

            <div 
              className="overflow-hidden w-full relative" 
              onMouseEnter={() => setStopScroll(true)} 
              onMouseLeave={() => setStopScroll(false)}
            >
              <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-amber-50 to-transparent" />
              <div 
                className="marquee-inner flex w-fit" 
                style={{ 
                  animationPlayState: stopScroll ? "paused" : "running", 
                  animationDuration: galleryData.length * 3500 + "ms" 
                }}
              >
                <div className="flex">
                  {[...galleryData, ...galleryData].map((card, index) => (
                    <div key={index} className="w-74 mx-4 h-80 relative group hover:scale-95 transition-all duration-300 rounded-2xl">
                      <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center">
                       
                          <img src={card.image} className='h-full w-full rounded-2xl'/>
                        
                      </div>
                    
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-amber-50 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Images;