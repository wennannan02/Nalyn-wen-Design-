import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, RotateCw, Trash2, Shuffle, Info, Settings2, Sliders, Layers } from 'lucide-react';
import { InteractiveShape, ShapeType } from '../types';
import { useLanguage } from '../LanguageContext';

interface GeometricShapesProps {
  onShapeCountChange?: (count: number) => void;
}

// Pre-defined Swiss Poster Colors
const SWISS_COLORS = [
  { name: 'Swiss Red', hex: '#E11D48', bgClass: 'bg-[#E11D48]' },
  { name: 'Klein Blue', hex: '#2563EB', bgClass: 'bg-[#2563EB]' },
  { name: 'Bauhaus Yellow', hex: '#F59E0B', bgClass: 'bg-[#F59E0B]' },
  { name: 'Grid Green', hex: '#10B981', bgClass: 'bg-[#10B981]' },
  { name: 'Modern Charcoal', hex: '#1F2937', bgClass: 'bg-[#1F2937]' },
  { name: 'Hollow Outline', hex: 'transparent', bgClass: 'bg-transparent border border-swiss-ink' },
];

export default function GeometricShapes({ onShapeCountChange }: GeometricShapesProps) {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Initialize with some iconic pre-placed shapes
  const [shapes, setShapes] = useState<InteractiveShape[]>([
    {
      id: 'shape-1',
      type: 'circle',
      x: 60,
      y: 50,
      size: 110,
      color: '#E11D48', // Swiss Red
      rotation: 0,
      scale: 1,
      isFilled: true
    },
    {
      id: 'shape-2',
      type: 'square',
      x: 240,
      y: 160,
      size: 100,
      color: '#2563EB', // Klein Blue
      rotation: 45,
      scale: 1,
      isFilled: true
    },
    {
      id: 'shape-3',
      type: 'star',
      x: 200,
      y: 40,
      size: 90,
      color: '#F59E0B', // Bauhaus Yellow
      rotation: 15,
      scale: 1,
      isFilled: true
    },
    {
      id: 'shape-4',
      type: 'irregular',
      x: 80,
      y: 200,
      size: 120,
      color: '#1F2937', // Charcoal
      rotation: -30,
      scale: 1,
      isFilled: true
    }
  ]);

  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [gridDensity, setGridDensity] = useState<'dense' | 'standard' | 'none'>('standard');
  const [showTooltip, setShowTooltip] = useState(true);

  const selectedShape = shapes.find(s => s.id === selectedShapeId);

  // Helper to spawn a new shape
  const spawnShape = (type: ShapeType) => {
    const id = `shape-${Date.now()}`;
    const size = Math.floor(Math.random() * 40) + 80; // 80 to 120
    const colorObj = SWISS_COLORS[Math.floor(Math.random() * (SWISS_COLORS.length - 1))]; // avoid transparent by default
    
    // Spawn at a somewhat random but centered area in the sandbox
    const x = Math.floor(Math.random() * 180) + 50;
    const y = Math.floor(Math.random() * 150) + 50;

    const newShape: InteractiveShape = {
      id,
      type,
      x,
      y,
      size,
      color: colorObj.hex,
      rotation: Math.floor(Math.random() * 8) * 45, // snap rotation angles
      scale: 1,
      isFilled: true
    };

    const updated = [...shapes, newShape];
    setShapes(updated);
    setSelectedShapeId(id);
    if (onShapeCountChange) onShapeCountChange(updated.length);
  };

  const deleteShape = (id: string) => {
    const updated = shapes.filter(s => s.id !== id);
    setShapes(updated);
    if (selectedShapeId === id) setSelectedShapeId(null);
    if (onShapeCountChange) onShapeCountChange(updated.length);
  };

  const updateSelectedShape = (fields: Partial<InteractiveShape>) => {
    if (!selectedShapeId) return;
    setShapes(shapes.map(s => {
      if (s.id === selectedShapeId) {
        return { ...s, ...fields };
      }
      return s;
    }));
  };

  const shufflePositions = () => {
    setShapes(shapes.map(s => ({
      ...s,
      x: Math.floor(Math.random() * 220) + 40,
      y: Math.floor(Math.random() * 180) + 40,
      rotation: Math.floor(Math.random() * 8) * 45
    })));
  };

  const clearCanvas = () => {
    setShapes([]);
    setSelectedShapeId(null);
    if (onShapeCountChange) onShapeCountChange(0);
  };

  // Render the SVG based on shape type
  const renderShapeSvg = (shape: InteractiveShape) => {
    const color = shape.isFilled ? shape.color : 'transparent';
    const stroke = shape.isFilled ? 'none' : '#111827';
    const strokeWidth = shape.isFilled ? 0 : 3;

    switch (shape.type) {
      case 'circle':
        return (
          <svg width={shape.size} height={shape.size} viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill={color} stroke={stroke} strokeWidth={strokeWidth} />
            {shape.isFilled && (
              <circle cx="50" cy="50" r="15" fill="#F9FAFB" opacity="0.3" />
            )}
          </svg>
        );
      case 'square':
        return (
          <svg width={shape.size} height={shape.size} viewBox="0 0 100 100" className="w-full h-full">
            <rect x="10" y="10" width="80" height="80" fill={color} stroke={stroke} strokeWidth={strokeWidth} />
            {shape.isFilled && (
              <line x1="10" y1="10" x2="90" y2="90" stroke="#F9FAFB" strokeWidth="2" opacity="0.3" />
            )}
          </svg>
        );
      case 'star':
        // Swiss modernist 4-point star / asterisk design
        return (
          <svg width={shape.size} height={shape.size} viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M50 5 L58 35 L88 35 L64 53 L73 83 L50 65 L27 83 L36 53 L12 35 L42 35 Z"
              fill={color}
              stroke={stroke}
              strokeWidth={strokeWidth}
            />
          </svg>
        );
      case 'irregular':
        // Modernist architectural wedge/L-shape block
        return (
          <svg width={shape.size} height={shape.size} viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M10 10 H90 V40 H40 V90 H10 Z"
              fill={color}
              stroke={stroke}
              strokeWidth={strokeWidth}
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 py-8">
      {/* Visual Sandbox Canvas */}
      <div className="lg:col-span-7 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-swiss-red animate-pulse rounded-full" />
            <h3 className="font-mono text-xs uppercase tracking-wider text-swiss-ink/60">
              {t('sandbox.canvas.title')}
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setGridDensity(gridDensity === 'standard' ? 'dense' : gridDensity === 'dense' ? 'none' : 'standard')}
              className="text-[10px] font-mono border border-swiss-ink/10 bg-white hover:bg-swiss-ink/5 px-3 py-1 rounded-full shadow-xs transition-all flex items-center gap-1 cursor-pointer"
              title={t('sandbox.canvas.toggleGrid')}
            >
              <Layers size={10} />
              {language === 'en' ? 'Grid:' : '网格:'} {gridDensity === 'standard' ? (language === 'en' ? 'STANDARD' : '标准') : gridDensity === 'dense' ? (language === 'en' ? 'DENSE' : '密集') : (language === 'en' ? 'NONE' : '关闭')}
            </button>
          </div>
        </div>

        {/* Sandbox viewport */}
        <div
          ref={containerRef}
          id="shape-sandbox"
          className={`relative w-full h-[320px] md:h-[400px] rounded-3xl border border-swiss-ink/10 bg-white shadow-xs overflow-hidden select-none transition-all duration-300 ${
            gridDensity === 'standard' ? 'swiss-grid-pattern' : gridDensity === 'dense' ? 'swiss-grid-pattern-dense' : ''
          }`}
          style={{ touchAction: 'none' }}
        >
          {/* Instructions tooltip inside canvas */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute top-4 left-4 right-4 bg-swiss-ink text-white font-mono text-[11px] p-3 rounded-2xl z-10 flex justify-between items-start gap-4 shadow-sm"
              >
                <div>
                  <span className="text-swiss-yellow font-bold mr-1">{language === 'en' ? 'GUIDE:' : '指导：'}</span>
                  {language === 'en' ? 'Drag shapes to compose. Click a shape to inspect, double-click to rotate 45°. Move freely!' : '拖拽图形进行构图。单选以审查属性，双击旋转 45°。自由组版！'}
                </div>
                <button 
                  onClick={() => setShowTooltip(false)} 
                  className="hover:text-swiss-red uppercase font-bold text-[9px] border-l border-white/20 pl-2 ml-1 cursor-pointer font-sans"
                >
                  {t('sandbox.guide.dismiss')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Render Active Shapes */}
          <AnimatePresence>
            {shapes.map((shape) => {
              const isSelected = shape.id === selectedShapeId;
              return (
                <motion.div
                  key={shape.id}
                  id={`sandbox-shape-${shape.id}`}
                  drag
                  dragMomentum={false}
                  dragElastic={0.1}
                  dragConstraints={containerRef}
                  onDragStart={() => setSelectedShapeId(shape.id)}
                  onDrag={(e, info) => {
                    // Update shape coordinate reference silently to avoid constant state render lag
                    shape.x = shape.x + info.delta.x;
                    shape.y = shape.y + info.delta.y;
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedShapeId(shape.id);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setSelectedShapeId(shape.id);
                    // Rotate by 45 degrees
                    updateSelectedShape({ rotation: (shape.rotation + 45) % 360 });
                  }}
                  initial={{ opacity: 0, scale: 0.5, rotate: shape.rotation }}
                  animate={{
                    opacity: 1,
                    scale: isSelected ? 1.05 : 1,
                    rotate: shape.rotation,
                    transition: { type: 'spring', damping: 20, stiffness: 200 }
                  }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  className={`absolute cursor-grab active:cursor-grabbing ${
                    isSelected ? 'ring-2 ring-swiss-blue ring-offset-2' : 'hover:drop-shadow-sm'
                  }`}
                  style={{
                    left: shape.x,
                    top: shape.y,
                    width: shape.size,
                    height: shape.size,
                    zIndex: isSelected ? 30 : 10,
                  }}
                >
                  {renderShapeSvg(shape)}

                  {/* Selection dot */}
                  {isSelected && (
                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-swiss-blue rounded-full border border-white" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Empty State warning */}
          {shapes.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <span className="font-mono text-xs text-swiss-ink/40 uppercase tracking-widest mb-2">{language === 'en' ? 'Canvas Empty' : '画布为空'}</span>
              <p className="font-sans text-xs text-swiss-ink/60 max-w-[240px]">
                {language === 'en' ? 'Spawn modernist geometric elements below to initiate your visual composition.' : '在下方生成现代主义几何元素，开启您的视觉构图。'}
              </p>
            </div>
          )}
        </div>

        {/* Spawning Controls under canvas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          <button
            id="spawn-circle-btn"
            onClick={() => spawnShape('circle')}
            className="flex items-center justify-center gap-1.5 font-mono text-xs uppercase border border-swiss-ink/10 rounded-2xl hover:bg-swiss-ink hover:text-white bg-white text-swiss-ink py-2.5 transition-all shadow-xs cursor-pointer hover:border-transparent"
          >
            <Plus size={14} /> {t('sandbox.spawn.circle')}
          </button>
          <button
            id="spawn-square-btn"
            onClick={() => spawnShape('square')}
            className="flex items-center justify-center gap-1.5 font-mono text-xs uppercase border border-swiss-ink/10 rounded-2xl hover:bg-swiss-ink hover:text-white bg-white text-swiss-ink py-2.5 transition-all shadow-xs cursor-pointer hover:border-transparent"
          >
            <Plus size={14} /> {t('sandbox.spawn.square')}
          </button>
          <button
            id="spawn-star-btn"
            onClick={() => spawnShape('star')}
            className="flex items-center justify-center gap-1.5 font-mono text-xs uppercase border border-swiss-ink/10 rounded-2xl hover:bg-swiss-ink hover:text-white bg-white text-swiss-ink py-2.5 transition-all shadow-xs cursor-pointer hover:border-transparent"
          >
            <Plus size={14} /> {t('sandbox.spawn.star')}
          </button>
          <button
            id="spawn-wedge-btn"
            onClick={() => spawnShape('irregular')}
            className="flex items-center justify-center gap-1.5 font-mono text-xs uppercase border border-swiss-ink/10 rounded-2xl hover:bg-swiss-ink hover:text-white bg-white text-swiss-ink py-2.5 transition-all shadow-xs cursor-pointer hover:border-transparent"
          >
            <Plus size={14} /> {t('sandbox.spawn.wedge')}
          </button>
        </div>
      </div>

      {/* Inspector / System Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div className="rounded-3xl border border-swiss-ink/10 bg-white p-6 shadow-xs flex-1 flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="flex items-center justify-between border-b border-swiss-ink/10 pb-3 mb-4">
              <span className="font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <Settings2 size={13} className="text-swiss-ink" />
                {t('sandbox.inspector.title')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={shufflePositions}
                  className="p-1.5 hover:bg-swiss-ink/5 border border-swiss-ink/10 rounded-full text-swiss-ink/70 hover:text-swiss-ink cursor-pointer"
                  title={language === 'en' ? 'Randomize Positions' : '随机分布位置'}
                >
                  <Shuffle size={12} />
                </button>
                <button
                  onClick={clearCanvas}
                  className="p-1.5 hover:bg-swiss-red/5 hover:text-swiss-red border border-swiss-ink/10 rounded-full text-swiss-ink/70 cursor-pointer"
                  title={language === 'en' ? 'Clear Sandbox' : '清空整个沙盒'}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>

            {/* If shape is selected, show its properties */}
            {selectedShape ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-swiss-ink/5 p-2 px-3 rounded-xl border border-swiss-ink/5">
                  <span className="font-mono text-[11px] uppercase text-swiss-ink/60">
                    {t('sandbox.inspector.uuid')} {selectedShape.id.substring(6)}
                  </span>
                  <span className="font-mono text-xs uppercase font-bold text-swiss-blue bg-swiss-blue/10 px-2.5 py-0.5 rounded-full">
                    {selectedShape.type === 'circle' ? (language === 'en' ? 'circle' : '圆形') : selectedShape.type === 'square' ? (language === 'en' ? 'square' : '方形') : selectedShape.type === 'star' ? (language === 'en' ? 'star' : '星形') : (language === 'en' ? 'wedge' : '楔形')}
                  </span>
                </div>

                {/* Size adjustment */}
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1 text-swiss-ink/80">
                    <span>{language === 'en' ? 'DIMENSION / SIZE' : '几何尺寸 / 物理大小'}</span>
                    <span className="font-bold">{selectedShape.size}px</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="180"
                    value={selectedShape.size}
                    onChange={(e) => updateSelectedShape({ size: parseInt(e.target.value) })}
                    className="w-full h-1 bg-swiss-grid rounded-lg appearance-none cursor-pointer accent-swiss-ink"
                  />
                </div>

                {/* Rotation adjustment */}
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1 text-swiss-ink/80">
                    <span>{language === 'en' ? 'ROTATION / KINETICS' : '旋转轴向 / 动力学'}</span>
                    <span className="font-bold">{selectedShape.rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="315"
                    step="45"
                    value={shapeToAngleStep(selectedShape.rotation)}
                    onChange={(e) => updateSelectedShape({ rotation: parseInt(e.target.value) })}
                    className="w-full h-1 bg-swiss-grid rounded-lg appearance-none cursor-pointer accent-swiss-ink"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-swiss-ink/40 mt-1">
                    <span>0°</span>
                    <span>90°</span>
                    <span>180°</span>
                    <span>270°</span>
                  </div>
                </div>

                {/* Color Selection */}
                <div>
                  <span className="block text-xs font-mono mb-1.5 text-swiss-ink/80">{t('sandbox.inspector.color')}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {SWISS_COLORS.map((c, index) => {
                      const isHexSelected = selectedShape.color === c.hex || (c.hex === 'transparent' && !selectedShape.isFilled);
                      return (
                        <button
                          key={index}
                          onClick={() => {
                            if (c.hex === 'transparent') {
                              updateSelectedShape({ isFilled: false });
                            } else {
                              updateSelectedShape({ color: c.hex, isFilled: true });
                            }
                          }}
                          className={`w-6 h-6 rounded-md ${c.bgClass} border cursor-pointer transition-all ${
                            isHexSelected ? 'border-swiss-ink scale-110 shadow-xs outline outline-1 outline-swiss-ink/50' : 'border-swiss-ink/20 hover:scale-105'
                          }`}
                          title={c.name}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Fill / Outline state */}
                <div className="flex justify-between items-center border-t border-swiss-ink/10 pt-3 mt-2">
                  <span className="text-xs font-mono text-swiss-ink/80">{language === 'en' ? 'AESTHETIC STYLE' : '视觉表现样式'}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateSelectedShape({ isFilled: true })}
                      className={`font-mono text-[10px] uppercase px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                        selectedShape.isFilled
                          ? 'bg-swiss-ink text-white border-swiss-ink'
                          : 'bg-white text-swiss-ink border-swiss-ink/10 hover:border-swiss-ink'
                      }`}
                    >
                      {t('sandbox.inspector.fill')}
                    </button>
                    <button
                      onClick={() => updateSelectedShape({ isFilled: false })}
                      className={`font-mono text-[10px] uppercase px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                        !selectedShape.isFilled
                          ? 'bg-swiss-ink text-white border-swiss-ink'
                          : 'bg-white text-swiss-ink border-swiss-ink/10 hover:border-swiss-ink'
                      }`}
                    >
                      {t('sandbox.inspector.wire')}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center">
                <Sliders className="mx-auto text-swiss-ink/30 mb-2" size={24} />
                <p className="font-mono text-xs uppercase tracking-wider text-swiss-ink/40 mb-1">
                  {language === 'en' ? 'Inspector Idle' : '审查器空闲'}
                </p>
                <p className="font-sans text-xs text-swiss-ink/60 max-w-[200px] mx-auto">
                  {t('sandbox.inspector.none')}
                </p>
              </div>
            )}
          </div>

          {/* Constant Design Manifesto Quote */}
          <div className="mt-6 pt-4 border-t border-swiss-ink/10">
            <div className="flex gap-1.5 items-start">
              <Info size={14} className="text-swiss-red shrink-0 mt-0.5" />
              <div className="font-mono text-[11px] leading-relaxed text-swiss-ink/70">
                <span className="text-swiss-ink font-bold uppercase block mb-0.5">{language === 'en' ? 'THE RULE OF ASYMMETRY' : '非对称重构法则'}</span>
                {language === 'en' 
                  ? '“Modern design is not symmetrically balanced, but dynamically ordered. Space is not a passive background, but an active, structured medium.”' 
                  : '“现代设计不追求对称平衡，而是动态秩序。空间并非被动的背景，而是一种主动的、有结构的媒介。”'}
              </div>
            </div>
          </div>
        </div>

        {/* Counter of active elements */}
        <div className="mt-3 rounded-2xl bg-swiss-ink text-white p-3.5 px-5 flex justify-between items-center font-mono text-[11px] uppercase tracking-wider shadow-xs">
          <span>{t('sandbox.activeCount')} {shapes.length}</span>
          <span className="text-swiss-yellow font-semibold">{t('sandbox.precision')}</span>
        </div>
      </div>
    </div>
  );
}

// Helper to handle snapping slider angles safely
function shapeToAngleStep(rot: number) {
  return rot;
}
