
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES } from '../constants';

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0].id);
  const activeCategory = MENU_CATEGORIES.find(cat => cat.id === activeTab);

  return (
    <section id="menu" className="py-24 bg-[#121212] overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-500 uppercase tracking-widest text-sm">Savji Specialties</span>
          <h2 className="font-serif text-5xl font-bold mt-4 mb-6">Explore Our Menu</h2>
          <div className="w-24 h-1 bg-red-800 mx-auto"></div>
        </motion.div>

        {/* Category Tabs with Motion */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 border overflow-hidden ${
                activeTab === cat.id 
                  ? 'text-white border-amber-500' 
                  : 'text-gray-400 border-white/10 hover:border-amber-500/50 hover:text-white'
              }`}
            >
              {activeTab === cat.id && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute inset-0 bg-red-800 shadow-[0_0_20px_rgba(139,0,0,0.5)] z-[-1]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {cat.title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Menu Items Grid with Refined 3D Tilt */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode='wait'>
            {activeCategory?.items.map((item, idx) => (
              <motion.div 
                key={item.id} 
                layout
                initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ 
                  y: -15,
                  rotateX: 4,
                  rotateY: -4,
                  scale: 1.03,
                  boxShadow: "0 30px 60px -12px rgba(139, 0, 0, 0.4)",
                  transition: { type: "spring", stiffness: 400, damping: 25 }
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="group bg-[#1a1a1a] rounded-2xl overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all duration-300 flex flex-col h-full transform-gpu perspective-1000 cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                  
                  {/* Floating Price Badge */}
                  <motion.div 
                    whileHover={{ scale: 1.1, translateZ: 30 }}
                    className="absolute top-4 right-4 bg-red-800 text-white px-4 py-1.5 rounded-full text-sm font-bold border border-amber-500/40 shadow-xl z-10"
                  >
                    {item.price}
                  </motion.div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col relative" style={{ transformStyle: "preserve-3d" }}>
                  <h3 
                    className="text-2xl font-bold text-white mb-3 group-hover:text-amber-500 transition-colors transform-gpu"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    {item.name}
                  </h3>
                  <p 
                    className="text-gray-400 text-sm leading-relaxed flex-grow transform-gpu"
                    style={{ transform: "translateZ(10px)" }}
                  >
                    {item.description}
                  </p>
                  
                  <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between transform-gpu" style={{ transform: "translateZ(15px)" }}>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500/60 font-bold">Category</span>
                      <span className="text-xs text-gray-500">{activeCategory.title.split(' ')[0]}</span>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-full bg-red-800/10 border border-amber-500/20 flex items-center justify-center text-amber-500 hover:bg-red-800 hover:text-white transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform -translate-x-full group-hover:translate-x-full rotate-45"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-500 italic mb-8 font-light">Experience the warmth of traditional Solapuri hospitality.</p>
          <a 
            href="tel:09822281144" 
            className="inline-flex items-center space-x-4 text-amber-500 border-b-2 border-amber-500/20 pb-2 hover:border-amber-500 transition-all group px-4 py-2 hover:bg-amber-500/5 rounded-t-lg"
          >
            <span className="font-bold tracking-widest uppercase text-sm">Call to order direct for delivery</span>
            <motion.svg 
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
