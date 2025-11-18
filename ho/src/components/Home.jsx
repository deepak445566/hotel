import React from 'react'

function Home() {
  return (
    <div className="min-h-[85vh] relative py-1">
      {/* Background Image with reduced opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-black  bg-opacity-20"
        style={{
          backgroundImage: 'url("/images/103.jpg")' // Yahan apni image ka path daalein
        }}
      >
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/34 "></div>
      </div>
      
      {/* Text Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] text-center px-4 mt-10">
        <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 big">
     Shree Gajanan<span className='text-[#e07859]'> Maharaj Sansthan</span> — Bhakt Niwas, Omkareshwar
        </h1>
        <p className=" text-md lg:text-lg  text-white max-w-4xl mb-8 mont">
        A peaceful & affordable spiritual stay near the sacred Omkareshwar Jyotirlinga Temple. Clean AC/Non-AC rooms, pure vegetarian meals & warm seva for devotees.


        </p>
        <button className="bg-[#B56952] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 big">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Home