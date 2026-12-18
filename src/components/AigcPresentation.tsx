import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Image as ImageIcon, Play, Pause } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const SLIDE_DATA = [
  'https://i.ibb.co/VcVb6Zw7/Group-2147207345.png',
  'https://i.ibb.co/0yFxKF74/Group-2147207344.png',
  'https://i.ibb.co/d4JVL0wT/Group-2147207343.png',
  'https://i.ibb.co/ccZBBcyr/Group-2147207340.png',
  'https://i.ibb.co/Ld3zK4F7/Group-2147207341.png',
  'https://i.ibb.co/0pp0Pyrn/Group-2147207342.png',
  'https://i.ibb.co/VY5WJxN6/Group-2147207338.png',
  'https://i.ibb.co/bwtcVdG/Group-2147207339.png'
];

const TRAIL_IMAGES = [
  'https://i.ibb.co/S4YcF9ks/Group-2147207366.png',
  'https://i.ibb.co/bMnrJjbw/Group-2147207367.png',
  'https://i.ibb.co/fV90b1cg/Group-2147207368.png',
  'https://i.ibb.co/Nd1X6ncG/Group-2147207369.png',
  'https://i.ibb.co/wFw8j8dk/Group-2147207370.png',
  'https://i.ibb.co/cX38kQYm/Group-2147207371.png',
  'https://i.ibb.co/B2GMLgWK/Group-2147207372.png',
  'https://i.ibb.co/kTCsShw/Group-2147207373.png',
  'https://i.ibb.co/QFmfJ4Zx/Group-2147207374.png'
];

interface AigcPresentationProps {
  onBack: () => void;
  onZoomChange?: (isZoomed: boolean) => void;
}

interface TrailItem {
  id: number;
  src: string;
  x: number;
  y: number;
  rotation: number;
  zIndex: number;
}

export default function AigcPresentation({ onBack }: AigcPresentationProps) {
  const { language } = useLanguage();
  const [isScrolling, setIsScrolling] = useState(true);
  const [trailSpawned, setTrailSpawned] = useState<TrailItem[]>([]);
  const [lastPosition, setLastPosition] = useState<{ x: number; y: number } | null>(null);
  const [spawnCount, setSpawnCount] = useState<number>(0);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-sm space-y-8 max-w-[1250px] mx-auto">
      {/* Upper Navigation Row */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 rounded-full cursor-pointer transition-all hover:scale-102"
        >
          <ArrowLeft size={12} />
          <span>{language === 'en' ? 'Back to Projects' : '返回项目目录'}</span>
        </button>

        <div className="flex items-center gap-2 font-mono text-[10px] text-teal-600 font-extrabold uppercase">
          <ImageIcon size={12} />
          <span>{language === 'en' ? 'AIGC-Assisted IP Character Design' : 'AIGC辅助IP形象设计'}</span>
        </div>
      </div>

      {/* Intro Header Section */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-[10px] text-teal-600 font-extrabold tracking-widest uppercase bg-teal-50 px-3 py-1 rounded-full inline-block">
          {language === 'en' ? 'AIGC-Assisted IP Character Design' : 'AIGC辅助IP形象设计'}
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">
          {language === 'en' ? 'AIGC-Assisted IP Character Design' : 'AIGC辅助IP形象设计'}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          {language === 'en'
            ? 'Exploring innovative IP character design workflows empowered by generative AI. This portfolio presents the complete creation pipeline from character concept and reference gathering, structured prompt engineering, and multi-character generation to expressive emoji packs and derivative merchandise.'
            : '探索由前沿生成式AI赋能的创新IP形象设计全流程。本作品集详细呈现了从角色设定与风格参考、结构化提示词工程、多角色与三视图批量生成，到表情包及延展物料落地的完整IP创作链条。'}
        </p>
      </div>

      {/* Section Divider & Title: 01 玩偶小人系列AI辅助IP设计 */}
      <div className="pt-6 border-t border-slate-100 space-y-2">
        <span className="font-mono text-[9px] text-teal-600 font-extrabold tracking-widest uppercase bg-teal-50 px-2.5 py-0.5 rounded-full inline-block">
          {language === 'en' ? 'SECTION 01' : '第一阶段'}
        </span>
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
          {language === 'en' ? '01 Doll Figurine Series AI-Assisted IP Design' : '01  玩偶小人系列AI辅助IP设计'}
        </h2>
      </div>

      {/* Horizontal Auto-Scrolling Marquee Card */}
      <div className="relative w-full overflow-hidden bg-slate-50 border border-slate-200/80 rounded-3xl p-5 sm:p-6 shadow-xs select-none">
        
        {/* Play/Pause indicator pill inside slide container */}
        <div className="absolute top-4 right-4 z-10 bg-slate-900/80 backdrop-blur-md text-white font-mono text-[9px] px-3 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5 pointer-events-none shadow-sm">
          {isScrolling ? (
            <>
              <Play size={10} className="text-emerald-400 animate-pulse fill-emerald-400" />
              <span>{language === 'en' ? 'AUTO SCROLLING // CLICK ANYWHERE TO PAUSE' : '自动滚动中 // 点击任意位置暂停'}</span>
            </>
          ) : (
            <>
              <Pause size={10} className="text-amber-400 fill-amber-400" />
              <span>{language === 'en' ? 'PAUSED // CLICK ANYWHERE TO RESUME' : '已暂停 // 点击任意位置恢复'}</span>
            </>
          )}
        </div>

        {/* CSS Marquee styling directly inside file for standalone robustness */}
        <style>{`
          @keyframes marquee-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track-aigc {
            display: flex;
            width: max-content;
            animation: marquee-scroll 45s linear infinite;
          }
          .marquee-track-aigc-second {
            display: flex;
            width: max-content;
            animation: marquee-scroll 32s linear infinite;
          }
        `}</style>

        {/* The clickable card container */}
        <div 
          onClick={() => setIsScrolling(!isScrolling)}
          className="relative w-full overflow-hidden cursor-pointer"
        >
          <div 
            className="marquee-track-aigc gap-3 sm:gap-5" 
            style={{ animationPlayState: isScrolling ? 'running' : 'paused' }}
          >
            {/* Render 1st set */}
            {SLIDE_DATA.map((src, idx) => (
              <div 
                key={`orig-${idx}`} 
                className="w-[224px] sm:w-[360px] shrink-0 transition-transform duration-500 hover:scale-[1.01]"
              >
                <div className="relative aspect-[16/9] w-full bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <img 
                    src={src} 
                    alt={`AIGC Slide ${idx + 1}`} 
                    className="w-full h-full object-cover pointer-events-none select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
            
            {/* Render 2nd set for loop */}
            {SLIDE_DATA.map((src, idx) => (
              <div 
                key={`dup-${idx}`} 
                className="w-[224px] sm:w-[360px] shrink-0 transition-transform duration-500 hover:scale-[1.01]"
              >
                <div className="relative aspect-[16/9] w-full bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <img 
                    src={src} 
                    alt={`AIGC Slide Duplicate ${idx + 1}`} 
                    className="w-full h-full object-cover pointer-events-none select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional full-width showcase image */}
      <div className="w-full bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs p-2 sm:p-4">
        <img
          src="https://i.ibb.co/cc5GvZHt/2.png"
          alt="AIGC Full Showcase"
          className="w-full rounded-2xl border border-slate-100 object-cover shadow-xs"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Section Divider & Title: 02 “阿瓷宝”AI辅助IP设计 */}
      <div className="pt-6 border-t border-slate-100 space-y-2">
        <span className="font-mono text-[9px] text-teal-600 font-extrabold tracking-widest uppercase bg-teal-50 px-2.5 py-0.5 rounded-full inline-block">
          {language === 'en' ? 'SECTION 02' : '第二阶段'}
        </span>
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
          {language === 'en' ? '02 "A Ci Bao" AI-Assisted IP Design' : '02 “阿瓷宝”AI辅助IP设计'}
        </h2>
      </div>

      {/* “阿瓷宝” IP设计全案 Showcase */}
      <div className="w-full bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs p-2 sm:p-4">
        <img
          src="/assets/aistudio/203_aef877fa.png"
          alt="A Ci Bao IP Design Case Study"
          className="w-full rounded-2xl border border-slate-100 object-cover shadow-xs"
        />
      </div>

      {/* Interactive Cursor Image Trail Showcase */}
      <div className="relative w-full overflow-hidden bg-white rounded-3xl p-4 sm:p-6 flex flex-col justify-between h-[450px] sm:h-[600px] select-none group">
        {/* Background ambient gradient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-100 via-transparent to-transparent pointer-events-none" />

        {/* Top bar with title and interactive status */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            <div>
              <h3 className="font-display text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider">
                {language === 'en' ? 'IP Series Emoji Design' : 'IP系列表情包设计'}
              </h3>
              <p className="font-mono text-[8px] sm:text-[9px] text-slate-500">
                {language === 'en' ? 'IP Emoji Showcase // Move Cursor Freely Below' : 'ip表情展示//在下方区域内自由滑动光标'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Progress indicator */}
            <div className="font-mono text-[9px] sm:text-[10px] text-slate-600 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
              {language === 'en' ? 'ACTIVE TRAIL: ' : '动态轨迹数: '}
              <span className="text-teal-600 font-bold">{trailSpawned.length}</span>
            </div>

            {/* Clear/Reset Button */}
            {trailSpawned.length > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setTrailSpawned([]);
                  setLastPosition(null);
                  setSpawnCount(0);
                }}
                className="font-mono text-[8px] sm:text-[9px] font-bold uppercase bg-teal-50 hover:bg-teal-600 text-teal-600 hover:text-white px-2.5 py-1 rounded-full border border-teal-200 transition-all cursor-pointer"
              >
                {language === 'en' ? 'Reset' : '重置'}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Mouse Event Zone */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            let shouldSpawn = false;
            if (!lastPosition) {
              shouldSpawn = true;
            } else {
              const distance = Math.hypot(x - lastPosition.x, y - lastPosition.y);
              // Spawn an image for every 150 pixels of mouse movement to pull apart the distance
              if (distance > 150) {
                shouldSpawn = true;
              }
            }

            if (shouldSpawn) {
              const currentCount = spawnCount;
              const nextIndex = currentCount % TRAIL_IMAGES.length;
              const newItem = {
                id: Date.now() + Math.random(),
                src: TRAIL_IMAGES[nextIndex],
                x,
                y,
                rotation: (Math.random() * 14 - 7),
                zIndex: currentCount + 1,
              };

              setTrailSpawned((prev) => {
                const nextList = [...prev, newItem];
                // After 9 images are shown (length > 9), start to fade out the oldest ones
                if (nextList.length > 9) {
                  return nextList.slice(nextList.length - 9);
                }
                return nextList;
              });
              setSpawnCount(prev => prev + 1);
              setLastPosition({ x, y });
            }
          }}
          className="absolute inset-0 top-[75px] w-full h-[calc(100%-75px)] overflow-hidden cursor-crosshair"
        >
          {/* Initial Helper guide if no images placed */}
          {trailSpawned.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-6 text-center">
              <div className="w-10 h-10 rounded-full border border-teal-500/30 flex items-center justify-center mb-3 bg-teal-500/5 text-teal-400 animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mouse-pointer"><path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/></svg>
              </div>
              <p className="font-sans text-xs sm:text-sm font-medium text-slate-700">
                {language === 'en' ? 'Move cursor freely here to trace the images' : '在上方区域任意移动您的光标'}
              </p>
              <p className="font-mono text-[9px] sm:text-[10px] text-slate-400 mt-1 max-w-xs leading-normal">
                {language === 'en' 
                  ? 'High-fidelity AIGC packaging concepts will paint along your cursor trail and fix in place.'
                  : '精美的 AIGC 创意包装及形象图册将随您的光标相继落笔、呈现并驻留。'}
              </p>
            </div>
          )}

          {/* Render the spawned image trail items */}
          <AnimatePresence>
            {trailSpawned.map((item) => (
              <motion.div
                key={item.id}
                initial={{ scale: 0.3, opacity: 0, rotate: item.rotation * 1.5 }}
                animate={{ scale: 1, opacity: 1, rotate: item.rotation }}
                exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.4 } }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                style={{
                  position: 'absolute',
                  left: item.x,
                  top: item.y,
                  x: '-50%',
                  y: '-50%',
                  zIndex: item.zIndex,
                }}
                className="pointer-events-none w-[110px] sm:w-[150px] select-none"
              >
                <img
                  src={item.src}
                  alt={`Genesis Trail ${item.id}`}
                  className="w-full h-auto select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Inserted showcase image with white background */}
      <div className="w-full bg-white rounded-3xl overflow-hidden">
        <img
          src="/assets/aistudio/_1__70e01991.png"
          alt="AIGC Brand Concept Frame"
          className="w-full bg-white object-cover"
        />
      </div>

      {/* Additional full-width showcase image */}
      <div className="w-full bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs p-2 sm:p-4">
        <img
          src="/assets/aistudio/001_ebc9cd3a.png"
          alt="AIGC Series 2 Full Showcase"
          className="w-full rounded-2xl border border-slate-100 object-cover shadow-xs"
        />
        <div className="mt-2 px-1 pb-1 flex items-center">
          <span className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wide">
            {language === 'en' ? '| Ancient Porcelain Researcher' : '| 古瓷研究学者'}
          </span>
        </div>
      </div>

      {/* Additional full-width showcase image 3 */}
      <div className="w-full bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs p-2 sm:p-4">
        <img
          src="/assets/aistudio/002_4ee00b1b.png"
          alt="AIGC Series 3 Full Showcase"
          className="w-full rounded-2xl border border-slate-100 object-cover shadow-xs"
        />
        <div className="mt-2 px-1 pb-1 flex items-center">
          <span className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wide">
            {language === 'en' ? '| Glaze Scientist' : '| 釉料科学家'}
          </span>
        </div>
      </div>

      {/* Additional full-width showcase image 4 */}
      <div className="w-full bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs p-2 sm:p-4">
        <img
          src="/assets/aistudio/003_82d40b35.png"
          alt="AIGC Series 4 Full Showcase"
          className="w-full rounded-2xl border border-slate-100 object-cover shadow-xs"
        />
        <div className="mt-2 px-1 pb-1 flex items-center">
          <span className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wide">
            {language === 'en' ? '| Kiln Master' : '| 烧窑师'}
          </span>
        </div>
      </div>

      {/* Additional full-width showcase image 5 */}
      <div className="w-full bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs p-2 sm:p-4">
        <img
          src="/assets/aistudio/004_26cccfa4.png"
          alt="AIGC Series 5 Full Showcase"
          className="w-full rounded-2xl border border-slate-100 object-cover shadow-xs"
        />
        <div className="mt-2 px-1 pb-1 flex items-center">
          <span className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wide">
            {language === 'en' ? '| Porcelain Painter' : '| 瓷板画师'}
          </span>
        </div>
      </div>


      {/* Back Button at the bottom */}
      <div className="flex justify-center pt-8 border-t border-slate-100">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-full cursor-pointer transition-all shadow-md hover:scale-102"
        >
          <ArrowLeft size={12} />
          <span>{language === 'en' ? 'Back to Projects' : '返回项目目录'}</span>
        </button>
      </div>
    </div>
  );
}
