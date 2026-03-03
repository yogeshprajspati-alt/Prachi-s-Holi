import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

const COLOR_DATA = [
  { hex: '#FF1744', name: 'Red', desc: 'For the fierce passion and boundless love you radiate.' },
  { hex: '#FF9100', name: 'Orange', desc: 'For your infectious warmth that lights up every room.' },
  { hex: '#FFEA00', name: 'Yellow', desc: 'For your bright, beautiful smile that outshines the sun.' },
  { hex: '#00E676', name: 'Green', desc: 'For the peace, growth, and harmony you bring to my life.' },
  { hex: '#00BFFF', name: 'Blue', desc: 'For the calm, profound, and beautiful depth of your soul.' },
  { hex: '#651FFF', name: 'Indigo', desc: 'For the magical mystery and intuition that makes you so unique.' },
  { hex: '#D500F9', name: 'Violet', desc: 'For your unmatched elegance, grace, and royal charm.' },
];

export default function App() {
  const [stage, setStage] = useState<'start' | 'split' | 'showcase' | 'finale'>('start');
  const [colorIdx, setColorIdx] = useState(0);

  const handleTap = () => {
    if (stage !== 'start') return;
    
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    
    setStage('split');

    // Transition to showcase after the prism split animation
    setTimeout(() => {
      setStage('showcase');
    }, 2000);
  };

  useEffect(() => {
    if (stage === 'showcase') {
      const interval = setInterval(() => {
        setColorIdx((prev) => {
          if (prev === COLOR_DATA.length - 1) {
            clearInterval(interval);
            setTimeout(() => setStage('finale'), 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 3500); // 3.5 seconds per color

      return () => clearInterval(interval);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === 'finale') {
      const duration = 5000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 8,
          angle: 60,
          spread: 80,
          origin: { x: 0, y: 0.8 },
          colors: COLOR_DATA.map(c => c.hex),
          startVelocity: 45,
          gravity: 0.7,
          ticks: 300,
          zIndex: 50
        });
        confetti({
          particleCount: 8,
          angle: 120,
          spread: 80,
          origin: { x: 1, y: 0.8 },
          colors: COLOR_DATA.map(c => c.hex),
          startVelocity: 45,
          gravity: 0.7,
          ticks: 300,
          zIndex: 50
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      
      frame();
    }
  }, [stage]);

  const resetExperience = () => {
    setStage('start');
    setColorIdx(0);
  };

  // Calculate dynamic background color
  const bgColor = stage === 'showcase' 
    ? `color-mix(in srgb, ${COLOR_DATA[colorIdx].hex} 8%, #0f0f1a)` 
    : '#0f0f1a';

  return (
    <div 
      className="relative w-full h-[100dvh] overflow-hidden touch-none select-none flex flex-col items-center justify-center transition-colors duration-1000"
      style={{ backgroundColor: bgColor }}
      onClick={handleTap}
    >
      <div className="relative z-10 flex flex-col items-center w-full h-full justify-center">
        
        {/* STAGE: START & SPLIT */}
        <AnimatePresence>
          {(stage === 'start' || stage === 'split') && (
            <motion.div 
              className="absolute inset-0 flex flex-col items-center justify-center"
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              transition={{ duration: 1 }}
            >
              {/* Ambient Star Dust */}
              {stage === 'start' && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <motion.div
                      key={`dust-${i}`}
                      className="absolute bg-white rounded-full"
                      style={{
                        width: Math.random() * 3 + 1 + 'px',
                        height: Math.random() * 3 + 1 + 'px',
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%',
                        boxShadow: '0 0 8px rgba(255,255,255,0.8)'
                      }}
                      animate={{
                        y: [0, -40, 0],
                        opacity: [0.1, 0.8, 0.1],
                        scale: [1, 1.5, 1]
                      }}
                      transition={{
                        duration: 3 + Math.random() * 4,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Prachi text */}
              <motion.h1 
                className="text-white text-5xl md:text-7xl font-serif tracking-[0.15em] absolute top-32 z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={stage === 'split' ? { y: -50, opacity: 0, filter: 'blur(10px)' } : { y: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <motion.span
                  className="block"
                  animate={{ textShadow: ['0 0 15px rgba(255,255,255,0.4)', '0 0 35px rgba(255,255,255,0.9)', '0 0 15px rgba(255,255,255,0.4)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  Prachi
                </motion.span>
              </motion.h1>

              {/* The Beam */}
              <motion.div 
                className="w-1 md:w-2 bg-gradient-to-b from-transparent via-white to-transparent absolute top-1/2 -translate-y-[120%] z-10"
                animate={
                  stage === 'split' 
                    ? { height: 0, opacity: 0, y: 0 } 
                    : { height: 256, opacity: [0.4, 1, 0.4], boxShadow: ['0 0 15px 2px rgba(255,255,255,0.3)', '0 0 30px 8px rgba(255,255,255,0.8)', '0 0 15px 2px rgba(255,255,255,0.3)'] }
                }
                transition={
                  stage === 'split' 
                    ? { duration: 0.5 } 
                    : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                }
              />

              {/* The Prism Container */}
              <div className="absolute top-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                {/* Interactive Ripple */}
                {stage === 'start' && (
                  <motion.div
                    className="absolute w-16 h-16 border-2 border-white/40 rounded-full"
                    animate={{ scale: [1, 3], opacity: [0.8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                
                {/* The Prism */}
                <motion.div 
                  className="w-0 h-0 border-l-[35px] border-l-transparent border-r-[35px] border-r-transparent border-b-[60px] border-b-white/30 backdrop-blur-xl relative"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.6))' }}
                  animate={
                    stage === 'split' 
                      ? { scale: 2, opacity: 0, rotate: 180 } 
                      : { scale: 1, opacity: 1, rotate: 0, y: [-8, 8, -8] }
                  }
                  transition={
                    stage === 'split'
                      ? { duration: 1 }
                      : { y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }
                  }
                >
                  {/* Prism Inner Reflection */}
                  <div className="absolute -left-[35px] top-0 w-[70px] h-[60px] bg-gradient-to-b from-white/40 to-transparent" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
                </motion.div>
              </div>

              {/* Rainbow Split Rays */}
              {stage === 'split' && (
                <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
                  {COLOR_DATA.map((color, i) => {
                    const angle = (i - 3) * 20; // -60 to 60 degrees
                    return (
                      <motion.div
                        key={color.hex}
                        className="absolute w-3 origin-top rounded-full"
                        style={{ 
                          backgroundColor: color.hex, 
                          boxShadow: `0 0 20px 5px ${color.hex}`,
                          rotate: `${angle}deg`,
                          top: '50%'
                        }}
                        initial={{ height: 0, opacity: 1 }}
                        animate={{ 
                          height: [0, 500],
                          opacity: [1, 0]
                        }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    );
                  })}
                </motion.div>
              )}

              {/* Tap hint */}
              {stage === 'start' && (
                <motion.div 
                  className="absolute bottom-24 flex flex-col items-center gap-3"
                  animate={{ opacity: [0.4, 1, 0.4], y: [0, -5, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-1 h-8 rounded-full bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
                  <span className="text-white/70 text-sm tracking-[0.3em] uppercase font-sans font-medium">
                    Tap to illuminate
                  </span>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* STAGE: SHOWCASE */}
        <AnimatePresence mode="wait">
          {stage === 'showcase' && (
            <motion.div
              key={colorIdx}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
            >
              {/* Glowing Orb Background */}
              <motion.div 
                className="absolute w-64 h-64 rounded-full mix-blend-screen"
                style={{ backgroundColor: COLOR_DATA[colorIdx].hex }}
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                  filter: ['blur(60px)', 'blur(90px)', 'blur(60px)']
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <h2 
                className="text-6xl font-serif font-bold mb-8 z-10 tracking-wide"
                style={{ 
                  color: COLOR_DATA[colorIdx].hex, 
                  textShadow: `0 0 30px ${COLOR_DATA[colorIdx].hex}, 0 0 10px #ffffff` 
                }}
              >
                {COLOR_DATA[colorIdx].name}
              </h2>
              
              <p className="text-2xl md:text-3xl text-white/90 font-serif italic leading-relaxed z-10 max-w-md"
                 style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                "{COLOR_DATA[colorIdx].desc}"
              </p>

              {/* Floating Particles for current color */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={`${colorIdx}-${i}`}
                    className="absolute rounded-full"
                    style={{
                      backgroundColor: COLOR_DATA[colorIdx].hex,
                      width: Math.random() * 4 + 2 + 'px',
                      height: Math.random() * 4 + 2 + 'px',
                      left: Math.random() * 100 + '%',
                      top: Math.random() * 100 + '%',
                      boxShadow: `0 0 10px ${COLOR_DATA[colorIdx].hex}`
                    }}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: [0, 0.8, 0], y: -50 - Math.random() * 100 }}
                    transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STAGE: FINALE */}
        <AnimatePresence>
          {stage === 'finale' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 overflow-hidden"
            >
              {/* Gulal Clouds (Holi Powder) Background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-screen opacity-70">
                <motion.div className="absolute -top-20 -left-20 w-96 h-96 bg-pink-500 rounded-full blur-[100px]" animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute top-1/4 -right-20 w-96 h-96 bg-yellow-400 rounded-full blur-[100px]" animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, -50, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-[100px]" animate={{ scale: [1, 1.5, 1], x: [0, 30, 0], y: [0, -40, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute bottom-10 -right-10 w-80 h-80 bg-purple-500 rounded-full blur-[100px]" animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, 20, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />
              </div>

              {/* Color Splatters */}
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={`splatter-${i}`}
                  className="absolute rounded-full mix-blend-screen pointer-events-none"
                  style={{
                    backgroundColor: COLOR_DATA[i % COLOR_DATA.length].hex,
                    width: Math.random() * 150 + 50 + 'px',
                    height: Math.random() * 150 + 50 + 'px',
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    filter: 'blur(25px)'
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 0.6 }}
                  transition={{ duration: 1.5, delay: i * 0.3, type: 'spring', bounce: 0.5 }}
                />
              ))}

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="space-y-8 z-10 relative bg-black/20 p-8 rounded-3xl backdrop-blur-sm border border-white/10 shadow-2xl"
              >
                <p className="text-2xl md:text-3xl text-white font-serif leading-relaxed italic" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                  "Har rang tumhare andar hai.
                </p>
                <p className="text-2xl md:text-3xl text-white font-serif leading-relaxed italic" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                  Tum sabse alag, sabse best, aur sabse sundar ho.
                </p>
                
                <motion.p 
                  className="text-5xl md:text-6xl font-serif font-extrabold mt-10 pb-2 bg-clip-text text-transparent"
                  style={{ 
                    backgroundImage: 'linear-gradient(90deg, #ff0080, #ff8c00, #40e0d0, #ff0080)',
                    backgroundSize: '300% 100%',
                    filter: 'drop-shadow(0 4px 15px rgba(255,255,255,0.3))'
                  }}
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                >
                  Happy Holi, Prachi! 🌸
                </motion.p>
              </motion.div>

              <motion.button
                onClick={(e) => { e.stopPropagation(); resetExperience(); }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-12 px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white font-medium tracking-widest uppercase font-sans transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] z-20"
              >
                Experience Again ✨
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
