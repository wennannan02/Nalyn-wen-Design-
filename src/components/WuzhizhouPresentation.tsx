import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const SLIDE_DATA = [
  { num: '01', image: '/assets/aistudio/01_799c8e00.png', title: '01 - 蔚来Firefly萤火虫——萤地社区体验优化设计' },
  { num: '02', image: '/assets/aistudio/02_9ab10948.png', title: '02 - 问题走查：内容浏览' },
  { num: '03', image: '/assets/aistudio/03_13760db3.png', title: '03 - 问题走查：互动链路' },
  { num: '04', image: '/assets/aistudio/04_77f982cc.png', title: '04 - 问题总结与设计机会点' },
  { num: '05', image: '/assets/aistudio/05_83ed36cd.png', title: '05 - AI辅助用户调研' },
  { num: '06', image: '/assets/aistudio/06_b313d0da.png', title: '06 - AI辅助竞品分析' },
  { num: '07', image: '/assets/aistudio/07_90928f98.png', title: '07 - 设计目标' },
  { num: '08', image: '/assets/aistudio/08_cc70decc.png', title: '08 - AI反推萤火虫 App 界面设计规范' },
  { num: '09', image: '/assets/aistudio/09_0ba4e9a1.png', title: '09 - 01 动态内容更丰富，提升可看性' },
  { num: '10', image: '/assets/aistudio/10_9391b6fa.png', title: '10 - 02 活动分类清晰，更快找到目标内容' },
  { num: '11', image: '/assets/aistudio/11_fe98fde9.png', title: '11 - 社群情报更完整，功能透传更清晰' },
  { num: '12', image: '/assets/aistudio/12_479d0f3e.png', title: '12 - 车机视频栏目：功能更清晰，理解更快速' },
  { num: '13', image: '/assets/aistudio/13_fb1f39ad.png', title: '13 - 03 互动过程更有趣，提升参与意愿' },
  { num: '14', image: '/assets/aistudio/14_9477deb6.png', title: '14 - 03 互动过程更有趣：评论与动效优化' },
  { num: '15', image: '/assets/aistudio/15_6efb596a.png', title: '15 - 互动后：互动通知便于查看' },
  { num: '16', image: '/assets/aistudio/16_ff1c365d.png', title: '16 - GUI方案：个人身份识别' },
  { num: '17', image: '/assets/aistudio/17_1c83de2e.png', title: '17 - GUI方案：成就激励徽章' },
  { num: '18', image: '/assets/aistudio/18_46280db6.png', title: '18 - GUI方案：缺省页设计' },
  { num: '19', image: '/assets/aistudio/19_a84876d5.png', title: '19 - AI与个人设计的互动流程' },
  { num: '20', image: '/assets/aistudio/20_5950b4b9.png', title: '20 - 设计展示总览' }
];

interface WuzhizhouPresentationProps {
  onBack: () => void;
  onZoomChange?: (isZoomed: boolean) => void;
}

export default function WuzhizhouPresentation({ onBack, onZoomChange }: WuzhizhouPresentationProps) {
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

        <div className="flex items-center gap-2 font-mono text-[10px] text-sky-600 font-extrabold uppercase">
          <ImageIcon size={12} />
          <span>{language === 'en' ? 'WU XIAOXIN IP' : '“吾小心”蜈支洲岛IP品牌形象'}</span>
        </div>
      </div>

      {/* Intro Header Section */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-[10px] text-sky-600 font-extrabold tracking-widest uppercase bg-sky-50 px-3 py-1 rounded-full inline-block">
          {language === 'en' ? 'IP CHARACTER DESIGN' : '海岛文创IP与形象视觉系统'}
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">
          {language === 'en' ? 'NIO Firefly — Firefly Community Experience Optimization' : '蔚来Firefly萤火虫——萤地社区体验优化设计'}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          {language === 'en'
            ? 'Compared with vertical and peer competitors, Firefly users lean toward "co-creation and self-expression." However, this positioning lacks clear and consistent expression in the current App "Firefly Land" section, which may limit its social potential.'
            : '与垂类竞品和同类竞品相比，Firefly萤火虫的用户心智更偏向“共同创造和个性表达”。但这一定位在当前App「萤地」板块的中缺乏清晰和一致化的表达，可能会导致「萤地」板块对App社交潜力的发挥不足。'}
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
              <span className="font-mono text-[11px] text-sky-600 font-extrabold uppercase tracking-wider block">
                {language === 'en' ? `SLIDE ${slide.num} // ${String(totalSlides).padStart(2, '0')}` : `页面 ${slide.num} // ${String(totalSlides).padStart(2, '0')}`}
              </span>
            </div>

            {/* Slide Image Frame */}
            <div 
              onClick={() => setZoomIndex(index)}
              className="relative w-full bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden cursor-zoom-in group shadow-xs hover:border-sky-400 hover:shadow-md transition-all duration-300"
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
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-full cursor-pointer transition-all shadow-md hover:scale-102"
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
                <span className="font-mono text-[10px] text-sky-400 font-extrabold uppercase">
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
