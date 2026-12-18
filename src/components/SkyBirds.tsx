import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PoopItem {
  id: number;
  x: string;
  yStart: number;
}

interface SplashItem {
  id: number;
  x: string;
}

export default function SkyBirds() {
  const [poops, setPoops] = useState<PoopItem[]>([]);
  const [splashes, setSplashes] = useState<SplashItem[]>([]);
  const [isTailWiggling, setIsTailWiggling] = useState(false);
  const [chirpBirdIdx, setChirpBirdIdx] = useState<number | null>(null);

  // Initialize state
  useEffect(() => {
    setPoops([]);
    setSplashes([]);
  }, []);

  // Periodic tail wiggle and pooping action from Bird 4 (Yellow Bird at 58%)
  useEffect(() => {
    const poopInterval = setInterval(() => {
      // 1. Wiggle tail first
      setIsTailWiggling(true);
      
      // 2. Drop poop after wiggle animation
      setTimeout(() => {
        const poopId = Date.now();
        setPoops((prev) => [
          ...prev,
          {
            id: poopId,
            x: '57.8%', // Positioned exactly under the tail of the Yellow Bird
            yStart: 46,
          }
        ]);
        setIsTailWiggling(false);
      }, 1000);

    }, 8500);

    return () => clearInterval(poopInterval);
  }, []);

  // Periodic random singing/chirping for Purple Bird (index 1)
  useEffect(() => {
    const chirpInterval = setInterval(() => {
      setChirpBirdIdx(1); // Purple Bird sings!
      setTimeout(() => setChirpBirdIdx(null), 2200);
    }, 5500);

    return () => clearInterval(chirpInterval);
  }, []);

  const handlePoopComplete = (id: number, x: string) => {
    // Remove the poop and add a temporary splash
    setPoops((prev) => prev.filter((p) => p.id !== id));
    
    const splashId = Date.now();
    setSplashes((prev) => [...prev, { id: splashId, x }]);
    
    // Auto-remove splash after a few seconds
    setTimeout(() => {
      setSplashes((prev) => prev.filter((s) => s.id !== splashId));
    }, 2200);
  };

  // Quadratic Bezier curve wire Y coordinate solver
  // Wire curve: M 0 10 Q 500 70 1000 10
  // y(t) = 10 + 120 * t * (1 - t)
  const getYOnWire = (t: number) => {
    return 10 + 120 * t * (1 - t);
  };

  return (
    <div className="absolute left-0 right-0 pointer-events-none select-none z-20" style={{ top: '108px' }}>
      {/* Curved hanging wire using SVG */}
      <svg
        className="absolute left-0 right-0 w-full overflow-visible pointer-events-none"
        style={{ height: '80px' }}
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 10 Q 500 70 1000 10"
          fill="none"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="1.5"
          className="drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.12)]"
        />
      </svg>

      {/* Styled Embed CSS for Doodle Bird Animations & Interactivity */}
      <style>{`
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes tail-wiggle {
          0%, 100% { transform: rotate(0deg); }
          20%, 60% { transform: rotate(-15deg); }
          40%, 80% { transform: rotate(15deg); }
        }
        @keyframes feather-shake {
          0%, 100% { transform: scale(1) rotate(0deg); }
          15% { transform: scale(1.08) rotate(-6deg) skewX(-4deg); }
          30% { transform: scale(1.04) rotate(4deg) skewX(4deg); }
          45% { transform: scale(1.08) rotate(-4deg); }
          60% { transform: scale(1.02) rotate(3deg); }
          75% { transform: scale(1.05) rotate(-2deg); }
        }
        @keyframes blink-eye {
          0%, 100% { transform: scaleY(1); }
          45%, 55% { transform: scaleY(0.1); }
        }
        @keyframes tail-wag-hover {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-22deg); }
          75% { transform: rotate(22deg); }
        }
        .animate-float-gentle {
          animation: float-gentle 4.5s ease-in-out infinite;
        }
        .animate-tail-wiggle {
          animation: tail-wiggle 0.3s ease-in-out infinite;
          transform-origin: 12px 20px;
        }
        /* Interactive Hover CSS Classes */
        .group:hover .hover-feather-shake {
          animation: feather-shake 0.45s ease-in-out;
          transform-origin: center bottom;
        }
        .group:hover .hover-blink-eye {
          animation: blink-eye 0.25s ease-in-out;
          transform-origin: center;
        }
        .group:hover .hover-tail-wag {
          animation: tail-wag-hover 0.15s ease-in-out infinite;
          transform-origin: 12px 18px;
        }
      `}</style>

      {/* ==================== BIRDS ON THE WIRE (Sizes Increased 1.5x, No Outline, White Feet) ==================== */}

      {/* Bird 1: Deep Blue Bird (深蓝色, faces LEFT, t = 0.12) */}
      <motion.div
        className="absolute transition-transform duration-300 animate-float-gentle group pointer-events-auto cursor-pointer"
        style={{
          left: '11%',
          top: `${getYOnWire(0.12) - 38}px`,
          width: '46px',
          height: '46px',
          transform: 'rotate(-4deg)',
        }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
          {/* White feet */}
          <rect x="12" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="17" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          {/* Tail */}
          <path d="M7 16 L0 23 L4 24 Z" fill="#1E293B" className="hover-tail-wag" />
          {/* Main Body */}
          <path d="M5 14 C5 6, 26 6, 26 14 C26 23, 5 23, 5 14 Z" fill="#1E293B" className="hover-feather-shake" />
          {/* White Belly */}
          <path d="M12 16 C12 11, 25 11, 25 16 C25 21, 12 21, 12 16 Z" fill="#FFFFFF" className="hover-feather-shake" />
          {/* Eye with Blink effect */}
          <g className="hover-blink-eye">
            <circle cx="11" cy="12" r="1.5" fill="#1E293B" />
          </g>
          {/* Coral Beak pointing left */}
          <path d="M6 12 L1 14 L6 16 Z" fill="#FC8181" />
          {/* Wing */}
          <path d="M16 14 C16 10, 22 10, 22 17 C22 19, 16 19, 16 14 Z" fill="#0F172A" opacity="0.75" className="hover-feather-shake" />
        </svg>
      </motion.div>

      {/* Bird 2: Purple Bird (紫色, Singing, faces RIGHT, t = 0.16) - Huddled next to Bird 1 */}
      <motion.div
        className="absolute transition-transform duration-300 group pointer-events-auto cursor-pointer"
        style={{
          left: '15.5%',
          top: `${getYOnWire(0.16) - 38}px`,
          width: '44px',
          height: '46px',
          transform: 'rotate(5deg)',
        }}
        whileHover={{ scale: 1.08, rotate: 12 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <svg viewBox="0 0 30 32" className="w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
          {/* White feet */}
          <rect x="11" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="16" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          {/* Tail */}
          <path d="M8 18 L2 24 L5 25 Z" fill="#5B21B6" className="hover-tail-wag" />
          {/* Main Purple Body */}
          <path d="M4 14 C4 6, 25 6, 25 14 C25 22, 4 22, 4 14 Z" fill="#7C3AED" className="hover-feather-shake" />
          {/* White Belly/face */}
          <path d="M5 16 C5 11, 18 11, 18 16 C18 21, 5 21, 5 16 Z" fill="#FFFFFF" className="hover-feather-shake" />
          {/* Eye */}
          <g className="hover-blink-eye">
            <circle cx="19" cy="11" r="1.5" fill="#1E293B" />
          </g>
          {/* Orange Beak */}
          <motion.path
            d="M24 10 L29 11 L24 13 Z"
            fill="#F59E0B"
            animate={chirpBirdIdx === 1 ? { rotate: [0, -12, 0] } : {}}
            transition={{ duration: 0.3, repeat: chirpBirdIdx === 1 ? 4 : 0 }}
          />
          {/* Wing */}
          <path d="M8 15 C8 11, 14 11, 14 18 C14 20, 8 20, 8 15 Z" fill="#4C1D95" className="hover-feather-shake" />

          {/* Floating music note if singing */}
          {chirpBirdIdx === 1 && (
            <motion.text
              x="22"
              y="-4"
              fill="#DDD6FE"
              fontSize="11"
              fontWeight="black"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], y: [-3, -13, -3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ♪
            </motion.text>
          )}
        </svg>
      </motion.div>

      {/* Bird 3: Light Blue Bird 1 (浅蓝色, Sleeping, faces LEFT, t = 0.35) */}
      <motion.div
        className="absolute transition-transform duration-300 animate-float-gentle group pointer-events-auto cursor-pointer"
        style={{
          left: '35%',
          top: `${getYOnWire(0.35) - 38}px`,
          width: '46px',
          height: '46px',
          transform: 'rotate(-3deg)',
        }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
          {/* White feet */}
          <rect x="12" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="17" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          {/* Tail */}
          <path d="M7 16 L0 23 L4 24 Z" fill="#1D4ED8" className="hover-tail-wag" />
          {/* Main Light Blue Body */}
          <path d="M5 14 C5 6, 26 6, 26 14 C26 23, 5 23, 5 14 Z" fill="#60A5FA" className="hover-feather-shake" />
          {/* White belly/face */}
          <path d="M12 16 C12 11, 25 11, 25 16 C25 21, 12 21, 12 16 Z" fill="#FFFFFF" className="hover-feather-shake" />
          {/* Sleeping eye line (opens slightly to blink back when hovered) */}
          <path d="M10 13 Q12 15 14 13" fill="none" stroke="#2563EB" strokeWidth="1.2" strokeLinecap="round" className="group-hover:hidden" />
          {/* Open eyes on hover */}
          <circle cx="12" cy="12" r="1.3" fill="#1E293B" className="hidden group-hover:block hover-blink-eye" />
          {/* Soft Beak */}
          <path d="M6 12 L1 14 L6 16 Z" fill="#F59E0B" />
          {/* Wing */}
          <path d="M16 14 C16 10, 22 10, 22 17 C22 19, 16 19, 16 14 Z" fill="#2563EB" opacity="0.85" className="hover-feather-shake" />

          {/* Floating Zzz */}
          <motion.text
            x="22"
            y="-2"
            fill="rgba(255,255,255,0.85)"
            fontSize="8"
            fontFamily="monospace"
            fontWeight="bold"
            animate={{ opacity: [0, 0.85, 0], y: [1, -8, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="group-hover:hidden"
          >
            z
          </motion.text>
        </svg>
      </motion.div>

      {/* Bird 4: Yellow Bird (黄色, Pooping, faces RIGHT, t = 0.58) */}
      <motion.div
        className="absolute transition-transform duration-300 group pointer-events-auto cursor-pointer"
        style={{
          left: '58%',
          top: `${getYOnWire(0.58) - 40}px`,
          width: '48px',
          height: '48px',
          transform: 'rotate(2deg)',
        }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
          {/* White feet */}
          <rect x="13" y="28" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="18" y="28" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          {/* Tail wiggles */}
          <path
            d="M7 16 L1 19 L4 14 Z"
            fill="#D97706"
            className={isTailWiggling ? 'animate-tail-wiggle' : 'hover-tail-wag'}
          />
          {/* Main Yellow Body */}
          <path d="M6 14 C6 7, 26 7, 26 14 C26 21, 6 21, 6 14 Z" fill="#FBBF24" className="hover-feather-shake" />
          {/* White Belly */}
          <ellipse cx="17" cy="17" rx="8" ry="6" fill="#FFFFFF" className="hover-feather-shake" />
          {/* Eye */}
          <g className="hover-blink-eye">
            <circle cx="21" cy="11" r="1.3" fill="#1E293B" />
          </g>
          {/* Beak */}
          <path d="M25 10 L29 12 L25 14 Z" fill="#EA580C" />
          {/* Wing */}
          <path d="M10 15 C10 11, 16 11, 16 18 C16 19, 10 19, 10 15 Z" fill="#F59E0B" className="hover-feather-shake" />
        </svg>
      </motion.div>

      {/* Bird 5: Light Blue Bird 2 (浅蓝色, Cozy Alert, faces RIGHT, t = 0.76) */}
      <motion.div
        className="absolute transition-transform duration-300 animate-float-gentle group pointer-events-auto cursor-pointer"
        style={{
          left: '76%',
          top: `${getYOnWire(0.76) - 38}px`,
          width: '46px',
          height: '46px',
          transform: 'rotate(3deg)',
        }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
          {/* White feet */}
          <rect x="12" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="17" y="27" width="2" height="4" rx="0.8" fill="#FFFFFF" />
          {/* Tail */}
          <path d="M8 18 L2 24 L5 25 Z" fill="#1D4ED8" className="hover-tail-wag" />
          {/* Main Light Blue Body */}
          <path d="M4 14 C4 6, 25 6, 25 14 C25 22, 4 22, 4 14 Z" fill="#60A5FA" className="hover-feather-shake" />
          {/* White belly/face */}
          <path d="M5 16 C5 11, 18 11, 18 16 C18 21, 5 21, 5 16 Z" fill="#FFFFFF" className="hover-feather-shake" />
          {/* Eye */}
          <g className="hover-blink-eye">
            <circle cx="19" cy="11" r="1.5" fill="#1E293B" />
          </g>
          {/* Beak */}
          <path d="M24 10 L29 11 L24 13 Z" fill="#EA580C" />
          {/* Wing */}
          <path d="M8 15 C8 11, 14 11, 14 18 C14 20, 8 20, 8 15 Z" fill="#2563EB" className="hover-feather-shake" />
        </svg>
      </motion.div>

      {/* Bird 6: Cozy Coral/Red Accent Bird to complete 6 birds (faces LEFT, t = 0.85) */}
      <motion.div
        className="absolute transition-transform duration-300 group pointer-events-auto cursor-pointer"
        style={{
          left: '85%',
          top: `${getYOnWire(0.85) - 38}px`,
          width: '46px',
          height: '46px',
          transform: 'rotate(-6deg)',
        }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)]">
          {/* White feet */}
          <rect x="13" y="26" width="2" height="4.5" rx="0.8" fill="#FFFFFF" />
          <rect x="18" y="26" width="2" height="4.5" rx="0.8" fill="#FFFFFF" />
          {/* Tail pointing up-right */}
          <path d="M22 12 L31 5 L28 15 Z" fill="#BE123C" className="hover-tail-wag" />
          {/* Main Coral Body */}
          <path d="M5 13 C5 6, 25 6, 25 13 C25 21, 5 21, 5 13 Z" fill="#FDA4AF" className="hover-feather-shake" />
          {/* Face patch */}
          <path d="M5 12 C5 9, 15 9, 15 13 C15 17, 5 17, 5 13 Z" fill="#FFE4E6" className="hover-feather-shake" />
          {/* White Belly */}
          <path d="M10 15 C10 11, 23 11, 23 16 C23 20, 10 20, 10 15 Z" fill="#FFFFFF" className="hover-feather-shake" />
          {/* Eye */}
          <g className="hover-blink-eye">
            <circle cx="10" cy="11" r="1.3" fill="#1E293B" />
          </g>
          {/* Beak */}
          <path d="M6 10 L1 12 L6 14 Z" fill="#EA580C" />
          {/* Wing */}
          <path d="M12 14 C12 11, 18 11, 18 17 C18 19, 12 19, 12 14 Z" fill="#F43F5E" className="hover-feather-shake" />
        </svg>
      </motion.div>


      {/* ==================== DYNAMIC FALLING POOP DROPLET ANIMATION ==================== */}
      <AnimatePresence>
        {poops.map((poop) => (
          <motion.div
            key={poop.id}
            className="absolute z-40 flex flex-col items-center"
            style={{
              left: poop.x,
              top: `${poop.yStart}px`,
              width: '10px',
              height: '14px',
            }}
            initial={{ y: 0, scaleY: 1, opacity: 1 }}
            animate={{ y: 440, scaleY: [1, 1.4, 1.1], opacity: [1, 1, 0.95] }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.55, 0.085, 0.68, 0.53], // Acceleration mimicking gravity
            }}
            onAnimationComplete={() => handlePoopComplete(poop.id, poop.x)}
          >
            {/* Creamy teardrop poop shape */}
            <svg viewBox="0 0 10 14" className="w-full h-full drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.1)]">
              <path d="M5 0 C2 5, 0 8, 0 11 C0 13, 2 14, 5 14 C8 14, 10 13, 10 11 C10 8, 8 5, 5 0 Z" fill="#FFFFFF" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* ==================== DYNAMIC SPLASH/SPLAT ON THE DIRECTORY CARDS ==================== */}
      {splashes.map((splash) => (
        <motion.div
          key={splash.id}
          className="absolute z-40 bg-white rounded-full flex items-center justify-center shadow-md"
          style={{
            left: `calc(${splash.x} - 12px)`,
            top: '475px', // Aligns perfectly on top of directory card elements
            width: '24px',
            height: '16px',
            transformOrigin: 'center bottom',
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            scale: [0, 1.4, 1],
            opacity: [1, 1, 0.85, 0],
          }}
          transition={{
            duration: 1.8, // Splat stays briefly then fades away gracefully
            times: [0, 0.08, 0.75, 1],
          }}
        >
          {/* Creamy organic flat liquid splatter shapes */}
          <div className="absolute w-[18px] h-[10px] bg-white rounded-full" />
          <div className="absolute w-1.5 h-1.5 bg-white rounded-full -top-1 left-1.5" />
          <div className="absolute w-2.5 h-1.5 bg-white rounded-full -bottom-1 right-2" />
          <div className="absolute w-1.5 h-1.5 bg-white rounded-full top-1.5 -right-0.8" />
        </motion.div>
      ))}
    </div>
  );
}
