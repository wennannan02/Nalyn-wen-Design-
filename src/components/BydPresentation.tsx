import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ZoomIn, ChevronLeft, ChevronRight, X, Play, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const SLIDE_DATA = [
  {
    num: '01',
    image: 'https://i.ibb.co/tpxyZJ3W/19.png',
    title: { en: '01 - Brand Analysis & Market Research', zh: '01 - 前期调研：品牌信息分析' },
    desc: {
      en: 'Detailed brand and market analysis of the BYD Ocean Series, establishing core identity elements: Ocean theme, technology integration, and seamless user connectivity.',
      zh: '对比亚迪海洋系列进行深度的品牌与市场调研，确立核心视觉与交互调性：海洋属性、前沿科技与无缝连接。'
    }
  },
  {
    num: '02',
    image: 'https://i.ibb.co/m5mDC3DX/20.png',
    title: { en: '02 - Personas & Design Pain Points', zh: '02 - 用户画像与交互痛点' },
    desc: {
      en: 'Defining user archetypes (Mr. Zhang, Ms. Li, Mr. Wang) and identifying central HMI challenges: visual clutter, lack of desktop customization, and static feedback loops.',
      zh: '定义典型用户画像与核心设计痛点：视觉布局冗余、缺乏桌面自定义功能、以及交互反馈扁平不连贯。'
    }
  },
  {
    num: '03',
    image: 'https://i.ibb.co/6c3m2cQs/21.png',
    title: { en: '03 - Core Design Concept: Three Ocean Modes', zh: '03 - 核心设计概念：群岛计划（三海模式）' },
    desc: {
      en: 'Presenting the "Archipelago Plan", a revolutionary concept splitting the cabin HMI into three adaptive modes: Sea of Tranquility, Sea of Adventure, and Sea of Connection.',
      zh: '提出“群岛计划”，将座舱系统划分为三种适应性情境模式：静谧之海（专注舒适）、冒险之海（驾驶探索）与连结之海（智能协同）。'
    }
  },
  {
    num: '04',
    image: 'https://i.ibb.co/fVH2j5Mw/22.png',
    title: { en: '04 - Visual Design Standards & Style Guide', zh: '04 - 视觉设计规范与风格系统' },
    desc: {
      en: 'Formulating rigorous design specifications: futuristic typography pairings, precise geometry grids, and a balanced oceanic palette spanning deep indigo, vibrant teal, and clean gray accents.',
      zh: '建立严谨的视觉规范：高科技感的字体配对、精准的几何网格系统、以及深海蓝、浅海绿与高级灰搭配的高对比度色板。'
    }
  },
  {
    num: '05',
    image: '/assets/aistudio/23_ac9cee49.png',
    title: { en: '05 - Voice Assistant "Xiao Hai" IP Character', zh: '05 - 智能语音助手“小海”IP形象设计' },
    desc: {
      en: 'Designing a dynamic, stylized geometric dolphin IP companion "Xiao Hai", featuring reactive visual morphing, seasonal costumes, and modular dialogue cards.',
      zh: '设计灵动有趣的几何海豚 IP 助手“小海”：支持实时情绪动效反馈、模块化多场景变装与非阻碍式语音对话卡片。'
    }
  },
  {
    num: '06',
    image: '/assets/aistudio/24_de480ffc.png',
    title: { en: '06 - AIGC-Assisted HMI Icon Production', zh: '06 - AIGC 辅助 HMI 图标创意绘制' },
    desc: {
      en: 'Leveraging modern AI model generation to explore style references, refine metallic highlights, and sketch consistent vector foundations for specialized cabin controls.',
      zh: '应用前沿 AI 模型进行图标概念探索、材质微调与矢量化，打造质感高级、语义明确的座舱控制图标。'
    }
  },
  {
    num: '07',
    image: '/assets/aistudio/26_d22ba049.png',
    title: { en: '07 - AI-Generated Ambient Interactive Wallpapers', zh: '07 - AIGC 辅助动态情感壁纸设计' },
    desc: {
      en: 'Co-creating premium widescreen desktop backdrops with AI: generating stylized, serene archipelagos and rolling waves that adjust lighting based on time-of-day.',
      zh: '协同 AI 创作高规格动态桌面壁纸：生成极简风格的孤岛与层浪，壁纸光影可随一天中的真实时间智能演变。'
    }
  },
  {
    num: '08',
    image: 'https://i.ibb.co/SD0gfwqk/27.png',
    title: { en: '08 - Information Architecture & Interactive Wireframes', zh: '08 - 系统信息架构与主页面低保真线框图' },
    desc: {
      en: 'Structuring intuitive dashboard directory nodes (Home, Media, Nav, Vehicle Setup) and mapping main workspace wireframes to guarantee minimal interaction depth.',
      zh: '构建扁平直观的座舱目录节点（主页、多媒体、导航、车辆控制），通过低保真交互流程缩短操作深度，确保驾驶安全。'
    }
  },
  {
    num: '09',
    image: 'https://i.ibb.co/v6fyVhfT/28.png',
    title: { en: '09 - High-Fidelity Main Dashboard Interface', zh: '09 - 主中控屏幕高保真效果图展示' },
    desc: {
      en: 'The comprehensive, completed cockpit homepage featuring an immersive real-time map, a gorgeous 3D translucent vehicle widget, modular info cards, and a clean lower menu bar.',
      zh: '完整的主页高保真效果图：包含沉浸式实时地图、精致的 3D 半透明车模小组件、卡片式应用聚合与底部简洁常驻的 Dock 栏。'
    }
  },
  {
    num: '10',
    image: 'https://i.ibb.co/9m8PZ0YK/29.png',
    title: { en: '10 - Homepage Layer Exploded Diagram', zh: '10 - 主页“海屿模式”层级爆炸图分析' },
    desc: {
      en: 'An exploded 3D graphic demonstrating the system architecture layers: status bar, active map layer, widget container, dynamic deep-sea canvas backdrop, and standard dock.',
      zh: '3D 立体爆炸图深度剖析系统层级架构：状态栏、高德定制地图层、浮动卡片容器、动态深海壁纸背景与最底部的基础控制层。'
    }
  },
  {
    num: '11',
    image: 'https://i.ibb.co/wNr9SsHN/30.png',
    title: { en: '11 - Core Application & Sub-system Pages', zh: '11 - 常规核心应用页面设计' },
    desc: {
      en: 'Polished layouts for secondary applications: the personalized music player, EV charging metrics, search overlays, and the unified app store catalog grid.',
      zh: '精细打磨的子应用页面：包含个性化音乐播放器（动态波纹）、智能充电/能耗看板、目的地检索、以及聚合应用市场。'
    }
  },
  {
    num: '12',
    image: 'https://i.ibb.co/ZzTcJ3TZ/31.png',
    title: { en: '12 - Featured App: Soundscape Canvas', zh: '12 - 特色专属应用：声景画布页面' },
    desc: {
      en: 'A highly creative, interactive soundscape selection screen allowing drivers to play organic spatial audio clips—such as "Deep Sea", "Whale Song", and "Breaker Waves"—animated by concentric waves.',
      zh: '极具创意的沉浸式白噪音播放器：车主可自由点播“深海、鲸歌、极地之风、海滩碎浪”等立体空间声景，配合水波涟漪动效。'
    }
  },
  {
    num: '13',
    image: 'https://i.ibb.co/6RQkT6N5/32.png',
    title: { en: '13 - Featured App: Oceanic Footprints', zh: '13 - 特色数据记录：海洋印记页面' },
    desc: {
      en: 'An elegant personal travel log visualizing historical tracks, green driving medals, and custom memories collected along coastal scenic routes.',
      zh: '优雅的个人出行轨迹日志：将环保绿行公里数转化为精美的几何成就徽章，展现沿海自驾中记录下的“屿间拾光”珍贵回忆。'
    }
  },
  {
    num: '14',
    image: 'https://i.ibb.co/xtJz2BWn/33.png',
    title: { en: '14 - Co-Pilot Entertainment Screen UI Showcase', zh: '14 - 副驾驶娱乐屏界面高保真设计展示' },
    desc: {
      en: 'Extending the widescreen visual style to the co-pilot: designing cinematic media overlays, interactive lightweight casual games, and dedicated audio-reactive wallpaper backdrops.',
      zh: '副驾驶宽屏独立娱乐界面：设计了影音聚合中心、趣味自驾卡片交互游戏、副驾空调热能触控微动效、及专属动态律动壁纸。'
    }
  }
];

interface BydPresentationProps {
  onBack: () => void;
  onZoomChange?: (isZoomed: boolean) => void;
}

export default function BydPresentation({ onBack, onZoomChange }: BydPresentationProps) {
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

  // Keyboard navigation for zoomed lightbox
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

        <div className="flex items-center gap-2 font-mono text-[10px] text-blue-600 font-extrabold uppercase">
          <ImageIcon size={12} />
          <span>{language === 'en' ? 'BYD SMART COCKPIT WORK' : '比亚迪智能座舱 HMI 设计方案'}</span>
        </div>
      </div>

      {/* Intro Header Section */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-[10px] text-blue-600 font-extrabold tracking-widest uppercase bg-blue-50 px-3 py-1 rounded-full inline-block">
          {language === 'en' ? 'HMI DESIGN PORTFOLIO' : '人机交互设计作品集'}
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight">
          {language === 'en' ? (
            <>
              Archipelago Plan
              <br />
              — Building a Social Ocean Connecting Digital Islands
            </>
          ) : (
            <>
              群岛计划
              <br />
              ——构建连接数字岛屿的社交海洋
            </>
          )}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          {language === 'en'
            ? 'Below is the full high-fidelity visual design presentation of the BYD Smart Cockpit HMI Proposal. Click on any slide to inspect detailed layouts, micro-interactions, color specifications, and UI components in high resolution.'
            : '以下为“比亚迪智能座舱 HMI 设计大赛”全套高保真设计方案汇报幻灯片。点击任意幻灯片卡片可进入全屏高保真浏览模式，支持键盘左右键或点击箭头进行流畅切换，以便精细审查像素级布局、色彩标准及界面细节。'}
        </p>
      </div>

      {/* Immersive Cockpit HMI Demo Video Section */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-blue-600 font-extrabold tracking-widest uppercase bg-blue-100/50 px-2.5 py-1 rounded-full inline-block">
              {language === 'en' ? 'COCKPIT VIDEO PROPOSAL' : '智能座舱多维概念演示视频'}
            </span>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight uppercase">
              {language === 'en' ? 'Interactive HMI Motion Graphic Demo' : 'HMI 人机交互与动态交互动效演示'}
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[9px] text-slate-400 font-extrabold uppercase">
            <span>FORMAT: MP4 1080P</span>
          </div>
        </div>

        {/* Responsive Video Frame with modern glassmorphism overlay */}
        <div className="relative w-full aspect-video bg-slate-950 rounded-2xl overflow-hidden shadow-lg border border-slate-200 group">
          <video 
            preload="auto"
            className="w-full h-full object-cover opacity-80"
            poster="/assets/aistudio/__2026-12-18_21.36_ce449521.jpeg"
            referrerPolicy="no-referrer"
          >
            {/* Keeping video tag intact to satisfy selectors, with Feishu poster background */}
          </video>
          
          {/* Stunning glassmorphism click-to-play overlay */}
          <a 
            href="https://my.feishu.cn/wiki/Z2IrwUegxiUn9NkjCPfcEkUPnWh?from=from_copylink"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 hover:bg-slate-900/55 transition-all duration-300 cursor-pointer text-center p-4"
          >
            {/* Pulsing Play Button */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 shadow-2xl transform group-hover:scale-110 group-hover:bg-white/35 transition-all duration-300 animate-pulse">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current translate-x-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            
            <div className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2">
              <p className="font-display text-white text-base sm:text-lg font-extrabold tracking-wider uppercase drop-shadow-md">
                {language === 'en' ? 'Play Interactive Concept Video' : '播放智能座舱多维动态演示视频'}
              </p>
              <p className="font-sans text-xs text-slate-100 bg-blue-600/90 px-4 py-1.5 rounded-full inline-block shadow-md backdrop-blur-sm border border-blue-400/40 hover:bg-blue-500 transition-colors">
                {language === 'en' ? 'Open Video Demo in Feishu Wiki ↗' : '点击在新窗口打开飞书演示视频 ↗'}
              </p>
            </div>
          </a>
        </div>

        {/* Video Caption & Metadata */}
        <div className="pl-3 border-l-2 border-blue-600 space-y-1">
          <p className="font-sans text-xs text-slate-500 leading-relaxed">
            {language === 'en'
              ? 'This dynamic concept demo visualizes the seamless interactive transitions, responsive ocean-themed visual widgets, fluid map layers, and reactive light-bloom animation frames formulated for the BYD Ocean HMI design system.'
              : '多维交互动态演示视频：展示了为比亚迪“海洋系列”智能座舱量身定制的动态转场效果、海屿拟物组件微动效、极速地图层级响应及智能语音助手“小海”的灵动物理反馈粒子动效。'}
          </p>
        </div>
      </div>

      {/* Sequential Image Stack - Arranged Directly and in Order as requested */}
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
              <span className="font-mono text-[11px] text-blue-600 font-extrabold uppercase tracking-wider block">
                {language === 'en' ? `SLIDE ${slide.num} // ${SLIDE_DATA.length}` : `页面 ${slide.num} // ${SLIDE_DATA.length}`}
              </span>
            </div>

            {/* Slide Image Frame displaying the slide image directly and fully without cropping or overlays */}
            <div 
              onClick={() => setZoomIndex(index)}
              className="relative w-full bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden cursor-zoom-in group shadow-xs hover:border-blue-400 hover:shadow-md transition-all duration-300"
            >
              <img
                src={slide.image}
                alt={slide.title.en}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Back Button at the bottom */}
      <div className="flex justify-center pt-8 border-t border-slate-100">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full cursor-pointer transition-all shadow-md hover:scale-102"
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
                <span className="font-mono text-[10px] text-blue-400 font-extrabold uppercase">
                  {language === 'en' ? `SLIDE ${SLIDE_DATA[zoomIndex].num} OF ${SLIDE_DATA.length}` : `页面 ${SLIDE_DATA[zoomIndex].num} / ${SLIDE_DATA.length}`}
                </span>
                <h4 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-tight">
                  {language === 'en' ? SLIDE_DATA[zoomIndex].title.en : SLIDE_DATA[zoomIndex].title.zh}
                </h4>
              </div>

              <button
                onClick={() => setZoomIndex(null)}
                className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-all shadow-md"
                title={language === 'en' ? 'Close Esc' : '关闭 Esc'}
              >
                <X size={16} />
              </button>
            </div>

            {/* Central Carousel Container */}
            <div className="relative flex-grow flex items-center justify-center w-full max-w-6xl mx-auto py-6">
              {/* Left Navigator Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex(prev => (prev !== null && prev > 0 ? prev - 1 : SLIDE_DATA.length - 1));
                }}
                className="absolute left-0 sm:left-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-all border border-white/10 shadow-lg"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Main Expanded Image */}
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
                  alt={SLIDE_DATA[zoomIndex].title.en}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Right Navigator Button */}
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
            <div className="w-full max-w-3xl mx-auto bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 text-white space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-300 font-bold">
                  {language === 'en' ? 'DESIGN DETAILS' : '设计说明'}
                </span>
              </div>
              <p className="font-sans text-xs text-slate-200 leading-relaxed">
                {language === 'en' ? SLIDE_DATA[zoomIndex].desc.en : SLIDE_DATA[zoomIndex].desc.zh}
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
