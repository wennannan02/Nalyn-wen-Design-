import { useState, useEffect, useRef } from 'react';
import { FolderOpen, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { Project, ShapeType } from '../types';
import { useLanguage } from '../LanguageContext';

const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj-6',
    title: 'NIO Firefly — Firefly Community Experience Optimization',
    subtitle: 'AI User Experience Design',
    category: 'AI UX Design',
    client: 'NIO Firefly',
    year: '2026',
    description: 'Compared with vertical and peer competitors, Firefly users lean toward "co-creation and self-expression." This redesign focuses on content browsing and interaction flows within the Firefly community section.',
    deliverables: ['UX Audit & Opportunity Mapping', 'AI-Assisted User Research', 'Competitive Analysis', 'GUI & Community Flow Redesign'],
    color: '#7C3AED', // Modernist Purple
    shapeType: 'circle',
    imageUrl: '/assets/aistudio/01_799c8e00.png'
  },
  {
    id: 'proj-2',
    title: 'Archipelago Plan — Building a Social Ocean Connecting Digital Islands',
    subtitle: 'BYD HMI Design',
    category: 'HMI & UI/UX Design',
    client: 'BYD Auto Co., Ltd.',
    year: '2026',
    description: 'An immersive in-car human-machine interface (HMI) design proposal for BYD Ocean Series. Inspired by the "Archipelago" concept, it visualizes the in-car dashboard, center console, and responsive widgets as floating, interconnected digital islands within a fluid social ocean.',
    deliverables: ['HMI Design Framework', 'Interactive Motion Graphics', 'Cockpit Widget Library', 'Fluid Navigation Maps'],
    color: '#2563EB', // Klein Blue
    shapeType: 'irregular',
    imageUrl: '/src/assets/images/regenerated_image_1783591427883.png'
  },
  {
    id: 'proj-1',
    title: 'Heart Alliance Service Design',
    subtitle: 'Service Design Project',
    category: 'Service Design',
    client: 'Community Health Alliance',
    year: '2026',
    description: 'An innovative first-aid service design system called "Heart Alliance & Light Organization", designed to improve medical emergency response and education for children and community volunteers. It incorporates AIGC-enhanced visual assets, interactive learning kits, and structured offline workflows.',
    deliverables: ['Service Design Toolkit', 'AIGC Visual Assets', 'Community Workflow Design', 'First-Aid Interactive Guide'],
    color: '#7C3AED', // Modernist Purple
    shapeType: 'circle',
    imageUrl: '/assets/aistudio/IMG_3692_1_cc5112fb.png'
  },
  {
    id: 'proj-3',
    title: 'AIGC-Assisted IP Character Design',
    subtitle: 'Creating creative IP characters using Liblib and Jimeng',
    category: 'Digital Archiving & UX',
    client: 'Bauhaus-Archiv, Berlin',
    year: '2025',
    description: 'A highly structured, high-contrast digital index that digitizes historic catalogs from the Bauhaus movement. Users can browse works, analyze primary color usage percentages using automated computer-vision charts, and recreate historical poster styles.',
    deliverables: ['High-Performance Indexing', 'Color Distribution Analytics', 'Responsive Design Archetype', 'Accessible Screen-Reader Nodes'],
    color: '#F59E0B', // Bauhaus Yellow
    shapeType: 'square',
    imageUrl: '/assets/aistudio/__4ee00b1b.png'
  },
  {
    id: 'proj-4',
    title: 'Internship Design Projects',
    subtitle: 'Exhibition of design internship projects',
    category: 'Creative Engineering',
    client: 'Geneva Horology Collective',
    year: '2024',
    description: 'A non-traditional geometric browser clock representing solar cycles and lunar phases through concentric rotating shapes. It breaks down standard hours, minutes, and seconds into fluid angles and interlocking geometric forms.',
    deliverables: ['Dynamic SVGs', 'Solar Cycle Algorithms', 'Chronos API Integrations', 'Interactive Widgets'],
    color: '#10B981', // Grid Green
    shapeType: 'circle',
    imageUrl: '/assets/aistudio/KV_1_a0fc9d1d.png'
  }
];

interface WorkSectionProps {
  onProjectClick?: (project: Project) => void;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
}

export default function WorkSection({ onProjectClick, initialIndex = 0, onIndexChange }: WorkSectionProps) {
  const { language, t } = useLanguage();

  const localizedProjects = PORTFOLIO_PROJECTS.map(proj => {
    let title = proj.title;
    let subtitle = proj.subtitle;
    let description = proj.description;
    let client = proj.client;
    let deliverables = proj.deliverables;
    let category = proj.category;
    
    if (language === 'zh') {
      if (proj.id === 'proj-1') {
        title = '心光同盟服务设计';
        subtitle = '服务设计项目';
        category = '服务设计';
        client = '社区健康与急救同盟';
        description = '“心光同盟”是一套旨在改善儿童与社区志愿者的医疗急救响应与宣教的创新型服务设计系统。该系统融合了AIGC辅助生成的视觉物料、互动学习套件以及结构化的线下急救工作流程。';
        deliverables = ['服务设计全套工具包', 'AIGC 辅助视觉全套物料', '线下流程体验设计', '急救互动导引手册'];
      } else if (proj.id === 'proj-2') {
        title = '群岛计划——构建连接数字岛屿的社交海洋。';
        subtitle = '比亚迪hmi设计';
        category = 'HMI人机交互与UI/UX设计';
        client = '比亚迪汽车工业有限公司';
        description = '专为比亚迪“海洋系列”智能座舱量身定制的人机交互（HMI）设计概念提案。受“群岛”理念启发，将车载仪表盘、中控屏及智能控制组件视作漂浮于流畅社交海洋中、彼此紧密相连的数字岛屿，通过极其灵动的物理微动效和高对比度色彩建立全新的出行社交连接。';
        deliverables = ['智能座舱 HMI 交互框架', '多维动态视觉反馈微动效', '拟物化“海岛”生态组件库', '极速响应流体地图图层'];
      } else if (proj.id === 'proj-3') {
        title = 'AIGC辅助IP形象设计';
        subtitle = '使用Liblib与即梦打造创意IP形象';
        category = '数字化存档与 UX';
        client = '柏林包豪斯档案馆';
        description = '一个高度结构化、强对比度的数字检索系统，将包豪斯运动时期的历史档案全面数字化。用户可以深度浏览其经典作品，借助自动图像识别分析色彩配比，并实时重塑历史经典海报排版。';
        deliverables = ['高并发极速索引架构', '色彩能量分布可视化', '响应式布局设计规范', '无障碍读屏器增强节点'];
      } else if (proj.id === 'proj-4') {
        title = '实习设计项目';
        subtitle = '设计实习项目展示';
        category = '创意技术工程';
        client = '日内瓦制表师公会';
        description = '一款非传统的几何浏览器天文时钟，通过同心旋转的复杂几何形状来精密演绎太阳周期与月相盈亏。它将标准的时间、分钟 and 刻度分解为流动的角度与嵌套互锁的精巧几何结构。';
        deliverables = ['SVG 动态渲染引擎', '太阳轨道解算模型', 'Chronos 外部 API 对接', '高保真交互桌面小组件'];
      } else if (proj.id === 'proj-5') {
        title = '0次觅养蜂品牌设计';
        subtitle = '品牌设计';
        category = '核心工具开发';
        client = '巴塞尔设计学院';
        description = '一个先进的算法画布，能够使用黄金比例比例尺和传统的纸张比例，动态构建响应式 CSS 和 SVG 网格矩阵。专为模块化编辑和多栏版面布局而构建。';
        deliverables = ['算法网格生成引擎', '黄金分割比例图表', 'CSS 布局代码导出', '实时对齐参考线辅助'];
      } else if (proj.id === 'proj-6') {
        title = '蔚来Firefly萤火虫 萤地社区体验优化设计';
        subtitle = 'AI用户体验设计';
        category = 'AI用户体验设计';
        client = '蔚来 Firefly';
        description = '与垂类竞品和同类竞品相比，Firefly萤火虫的用户心智更偏向“共同创造和个性表达”。本次改版围绕「萤地」社区内容浏览与互动链路进行体验优化。';
        deliverables = ['问题走查与机会点分析', 'AI辅助用户调研', '竞品横向分析', 'GUI方案与社区链路重构'];
      }
    }
    
    return {
      ...proj,
      title,
      subtitle,
      description,
      client,
      deliverables,
      category
    };
  });

  const totalProjects = localizedProjects.length;

  const renderProjectArtwork = (_shapeType: ShapeType, _color: string, imageUrl?: string, _isRawImage?: boolean, _isCenter?: boolean) => {
    return (
      <div className="relative w-full h-[140px] sm:h-[180px] md:h-[200px] bg-swiss-ink/[0.03] rounded-2xl border border-swiss-ink/10 flex items-center justify-center overflow-hidden shadow-xs">
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Project Preview"
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
        )}
      </div>
    );
  };

  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [currentIndex, setCurrentIndexState] = useState(initialIndex);

  const setCurrentIndex = (val: number | ((prev: number) => number)) => {
    if (typeof val === 'function') {
      setCurrentIndexState((prev) => {
        const next = val(prev);
        onIndexChange?.(next);
        return next;
      });
    } else {
      setCurrentIndexState(val);
      onIndexChange?.(val);
    }
  };
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [containerWidth, setContainerWidth] = useState(800);
  const containerRef = useRef<HTMLDivElement>(null);

  // ResizeObserver to dynamically scale relative card spreads without window viewport dependency
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleDragStart = (clientX: number) => {
    setDragStart(clientX);
    setIsDragging(true);
    setHasDragged(false);
  };

  const handleDragMove = (clientX: number) => {
    if (dragStart === null) return;
    const offset = clientX - dragStart;
    setDragOffset(offset);
    if (Math.abs(offset) > 10) {
      setHasDragged(true);
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setDragStart(null);

    // One step corresponds to 180px of drag
    const stepThreshold = 80;
    if (dragOffset > stepThreshold) {
      const steps = Math.ceil(dragOffset / 180);
      setCurrentIndex((prev) => (prev - steps + totalProjects) % totalProjects);
    } else if (dragOffset < -stepThreshold) {
      const steps = Math.ceil(Math.abs(dragOffset) / 180);
      setCurrentIndex((prev) => (prev + steps) % totalProjects);
    }
    setDragOffset(0);
  };

  const handleCardClick = (idx: number, proj: Project) => {
    if (hasDragged) return;
    if (idx === currentIndex) {
      onProjectClick?.(proj);
    } else {
      setCurrentIndex(idx);
    }
  };

  return (
    <section id="works-section" className="w-full py-8 sm:py-12 scroll-mt-20">
      {/* Title & View Mode Toggle */}
      <div className="pb-4 mb-6 border-b border-swiss-ink/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-swiss-ink/50 block mb-1">
            {t('works.tag')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-swiss-ink uppercase flex items-center gap-3">
            <span>03 // {language === 'en' ? 'WORK' : '作品'}</span>
            <FolderOpen className="text-swiss-ink/80 shrink-0" size={24} />
          </h2>
        </div>

        {/* Minimal Swiss Style View Mode Switch */}
        <div className="flex items-center bg-swiss-ink/[0.04] p-1 rounded-full border border-swiss-ink/10 select-none self-start sm:self-auto">
          <button
            onClick={() => setViewMode('3d')}
            className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
              viewMode === '3d'
                ? 'bg-swiss-ink text-white shadow-xs'
                : 'text-swiss-ink/60 hover:text-swiss-ink'
            }`}
          >
            {language === 'en' ? '3D Gallery' : '3D 环绕模式'}
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-swiss-ink text-white shadow-xs'
                : 'text-swiss-ink/60 hover:text-swiss-ink'
            }`}
          >
            {language === 'en' ? 'Classic Grid' : '经典网格'}
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        /* 3D Arc Curved Carousel */
        <div 
          ref={containerRef}
          className="relative w-full overflow-hidden flex flex-col items-center justify-center py-10 select-none"
          style={{ perspective: '1200px' }}
        >
          {/* Main 3D Floating Stage with spring-like hovering */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full h-[390px] sm:h-[440px] flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing"
            style={{ transformStyle: 'preserve-3d' }}
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseMove={(e) => handleDragMove(e.clientX)}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
            onTouchEnd={handleDragEnd}
          >
            {localizedProjects.map((proj, i) => {
              const indexFloat = currentIndex - (dragOffset / 180);
              let diff = i - indexFloat;
              while (diff > totalProjects / 2) diff -= totalProjects;
              while (diff < -totalProjects / 2) diff += totalProjects;

              const absDiff = Math.abs(diff);
              const isCenter = absDiff < 0.35;

              // Distribute cards evenly along a cylindrical/panoramic arc [-180deg, 180deg]
              const angle = diff * (360 / totalProjects); 
              const cosVal = Math.cos(angle * Math.PI / 180);

              // Distribute horizontally using a dynamic responsive multiplier to fill the width of the container beautifully
              // and prevent overlap/blocking
              const maxSpread = containerWidth < 640 ? containerWidth * 0.40 : containerWidth * 0.46;
              const translateX = (angle / 180) * maxSpread;

              // translateZ ranges from 0 (at angle = 0, front) to a shallower back distance to prevent cards shrinking too much
              const translateZ = (cosVal - 1) * (containerWidth < 640 ? 60 : 130);

              // Rotate inward to point toward the viewer - slightly flatter angle for better legibility
              const rotateY = -angle * 0.32;

              // Scale: front is 1.0, rear is 0.76 to make rear cards slightly larger and easier to see
              const scale = 0.76 + (cosVal + 1) * 0.12;

              // Opacity: front is 1.0, rear is 0.45 to keep all cards visually present
              const opacity = 0.45 + (cosVal + 1) * 0.275;

              // zIndex: front is highest
              const zIndex = Math.round(100 + cosVal * 50);

              // 3D Depth of Field lens blur simulation: center is crisp, rear is blurrier
              const blurVal = (1 - cosVal) * 3.0; 
              const filterStyle = isCenter ? 'none' : `blur(${blurVal}px) brightness(${0.82 + (cosVal + 1) * 0.09})`;

              const transformStyle = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
              const transitionStyle = isDragging 
                ? 'none' 
                : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1), filter 0.5s cubic-bezier(0.25, 1, 0.5, 1)';

              return (
                <div
                  key={proj.id}
                  onClick={() => handleCardClick(i, proj)}
                  style={{
                    transform: transformStyle,
                    zIndex: zIndex,
                    opacity: opacity,
                    filter: filterStyle,
                    transition: transitionStyle,
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                  }}
                  className={`absolute w-[240px] sm:w-[310px] h-[310px] sm:h-[370px] bg-white rounded-3xl border border-swiss-ink/10 p-4 sm:p-5 flex flex-col justify-between shadow-xl transition-colors duration-300 group ${
                    isCenter 
                      ? 'border-swiss-ink/20 shadow-2xl ring-4 ring-white/20' 
                      : 'pointer-events-auto'
                  }`}
                >
                  {/* Card Illustration */}
                  <div className="w-full shrink-0">
                    {renderProjectArtwork(proj.shapeType, proj.color, proj.imageUrl, proj.imageUrl?.includes('regenerated_image'), isCenter)}
                  </div>

                  {/* Title & Subtitle with Sequence Number directly above */}
                  <div className="space-y-2 mt-auto pt-3 border-t border-swiss-ink/5">
                    {/* Swiss-style sequence number tag */}
                    <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-swiss-red tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-swiss-red animate-pulse" />
                      <span>NO. 0{i + 1}</span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full inline-block shrink-0" style={{ backgroundColor: proj.color }} />
                        <h3 
                          id={proj.id === 'proj-1' ? 'focused-proj-title' : undefined}
                          className="font-display text-sm sm:text-base font-extrabold text-swiss-ink tracking-tight uppercase group-hover:text-swiss-red transition-colors duration-200 line-clamp-1"
                        >
                          {proj.title}
                        </h3>
                      </div>
                      <p className="font-mono text-[9px] uppercase text-swiss-ink/45 tracking-widest font-bold">
                        {proj.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Minimalist Navigation Arrows */}
          <div className="absolute top-[42%] -translate-y-1/2 left-2 sm:left-4 z-40">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
              }}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-swiss-ink/15 flex items-center justify-center text-swiss-ink hover:bg-swiss-red hover:text-white hover:border-swiss-red transition-all shadow-md cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div className="absolute top-[42%] -translate-y-1/2 right-2 sm:right-4 z-40">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex((prev) => (prev + 1) % totalProjects);
              }}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-swiss-ink/15 flex items-center justify-center text-swiss-ink hover:bg-swiss-red hover:text-white hover:border-swiss-red transition-all shadow-md cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2 mt-8 z-30">
            {localizedProjects.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex 
                    ? 'w-7 bg-swiss-red' 
                    : 'w-2 bg-swiss-ink/20 hover:bg-swiss-ink/45'
                }`}
                title={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Interactive instruction HUD */}
          <div className="text-center font-mono text-[9px] uppercase tracking-widest text-swiss-ink/40 mt-4 flex items-center gap-1.5 justify-center animate-pulse">
            <span>← {language === 'en' ? 'SWIPE OR DRAG CARDS TO ROTATE' : '滑动或拖拽卡片切换旋转'} →</span>
          </div>
        </div>
      ) : (
        /* Classic Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {localizedProjects.map((proj, idx) => {
            return (
              <div
                key={proj.id}
                onClick={() => onProjectClick?.(proj)}
                className="relative bg-white rounded-3xl border border-swiss-ink/10 p-6 flex flex-col gap-5 shadow-xs select-none hover:border-swiss-ink/30 hover:shadow-sm transition-all duration-300 group cursor-pointer"
              >
                {/* Artwork */}
                <div>
                  {renderProjectArtwork(proj.shapeType, proj.color, proj.imageUrl, proj.imageUrl?.includes('regenerated_image'))}
                </div>

                {/* Info block with sequence number right above title */}
                <div className="space-y-2 pt-2 border-t border-swiss-ink/5">
                  {/* Swiss-style sequence number tag */}
                  <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-swiss-red tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-swiss-red animate-pulse" />
                    <span>NO. 0{idx + 1}</span>
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full inline-block shrink-0" style={{ backgroundColor: proj.color }} />
                      <h3 
                        id={proj.id === 'proj-1' ? 'focused-proj-title' : undefined}
                        className="font-display text-lg sm:text-xl font-extrabold text-swiss-ink tracking-tight uppercase group-hover:text-swiss-red transition-colors duration-200"
                      >
                        {proj.title}
                      </h3>
                    </div>
                    <p className="font-mono text-[10px] uppercase text-swiss-ink/45 tracking-widest font-semibold">
                      {proj.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
