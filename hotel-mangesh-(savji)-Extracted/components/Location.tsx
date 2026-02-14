
import React from 'react';
import { ADDRESS, PHONE, PLUS_CODE } from '../constants';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-24 bg-[#121212] relative">
      <div className="container mx-auto px-6">
        <div className="bg-[#1a1a1a] rounded-[2rem] overflow-hidden shadow-2xl border border-white/5">
          <div className="grid lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="p-10 lg:p-20 space-y-12">
              <div>
                <span className="text-amber-500 uppercase tracking-widest text-sm">Find Us</span>
                <h2 className="font-serif text-5xl font-bold mt-4 text-white">Visit Our Hotel</h2>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full bg-red-800/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Our Address</h3>
                    <p className="text-gray-400 leading-relaxed">{ADDRESS}</p>
                    <p className="text-amber-500/70 text-sm mt-2">Plus Code: {PLUS_CODE}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full bg-red-800/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Call Support</h3>
                    <p className="text-3xl font-serif text-amber-500">{PHONE}</p>
                    <p className="text-gray-400 mt-2">Open Daily: 11:30 AM - 4:00 PM | 7:30 PM - 11:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex space-x-4">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-xl font-bold transition-all shadow-xl"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Map Integration */}
            <div className="h-[400px] lg:h-auto bg-[#242424] relative">
              {/* Fallback iframe for visual representation of map */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.3734001968564!2d75.9149!3d17.6744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5db6800000001%3A0x8898b9588b0a9f5d!2sHotel%20Mangesh%20Savji!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="w-full h-full border-0 opacity-80 grayscale hover:grayscale-0 transition-all duration-700" 
                allowFullScreen={true} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[12px] border-[#1a1a1a]"></div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
