import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, User, Briefcase, Layers, ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import { Project, ShapeType } from '../types';
import { useLanguage } from '../LanguageContext';

interface WorkDetailModalProps {
  project: Project;
  onClose: () => void;
}

export default function WorkDetailModal({ project, onClose }: WorkDetailModalProps) {
  const { language } = useLanguage();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const renderProjectArtwork = (shapeType: ShapeType, color: string, imageUrl?: string, isRawImage?: boolean) => {
    const circleStyle = { fill: shapeType === 'circle' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };
    const rectStyle = { fill: shapeType === 'square' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };
    const starStyle = { fill: shapeType === 'star' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };
    const irregularStyle = { fill: shapeType === 'irregular' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };

    return (
      <div className="relative w-full h-[280px] sm:h-[380px] bg-swiss-ink/[0.02] rounded-3xl border border-swiss-ink/10 flex items-center justify-center overflow-hidden shadow-xs">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover saturate-110 brightness-95"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Dynamic Glass effect */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-xs border border-white/15 mix-blend-normal" />

        {/* Floating Geometric Vector Artwork */}
        {!isRawImage && (
          <div className="relative z-10 drop-shadow-lg scale-110 sm:scale-125">
            <svg width="220" height="220" viewBox="0 0 200 200" className="max-w-[220px] max-h-[220px]">
              {/* Asymmetric composition lines */}
              <line x1="0" y1="50" x2="200" y2="50" stroke="#111827" strokeWidth="0.75" strokeDasharray="3,3" strokeOpacity="0.4" />
              <line x1="150" y1="0" x2="150" y2="200" stroke="#111827" strokeWidth="0.75" strokeOpacity="0.4" />
              <line x1="0" y1="140" x2="200" y2="140" stroke="#111827" strokeWidth="0.75" strokeOpacity="0.4" />
              <line x1="40" y1="0" x2="40" y2="200" stroke="#111827" strokeWidth="0.75" strokeDasharray="3,3" strokeOpacity="0.4" />

              {/* Circle */}
              <circle cx="80" cy="110" r="35" {...circleStyle} />
              {shapeType === 'circle' && (
                <circle cx="80" cy="110" r="10" fill="#111827" />
              )}

              {/* Square */}
              <rect x="110" y="25" width="60" height="60" {...rectStyle} transform="rotate(15 140 55)" />

              {/* Star (modernist cross) */}
              <g transform="translate(145, 125) scale(0.6)">
                <path
                  d="M50 5 L58 35 L88 35 L64 53 L73 83 L50 65 L27 83 L36 53 L12 35 L42 35 Z"
                  {...starStyle}
                />
              </g>

              {/* Irregular form */}
              <g transform="translate(25, 25) scale(0.45)">
                <path
                  d="M10 10 H90 V40 H40 V90 H10 Z"
                  {...irregularStyle}
                />
              </g>

              {/* Little mechanical indicators */}
              <circle cx="150" cy="50" r="3" fill="#E11D48" />
              <rect x="38" y="138" width="4" height="4" fill="#111827" />
            </svg>
          </div>
        )}

        {/* Badge */}
        <div className="absolute bottom-4 left-4 bg-swiss-ink text-white font-mono text-[9px] px-2.5 py-1 tracking-widest uppercase z-10 rounded-sm">
          {language === 'en' ? `CASE STUDY // ${project.id.toUpperCase()}` : `项目档案 // ${project.id.toUpperCase()}`}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-swiss-paper/98 backdrop-blur-md flex flex-col items-center justify-start min-h-screen"
    >
      {/* Background grid lines for a technical Bauhaus blueprint aesthetic */}
      <div className="fixed inset-0 pointer-events-none z-0 swiss-grid-pattern opacity-30" />

      {/* Top sticky action header */}
      <header className="sticky top-0 w-full bg-swiss-paper/80 backdrop-blur-md border-b border-swiss-ink/10 py-4 px-4 sm:px-6 lg:px-8 z-30 flex items-center justify-between select-none">
        <button
          onClick={onClose}
          className="group flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-swiss-ink hover:text-swiss-red transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>{language === 'en' ? 'Back to Gallery' : '返回作品列表'}</span>
        </button>

        <span className="font-mono text-[10px] uppercase text-swiss-ink/40 tracking-widest font-bold">
          {language === 'en' ? 'SYSTEM PROSPECTUS' : '设计成果报告书'}
        </span>

        <button
          onClick={onClose}
          className="p-2 border border-swiss-ink/10 hover:border-swiss-red hover:bg-swiss-red hover:text-white transition-all rounded-full cursor-pointer"
        >
          <X size={16} />
        </button>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex-1 z-10 select-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Massive Typographic Header & Metadata Info (Col Span 5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Title / ID Block */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] bg-swiss-ink text-white px-2 py-0.5 tracking-wider uppercase font-semibold">
                <Sparkles size={10} className="animate-pulse" />
                {project.category}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter uppercase text-swiss-ink leading-[1.05]">
                {project.title}
              </h1>

              <p className="font-mono text-xs uppercase text-swiss-red font-bold tracking-widest leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* Systematic Metadata Grid */}
            <div className="border-y border-swiss-ink/10 py-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-swiss-ink/40">
                    <User size={11} />
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold">
                      {language === 'en' ? 'Client' : '合作客户'}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-bold text-swiss-ink uppercase">
                    {project.client}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-swiss-ink/40">
                    <Calendar size={11} />
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold">
                      {language === 'en' ? 'Timeline' : '创作时间'}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-bold text-swiss-ink">
                    {project.year}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 pt-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-swiss-ink/40">
                    <Briefcase size={11} />
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold">
                      {language === 'en' ? 'Role / Discipline' : '担任角色 / 设计门类'}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-bold text-swiss-ink uppercase">
                    {project.category}
                  </p>
                </div>
              </div>
            </div>

            {/* Deliverables / Scope list */}
            <div className="space-y-3">
              <h3 className="font-display text-xs font-black uppercase tracking-wider text-swiss-ink flex items-center gap-1.5">
                <Layers size={12} className="text-swiss-red" />
                <span>{language === 'en' ? 'Key Deliverables' : '交付成果 / 工作细节'}</span>
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {project.deliverables.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2.5 bg-white border border-swiss-ink/5 p-2.5 rounded-xl hover:border-swiss-red/20 transition-all duration-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-swiss-red" />
                    <span className="font-mono text-[11px] font-bold text-swiss-ink/80 uppercase">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: High-Contrast Geometric Artwork & Description Details (Col Span 7) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Visual Cover Section */}
            {renderProjectArtwork(project.shapeType, project.color, project.imageUrl, project.imageUrl?.includes('regenerated_image'))}

            {/* In-depth Narrative */}
            <div className="bg-white rounded-3xl border border-swiss-ink/10 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-sm font-black uppercase tracking-wider text-swiss-ink border-b border-swiss-ink/5 pb-2">
                {language === 'en' ? '// PROJECT OVERVIEW' : '// 项目详述'}
              </h3>
              <p className="font-sans text-sm sm:text-base text-swiss-ink/80 leading-relaxed font-normal">
                {project.description}
              </p>
              
              <div className="pt-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: project.color }} />
                  <span className="w-2.5 h-2.5 rounded-full bg-swiss-ink" />
                  <span className="w-2.5 h-2.5 rounded-full bg-swiss-ink/10" />
                </div>
                <div className="font-mono text-[10px] text-swiss-ink/40 font-bold uppercase">
                  VERIFIED DESIGN NODE
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>
    </motion.div>
  );
}
