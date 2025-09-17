// src/components/home/HeroSection.tsx

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { products } from '../../data/mockData';
import Button from '../ui/Button';

// --- Enhanced Smoke Effect Component ---
const SmokeEffect: React.FC = () => (
  <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
    {/* Main dark smoke layers */}
    <motion.div
      className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] opacity-30"
      animate={{ 
        x: ['-10%', '10%', '-10%'],
        y: ['-5%', '5%', '-5%'],
        rotate: [0, 2, -2, 0]
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        background: 'radial-gradient(ellipse 60% 40% at center, rgba(20, 20, 20, 0.8) 0%, transparent 70%)',
        filter: 'blur(3px)',
      }}
    />
    
    <motion.div
      className="absolute -top-1/3 -right-1/4 w-[120%] h-[120%] opacity-20"
      animate={{ 
        x: ['10%', '-10%', '10%'],
        y: ['5%', '-5%', '5%'],
        rotate: [0, -3, 3, 0]
      }}
      transition={{
        duration: 30,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 5
      }}
      style={{
        background: 'radial-gradient(ellipse 50% 35% at center, rgba(40, 40, 40, 0.6) 0%, transparent 70%)',
        filter: 'blur(4px)',
      }}
    />

    {/* Floating particles */}
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-white/10 rounded-full"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -100, 0],
          x: [0, Math.random() * 50 - 25, 0],
          opacity: [0, 0.6, 0],
        }}
        transition={{
          duration: 8 + Math.random() * 10,
          repeat: Infinity,
          delay: Math.random() * 10,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);

// --- Orbital Planet System Component ---
const OrbitalPlanetSystem: React.FC<{
  products: any[];
  currentIndex: number;
  onPlanetClick: (index: number) => void;
  language: string;
}> = ({ products, currentIndex, onPlanetClick, language }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central large planet */}
      <motion.div
        className="relative z-20 w-80 h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white/20"
        key={`central-${currentIndex}`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <img 
          src={products[currentIndex].image} 
          alt={products[currentIndex].name[language]} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-xl font-bold">{products[currentIndex].name[language]}</h3>
          <p className="text-sm opacity-90 mt-1">2 NGÀY 1 ĐÊM</p>
        </div>
      </motion.div>

      {/* Orbital rings and planets */}
      {[1, 2, 3].map((ring) => (
        <div key={ring} className="absolute inset-0">
          {/* Orbital ring visual */}
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
            style={{
              width: `${300 + ring * 120}px`,
              height: `${300 + ring * 120}px`,
            }}
          />
          
          {/* Planets on this ring */}
          {products
            .filter((_, index) => index !== currentIndex)
            .slice((ring - 1) * 2, ring * 2)
            .map((product, planetIndex) => {
              const totalIndex = (ring - 1) * 2 + planetIndex;
              const angle = (totalIndex * (360 / 6)) * (Math.PI / 180); // 6 total satellite planets
              const radius = 150 + ring * 60;
              
              return (
                <motion.div
                  key={`${ring}-${planetIndex}`}
                  className="absolute top-1/2 left-1/2 cursor-pointer"
                  style={{
                    width: `${120 - ring * 15}px`,
                    height: `${120 - ring * 15}px`,
                  }}
                  animate={{
                    x: Math.cos(angle) * radius - (120 - ring * 15) / 2,
                    y: Math.sin(angle) * radius - (120 - ring * 15) / 2,
                    rotate: [0, 360],
                  }}
                  transition={{
                    rotate: {
                      duration: 20 + ring * 10,
                      repeat: Infinity,
                      ease: 'linear',
                    },
                  }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => onPlanetClick(products.findIndex(p => p.id === product.id))}
                >
                  <div className="w-full h-full rounded-full overflow-hidden shadow-lg border-2 border-white/20">
                    <img 
                      src={product.image} 
                      alt={product.name[language]} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                  </div>
                </motion.div>
              );
            })}
        </div>
      ))}

      {/* Floating connecting lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[...Array(3)].map((_, i) => (
          <motion.line
            key={i}
            x1="50%"
            y1="50%"
            x2={`${50 + Math.cos(i * 120 * Math.PI / 180) * 30}%`}
            y2={`${50 + Math.sin(i * 120 * Math.PI / 180) * 30}%`}
            stroke="url(#lineGradient)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 2,
              delay: i * 0.5,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </svg>
    </div>
  );
};

// --- Main Hero Section Component ---
const HeroSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const autoplayTimer = useRef<NodeJS.Timeout>();

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % products.length);
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    autoplayTimer.current = setInterval(handleNext, 4000);
  }, [handleNext]);

  const stopAutoplay = () => {
    if (autoplayTimer.current) {
      clearInterval(autoplayTimer.current);
    }
  };

  useEffect(() => {
    if (!isHovering) {
      startAutoplay();
    }
    return () => stopAutoplay();
  }, [isHovering, startAutoplay]);

  const activeProduct = products[currentIndex];

  return (
    <section
      className="min-h-screen w-full relative overflow-hidden flex items-end pb-20 bg-black z-10"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Background Image Layer */}
      <AnimatePresence>
        <motion.div
          key={`bg-${currentIndex}`}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <img src={activeProduct.image} alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        </motion.div>
      </AnimatePresence>

      <SmokeEffect />

      {/* Main Content Layer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        {/* Left: City Title and Description */}
        <div className="lg:col-span-5 text-white">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-wider mb-4">
              ĐÀ NẴNG
            </h1>
            <div className="relative mb-6">
              <h2 className="text-3xl md:text-4xl font-light italic text-yellow-400">
                Travel now!
              </h2>
              <div className="absolute -bottom-2 left-0 w-20 h-0.5 bg-yellow-400" />
            </div>
            <p className="text-lg leading-relaxed text-gray-200 mb-2 font-semibold">
              THÀNH PHỐ ĐÁNG SỐNG BÊN BỜ BIỂN MỸ KHẾ
            </p>
            
            {/* Decorative line with airplane */}
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-gradient-to-r from-white via-white/50 to-transparent relative">
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                  <svg width="20" height="12" viewBox="0 0 20 12" className="text-white">
                    <path d="M19 6L14 1V4H0V8H14V11L19 6Z" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-gray-300 mb-8 max-w-md">
              Được mệnh danh là "thành phố đáng sống nhất Việt Nam" nhờ không gian 
              xanh – sạch – đẹp và sự phát triển năng động. Nơi đây nổi bật với những bãi 
              biển tuyệt mỹ như Mỹ Khê, Non Nước, cùng khu du lịch Bà Nà Hills với cây 
              Cầu Vàng độc đáo nổi tiếng thế giới.
            </p>

            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-black">
              THÔNG TIN CHI TIẾT →
            </Button>
          </motion.div>
        </div>

        {/* Right: Orbital Planet System */}
        <div className="lg:col-span-7 h-[600px]">
          <OrbitalPlanetSystem
            products={products}
            currentIndex={currentIndex}
            onPlanetClick={(index) => {
              stopAutoplay();
              setCurrentIndex(index);
            }}
            language={language}
          />
        </div>
      </div>

      {/* Up/Down Arrow Navigation (bottom center) */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex flex-col items-center text-white/60 hover:text-white transition-colors cursor-pointer">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5L12 19M12 5L7 10M12 5L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 19L12 5M12 19L17 14M12 19L7 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex justify-between items-center text-white/60 text-xs">
        <div className="flex items-center space-x-4">
          <span>Hỗ trợ 037.401.85.78</span>
          <span>|</span>
          <span>Website Thương Mại</span>
          
          
        </div>
        <div>
          Copyright © 2025. All Rights Reserved. Design by Duc
        </div>
      </div>
    </section>
  );
};

export default HeroSection;