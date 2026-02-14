
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GALLERY } from '../constants';

const Gallery: React.FC = () => {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  // Background parallax movement
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  return (
    <section id="gallery" ref={targetRef} className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Animated Parallax Background Layer */}
      <motion.div 
        style={{ y: bgY, rotate: bgRotate }}
        className="absolute inset-[-20%] z-0 pointer-events-none opacity-20"
      >
        <div 
          className="w-full h-full bg-repeat opacity-30" 
          style={{ 
            backgroundImage: "url('https://www.transparenttextures.com/patterns/dark-matter.png')",
            backgroundSize: '400px'
          }}
        ></div>
        {/* Large decorative spice/plate blurs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-red-900/40 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-900/30 rounded-full blur-[130px]"></div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-0"
          >
            <span className="text-amber-500 uppercase tracking-widest text-sm">Visual Experience</span>
            <h2 className="font-serif text-5xl font-bold mt-4">The Savji Vibe</h2>
            <div className="h-1 w-20 bg-red-800 mt-4"></div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-gray-500"
          >
            Take a look at our carefully crafted dishes and the warm environment where we serve our heritage. Every frame captures the soul of Solapur.
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 perspective-1000">
          {GALLERY.map((img, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                z: 50, 
                rotateY: index % 2 === 0 ? 5 : -5,
                boxShadow: "0 30px 60px rgba(0,0,0,0.8)"
              }}
              className={`relative group overflow-hidden rounded-xl bg-gray-900 transform-gpu transition-all duration-300 ${
                index === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : 'aspect-square'
              }`}
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 via-red-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-amber-500 text-xs uppercase tracking-widest mb-1">Authentic Taste</p>
                  <p className="text-white font-bold text-lg">{img.caption}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
