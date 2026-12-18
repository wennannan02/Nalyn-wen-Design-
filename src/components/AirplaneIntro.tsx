import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass } from 'lucide-react';

interface AirplaneIntroProps {
  onEnter: () => void;
}

export default function AirplaneIntro({ onEnter }: AirplaneIntroProps) {
  const [isClicked, setIsClicked] = useState(false);

  const handleWindowClick = () => {
    if (isClicked) return;
    setIsClicked(true);
    // After the camera zooms in (takes about 1.2s), trigger the parent enter state
    setTimeout(() => {
      onEnter();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-slate-100 z-50 overflow-hidden flex items-center justify-center select-none font-sans">
      {/* Subtle cabin wall lines for architectural structure */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-slate-400" />
        <div className="absolute top-0 bottom-0 right-1/4 w-[1px] bg-slate-400" />
        <div className="absolute left-0 right-0 top-1/3 h-[1px] bg-slate-400" />
      </div>

      {/* Main interactive window container */}
      <motion.div
        className="relative flex flex-col items-center justify-center z-20"
        animate={{
          scale: isClicked ? 15 : 1,
          y: isClicked ? 50 : 0,
        }}
        transition={{
          duration: 1.2,
          ease: [0.66, 0, 0.01, 1], // Custom cinematic bezier curves
        }}
      >
        {/* Outer grey plastic bezel of the cabin window */}
        <div className="w-[280px] h-[400px] sm:w-[340px] sm:h-[480px] bg-slate-200 border-[10px] border-slate-300 rounded-[90px] shadow-2xl flex items-center justify-center relative p-1.5 overflow-hidden">
          {/* Inner dark rubber seal ring */}
          <div className="w-full h-full border-[6px] border-slate-400 rounded-[80px] overflow-hidden relative flex items-center justify-center bg-gradient-to-b from-blue-500 to-blue-400">
            
            {/* The beautiful blue sky view inside the window */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500 via-blue-400 to-blue-300 flex items-center justify-center">
              
              {/* Flat clouds floating slowly inside the window */}
              <motion.div
                animate={{ x: [-120, 360] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute top-[20%] left-0 opacity-80"
              >
                <div className="w-14 h-5 bg-white rounded-full relative">
                  <div className="w-6 h-6 bg-white rounded-full absolute -top-2 left-3" />
                  <div className="w-5 h-5 bg-white rounded-full absolute -top-1.5 left-7" />
                </div>
              </motion.div>

              <motion.div
                animate={{ x: [360, -120] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-[25%] left-0 opacity-70"
              >
                <div className="w-16 h-6 bg-white rounded-full relative">
                  <div className="w-8 h-8 bg-white rounded-full absolute -top-3 left-4" />
                  <div className="w-6 h-6 bg-white rounded-full absolute -top-2 left-9" />
                </div>
              </motion.div>

              {/* Glowing window glass reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15 pointer-events-none mix-blend-overlay" />
              <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-white/10 to-transparent pointer-events-none skew-x-12 transform origin-top" />
            </div>

            {/* Click/Hover prompt on window */}
            <AnimatePresence>
              {!isClicked && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 hover:bg-black/5 transition-all duration-300 cursor-pointer text-white p-4 text-center"
                  onClick={handleWindowClick}
                >
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="p-3.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 mb-3 shadow-md"
                  >
                    <Compass className="w-5 h-5 text-white" />
                  </motion.div>
                  <span className="font-display font-bold text-xs uppercase tracking-widest leading-none drop-shadow-md">
                    Click Window
                  </span>
                  <span className="font-sans text-[10px] tracking-wide text-white/85 mt-1.5 drop-shadow-sm">
                    点击舷窗开启作品集
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Bottom left title banner: Nalyn wen 文南——视觉传达设计作品集 */}
      <AnimatePresence>
        {!isClicked && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50, filter: 'blur(5px)' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 text-left z-30"
          >
            <div className="flex flex-col gap-1.5">
              <div className="h-[2px] w-12 bg-blue-600 mb-1" />
              <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-800 tracking-tight flex items-baseline gap-2.5">
                <span>Nalyn wen</span>
                <span className="text-blue-600 font-normal text-xl sm:text-2xl font-sans">文南</span>
              </h1>
              <p className="font-sans text-xs sm:text-sm text-slate-500 font-bold tracking-widest uppercase flex items-center gap-2">
                <span>视觉传达设计作品集</span>
                <span className="text-slate-300 font-mono">/</span>
                <span className="text-blue-600 font-mono tracking-normal">VISUAL COMMUNICATION</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top right language or quick info indicators for Swiss visual rigor */}
      <AnimatePresence>
        {!isClicked && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="absolute top-8 right-8 text-right z-30 font-mono text-[9px] text-slate-400 uppercase space-y-1"
          >
            <div>FLIGHT ALTITUDE: 10,000 M</div>
            <div>STATUS: INTRO LAYER</div>
            <div>MODEL: CH_2026 // FLUID SKY</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
