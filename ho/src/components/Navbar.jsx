import React, { useState } from 'react';
import { HashLink } from 'react-router-hash-link';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', to: '#' },
    { name: 'Rooms', to: '#room' },
    { name: 'About', to: '#about' },
    { name: 'Services', to: '#faci' },
    { name: 'Gallery', to: '#image' },
    { name: 'Contact', to: '#contact' }
  ];

  const scrollWithOffset = (el) => {
    const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
    const yOffset = -80; // Adjust this value based on your navbar height
    window.scrollTo({ top: yCoordinate + yOffset, behavior: 'smooth' });
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 h-[10vh] lg:h-[15vh]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-2">
          {/* Logo */}
          <div className="flex-shrink-0">
           <img src='/images/logo.png' className='h-15 w-20 lg:h-18 lg:w-24 lg:ml-5' alt="Logo"/>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-3">
              {navItems.map((item) => (
                <HashLink
                  key={item.name}
                  to={item.to} 
                  scroll={scrollWithOffset}  
                  className="text-black big text-xl px-3 py-2 font-medium transition-colors duration-300 hover:text-amber-600"
                >
                  {item.name}
                </HashLink>
              ))}
            </div>
          </div>

       
          <div className="hidden lg:block mr-10">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
              </span>
              <span className="text-gray-800 font-semibold">+91-8005602175</span>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-600 focus:outline-none focus:text-amber-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 20" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <HashLink
                  key={item.name}
                  to={item.to}  
                  scroll={scrollWithOffset}
                  className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </HashLink>
              ))}
          
              <div className="px-3 py-2">
                <div className="flex items-center space-x-2 pt-2 border-t">
                  <span className="w-5 h-5 bg-amber-600 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                  </span>
                  <span className="text-gray-800 font-semibold">+91-8005602175</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;