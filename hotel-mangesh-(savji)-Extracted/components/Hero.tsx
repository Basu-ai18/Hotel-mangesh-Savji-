
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RESTAURANT_NAME, TAGLINE } from '../constants';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  
  // Parallax transforms
  const bgY = useTransform(scrollY, [0, 500], [0, 150]);
  const textY = useTransform(scrollY, [0, 500], [0, -100]);
  const plateY = useTransform(scrollY, [0, 500], [0, -200]);
  const plateRotate = useTransform(scrollY, [0, 500], [0, 25]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden perspective-container">
      {/* Background Layer with Parallax */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 z-0 bg-cover bg-center"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#121212]/60 to-[#121212]"></div>
        </div>
      </motion.div>

      {/* Main Content Container */}
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        
        {/* Text Column */}
        <motion.div 
          style={{ y: textY, opacity }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="transform-gpu"
        >
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block mb-6 px-4 py-1 border border-amber-500/50 rounded-full bg-amber-500/10 backdrop-blur-md"
          >
            <span className="text-amber-500 text-xs md:text-sm tracking-[0.3em] uppercase font-bold">Traditional Solapuri Spice</span>
          </motion.div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-tight">
            <span className="block text-white">Hotel</span>
            <span className="block text-amber-500 drop-shadow-[0_10px_40px_rgba(212,175,55,0.4)]">Mangesh</span>
            <span className="text-red-700 text-4xl md:text-6xl">(Savji)</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl lg:mx-0 mx-auto font-light tracking-wide leading-relaxed">
            {TAGLINE}. Savor our legendary fire-roasted Chicken Kababs and the signature 32-spice Savji gravy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a 
              href="#menu" 
              onClick={(e) => handleScrollTo(e, 'menu')}
              className="w-full sm:w-auto px-10 py-4 bg-red-800 hover:bg-red-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(139,0,0,0.6)] flex items-center justify-center border border-amber-500/40"
            >
              View Menu
            </a>
            <a 
              href="tel:09822281144" 
              className="w-full sm:w-auto px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl backdrop-blur-lg transition-all duration-300 border border-white/20 flex items-center justify-center"
            >
              Call Now
            </a>
          </div>
        </motion.div>

        {/* Floating Chicken Kabab Skewer Column */}
        <motion.div 
          style={{ y: plateY, rotate: plateRotate }}
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          className="relative hidden lg:flex justify-center items-center transform-gpu"
        >
          {/* Main Dish Image - Mimicking the Skewer Style from the user's photo */}
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="relative z-20 w-full max-w-md group"
          >
            <div className="relative rounded-3xl overflow-hidden p-1 bg-gradient-to-br from-amber-500/40 to-transparent border border-amber-500/30 backdrop-blur-sm shadow-[0_80px_160px_-40px_rgba(0,0,0,0.95)]">
              <img 
                src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1000&auto=format&fit=crop" 
                alt="Signature Fire-Roasted Chicken Kababs" 
                className="w-full aspect-[3/4] object-cover rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Floating Badges */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-8 -right-8 bg-red-800 text-white px-6 py-3 rounded-full font-bold shadow-2xl border border-amber-500 z-30 transform rotate-12"
              >
                Signature Kabab
              </motion.div>
              
              <div className="absolute bottom-12 -left-8 bg-amber-500 text-black px-6 py-2 rounded-full font-bold shadow-2xl transform -rotate-6 z-30">
                Solapur Special
              </div>
            </div>
            
            {/* Intense Glow for that Spicy Vibe */}
            <div className="absolute -inset-20 bg-red-900/30 blur-[130px] rounded-full z-10 opacity-70"></div>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] border border-amber-500/10 rounded-full animate-spin-slow"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] border border-red-900/5 rounded-full"></div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }
      `}} />
    </section>
  );
};

export default Hero;
