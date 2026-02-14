
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/pinstriped-dark.png')" }}></div>
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -100, rotateY: 30 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative transform-gpu"
          >
            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-amber-500/30 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1974&auto=format&fit=crop" 
                alt="Delicious Mutton Mandi" 
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-red-800 border-2 border-amber-500 p-6 rounded-xl shadow-2xl transform rotate-3 hidden md:block"
            >
              <span className="block text-4xl font-bold text-white">Savji</span>
              <span className="text-amber-500 font-serif text-xl">Mutton Mandi</span>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="inline-block">
              <span className="text-amber-500 uppercase tracking-[0.4em] text-sm font-semibold">Our Story</span>
              <div className="h-1 w-20 bg-red-800 mt-2"></div>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
              A Legacy of Bold <br />
              <span className="text-amber-500 italic">Savji Traditions</span>
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Hotel Mangesh (Savji) is more than just a restaurant; it's a sanctuary for those who crave the bold, uncompromised flavors of traditional Savji cuisine. Every dish, from our signature Mutton Mandi to our charred kababs, is prepared using a secret blend of 32 distinct hand-picked spices.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: "Mutton Specials", desc: "Tender slow-cooked mutton variations including our popular Mandi style." },
                { title: "Juicy Kababs", desc: "Perfectly marinated and fire-roasted to perfection." },
                { title: "Fresh Quality", desc: "Locally sourced ingredients and hand-selected meat." },
                { title: "Family Dining", desc: "Warm, welcoming ambiance perfect for large gatherings." }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.05, translateZ: 20 }}
                  className="bg-[#242424] p-6 rounded-lg border border-white/5 hover:border-amber-500/30 transition-all transform-gpu cursor-default shadow-lg"
                >
                  <h3 className="text-amber-500 font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
