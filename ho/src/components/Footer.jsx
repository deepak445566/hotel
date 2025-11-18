import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#FFF8ED] pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* BRAND */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-amber-600 mb-4">
              Shree Gajanan Maharaj Sansthan
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A peaceful retreat near the holy Omkareshwar Temple — where
              devotion meets comfort and tradition meets modern hospitality.
            </p>
            <div className="flex items-center space-x-2 text-amber-500">
              <span>🕉️</span>
              <span className="text-sm">Serving Devotees with Devotion</span>
              <span>🙏</span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Rooms", path: "/rooms" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact", path: "/contact" },
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href={item.path}
                    className="text-gray-600 hover:text-amber-600 transition-colors flex items-center space-x-2"
                  >
                    <span>•</span>
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Contact Info</h3>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start space-x-3">
                <span className="text-amber-500 mt-1">📍</span>
                <div>
                  <p className="font-medium text-gray-800">Bhakt Niwas Address:</p>
                  <p className="text-sm">Omkareshwar Rd, Brahmapuri</p>
                  <p className="text-sm">Madhya Pradesh - 450554</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-amber-500">📞</span>
                <div>
                  <p className="font-medium text-gray-800">+91 80056 02175</p>
                  <p className="text-sm text-gray-500">24/7 Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-amber-200 my-8"></div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Shree Gajanan Maharaj Sansthan. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Made with ❤️ for devotees
            </p>
          </div>

          <div className="flex gap-6 text-sm">
            <a
              href="/privacy-policy"
              className="text-gray-600 hover:text-amber-600 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-gray-600 hover:text-amber-600 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;