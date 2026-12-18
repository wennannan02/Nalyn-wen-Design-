/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Redesigned by Google AI Coding Agent
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderOpen, 
  Info, 
  Grid, 
  Sparkles,
  ArrowLeft,
  Languages,
  Activity,
  Clock,
  Compass
} from 'lucide-react';

import AirplaneIntro from './components/AirplaneIntro';
import Header from './components/Header';
import WorkSection from './components/WorkSection';
import PhilosophySection from './components/PhilosophySection';
import ContactSection from './components/ContactSection';
import WorkDetailModal from './components/WorkDetailModal';
import InterestSection from './components/InterestSection';
import BydPresentation from './components/BydPresentation';
import HeartAlliancePresentation from './components/HeartAlliancePresentation';
import AigcPresentation from './components/AigcPresentation';
import InternshipPresentation from './components/InternshipPresentation';
import BeekeeperPresentation from './components/BeekeeperPresentation';
import WuzhizhouPresentation from './components/WuzhizhouPresentation';
import CustomCursor from './components/CustomCursor';
import SkyBirds from './components/SkyBirds';
import { useLanguage } from './LanguageContext';
import { Project } from './types';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [hasEntered, setHasEntered] = useState(false);
  const [activeDirectory, setActiveDirectory] = useState<'works' | 'about' | 'sandbox' | 'contact' | 'byd-presentation' | 'heart-alliance-presentation' | 'aigc-presentation' | 'internship-presentation' | 'beekeeper-presentation' | 'wuzhizhou-presentation' | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [globalGrid, setGlobalGrid] = useState(false);
  const [showCards, setShowCards] = useState(false);

  const isProjectPresentation = activeDirectory !== null && [
    'byd-presentation',
    'heart-alliance-presentation',
    'aigc-presentation',
    'internship-presentation',
    'beekeeper-presentation',
    'wuzhizhou-presentation'
  ].includes(activeDirectory);

  const getPresentationTitle = () => {
    if (language === 'zh') {
      switch (activeDirectory) {
        case 'byd-presentation': return '比亚迪智能座舱 HMI';
        case 'heart-alliance-presentation': return '心光联盟社区急救';
        case 'aigc-presentation': return 'AIGC 概念与品牌探索';
        case 'internship-presentation': return '知名互动广告实习履历';
        case 'beekeeper-presentation': return '智能养蜂系统体验设计';
        case 'wuzhizhou-presentation': return '蜈支洲岛低空服务设计';
        default: return '';
      }
    } else {
      switch (activeDirectory) {
        case 'byd-presentation': return 'BYD Smart Cockpit HMI';
        case 'heart-alliance-presentation': return 'Heart Alliance Rescue';
        case 'aigc-presentation': return 'AIGC Concept & Brand';
        case 'internship-presentation': return 'Interactive Advertising Internship';
        case 'beekeeper-presentation': return 'Smart Beekeeper System';
        case 'wuzhizhou-presentation': return 'Wuzhizhou Service Design';
        default: return '';
      }
    }
  };

  // Trigger cards entry 2 seconds after entering the sky
  useEffect(() => {
    if (hasEntered) {
      const timer = setTimeout(() => {
        setShowCards(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setShowCards(false);
    }
  }, [hasEntered]);

  // Clean local time indicator
  const [localTime, setLocalTime] = useState('');
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setLocalTime(date.toLocaleTimeString(language === 'zh' ? 'zh-CN' : 'en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  const [showFixedBar, setShowFixedBar] = useState(false);
  const [isZoomedInPresentation, setIsZoomedInPresentation] = useState(false);
  const [lastProjectIndex, setLastProjectIndex] = useState(0);

  // Scroll back to top whenever activeDirectory changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsZoomedInPresentation(false);
  }, [activeDirectory]);

  // Scroll listener to toggle fixed top bar visibility for 6 project presentations
  useEffect(() => {
    if (!isProjectPresentation) {
      setShowFixedBar(false);
      return;
    }

    const handleScroll = () => {
      // Show top bar after scrolling down past 100px (when the header/translation bar is scrolled out of view)
      if (window.scrollY > 100) {
        setShowFixedBar(true);
      } else {
        setShowFixedBar(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isProjectPresentation]);

  // Custom static vector cloud coordinates for the flat blue sky background
  const cloudPositions = [
    { top: '10%', delay: 0, duration: 32, opacity: 0.25, size: 'w-24 h-8' },
    { top: '25%', delay: 8, duration: 45, opacity: 0.15, size: 'w-32 h-10' },
    { top: '45%', delay: 4, duration: 38, opacity: 0.2, size: 'w-28 h-9' },
    { top: '70%', delay: 12, duration: 50, opacity: 0.12, size: 'w-36 h-12' },
  ];

  if (!hasEntered) {
    return (
      <>
        <CustomCursor />
        <AirplaneIntro onEnter={() => setHasEntered(true)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 via-blue-500 to-sky-400 relative overflow-hidden select-none font-sans text-slate-800">
      <CustomCursor />
      
      {/* Dynamic drifting background clouds behind everything (flat vector clouds) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {cloudPositions.map((cloud, idx) => (
          <motion.div
            key={idx}
            initial={{ x: '-20vw' }}
            animate={{ x: '110vw' }}
            transition={{
              duration: cloud.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: cloud.delay,
            }}
            className={`absolute bg-white rounded-full ${cloud.size}`}
            style={{ top: cloud.top, opacity: cloud.opacity }}
          >
            <div className="bg-white rounded-full absolute -top-1/2 left-4 w-1/2 h-full" />
            <div className="bg-white rounded-full absolute -top-1/3 right-4 w-1/3 h-full" />
          </motion.div>
        ))}
      </div>

      {/* Thin line with animated birds resting on it */}
      {activeDirectory === null && <SkyBirds />}

      {/* Page Wide Subtle Grid Guide overlay when active */}
      {globalGrid && (
        <div className="fixed inset-0 pointer-events-none z-30 swiss-grid-pattern opacity-40 mix-blend-overlay" />
      )}

      {/* Flat Dashboard Minimal Header */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-white/10">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => {
            setActiveDirectory(null);
          }}
        >
          <div className="p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
            <Compass className="w-4 h-4 text-white animate-spin-slow" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-sm text-white tracking-widest uppercase leading-none">
              NALYN WEN // 文南
            </h2>
            <span className="font-mono text-[9px] text-white/60 tracking-wider uppercase mt-1 block">
              {language === 'en' ? 'Visual Communication Design' : '视觉传达设计作品集'}
            </span>
          </div>
        </div>

        {/* Header Right Controls */}
        <div className="flex items-center gap-4">
          {/* Live Clock HUD */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-white/70 bg-white/10 px-3 py-1.5 rounded-full border border-white/15">
            <Clock size={11} className="text-white/80 animate-pulse" />
            <span className="font-bold">{localTime}</span>
            <span className="text-white/30">|</span>
            <span>ALT: 10K M</span>
          </div>

          {/* Grid Toggle */}
          <button
            onClick={() => setGlobalGrid(!globalGrid)}
            className={`p-2.5 rounded-full border cursor-pointer transition-all ${
              globalGrid 
                ? 'bg-white text-blue-600 border-white' 
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
            title={language === 'en' ? 'Toggle Layout Grid' : '切换版面参考网格'}
          >
            <Grid size={13} />
          </button>

          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
            className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase bg-white text-blue-600 px-3 py-1.5 rounded-full shadow-md cursor-pointer hover:bg-blue-50 transition-all border border-transparent"
          >
            <Languages size={11} />
            <span>{language === 'en' ? '中文' : 'EN'}</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className={`w-full mx-auto px-6 py-8 relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-140px)] transition-all duration-500 ${activeDirectory !== null ? 'max-w-[1600px]' : 'max-w-7xl'}`}>
        
        <AnimatePresence mode="wait">
          {/* STEP 1: Main Sky Grid Menu (activeDirectory === null) */}
          {activeDirectory === null && (
            <motion.div
              key="sky-dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full flex flex-col justify-between items-center py-10"
            >
              {/* Central Inspiring Floating Title */}
              <div className="text-center space-y-4 max-w-2xl my-auto py-8">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="inline-flex items-center gap-2 font-mono text-[10px] bg-white text-blue-600 px-3 py-1 rounded-full tracking-wider uppercase font-extrabold shadow-sm"
                >
                  <Activity size={10} className="animate-pulse" />
                  {language === 'en' ? 'FLUID SKY SYSTEM' : '蓝天白云交互系统'}
                </motion.div>
                
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="font-display text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter leading-none"
                >
                  {language === 'en' ? (
                    <>
                      Visual <br />
                      Communication
                    </>
                  ) : (
                    <>
                      视觉传达设计 <br />
                      作品档案库
                    </>
                  )}
                </motion.h1>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.7 }}
                  className="font-sans text-sm sm:text-base text-white/90 leading-relaxed max-w-lg mx-auto"
                >
                  {language === 'en' 
                    ? 'Explore Nalyn Wen\'s visual design portfolio organized into four architectural folders. Click below to look inside.' 
                    : '探索文南的视觉传达作品档案。整个网站以扁平化天空为主轴，点击下方卡片开启对应设计目录。'
                  }
                </motion.p>
              </div>

              {/* 4 Cards Directory Deck - Slides up after 2 seconds */}
              <AnimatePresence>
                {showCards && (
                  <motion.div
                    initial={{ y: 350, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 250, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full pt-12"
                  >
                    {/* Card 1: Works */}
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveDirectory('works')}
                      className="bg-white/95 backdrop-blur-md border-2 border-white rounded-3xl p-6 shadow-xl cursor-pointer transition-all flex flex-col justify-between group h-56 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/40 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors" />
                      <div className="flex justify-between items-start relative z-10">
                        <span className="font-mono text-xs font-bold text-slate-400">01 // DIRECTORY</span>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <FolderOpen size={18} />
                        </div>
                      </div>
                      <div className="space-y-1 relative z-10">
                        <h3 className="font-display text-lg font-black text-slate-800 uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                          {language === 'en' ? 'Selected Works' : '作品目录'}
                        </h3>
                        <p className="font-sans text-[11px] text-slate-500 leading-normal">
                          {language === 'en' ? 'Proficient in AIGC for page design and IP character design projects.' : '熟练掌握AIGC开展页面及IP设计项目'}
                        </p>
                      </div>
                    </motion.div>

                    {/* Card 2: Biography */}
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveDirectory('about')}
                      className="bg-white/95 backdrop-blur-md border-2 border-white rounded-3xl p-6 shadow-xl cursor-pointer transition-all flex flex-col justify-between group h-56 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/40 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors" />
                      <div className="flex justify-between items-start relative z-10">
                        <span className="font-mono text-xs font-bold text-slate-400">02 // CV_PROFILE</span>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Info size={18} />
                        </div>
                      </div>
                      <div className="space-y-1 relative z-10">
                        <h3 className="font-display text-lg font-black text-slate-800 uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                          {language === 'en' ? 'Biography' : '个人介绍'}
                        </h3>
                        <p className="font-sans text-[11px] text-slate-500 leading-normal">
                          {language === 'en' ? 'Master’s student at School of Design, Jiangnan University, with rich practical experience.' : '江南大学设计学院硕士在读，拥有多段实践经历'}
                        </p>
                      </div>
                    </motion.div>

                    {/* Card 4: Contact */}
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveDirectory('contact')}
                      className="bg-white/95 backdrop-blur-md border-2 border-white rounded-3xl p-6 shadow-xl cursor-pointer transition-all flex flex-col justify-between group h-56 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/40 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors" />
                      <div className="flex justify-between items-start relative z-10">
                        <span className="font-mono text-xs font-bold text-slate-400">04 // INQUIRY</span>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Sparkles size={18} />
                        </div>
                      </div>
                      <div className="space-y-1 relative z-10">
                        <h3 className="font-display text-lg font-black text-slate-800 uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                          {language === 'en' ? 'Contact & Vision' : '联系合作'}
                        </h3>
                        <p className="font-sans text-[11px] text-slate-500 leading-normal">
                          {language === 'en' ? 'Contact via WeChat, phone, and email.' : '微信、电话、邮箱联系'}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* STEP 2: Render Expanded Full-screen Directory Panel */}
          {activeDirectory !== null && (
            <motion.div
              key="active-directory-view"
              initial={{ y: '100vh', opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100vh', opacity: 0.5 }}
              transition={{ type: 'spring', stiffness: 95, damping: 18 }}
              className="w-full bg-slate-50 border-2 border-white/50 rounded-[40px] shadow-2xl p-4 sm:p-8 relative z-30 min-h-[calc(100vh-160px)] flex flex-col transition-all duration-300"
            >
              {/* Directory Content Header Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
                
                {/* Back to Sky Button */}
                <button
                  onClick={() => setActiveDirectory(null)}
                  className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-blue-600 text-white hover:bg-blue-700 px-4 py-2.5 rounded-full cursor-pointer transition-all shadow-md hover:scale-102 shrink-0"
                >
                  <ArrowLeft size={12} />
                  <span>{language === 'en' ? 'Back to Sky' : '返回天空'}</span>
                </button>

                {/* Subtitle / Path Tracker */}
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-slate-400 font-extrabold">
                  <span>ROOT</span>
                  <span>/</span>
                  <span className="text-blue-600">
                    {activeDirectory === 'works' && '01_works'}
                    {activeDirectory === 'byd-presentation' && '01_works / BYD_HMI'}
                    {activeDirectory === 'heart-alliance-presentation' && '01_works / HEART_ALLIANCE'}
                    {activeDirectory === 'aigc-presentation' && '01_works / AIGC_DESIGN'}
                    {activeDirectory === 'internship-presentation' && '01_works / INTERNSHIP'}
                    {activeDirectory === 'beekeeper-presentation' && '01_works / BEEKEEPER'}
                    {activeDirectory === 'wuzhizhou-presentation' && '01_works / WUZHIZHOU'}
                    {activeDirectory === 'about' && '02_about'}
                    {activeDirectory === 'sandbox' && '03_sandbox'}
                    {activeDirectory === 'contact' && '04_contact_philosophy'}
                  </span>
                </div>
              </div>

              {/* Dynamic Panel Contents */}
              <div className="flex-grow">
                {activeDirectory === 'works' && (
                  <div className="animate-[fadeIn_0.5s_ease-out]">
                    <WorkSection
                      initialIndex={lastProjectIndex}
                      onIndexChange={setLastProjectIndex}
                      onProjectClick={(proj) => {
                        if (proj.id === 'proj-1') {
                          setActiveDirectory('heart-alliance-presentation');
                        } else if (proj.id === 'proj-2') {
                          setActiveDirectory('byd-presentation');
                        } else if (proj.id === 'proj-3') {
                          setActiveDirectory('aigc-presentation');
                        } else if (proj.id === 'proj-4') {
                          setActiveDirectory('internship-presentation');
                        } else if (proj.id === 'proj-5') {
                          setActiveDirectory('beekeeper-presentation');
                        } else if (proj.id === 'proj-6') {
                          setActiveDirectory('wuzhizhou-presentation');
                        }
                      }}
                    />
                  </div>
                )}

                {activeDirectory === 'byd-presentation' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] w-full">
                    <BydPresentation onBack={() => setActiveDirectory('works')} onZoomChange={setIsZoomedInPresentation} />
                  </div>
                )}

                {activeDirectory === 'heart-alliance-presentation' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] w-full">
                    <HeartAlliancePresentation onBack={() => setActiveDirectory('works')} onZoomChange={setIsZoomedInPresentation} />
                  </div>
                )}

                {activeDirectory === 'aigc-presentation' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] w-full">
                    <AigcPresentation onBack={() => setActiveDirectory('works')} onZoomChange={setIsZoomedInPresentation} />
                  </div>
                )}

                {activeDirectory === 'internship-presentation' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] w-full">
                    <InternshipPresentation onBack={() => setActiveDirectory('works')} onZoomChange={setIsZoomedInPresentation} />
                  </div>
                )}

                {activeDirectory === 'beekeeper-presentation' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] w-full">
                    <BeekeeperPresentation onBack={() => setActiveDirectory('works')} onZoomChange={setIsZoomedInPresentation} />
                  </div>
                )}

                {activeDirectory === 'wuzhizhou-presentation' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] w-full">
                    <WuzhizhouPresentation onBack={() => setActiveDirectory('works')} onZoomChange={setIsZoomedInPresentation} />
                  </div>
                )}

                {activeDirectory === 'about' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] bg-white rounded-3xl p-2 sm:p-6 border border-slate-200 shadow-sm">
                    <PhilosophySection />
                  </div>
                )}

                {activeDirectory === 'sandbox' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] bg-white rounded-[32px] p-3 sm:p-6 border border-slate-200/80 shadow-md">
                    <InterestSection />
                  </div>
                )}

                {activeDirectory === 'contact' && (
                  <div className="animate-[fadeIn_0.5s_ease-out] bg-white rounded-3xl p-2 sm:p-6 border border-slate-200 shadow-sm">
                    <ContactSection />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Tiny Footer */}
      <footer className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] text-white/50 uppercase select-none">
        <div>
          <span>NALYN WEN // PORTFOLIO</span>
          <span className="text-white/20 mx-2">|</span>
          <span>&copy; 2026 ALL RIGHTS RESERVED</span>
        </div>
        <div className="flex items-center gap-3">
          <span>FLAT VISUAL STYLE: BLUE & WHITE</span>
          <span className="text-white/20 mx-1">•</span>
          <span>CRAFTED WITH PRECISION</span>
        </div>
      </footer>

      {/* Fixed Top Navigation Bar for 6 Project Presentations */}
      <AnimatePresence>
        {isProjectPresentation && showFixedBar && !isZoomedInPresentation && (
          <motion.div
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-md py-2 px-4 sm:px-8 flex items-center justify-between select-none"
          >
            {/* Left side: Back to Sky & Back to Projects Directory */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setActiveDirectory(null)}
                className="flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-extrabold uppercase bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full cursor-pointer transition-all hover:scale-102 shadow-xs"
              >
                <Compass size={12} className="animate-spin-slow" />
                <span>{language === 'en' ? 'Back to Sky' : '返回天空'}</span>
              </button>

              <button
                onClick={() => setActiveDirectory('works')}
                className="flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-extrabold uppercase bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-red-600 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full cursor-pointer transition-all hover:scale-102 border border-slate-200/50 shadow-xs"
              >
                <ArrowLeft size={12} />
                <span>{language === 'en' ? 'Back to Projects' : '返回项目目录'}</span>
              </button>
            </div>

            {/* Right side: Active Project Title */}
            <div className="hidden md:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="font-display text-xs sm:text-sm font-black text-slate-800 uppercase tracking-tight">
                {getPresentationTitle()}
              </span>
              <span className="font-mono text-[9px] text-slate-400 font-bold ml-2 border-l border-slate-200 pl-2 uppercase tracking-wider">
                {language === 'en' ? 'PRESENTATION MODE' : '方案展示模式'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project details modal overlay (integrated directly) */}
      <AnimatePresence>
        {selectedProject && (
          <WorkDetailModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}
