import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const SLIDE_DATA = [
  {
    num: '01',
    image: 'https://i.ibb.co/jvGS9wHj/45.png',
    title: 'Brand Visual Positioning & Moodboard'
  },
  {
    num: '02',
    image: 'https://i.ibb.co/wFstzSGk/46.png',
    title: 'Logo Concept & Geometric Grid Structure'
  },
  {
    num: '03',
    image: 'https://i.ibb.co/W70x8Qr/47.png',
    title: 'Honey Glass Bottle Industrial & Label Design'
  },
  {
    num: '04',
    image: 'https://i.ibb.co/6cCLjYwp/48.png',
    title: 'Sustainable Corrugated Box Packaging'
  },
  {
    num: '05',
    image: 'https://i.ibb.co/nM6L2xb5/49.png',
    title: 'Beekeeper Uniform & Protective Gear Brand Styling'
  },
  {
    num: '06',
    image: 'https://i.ibb.co/Qj1pmT7F/50.png',
    title: 'Stationery Set & Business Card Design'
  },
  {
    num: '07',
    image: 'https://i.ibb.co/CK5XKKCd/51.png',
    title: 'E-commerce Mobile Experience UI'
  },
  {
    num: '08',
    image: 'https://i.ibb.co/Xkb523Dh/52.png',
    title: 'Field Honey Farm Signage & Touchpoints'
  },
  {
    num: '09',
    image: 'https://i.ibb.co/TDzx5Kqp/53.png',
    title: 'Brand Launch Campaign Poster Design'
  },
  {
    num: '10',
    image: 'https://i.ibb.co/1tdjX10r/54.png',
    title: 'Premium Organic Wildflower Honey Jars'
  },
  {
    num: '11',
    image: 'https://i.ibb.co/xSCcCqHk/55.png',
    title: 'Eco-conscious Sourcing & Forest Conservation'
  }
];

interface BeekeeperPresentationProps {
  onBack: () => void;
  onZoomChange?: (isZoomed: boolean) => void;
}

export default function BeekeeperPresentation({ onBack, onZoomChange }: BeekeeperPresentationProps) {
  const { language } = useLanguage();
  const [zoomIndex, setZoomIndexState] = useState<number | null>(null);

  const setZoomIndex = (val: number | null | ((prev: number | null) => number | null)) => {
    if (typeof val === 'function') {
      setZoomIndexState((prev) => {
        const next = val(prev);
        if (onZoomChange) {
          onZoomChange(next !== null);
        }
        return next;
      });
    } else {
      setZoomIndexState(val);
      if (onZoomChange) {
        onZoomChange(val !== null);
      }
    }
  };

  useEffect(() => {
    if (zoomIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomIndex(null);
      if (e.key === 'ArrowLeft') {
        setZoomIndex(prev => (prev !== null && prev > 0 ? prev - 1 : SLIDE_DATA.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setZoomIndex(prev => (prev !== null && prev < SLIDE_DATA.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomIndex]);

  const totalSlides = SLIDE_DATA.length;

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

        <div className="flex items-center gap-2 font-mono text-[10px] text-amber-600 font-extrabold uppercase">
          <ImageIcon size={12} />
          <span>{language === 'en' ? 'ZERO-HUNT BRAND' : '0次觅品牌设计系统'}</span>
        </div>
      </div>

      {/* Intro Header Section */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-[10px] text-amber-600 font-extrabold tracking-widest uppercase bg-amber-50 px-3 py-1 rounded-full inline-block">
          {language === 'en' ? 'BRAND IDENTITY DESIGN' : '品牌视觉识别系统与包装创新'}
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">
          {language === 'en' ? 'Zero-Hunt Beekeeper Brand Identity' : '0次觅养蜂品牌形象与创意包装设计展示'}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          {language === 'en'
            ? 'A cohesive brand concept for a premium organic bee cultivation collective. This package frames the visual logo guidelines, geometric grid systems, sustainable product jars, and local field signage.'
            : '为高端有机养蜂合作社量身定制的完整品牌视觉与体验全案。涵盖标志图形设计规范、黄金比例网格对齐、可持续玻璃瓶贴工艺设计以及生态基地导视触点。'}
        </p>
      </div>

      {/* Sequential Image Stack */}
      <div className="space-y-16 pt-6">
        {SLIDE_DATA.map((slide, index) => (
          <motion.div
            key={slide.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="group space-y-4 border-b border-slate-100 pb-12 last:border-0"
          >
            {/* Slide Header: Small Page Number */}
            <div className="flex items-center">
              <span className="font-mono text-[11px] text-amber-600 font-extrabold uppercase tracking-wider block">
                {language === 'en' ? `SLIDE ${slide.num} // ${String(totalSlides).padStart(2, '0')}` : `页面 ${slide.num} // ${String(totalSlides).padStart(2, '0')}`}
              </span>
            </div>

            {/* Slide Image Frame */}
            <div 
              onClick={() => setZoomIndex(index)}
              className="relative w-full bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden cursor-zoom-in group shadow-xs hover:border-amber-400 hover:shadow-md transition-all duration-300"
            >
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto block select-none"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Back Button at the bottom */}
      <div className="flex justify-center pt-8 border-t border-slate-100">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full cursor-pointer transition-all shadow-md hover:scale-102"
        >
          <ArrowLeft size={12} />
          <span>{language === 'en' ? 'Back to Projects' : '返回项目目录'}</span>
        </button>
      </div>

      {/* High-Fidelity Lightbox Overlay / Zoom Modal */}
      <AnimatePresence>
        {zoomIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 z-50 flex flex-col justify-between p-4 sm:p-6 select-none"
          >
            {/* Top Bar inside zoom overlay */}
            <div className="flex items-center justify-between text-white border-b border-white/10 pb-4">
              <div className="space-y-0.5">
                <span className="font-mono text-[10px] text-amber-400 font-extrabold uppercase">
                  {language === 'en' ? `SLIDE ${SLIDE_DATA[zoomIndex].num} OF ${String(totalSlides).padStart(2, '0')}` : `页面 ${SLIDE_DATA[zoomIndex].num} / ${String(totalSlides).padStart(2, '0')}`}
                </span>
                <h4 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-tight">
                  {SLIDE_DATA[zoomIndex].title}
                </h4>
              </div>

              <button
                onClick={() => setZoomIndex(null)}
                className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-all shadow-md"
              >
                <X size={16} />
              </button>
            </div>

            {/* Central Carousel Container */}
            <div className="relative flex-grow flex items-center justify-center w-full max-w-6xl mx-auto py-6">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex(prev => (prev !== null && prev > 0 ? prev - 1 : SLIDE_DATA.length - 1));
                }}
                className="absolute left-0 sm:left-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-all border border-white/10 shadow-lg"
              >
                <ChevronLeft size={20} />
              </button>

              <motion.div
                key={zoomIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-[16/9] w-full max-h-[70vh] bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src={SLIDE_DATA[zoomIndex].image}
                  alt={SLIDE_DATA[zoomIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex(prev => (prev !== null && prev < SLIDE_DATA.length - 1 ? prev + 1 : 0));
                }}
                className="absolute right-0 sm:right-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-all border border-white/10 shadow-lg"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Bottom Info Sheet inside zoom overlay */}
            <div className="w-full max-w-3xl mx-auto bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 text-white text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-300 font-bold">
                {SLIDE_DATA[zoomIndex].title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
