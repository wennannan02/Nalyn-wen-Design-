import { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  ChevronLeft, 
  ChevronRight, 
  Sliders, 
  Database, 
  Info, 
  Sparkles, 
  Clock, 
  Globe, 
  Cpu, 
  Layers, 
  Eye, 
  Heart,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  User,
  Mountain,
  Flame,
  Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ShapeType } from '../types';
import { useLanguage } from '../LanguageContext';

interface InterestProject {
  id: string;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  category: { zh: string; en: string };
  focus: { zh: string; en: string };
  year: string;
  description: { zh: string; en: string };
  longDesc: { zh: string; en: string };
  deliverables: { zh: string; en: string }[];
  color: string;
  shapeType: ShapeType;
  imageUrl: string;
  specs: {
    label: { zh: string; en: string };
    value: string;
  }[];
  parameters: {
    name: { zh: string; en: string };
    value: number;
    unit: string;
    min: number;
    max: number;
  }[];
}

const INTEREST_PROJECTS: InterestProject[] = [
  {
    id: 'interest-1',
    title: {
      zh: '天空与地平线 — 航空摄影辑',
      en: 'Sky & Horizon — Flight Photography'
    },
    subtitle: {
      zh: '平流层光影与万米高空云海纪实',
      en: 'Capturing stratospheric light and cloudscape'
    },
    category: {
      zh: '摄影纪录',
      en: 'Photography'
    },
    focus: {
      zh: 'Fujifilm X-T5 // 35mm F1.4',
      en: 'Fujifilm X-T5 // 35mm F1.4'
    },
    year: '2025 - 2026',
    description: {
      zh: '高空航空视觉纪实，记录地平线折射、航线轨迹与平流层万米云海的宏大光影，聚焦于纯粹的线性构图与自然边界的视觉对话。',
      en: 'A photographic journal capturing atmospheric transitions, flight routes, and stratospheric clouds from 10,000 meters above, with strong geometric lines.'
    },
    longDesc: {
      zh: '该摄影专辑记录了在万米高空飞越不同时区和大陆时的自然界限。通过独特的航空视角，捕捉机翼划过云海的硬朗线条、平流层从金黄到幽深的宇宙紫的渐变，以及双层舷窗玻璃上那抹微弱而奇妙的阳光折射。它不仅是对蓝天的记录，更是对飞行、高度、孤寂与宏大空间的一次感官测绘。',
      en: 'This photographic collection exploring the thin line between the earth and the void was captured entirely during commercial flight altitudes exceeding 10,000 meters. Each image emphasizes structural lines—the wing cutting through geometric vapor, the sharp gradient from warm gold to deep stratospheric violet, and the crisp refraction of the sun on cabin double-glazing.'
    },
    deliverables: [
      { zh: '富士无损RAW格式采样', en: 'Fuji Raw Lossless Files' },
      { zh: '平流层色彩渐变色谱', en: 'Stratosphere Gradient Palette' },
      { zh: '气象尺度线性几何构图', en: 'Atmospheric Geometric Layout' },
      { zh: '高度与时区航向元数据', en: 'Altitude & Route Metadata' }
    ],
    color: '#3B82F6', // Sky Blue
    shapeType: 'circle',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
    specs: [
      { label: { zh: '输出分辨率', en: 'RESOLUTION' }, value: '6240 × 4160 (26MP RAW)' },
      { label: { zh: '机身镜头配置', en: 'HARDWARE' }, value: 'Fujifilm X-T5 + XF35mmF1.4 R' },
      { label: { zh: '快门速度范围', en: 'EXPOSURE' }, value: '1/4000s - 1/80s sync' },
      { label: { zh: 'ISO 噪点控制', en: 'GRAIN INDEX' }, value: 'ISO 125 (Subtle Fine Grain)' }
    ],
    parameters: [
      { name: { zh: '飞行高度', en: 'Flight Altitude' }, value: 10000, unit: 'm', min: 2000, max: 12000 },
      { name: { zh: '镜头焦距', en: 'Focal Length' }, value: 35, unit: 'mm', min: 18, max: 90 },
      { name: { zh: '光圈快门配比', en: 'Aperture Ratio' }, value: 85, unit: '%', min: 10, max: 100 }
    ]
  },
  {
    id: 'interest-2',
    title: {
      zh: '数码笔触与算法绘画',
      en: 'Digital Brushstrokes & Algorithmic Painting'
    },
    subtitle: {
      zh: '算法噪音与触控笔刷的数字碰撞',
      en: 'Exploring organic textures on digital canvas'
    },
    category: {
      zh: '数字插画与实验',
      en: 'Illustration & Art'
    },
    focus: {
      zh: 'Procreate // Wacom // WebGL',
      en: 'Procreate // Wacom // WebGL'
    },
    year: '2024 - 2026',
    description: {
      zh: '抽象几何形式、数字泼墨与算法噪点纹理的融合尝试，将东方古典水墨晕染意境与西方高饱和度数码重金属线条进行创意重组。',
      en: 'An exploration of abstract forms, digital paint splatters, and mathematical noise patterns, blending Chinese ink wash with rigid structures.'
    },
    longDesc: {
      zh: '本画作系列探索了数字媒介独有的“算法偶发艺术”。通过自定义的数学流场噪点生成模拟水墨扩散路径，并与高精度的压感数字压笔轨迹相结合，将经典水墨的晕染流淌与现代矢量线条的精密感完美揉合，创造出既有东方留白神韵又兼具硬核数字噪点张力的全新视觉图像。',
      en: 'Melding the raw organic texture of traditional watercolor with high-precision vector brushstrokes, this series redefines digital painting. By applying custom flow-field mathematical algorithms to responsive digital inks, the artwork explores the concept of "algorithmic accident" where computer-generated noise meets human expression.'
    },
    deliverables: [
      { zh: '矢量流场粒子生成规范', en: 'Procedural Flow Fields' },
      { zh: '高精艺术微喷重磅印件', en: 'Museum-grade Giclée Prints' },
      { zh: '压感定制压笔刷工具包', en: 'iPad Procreate custom brushes' },
      { zh: '数字水墨流体渲染拓扑', en: 'Flowing Ink Shader Maps' }
    ],
    color: '#EF4444', // Red Accent
    shapeType: 'irregular',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80',
    specs: [
      { label: { zh: '图层深度分布', en: 'CANVAS DEPTH' }, value: '32-Bit Linear Color Space' },
      { label: { zh: '图形底层驱动', en: 'GRAPHICS API' }, value: 'Canvas 2D / WebGL Shader v2' },
      { label: { zh: '噪点渲染精度', en: 'NOISE RESOLUTION' }, value: 'Perlin Grid (1024 Nodes)' },
      { label: { zh: '色彩重叠指数', en: 'OVERLAP INDEX' }, value: 'Subtractive Ink Mixing' }
    ],
    parameters: [
      { name: { zh: '笔刷压力', en: 'Brush Pressure' }, value: 82, unit: '%', min: 0, max: 100 },
      { name: { zh: '噪点湍流', en: 'Flow Turbulence' }, value: 65, unit: 'Hz', min: 10, max: 150 },
      { name: { zh: '图层叠合度', en: 'Layer Blend' }, value: 92, unit: '%', min: 10, max: 100 }
    ]
  },
  {
    id: 'interest-3',
    title: {
      zh: '声音折叠 — 环境声学采样',
      en: 'Acoustic Solitude — Field Recordings'
    },
    subtitle: {
      zh: '城市隙缝、荒野自然与环境采样',
      en: 'Ambient sounds and modular waves'
    },
    category: {
      zh: '声音艺术',
      en: 'Creative Audio'
    },
    focus: {
      zh: 'Zoom H8 // Eurorack Modular',
      en: 'Zoom H8 // Eurorack Modular'
    },
    year: '2025',
    description: {
      zh: '高保真双耳环境声音采样，融合城市角落的深夜低吟、暴雨森林的气象脉动，与模块化合成器生成的低频振荡声谱。',
      en: 'A modular soundscape compiling binaural field recordings of urban solitude, forest weather cycles, and industrial rust with modular synthesizer waves.'
    },
    longDesc: {
      zh: '《声音折叠》是一项旨在解构时空环境的沉浸式声学研究。项目将深夜荒野、雨林深处与城市电磁杂音进行双耳拾音采集，并输入 Eurorack 模块合成器，使用风速、温度等实时数据作为控制电压（CV）调制低频振荡器，创造出模糊了纯粹自然声与电子合成界限的抽象环境声景。',
      en: 'Acoustic Solitude acts as a sensory document of environments in transition. Field recordings are processed through a customizable Eurorack modular synthesizer setup, modulating low-frequency oscillators (LFO) with wind-speed datasets to blur the boundaries between mechanical synthesis and pure nature.'
    },
    deliverables: [
      { zh: '高保真 96kHz 无损声音库', en: '96kHz Lossless Wav Library' },
      { zh: '声音频谱矢量几何画作', en: 'Acoustic Spectrogram Prints' },
      { zh: '网页端互动 WebAudio 控制台', en: 'Interactive WebAudio HUD' },
      { zh: '合成器参数压控跳线图纸', en: 'Eurorack Patch Diagrams' }
    ],
    color: '#8B5CF6', // Violet
    shapeType: 'star',
    imageUrl: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?auto=format&fit=crop&w=600&q=80',
    specs: [
      { label: { zh: '声音采样率', en: 'SAMPLING' }, value: '24-Bit / 96kHz Linear PCM' },
      { label: { zh: '话筒指向配置', en: 'MIC CONFIG' }, value: 'Binaural XY / Mid-Side Sync' },
      { label: { zh: '基准本底噪声', en: 'NOISE FLOOR' }, value: '-122dBu EIN Pre-amp' },
      { label: { zh: '合成波形调制', en: 'SYNTHESIS' }, value: 'VCO / LFO Analog Waveform' }
    ],
    parameters: [
      { name: { zh: '滤波器频率', en: 'Cutoff Frequency' }, value: 14200, unit: 'Hz', min: 20, max: 20000 },
      { name: { zh: '低频调制速率', en: 'LFO Rate' }, value: 12, unit: 'Hz', min: 0.1, max: 50 },
      { name: { zh: '声音增益', en: 'Gain Boost' }, value: 34, unit: 'dB', min: 0, max: 60 }
    ]
  },
  {
    id: 'interest-4',
    title: {
      zh: '触感纸张 — 独立出版物与丝网版画',
      en: 'Tactile Pages — Independent Zines'
    },
    subtitle: {
      zh: '孔版印刷、手工装订与媒介探索',
      en: 'Riso prints and handcrafted books'
    },
    category: {
      zh: '独立装帧与版画',
      en: 'Graphic & Print'
    },
    focus: {
      zh: 'Risograph // Munken Paper',
      en: 'Risograph // Munken Paper'
    },
    year: '2024',
    description: {
      zh: '一本探索纸质触感、光泽与物理阅读快感的独立印本。选用瑞典 Munken 特种轻质纸，采用大豆环保荧光油墨孔版印刷，并由手工以中式线装法缝合。',
      en: 'An independent physical publication exploring tactile reading experiences, using fluorescent soy inks and diverse paper weights, bound by hand.'
    },
    longDesc: {
      zh: '《触感纸张》是一份致敬纸质触感与实体阅读美学的独立出版刊物。在网格布局的基础上，利用 Risograph 独特的多层孔版印刷技术，刻意保留了机械对位的微小偏差与大豆油墨的磨砂颗粒感，当荧光粉与平涂蓝油墨在纤维粗粝的特种纸上相遇、重叠时，形成了不可复制的温暖触感。',
      en: 'An homage to the fading culture of physical print, Tactile Pages features custom typographic grids printed on high-texture uncoated papers. Through Risograph printing, it embraces minor ink misalignments, creating a beautifully imperfect texture where fluorescent pink and flat blue inks overlap on thick fibrous papers.'
    },
    deliverables: [
      { zh: '限量版手工线装艺术家书', en: 'Limited Saddle-stitched Book' },
      { zh: '亲笔签名多层丝网印版画', en: 'Signed Silkscreen Print' },
      { zh: '网格排版折页折装原案', en: 'Layout Folding Sheet Model' },
      { zh: '特种纸张肌理显微样册', en: 'Paper Grain Swatch Sample' }
    ],
    color: '#F59E0B', // Amber
    shapeType: 'square',
    imageUrl: '/src/assets/images/cinematic_photo_album_3d_1784436435640.jpg',
    specs: [
      { label: { zh: '印刷工艺标准', en: 'PRINT METHOD' }, value: 'Risograph Dual-Color Press' },
      { label: { zh: '选纸物理克重', en: 'PAPER STOCK' }, value: 'Munken Lynx 120g & Munken Rough 240g' },
      { label: { zh: '环保油墨配置', en: 'SOY INKS' }, value: 'Fluorescent Pink + Flat Teal Oil' },
      { label: { zh: '装帧线装工法', en: 'BINDING' }, value: 'Saddle Stitch / Hand-sewn thread' }
    ],
    parameters: [
      { name: { zh: '大豆油墨饱和度', en: 'Ink Saturation' }, value: 85, unit: '%', min: 20, max: 100 },
      { name: { zh: '纸张克重', en: 'Paper Weight' }, value: 120, unit: 'gsm', min: 60, max: 300 },
      { name: { zh: '印机走纸速度', en: 'Press Speed' }, value: 80, unit: 'ppm', min: 40, max: 130 }
    ]
  }
];

const subTabsData = [
  {
    id: 'portrait' as const,
    title: { zh: '人像光影纪实', en: 'Portraits & Human Light' },
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    description: {
      zh: '“捕捉面庞上的柔光与细腻的情绪流动。自然唯美的人像光影，勾勒出时光中每一个无可复制的温润瞬间。”',
      en: '"Capturing soft lighting and delicate emotion on the human face. Exquisite portraits freeze precious moments in time with stunning clarity."'
    },
    specs: [
      { label: { zh: '机身镜头配置', en: 'HARDWARE' }, value: 'Fujifilm X-T5 + XF56mmF1.2 R WR' },
      { label: { zh: '快门光圈配比', en: 'EXPOSURE' }, value: '1/160s, f/1.2, ISO 160' },
      { label: { zh: '色彩胶卷科学', en: 'PROFILE' }, value: 'Classic Chrome (经典铬黄)' }
    ]
  },
  {
    id: 'animal' as const,
    title: { zh: '生灵奇遇与萌宠', en: 'Animals & Wildlife' },
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=80',
    description: {
      zh: '“捕捉阳光下生灵的活力与呆萌瞬间。温柔而清澈的动物视界，记录大自然生命蓬勃跳跃的朝气。”',
      en: '"Capturing the vibrant energy and cute details of wildlife in natural light. A heartwarming perspective on companion animals and wild spirits."'
    },
    specs: [
      { label: { zh: '机身镜头配置', en: 'HARDWARE' }, value: 'Fujifilm X-T5 + XF90mmF2.0 R LM' },
      { label: { zh: '快门光圈配比', en: 'EXPOSURE' }, value: '1/500s, f/2.0, ISO 200' },
      { label: { zh: '色彩胶卷科学', en: 'PROFILE' }, value: 'Astia (柔和人像胶片)' }
    ]
  },
  {
    id: 'landscape' as const,
    title: { zh: '平流层与万物山河', en: 'Landscapes & Skies' },
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    description: {
      zh: '“万米高空云海纪实，晨曦山谷与壮阔地平线的重叠交织。大自然最宏大与精细色彩的光影交谈。”',
      en: '"An epic atmospheric survey capturing flight horizons, misty valleys, and stratospheric light. A dialogue of massive natural scales and perfect color gradients."'
    },
    specs: [
      { label: { zh: '机身镜头配置', en: 'HARDWARE' }, value: 'Fujifilm X-T5 + XF18mmF1.4 R LM' },
      { label: { zh: '快门光圈配比', en: 'EXPOSURE' }, value: '1/1000s, f/8.0, ISO 125' },
      { label: { zh: '色彩胶卷科学', en: 'PROFILE' }, value: 'Velvia (艳丽色彩反转)' }
    ]
  },
  {
    id: 'fireworks' as const,
    title: { zh: '瞬息烟花与夜色之火', en: 'Fireworks & Nightscapes' },
    imageUrl: 'https://images.unsplash.com/photo-1531685250784-7569952593d2?auto=format&fit=crop&w=1200&q=80',
    description: {
      zh: '“在深邃夜空里热烈绽放并瞬间逝去的漫天烟花。光影的炽热弹道，将夜色谱写成浪漫的节日记忆。”',
      en: '"Tracing the brilliant, fleeting fire trails of festival fireworks in the deep blue night. A romantic capture of dynamic light and high contrast."'
    },
    specs: [
      { label: { zh: '机身镜头配置', en: 'HARDWARE' }, value: 'Fujifilm X-T5 + XF23mmF1.4 R LM' },
      { label: { zh: '快门光圈配比', en: 'EXPOSURE' }, value: '4.5s, f/11.0, ISO 100 (Bulb)' },
      { label: { zh: '色彩胶卷科学', en: 'PROFILE' }, value: 'Pro Neg. Hi (专业彩色负片)' }
    ]
  }
];

export default function InterestSection() {
  const { language } = useLanguage();
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDetailPage, setIsDetailPage] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'portrait' | 'animal' | 'landscape' | 'fireworks'>('portrait');

  // Cinematic Media Playback states
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0); // 0 to 15 seconds
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 0.5, 1, 1.5, 2
  const [isMuted, setIsMuted] = useState(true);

  // Smooth playhead updates
  useEffect(() => {
    if (!isDetailPage || !isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.05 * playbackSpeed;
        return next >= 15 ? 0 : next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isDetailPage, isPlaying, playbackSpeed]);

  const formatTimecode = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const hundredths = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${hundredths.toString().padStart(2, '0')}`;
  };

  // Drag and Gesture states
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [containerWidth, setContainerWidth] = useState(800);
  const containerRef = useRef<HTMLDivElement>(null);

  // Dynamic parameters state
  const [dynamicParamVals, setDynamicParamVals] = useState<{ [key: string]: number }>({});

  // ResizeObserver to scale slides responsively without viewport dependency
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

  // Initialize parameters when active project changes
  const activeProj = INTEREST_PROJECTS[currentIndex];

  const getParamVal = (projId: string, paramIdx: number, defaultVal: number) => {
    const key = `${projId}-${paramIdx}`;
    return dynamicParamVals[key] !== undefined ? dynamicParamVals[key] : defaultVal;
  };

  const updateParamVal = (projId: string, paramIdx: number, newVal: number) => {
    const key = `${projId}-${paramIdx}`;
    setDynamicParamVals(prev => ({
      ...prev,
      [key]: newVal
    }));
  };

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

    // Dynamic snap trigger
    const stepThreshold = 80;
    if (dragOffset > stepThreshold) {
      const steps = Math.ceil(dragOffset / 180);
      setCurrentIndex((prev) => (prev - steps + 4) % 4);
    } else if (dragOffset < -stepThreshold) {
      const steps = Math.ceil(Math.abs(dragOffset) / 180);
      setCurrentIndex((prev) => (prev + steps) % 4);
    }
    setDragOffset(0);
  };

  const handleCardClick = (idx: number) => {
    if (hasDragged) return;
    if (idx === currentIndex) {
      setIsDetailPage(true);
    } else {
      setCurrentIndex(idx);
    }
  };

  const renderProjectArtwork = (shapeType: ShapeType, color: string, imageUrl: string, isCenter: boolean) => {
    const circleStyle = { fill: shapeType === 'circle' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };
    const rectStyle = { fill: shapeType === 'square' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };
    const starStyle = { fill: shapeType === 'star' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };
    const irregularStyle = { fill: shapeType === 'irregular' ? color : 'transparent', stroke: '#111827', strokeWidth: 1.5 };

    return (
      <div className="relative w-full h-[140px] sm:h-[180px] md:h-[200px] bg-swiss-ink/[0.03] rounded-2xl border border-swiss-ink/10 flex items-center justify-center overflow-hidden shadow-xs">
        {/* Generative Photographic Layer */}
        <img
          src={imageUrl}
          alt="Frosted Design Preview"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out scale-105 select-none ${
            isCenter 
              ? 'blur-none scale-100 brightness-100 saturate-100' 
              : 'blur-lg brightness-[0.9] saturate-125 group-hover:blur-none group-hover:scale-100 group-hover:brightness-100 group-hover:saturate-100'
          }`}
          referrerPolicy="no-referrer"
        />

        {/* Frosted Glass Overlay with dynamic opacity change on hover */}
        <div className={`absolute inset-0 mix-blend-normal transition-all duration-700 ease-out ${
          isCenter 
            ? 'backdrop-blur-none bg-black/5 border-transparent' 
            : 'bg-white/20 backdrop-blur-md border border-white/20 group-hover:backdrop-blur-none group-hover:bg-black/5 group-hover:border-transparent'
        }`} />

        {/* Floating Geometric Vector Artwork - floats on top, scales up on hover */}
        <div className={`relative z-10 transition-all duration-700 ease-out drop-shadow-md ${
          isCenter ? 'scale-110' : 'group-hover:scale-110'
        }`}>
          <svg width="150" height="150" viewBox="0 0 200 200" className="max-w-[150px] max-h-[150px]">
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

            {/* Irregular form (L-wedge) */}
            <g transform="translate(25, 25) scale(0.45)">
              <path
                d="M10 10 H90 V40 H40 V90 H10 Z"
                {...irregularStyle}
              />
            </g>

            {/* Little mechanical dot indicators */}
            <circle cx="150" cy="50" r="3" fill="#2563EB" />
            <rect x="38" y="138" width="4" height="4" fill="#111827" />
          </svg>
        </div>

        {/* Hover Click to view detail indicator */}
        {isCenter && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl z-20">
            <span className="bg-white text-slate-900 font-mono text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
              {language === 'en' ? 'OPEN ARCHIVE' : '进入档案'}
            </span>
          </div>
        )}

        {/* Art badge */}
        <div className={`absolute bottom-2 left-2 bg-swiss-ink text-white font-mono text-[8px] px-1.5 py-0.5 tracking-widest uppercase transition-opacity duration-300 z-10 ${
          isCenter ? 'opacity-10' : 'group-hover:opacity-10'
        }`}>
          {language === 'en' ? `FIGURE ${shapeType.toUpperCase()} // INTEREST` : `兴趣图样 ${shapeType.toUpperCase()}`}
        </div>
      </div>
    );
  };

  if (isDetailPage) {
    const simulatedZoom = 1 + (currentTime / 15) * 0.12;
    const currentSubTabData = subTabsData.find((t) => t.id === activeSubTab) || subTabsData[0];
    const currentImgUrl = activeProj.id === 'interest-4' ? currentSubTabData.imageUrl : activeProj.imageUrl;

    const handleProgressBarClick = (e: any) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = clickX / rect.width;
      setCurrentTime(percentage * 15);
    };

    return (
      <section className="w-full py-4 text-left select-none animate-[fadeIn_0.4s_ease-out]">
        {/* Back control & breadcrumb */}
        <div className="pb-6 mb-8 border-b border-slate-200 flex items-center justify-between">
          <button
            onClick={() => setIsDetailPage(false)}
            className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full cursor-pointer transition-all shadow-md"
          >
            <ChevronLeft size={14} />
            <span>{language === 'en' ? 'Back to Gallery' : '返回兴趣目录'}</span>
          </button>
          <div className="font-mono text-[10px] text-slate-400 font-extrabold uppercase flex items-center gap-2">
            <span>ROOT</span>
            <span>/</span>
            <span className="text-blue-600">03_sandbox / {activeProj.id.toUpperCase()}</span>
          </div>
        </div>

        {/* Category Sub-Navigation and Dynamic Film Roll (Only for Photography Album) */}
        {activeProj.id === 'interest-4' && (
          <div className="mb-8 space-y-6 animate-[fadeIn_0.3s_ease-out]">
            {/* 1. Category Sub-Navigation Bar */}
            <div className="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200/80 p-2 rounded-2xl w-full shadow-xs">
              {subTabsData.map((tab) => {
                const isActive = activeSubTab === tab.id;
                let Icon = User;
                if (tab.id === 'animal') Icon = Heart;
                if (tab.id === 'landscape') Icon = Mountain;
                if (tab.id === 'fireworks') Icon = Flame;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSubTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-sans text-xs font-bold uppercase transition-all cursor-pointer relative ${
                      isActive 
                        ? 'bg-slate-950 text-white shadow-md' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-150/50'
                    }`}
                  >
                    <Icon size={13} className={isActive ? 'text-blue-400' : 'text-slate-400'} />
                    <span>{language === 'en' ? tab.title.en : tab.title.zh}</span>
                    {isActive && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 border border-white rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 2. Dynamic Unfolding Film Roll Simulation */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1 font-mono text-[9px] text-slate-400 font-bold uppercase">
                <span>DYNAMIC FILM ROLL DEMO // DUST & GRAIN ACTIVE</span>
                <span>ISO 400 FILM // EMULSION EMULATOR</span>
              </div>

              {/* Physical Canister + Rolling Out Film Strip */}
              <div className="flex items-center w-full overflow-hidden">
                {/* Vintage Metal Film Canister on Left */}
                <div className="w-12 h-20 sm:h-24 bg-gradient-to-r from-zinc-850 via-zinc-700 to-zinc-900 border border-zinc-600 rounded-l-xl flex flex-col justify-between p-1.5 shadow-lg relative z-20 shrink-0">
                  <div className="w-full h-1 bg-amber-500 rounded" />
                  <div className="text-center font-mono text-[7px] text-zinc-300 font-black leading-none uppercase">
                    <div>35MM</div>
                    <div className="text-[6px] text-zinc-500 mt-1">N-400</div>
                  </div>
                  <div className="w-full h-1 bg-zinc-950 rounded" />
                </div>

                {/* Slowly unfolding film strip */}
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "100%", opacity: 1 }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                  className="h-20 sm:h-24 bg-neutral-950 border-y border-neutral-850 flex items-center gap-4 px-4 overflow-hidden relative select-none rounded-r-xl shadow-inner flex-grow"
                >
                  {/* Sprocket Holes at Top */}
                  <div className="absolute top-1 left-0 right-0 flex justify-between px-2 gap-2 pointer-events-none opacity-40">
                    {Array.from({ length: 24 }).map((_, idx) => (
                      <div key={idx} className="w-2.5 h-1.5 bg-black rounded-xs border border-neutral-800 shrink-0" />
                    ))}
                  </div>

                  {/* Film negative cells */}
                  <div className="flex gap-4 items-center pl-4 py-2 relative z-10 w-full overflow-x-auto scrollbar-none">
                    {subTabsData.map((tab, idx) => {
                      const isActive = activeSubTab === tab.id;
                      return (
                        <div
                          key={tab.id}
                          onClick={() => setActiveSubTab(tab.id)}
                          className={`relative flex-shrink-0 cursor-pointer p-1 rounded transition-all duration-300 ${
                            isActive 
                              ? 'bg-neutral-800 ring-2 ring-blue-500/80 scale-105' 
                              : 'bg-neutral-900 border border-neutral-800 hover:bg-neutral-850'
                          }`}
                        >
                          {/* Negative frame label */}
                          <div className="absolute top-1.5 left-2 font-mono text-[6px] text-yellow-600/60 font-bold">
                            KODAK PORTRA 400
                          </div>

                          {/* Image frame */}
                          <div className="w-24 sm:w-28 h-12 sm:h-14 overflow-hidden rounded bg-black border border-neutral-950 relative">
                            <img 
                              src={tab.imageUrl} 
                              alt={tab.title.en} 
                              className={`w-full h-full object-cover transition-all ${isActive ? 'brightness-100 contrast-100' : 'brightness-75 contrast-90 grayscale-[20%]'}`}
                              referrerPolicy="no-referrer"
                            />
                            {/* Color tint for negative look if not active */}
                            {!isActive && <div className="absolute inset-0 bg-amber-950/20 mix-blend-color-burn" />}
                          </div>

                          {/* Frame Number */}
                          <div className="flex justify-between items-center mt-1 px-1 font-mono text-[6px] text-yellow-600/80 font-bold">
                            <span>0{idx + 1} ▷</span>
                            <span>S-{tab.id.toUpperCase().substring(0, 3)}</span>
                          </div>
                        </div>
                      );
                    })}

                    {/* Infinite slow dynamic scrolling placeholder to give "缓慢展开" film vibe */}
                    <div className="h-full border-l border-dashed border-neutral-850 pl-4 flex items-center pointer-events-none opacity-40">
                      <div className="font-mono text-[8px] text-neutral-600 tracking-widest uppercase whitespace-nowrap">
                        {language === 'en' ? 'END OF ROLL // LOAD NEXT' : '胶卷尾端 // 待续'}
                      </div>
                    </div>
                  </div>

                  {/* Sprocket Holes at Bottom */}
                  <div className="absolute bottom-1 left-0 right-0 flex justify-between px-2 gap-2 pointer-events-none opacity-40">
                    {Array.from({ length: 24 }).map((_, idx) => (
                      <div key={idx} className="w-2.5 h-1.5 bg-black rounded-xs border border-neutral-800 shrink-0" />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        )}

        {/* Cinematic Presentation Viewport - No surrounding card frames */}
        <div className="space-y-8">
          {/* 3D Simulation Player */}
          <div className="bg-black overflow-hidden relative rounded-3xl w-full border border-slate-900 aspect-video lg:aspect-[21/9] max-h-[520px] shadow-2xl flex flex-col justify-between group">
            {/* Ambient Background Simulation */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img
                src={currentImgUrl}
                alt={activeProj.title.en}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-75"
                style={{ 
                  transform: `scale(${simulatedZoom})`,
                  filter: 'contrast(1.05) brightness(0.95)'
                }}
                referrerPolicy="no-referrer"
              />
              {/* Cinema Aspect Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
            </div>

            {/* Upper Overlay Stats (HUD) */}
            <div className="relative z-10 p-4 sm:p-6 flex items-center justify-between text-white pointer-events-none">
              <div className="flex items-center gap-3">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-[9px] font-bold tracking-widest text-emerald-400 uppercase">
                  SIMULATION ACTIVE
                </span>
                <span className="font-mono text-[9px] text-slate-500 hidden sm:inline">
                  // RENDER_NODE_RAY_TRACER_V5
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-[9px] text-slate-300">
                <span className="px-1.5 py-0.5 bg-red-600/25 border border-red-600/50 text-red-400 rounded text-[8px] font-bold tracking-widest animate-pulse">
                  REC
                </span>
                <span className="opacity-60 hidden sm:inline">|</span>
                <span className="opacity-80">4K UHD</span>
                <span className="opacity-60 hidden sm:inline">|</span>
                <span className="opacity-80">{60 * playbackSpeed} FPS</span>
              </div>
            </div>

            {/* Bottom Floating Subtitles Overlay */}
            <div className="relative z-10 p-6 flex flex-col gap-4 text-center text-white pointer-events-none">
              <div className="max-w-3xl mx-auto space-y-1">
                <p className="font-sans text-xs sm:text-sm md:text-base font-medium tracking-wide text-white text-shadow-sm leading-relaxed px-4">
                  {activeProj.id === 'interest-4'
                    ? (language === 'en' ? currentSubTabData.description.en : currentSubTabData.description.zh)
                    : (language === 'en' 
                        ? '"Cinematic quality, silky smooth 3D animation. A hardcover photo album is resting on a vibrant, sun-dappled green lawn."'
                        : '“电影级质感，丝滑流畅的3D动画。一本精装相册平放在生机勃勃、阳光斑驳的绿茵草坪上。”')}
                </p>
                <p className="font-sans text-[10px] sm:text-xs text-slate-300/90 tracking-wide font-normal italic">
                  {activeProj.id === 'interest-4'
                    ? `${language === 'en' ? 'CAMERA:' : '摄影配置:'} ${currentSubTabData.specs[0].value} // ${currentSubTabData.specs[1].value} // ${currentSubTabData.specs[2].value}`
                    : (language === 'en'
                        ? 'A gentle summer breeze rustles the surrounding grass as the album cover opens naturally...'
                        : '一阵轻柔的夏风吹过，拂动周围真实细腻的小草，相册封面自然翻开...')}
                </p>
              </div>

              {/* Timecode overlay */}
              <div className="flex justify-between items-center max-w-lg mx-auto w-full pt-2 text-[10px] font-mono text-slate-400">
                <span>TIMELINK_0{currentIndex + 1}</span>
                <span className="text-white font-bold">{formatTimecode(currentTime)} / 00:15.00</span>
                <span>CH_ALPHA</span>
              </div>
            </div>
          </div>

          {/* Timeline Playback Controls Box - Clean, custom bar */}
          <div className="space-y-4">
            {/* Scrubbing Track */}
            <div 
              onClick={handleProgressBarClick}
              className="w-full h-2 bg-slate-100 hover:h-2.5 rounded-full relative cursor-pointer overflow-hidden transition-all duration-200"
            >
              <div 
                className="absolute top-0 left-0 h-full bg-blue-600 rounded-full transition-all duration-75"
                style={{ width: `${(currentTime / 15) * 100}%` }}
              />
            </div>

            {/* Playback Settings Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[10px] text-slate-600 font-bold uppercase">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-full cursor-pointer transition-colors shadow-sm"
                >
                  {isPlaying ? <Pause size={12} fill="white" /> : <Play size={12} fill="white" />}
                  <span>{isPlaying ? (language === 'en' ? 'PAUSE SEQUENCE' : '暂停模拟') : (language === 'en' ? 'PLAY SEQUENCE' : '播放模拟')}</span>
                </button>

                <button 
                  onClick={() => setCurrentTime(0)}
                  className="flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer"
                  title="Rewind to start"
                >
                  <RotateCcw size={12} />
                  <span>{language === 'en' ? 'RESTART' : '重置'}</span>
                </button>
              </div>

              {/* Speed modifiers & Audio toggle simulation */}
              <div className="flex items-center gap-6">
                {/* Speed buttons */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 mr-1">{language === 'en' ? 'SPEED' : '播放速度'}:</span>
                  {[0.5, 1, 1.5, 2].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => setPlaybackSpeed(speed)}
                      className={`px-2 py-1 rounded cursor-pointer transition-colors ${
                        playbackSpeed === speed 
                          ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                          : 'text-slate-400 hover:text-slate-900'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                {/* Simulated Sound */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                  <span>{isMuted ? (language === 'en' ? 'MUTED' : '静音') : (language === 'en' ? 'AMBIENT ON' : '环境音已启')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Master Directorial Cinematic Prompt (No card frame, elegant typography) */}
          <div className="pt-8 border-t border-slate-200/60 space-y-6">
            <div className="space-y-1 text-left">
              <span className="px-2.5 py-1 text-[9px] font-mono uppercase bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-md font-extrabold tracking-widest inline-block mb-1">
                {language === 'en' ? 'MASTER PRODUCTION DIRECTORY' : '导演级动力学视觉设定'}
              </span>
              <h2 className="font-display font-black text-2xl text-slate-800 uppercase tracking-tight">
                {language === 'en' ? 'CINEMATIC 3D ANIMATION DECK' : '电影级 3D 动力学物理动画细节'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-justify select-text">
              {/* Column 1 - Original English Prompt */}
              <div className="space-y-3 border-l-2 border-blue-500/30 pl-4">
                <span className="font-mono text-[9px] font-black tracking-widest text-blue-600 uppercase block">
                  ENGLISH VERSION // SOURCE PROMPT
                </span>
                <p className="font-sans text-xs sm:text-sm leading-relaxed text-slate-600 italic font-medium">
                  "Cinematic quality, silky smooth 3D animation. A hardcover photo album is resting on a vibrant, sun-dappled green lawn. The album cover is printed with a refreshing and healing design of blue sky, white clouds, and grassy meadows. A gentle summer breeze rustles the surrounding grass with realistic details, causing the album cover to flip open naturally and smoothly. As the album opens, the camera gracefully zooms in and settles steadily above the open pages. Scattered irregularly and lazily across the left and right pages are several Polaroid-style photo prints. The content inside the Polaroids features heartwarming, cute modern hand-drawn illustrations of a silly dog, a lazy cat, and a happy family portrait. The overall aesthetic is fresh, healing, bright, and clean, with soft natural sunlight rendering, shallow depth of field, 4k ultra-clear quality, and extremely smooth motion transitions."
                </p>
              </div>

              {/* Column 2 - Chinese Translation */}
              <div className="space-y-3 border-l-2 border-emerald-500/30 pl-4">
                <span className="font-mono text-[9px] font-black tracking-widest text-emerald-600 uppercase block">
                  CHINESE TRANSLATION // 导演指令
                </span>
                <p className="font-sans text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
                  “电影级质感，丝滑流畅的3D动画。一本精装相册平放在生机勃勃、阳光斑驳的绿茵草坪上，相册封面印刷着清新治愈的蓝天白云与草地图案。一阵轻柔的夏风吹过，拂动周围真实细腻的小草，相册封面顺着风势自然、流畅地翻开。随着相册打开，镜头优雅地向前推进（Zoom-in）并放大视角，最终平稳停顿在展开的内页上方。相册内页左右两边不规则地、慵懒地散落着几张拍立得（Polaroid）风格的相纸。相纸内部是温馨可爱的现代手绘插画，内容包括呆萌的小狗、慵懒的小猫和一张幸福的全家福。整体画风清新治愈、明亮干净，自然柔和的日光渲染，明显的景深效果，4k超清画质，动画过渡极致丝滑。”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-2 sm:py-4 select-none animate-[fadeIn_0.4s_ease-out]">
      
      {/* 1. Header with Title & Switch View Toggle */}
      <div className="pb-4 mb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-1">
            {language === 'en' ? 'CREATIVE RETREAT' : '摄影、绘画、与其他'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-slate-800 uppercase flex items-center gap-3">
            <span>03 // {language === 'en' ? 'INTERESTS' : '你可能感兴趣。'}</span>
            <Compass className="text-blue-600 shrink-0 animate-spin-slow" size={24} />
          </h2>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-200 select-none self-start sm:self-auto">
          <button
            onClick={() => setViewMode('3d')}
            className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
              viewMode === '3d'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {language === 'en' ? '3D Gallery' : '3D 环绕模式'}
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {language === 'en' ? 'Classic Grid' : '经典网格'}
          </button>
        </div>
      </div>

      {/* 2. Primary Showcase Stage */}
      {viewMode === '3d' ? (
        /* Cylindrical 3D Floating Carousel suited for 4 items */
        <div 
          ref={containerRef}
          className="relative w-full overflow-hidden flex flex-col items-center justify-center py-8 select-none"
          style={{ perspective: '1200px' }}
        >
          {/* Main 3D Floating Stage with spring-like hovering */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full h-[360px] sm:h-[410px] flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing"
            style={{ transformStyle: 'preserve-3d' }}
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseMove={(e) => handleDragMove(e.clientX)}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
            onTouchEnd={handleDragEnd}
          >
            {INTEREST_PROJECTS.map((proj, i) => {
              const indexFloat = currentIndex - (dragOffset / 180);
              let diff = i - indexFloat;
              
              // Wrap diff within range [-2, 2] for infinite-loop cylinder of 4 elements
              while (diff > 2) diff -= 4;
              while (diff < -2) diff += 4;

              const absDiff = Math.abs(diff);
              const isCenter = absDiff < 0.35;

              // Cylindrical math coordinates: spread angle
              const angle = diff * 76; // 76 degrees spread offers best view of 4 items
              const cosVal = Math.cos(angle * Math.PI / 180);

              const maxSpread = containerWidth < 640 ? containerWidth * 0.38 : containerWidth * 0.44;
              const translateX = (angle / 180) * maxSpread;
              const translateZ = (cosVal - 1) * (containerWidth < 640 ? 60 : 130);
              const rotateY = -angle * 0.30;
              const scale = 0.78 + (cosVal + 1) * 0.11;
              const opacity = 0.45 + (cosVal + 1) * 0.275;
              const zIndex = Math.round(100 + cosVal * 50);

              // 3D Depth of Field blur simulation
              const blurVal = (1 - cosVal) * 3.5;
              const filterStyle = isCenter ? 'none' : `blur(${blurVal}px) brightness(${0.82 + (cosVal + 1) * 0.09})`;

              const transformStyle = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
              const transitionStyle = isDragging 
                ? 'none' 
                : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1), filter 0.5s cubic-bezier(0.25, 1, 0.5, 1)';

              return (
                <div
                  key={proj.id}
                  onClick={() => handleCardClick(i)}
                  style={{
                    transform: transformStyle,
                    zIndex: zIndex,
                    opacity: opacity,
                    filter: filterStyle,
                    transition: transitionStyle,
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                  }}
                  className={`absolute w-[240px] sm:w-[300px] h-[300px] sm:h-[350px] bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 flex flex-col justify-between shadow-xl transition-colors duration-300 group ${
                    isCenter 
                      ? 'border-blue-500/30 shadow-2xl ring-4 ring-slate-100 cursor-pointer' 
                      : 'pointer-events-auto cursor-pointer'
                  }`}
                >
                  {/* Card Illustration */}
                  <div className="w-full shrink-0">
                    {renderProjectArtwork(proj.shapeType, proj.color, proj.imageUrl, isCenter)}
                  </div>

                  {/* Title & Subtitle block */}
                  <div className="space-y-2 mt-auto pt-3 border-t border-slate-100">
                    {/* Sequence indicator in Blue-600 */}
                    <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-blue-600 tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                      <span>NO. 0{i + 1} // {language === 'en' ? proj.category.en : proj.category.zh}</span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full inline-block shrink-0" style={{ backgroundColor: proj.color }} />
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800 tracking-tight uppercase group-hover:text-blue-600 transition-colors line-clamp-1">
                          {language === 'en' ? proj.title.en : proj.title.zh}
                        </h3>
                      </div>
                      <p className="font-mono text-[9px] uppercase text-slate-400 tracking-widest font-bold truncate">
                        {language === 'en' ? proj.subtitle.en : proj.subtitle.zh}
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
                setCurrentIndex((prev) => (prev - 1 + 4) % 4);
              }}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-md cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div className="absolute top-[42%] -translate-y-1/2 right-2 sm:right-4 z-40">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex((prev) => (prev + 1) % 4);
              }}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-md cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2 mt-8 z-30">
            {INTEREST_PROJECTS.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex 
                    ? 'w-7 bg-blue-600' 
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                title={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Interactive HUD guidelines */}
          <div className="text-center font-mono text-[9px] uppercase tracking-widest text-slate-400 mt-4 flex items-center gap-1.5 justify-center animate-pulse">
            <span>← {language === 'en' ? 'SWIPE OR DRAG CARDS TO ROTATE' : '滑动或拖拽卡片切换旋转'} →</span>
          </div>
        </div>
      ) : (
        /* Classic Grid Layout for 4 items */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
          {INTEREST_PROJECTS.map((proj, idx) => {
            return (
              <div
                key={proj.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsDetailPage(true);
                }}
                className="relative bg-white rounded-3xl border border-slate-200 p-5 flex flex-col gap-5 shadow-xs select-none hover:shadow-sm hover:border-blue-500/50 hover:ring-4 hover:ring-slate-100 transition-all duration-300 group cursor-pointer"
              >
                {/* Artwork Preview */}
                <div>
                  {renderProjectArtwork(proj.shapeType, proj.color, proj.imageUrl, false)}
                </div>

                {/* Info block with sequence numbers */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-blue-600 tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                    <span>NO. 0{idx + 1} // {language === 'en' ? proj.category.en : proj.category.zh}</span>
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full inline-block shrink-0" style={{ backgroundColor: proj.color }} />
                      <h3 className="font-display text-lg font-extrabold text-slate-800 tracking-tight uppercase group-hover:text-blue-600 transition-colors duration-200">
                        {language === 'en' ? proj.title.en : proj.title.zh}
                      </h3>
                    </div>
                    <p className="font-mono text-[10px] uppercase text-slate-400 tracking-widest font-semibold">
                      {language === 'en' ? proj.subtitle.en : proj.subtitle.zh}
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

