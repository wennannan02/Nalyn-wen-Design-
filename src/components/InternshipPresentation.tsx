import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const SLIDE_DATA = [
  {
    num: '01',
    image: '/assets/aistudio/43_1__8d102d30.png',
    title: '加电平台视觉设计 — 每周话题&运营活动'
  },
  {
    num: '02',
    image: '/assets/aistudio/43_1_-1_45d067d0.png',
    title: '商详页更新设计 — 蔚乐萤App商品详情页更新设计'
  },
  {
    num: '03',
    image: 'https://i.ibb.co/fYp2mZYY/39.png',
    title: 'Internship Work - Product UX Framework'
  },
  {
    num: '04',
    image: 'https://i.ibb.co/hFFwZK0J/40.png',
    title: 'Mobile App Interaction Flow'
  },
  {
    num: '05',
    image: 'https://i.ibb.co/pvhrhnVh/41.png',
    title: 'Enterprise Dashboard Design UI'
  },
  {
    num: '06',
    image: 'https://i.ibb.co/xqK0FWhd/42.png',
    title: 'Client Collaboration Workshop'
  },
  {
    num: '07',
    image: 'https://i.ibb.co/FkvWm0Tj/43.png',
    title: 'Design Critique & Visual Styleguide'
  }
];

interface InternshipPresentationProps {
  onBack: () => void;
  onZoomChange?: (isZoomed: boolean) => void;
}

export default function InternshipPresentation({ onBack, onZoomChange }: InternshipPresentationProps) {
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

        <div className="flex items-center gap-2 font-mono text-[10px] text-indigo-600 font-extrabold uppercase">
          <ImageIcon size={12} />
          <span>{language === 'en' ? 'INTERNSHIP PRESENTATION' : '实习设计项目演示系统'}</span>
        </div>
      </div>

      {/* Intro Header Section */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-[10px] text-indigo-600 font-extrabold tracking-widest uppercase bg-indigo-50 px-3 py-1 rounded-full inline-block">
          {language === 'en' ? 'INDUSTRY EXPERIENCE' : '商业设计实习实践作品'}
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">
          {language === 'en' ? 'Design Internship Projects Exhibition' : '设计实习项目成果综合展示'}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          {language === 'en'
            ? 'A selected retrospective of industry design projects executed during professional internships. This includes agile workflows, cross-functional sprints, UI/UX systems, and brand experience collateral.'
            : '精选行业设计实习期间交付的商业设计项目合集。包含敏捷工作流协同、跨部门联合共创、系统性UI/UX设计规范以及线下品牌空间触点体验落地。'}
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
              <span className="font-mono text-[11px] text-indigo-600 font-extrabold uppercase tracking-wider block">
                {language === 'en' ? `SLIDE ${slide.num} // ${String(totalSlides).padStart(2, '0')}` : `页面 ${slide.num} // ${String(totalSlides).padStart(2, '0')}`}
              </span>
            </div>

            {/* Slide Image Frame */}
            <div 
              onClick={() => setZoomIndex(index)}
              className="relative w-full bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden cursor-zoom-in group shadow-xs hover:border-indigo-400 hover:shadow-md transition-all duration-300"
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
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full cursor-pointer transition-all shadow-md hover:scale-102"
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
                <span className="font-mono text-[10px] text-indigo-400 font-extrabold uppercase">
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
