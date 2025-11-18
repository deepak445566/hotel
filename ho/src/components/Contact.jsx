import React from "react";

const Contact = () => {
  return (
    <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-16 px-4">
      <div className="max-w-6xl mx-auto" id="contact">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 big">
            Contact Us
          </h2>
          <p className="text-gray-600 text-lg">Get in touch for your spiritual stay</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left Side - Contact Info */}
          <div className="space-y-8">
            
            {/* Main Contact Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100">
              
              {/* Contact Header */}
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-amber-600 text-xl">📞</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Contact Information</h3>
                  <p className="text-gray-500">Reach out for bookings & inquiries</p>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                
                {/* Phone */}
                <div className="flex items-center space-x-4 p-4 bg-amber-50 rounded-xl">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">📞</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Phone Number</p>
                    <p className="text-gray-800 font-bold text-lg">+91 80056 02175</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600">📍</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Address</p>
                    <p className="text-gray-800 font-bold">
                      Shree Gajanan Maharaj Sansthan<br />
                      Mamleshwar Road, Brahmapuri<br />
                      Omkareshwar, Madhya Pradesh
                    </p>
                  </div>
                </div>

                {/* Timings */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white rounded-xl border border-amber-200">
                    <div className="text-green-500 text-lg mb-2">🟢</div>
                    <p className="text-gray-600 text-sm">Check-in</p>
                    <p className="text-amber-600 font-bold">12:00 PM</p>
                  </div>
                  <div className="text-center p-4 bg-white rounded-xl border border-amber-200">
                    <div className="text-red-500 text-lg mb-2">🔴</div>
                    <p className="text-gray-600 text-sm">Check-out</p>
                    <p className="text-amber-600 font-bold">11:00 AM</p>
                  </div>
                </div>

              </div>

              {/* CTA Button */}
              <div className="mt-8">
                <a
                  href="tel:+918005602175"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-bold text-lg text-center block transition-all duration-300 hover:shadow-lg"
                >
                  Call Now to Book
                </a>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-amber-100 rounded-2xl p-6 text-center">
              <div className="flex items-center justify-center space-x-3 text-amber-700 mb-2">
                <span>🕉️</span>
                <span className="font-semibold">24/7 Available for Devotees</span>
                <span>🙏</span>
              </div>
              <p className="text-amber-600 text-sm">
                We're always here to assist with your spiritual journey
              </p>
            </div>

          </div>

          {/* Right Side - Map */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Our Location</h3>
              <p className="text-gray-600">Find us near Omkareshwar Temple</p>
            </div>
            
            <div className="w-full h-96 rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7385.955920619622!2d76.153049!3d22.240915!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962bceb76285217%3A0xd373f485e7c433fb!2sShree%20Gajanan%20Maharaj%20Sansthan%2C%20Omkareshwar!5e0!3m2!1sen!2sin!4v1763454367865!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="mt-4 text-center">
              <a
                href="https://maps.google.com/maps?q=Shree+Gajanan+Maharaj+Sansthan+Omkareshwar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-amber-600 hover:text-amber-700 font-semibold"
              >
                <span>📍</span>
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;