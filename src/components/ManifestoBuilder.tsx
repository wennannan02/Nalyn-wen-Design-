import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Layout, Sliders, Palette, FileText, Check, Copy, RefreshCw, Layers } from 'lucide-react';
import { ManifestoPoster, ShapeType } from '../types';
import { useLanguage } from '../LanguageContext';

const PRESETS = [
  {
    name: "Jan Tschichold (The New Typography)",
    quote: "The essence of the new typography is clarity. This puts it in deliberate opposition to the old typography whose aim was 'beauty' and which lacked clarity.",
    subtitle: "SYSTEM FOR THE RATIONAL COMPOSITION OF TYPOGRAPHY",
    accentColor: "#E11D48",
    layout: "asymmetric" as const,
  },
  {
    name: "Josef Müller-Brockmann (The Grid System)",
    quote: "The grid system is an aid, not a guarantee. It permits a number of possible uses and each designer can look for a solution appropriate to his personal style.",
    subtitle: "RATIONAL METHOD FOR STRUCTURING GRAPHIC COMM",
    accentColor: "#2563EB",
    layout: "grid" as const,
  },
  {
    name: "Herbert Bayer (Bauhaus Universal)",
    quote: "We strive for a clear, geometric structure. Simple forms are the most beautiful, they can be understood directly by any culture without historical filters.",
    subtitle: "UNIVERSAL ARCHETYPES FOR VISUAL KINETICS",
    accentColor: "#F59E0B",
    layout: "centered" as const,
  }
];

export default function ManifestoBuilder() {
  const { language } = useLanguage();
  const [config, setConfig] = useState<ManifestoPoster>({
    title: "FORM // UNIFIED",
    subtitle: "SYSTEM FOR THE RATIONAL COMPOSITION",
    quote: "Design is not the decoration of a surface. It is the architectural manifestation of an idea, structured by the logical boundaries of the grid.",
    accentColor: "#E11D48",
    layout: "asymmetric",
    showGridLines: true,
    shapes: [
      { type: 'circle', size: 60, top: '25%', left: '70%', rotation: 0 },
      { type: 'star', size: 40, top: '65%', left: '15%', rotation: 45 },
      { type: 'irregular', size: 80, top: '40%', left: '80%', rotation: -15 }
    ]
  });

  const [copied, setCopied] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'layout' | 'elements'>('content');

  const updateConfig = (fields: Partial<ManifestoPoster>) => {
    setConfig(prev => ({ ...prev, ...fields }));
  };

  const selectPreset = (preset: typeof PRESETS[0]) => {
    setConfig(prev => ({
      ...prev,
      quote: preset.quote,
      subtitle: preset.subtitle,
      accentColor: preset.accentColor,
      layout: preset.layout
    }));
  };

  const addShapeToPoster = (type: ShapeType) => {
    if (config.shapes.length >= 8) return; // Cap at 8 shapes
    
    // Create random coordinate on the poster
    const top = `${Math.floor(Math.random() * 60) + 15}%`;
    const left = `${Math.floor(Math.random() * 60) + 15}%`;
    const size = Math.floor(Math.random() * 30) + 35; // 35 to 65
    const rotation = Math.floor(Math.random() * 8) * 45;

    updateConfig({
      shapes: [...config.shapes, { type, size, top, left, rotation }]
    });
  };

  const clearShapesFromPoster = () => {
    updateConfig({ shapes: [] });
  };

  const compileComposition = () => {
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
    }, 800);
  };

  const copyPosterJson = () => {
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderVectorShape = (type: ShapeType, size: number, color: string) => {
    switch (type) {
      case 'circle':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className="w-full h-full opacity-85">
            <circle cx="50" cy="50" r="45" fill={color} />
          </svg>
        );
      case 'square':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className="w-full h-full opacity-85">
            <rect x="10" y="10" width="80" height="80" fill={color} />
          </svg>
        );
      case 'star':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className="w-full h-full opacity-85">
            <path d="M50 5 L58 35 L88 35 L64 53 L73 83 L50 65 L27 83 L36 53 L12 35 L42 35 Z" fill={color} />
          </svg>
        );
      case 'irregular':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className="w-full h-full opacity-85">
            <path d="M10 10 H90 V40 H40 V90 H10 Z" fill={color} />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="poster-section" className="w-full py-16 scroll-mt-20">
      <div className="pb-4 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-swiss-ink/50 block mb-1">
          {language === 'en' ? 'KINETIC AUTHORING ENGINE' : '动态图形排版排版引擎'}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-swiss-ink uppercase flex items-center justify-between">
          <span>02 // {language === 'en' ? 'POSTER BUILDER' : '海报生成器'}</span>
          <Layout className="text-swiss-ink/80" size={24} />
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Dynamic Controls Panel */}
        <div className="lg:col-span-5 rounded-3xl border border-swiss-ink/10 bg-white flex flex-col justify-between overflow-hidden shadow-xs">
          
          {/* Controls Header Tabs */}
          <div className="flex border-b border-swiss-ink/10 bg-[#F5F5F3]/50">
            <button
              id="tab-content-btn"
              onClick={() => setActiveTab('content')}
              className={`flex-1 font-mono text-[10px] uppercase py-3.5 text-center font-bold tracking-wider transition-all border-r border-swiss-ink/10 last:border-r-0 cursor-pointer ${
                activeTab === 'content' ? 'bg-swiss-ink text-white' : 'bg-transparent text-swiss-ink/60 hover:bg-swiss-ink/5'
              }`}
            >
              01. Typography
            </button>
            <button
              id="tab-layout-btn"
              onClick={() => setActiveTab('layout')}
              className={`flex-1 font-mono text-[10px] uppercase py-3.5 text-center font-bold tracking-wider transition-all border-r border-swiss-ink/10 last:border-r-0 cursor-pointer ${
                activeTab === 'layout' ? 'bg-swiss-ink text-white' : 'bg-transparent text-swiss-ink/60 hover:bg-swiss-ink/5'
              }`}
            >
              02. Geometry
            </button>
            <button
              id="tab-elements-btn"
              onClick={() => setActiveTab('elements')}
              className={`flex-1 font-mono text-[10px] uppercase py-3.5 text-center font-bold tracking-wider transition-all last:border-r-0 cursor-pointer ${
                activeTab === 'elements' ? 'bg-swiss-ink text-white' : 'bg-transparent text-swiss-ink/60 hover:bg-swiss-ink/5'
              }`}
            >
              03. Presets
            </button>
          </div>

          <div className="p-5 space-y-5 min-h-[360px]">
            {/* TAB 1: CONTENT & ACCENT */}
            {activeTab === 'content' && (
              <div className="space-y-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50 mb-1">
                    Poster Main Title
                  </label>
                  <input
                    type="text"
                    value={config.title}
                    onChange={(e) => updateConfig({ title: e.target.value.toUpperCase() })}
                    placeholder="E.G. NEUE FORM"
                    className="w-full border border-swiss-ink/10 rounded-2xl bg-[#F5F5F3]/30 px-3.5 py-2.5 font-display uppercase text-sm focus:outline-none focus:ring-1 focus:ring-swiss-blue"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50 mb-1">
                    System Sub-Subtitle
                  </label>
                  <input
                    type="text"
                    value={config.subtitle}
                    onChange={(e) => updateConfig({ subtitle: e.target.value.toUpperCase() })}
                    placeholder="E.G. SYSTEM FOR ORGANIZING GRAPHICS"
                    className="w-full border border-swiss-ink/10 rounded-2xl bg-[#F5F5F3]/30 px-3.5 py-2.5 font-mono uppercase text-[10px] focus:outline-none focus:ring-1 focus:ring-swiss-blue"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50 mb-1">
                    Manifesto Design Philosophy Text
                  </label>
                  <textarea
                    rows={4}
                    value={config.quote}
                    onChange={(e) => updateConfig({ quote: e.target.value })}
                    placeholder="Enter design tenets..."
                    className="w-full border border-swiss-ink/10 rounded-2xl bg-[#F5F5F3]/30 p-3.5 font-sans text-xs focus:outline-none focus:ring-1 focus:ring-swiss-blue resize-none"
                  />
                </div>

                {/* Accent Color Selection */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50 mb-1.5">
                    Accent Color Force
                  </label>
                  <div className="flex gap-2">
                    {PRESETS.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => updateConfig({ accentColor: p.accentColor })}
                        className={`w-8 h-8 rounded-lg border cursor-pointer transition-transform ${
                          config.accentColor === p.accentColor ? 'scale-110 border-swiss-ink shadow-xs outline outline-1 outline-swiss-ink/50' : 'border-swiss-ink/20 hover:scale-105'
                        }`}
                        style={{ backgroundColor: p.accentColor }}
                      />
                    ))}
                    {/* Add charcoal option */}
                    <button
                      onClick={() => updateConfig({ accentColor: '#111827' })}
                      className={`w-8 h-8 rounded-lg border cursor-pointer transition-transform bg-swiss-ink ${
                        config.accentColor === '#111827' ? 'scale-110 border-swiss-ink shadow-xs' : 'border-swiss-ink/20 hover:scale-105'
                      }`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: GEOMETRIC LAYOUT */}
            {activeTab === 'layout' && (
              <div className="space-y-4">
                
                {/* Structure Selection */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50 mb-2">
                    Aesthetic Structure Blueprint
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['asymmetric', 'centered', 'grid'] as const).map((l) => (
                      <button
                        key={l}
                        onClick={() => updateConfig({ layout: l })}
                        className={`font-mono text-[9px] uppercase p-3 rounded-xl border text-center transition-all cursor-pointer ${
                          config.layout === l
                            ? 'bg-swiss-ink text-white border-swiss-ink'
                            : 'bg-white text-swiss-ink border-swiss-ink/10 hover:bg-swiss-ink/5'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid guidelines overlay */}
                <div className="flex items-center justify-between border-y border-swiss-ink/10 py-3">
                  <span className="font-mono text-xs uppercase text-swiss-ink/80">Render Align Guides</span>
                  <button
                    onClick={() => updateConfig({ showGridLines: !config.showGridLines })}
                    className={`font-mono text-[9px] uppercase px-3 py-1.5 rounded-full border cursor-pointer ${
                      config.showGridLines
                        ? 'bg-swiss-blue text-white border-swiss-blue'
                        : 'bg-white text-swiss-ink border-swiss-ink/10 hover:border-swiss-ink'
                    }`}
                  >
                    {config.showGridLines ? 'Active' : 'Disabled'}
                  </button>
                </div>

                {/* Spawn elements on the poster */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50">
                      Inject Vector Geometry ({config.shapes.length}/8)
                    </label>
                    {config.shapes.length > 0 && (
                      <button
                        onClick={clearShapesFromPoster}
                        className="font-mono text-[8px] text-swiss-red uppercase underline cursor-pointer"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['circle', 'square', 'star', 'irregular'] as ShapeType[]).map((shapeType) => (
                      <button
                        key={shapeType}
                        onClick={() => addShapeToPoster(shapeType)}
                        disabled={config.shapes.length >= 8}
                        className="font-mono text-[9px] uppercase py-2.5 rounded-xl border border-swiss-ink/10 bg-white text-swiss-ink hover:bg-swiss-ink/5 disabled:opacity-40 transition-all cursor-pointer"
                      >
                        + {shapeType.substring(0, 4)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: POPULAR SYSTEM PRESETS */}
            {activeTab === 'elements' && (
              <div className="space-y-4">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-swiss-ink/50">
                  Historic Archetypes (Quick Load)
                </span>
                
                <div className="space-y-2.5">
                  {PRESETS.map((p, index) => (
                    <button
                      key={index}
                      onClick={() => selectPreset(p)}
                      className="w-full text-left p-3.5 rounded-2xl border border-swiss-ink/10 bg-[#F5F5F3]/30 hover:bg-swiss-ink hover:text-white hover:border-transparent transition-all cursor-pointer"
                    >
                      <span className="font-display font-bold text-xs uppercase block mb-1">
                        {p.name}
                      </span>
                      <p className="font-sans text-[10px] line-clamp-2 opacity-80 leading-relaxed">
                        &ldquo;{p.quote}&rdquo;
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="border-t border-swiss-ink/10 p-4 bg-[#F5F5F3]/50 flex justify-between items-center rounded-b-3xl">
            <button
              onClick={copyPosterJson}
              className="flex items-center gap-1.5 font-mono text-[10px] uppercase border border-swiss-ink/10 rounded-xl hover:bg-swiss-ink hover:text-white bg-white px-4 py-2 transition-colors cursor-pointer"
            >
              {copied ? <Check size={11} className="text-swiss-green" /> : <Copy size={11} />}
              <span>Copy Spec</span>
            </button>

            <button
              id="compile-poster-btn"
              onClick={compileComposition}
              className="flex items-center gap-1.5 font-mono text-[10px] uppercase bg-swiss-ink text-white px-5 py-2 rounded-xl hover:bg-swiss-red transition-all cursor-pointer"
            >
              <RefreshCw size={11} className={isCompiling ? 'animate-spin' : ''} />
              <span>Compile Print</span>
            </button>
          </div>
        </div>

        {/* Right Side: Virtual Swiss Poster Output */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full max-w-[440px] aspect-[1/1.414] rounded-3xl border border-swiss-ink/10 bg-white shadow-xs relative overflow-hidden select-none p-6 flex flex-col justify-between">
            
            {/* Visual Guideline overlays */}
            {config.showGridLines && (
              <div className="absolute inset-0 pointer-events-none z-20 flex">
                <div className="w-1/3 h-full border-r border-swiss-red/5" />
                <div className="w-1/3 h-full border-r border-swiss-red/5" />
                <div className="w-1/3 h-full" />
                <div className="absolute inset-0 flex flex-col justify-between">
                  <div className="w-full h-1/4 border-b border-swiss-red/5" />
                  <div className="w-full h-1/4 border-b border-swiss-red/5" />
                  <div className="w-full h-1/4 border-b border-swiss-red/5" />
                  <div className="w-full h-1/4" />
                </div>
              </div>
            )}

            {/* Poster Header */}
            <div className="relative z-10">
              <div className="flex justify-between items-start font-mono text-[9px] text-swiss-ink/60 border-b border-swiss-ink pb-2 mb-3">
                <span>POSTER SPEC: MÜLLER // ZURICH</span>
                <span>CH_2026_EST</span>
              </div>
            </div>

            {/* Interactive shapes scattered */}
            <div className="absolute inset-0 z-0">
              <AnimatePresence>
                {config.shapes.map((s, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, rotate: s.rotation }}
                    className="absolute"
                    style={{
                      top: s.top,
                      left: s.left,
                      width: s.size,
                      height: s.size,
                    }}
                  >
                    {renderVectorShape(s.type, s.size, config.accentColor)}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Dynamic Layout Typographies based on Layout Config */}
            {config.layout === 'asymmetric' && (
              <div className="relative z-10 flex-1 flex flex-col justify-between mt-4">
                <div>
                  <h1 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tighter text-swiss-ink leading-[0.8] mb-1">
                    {config.title || 'NEUE DESIGN'}
                  </h1>
                  <span className="font-mono text-[9px] uppercase tracking-widest block font-bold" style={{ color: config.accentColor }}>
                    {config.subtitle || 'SYSTEM FOR FORM'}
                  </span>
                </div>

                <div className="max-w-[260px] self-start border-l-2 border-swiss-ink pl-3 mt-8">
                  <p className="font-sans text-[11px] font-medium leading-relaxed text-swiss-ink/80">
                    {config.quote}
                  </p>
                </div>
              </div>
            )}

            {config.layout === 'centered' && (
              <div className="relative z-10 flex-1 flex flex-col justify-between items-center text-center mt-4">
                <div className="w-full">
                  <span className="font-mono text-[9px] uppercase tracking-widest block font-bold mb-1" style={{ color: config.accentColor }}>
                    {config.subtitle || 'SYSTEM FOR FORM'}
                  </span>
                  <h1 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tighter text-swiss-ink leading-[0.9]">
                    {config.title || 'NEUE DESIGN'}
                  </h1>
                </div>

                <div className="max-w-[280px] my-auto bg-white/80 backdrop-blur-xs p-3 border border-swiss-ink/10">
                  <p className="font-sans text-[10px] font-medium leading-normal text-swiss-ink/80">
                    {config.quote}
                  </p>
                </div>
              </div>
            )}

            {config.layout === 'grid' && (
              <div className="relative z-10 flex-1 grid grid-cols-2 gap-4 mt-6">
                <div className="border-r border-b border-swiss-ink/10 p-2">
                  <h1 className="font-display text-2xl font-black uppercase tracking-tighter text-swiss-ink leading-[0.9]">
                    {config.title || 'NEUE'}
                  </h1>
                  <span className="font-mono text-[8px] uppercase font-bold" style={{ color: config.accentColor }}>
                    {config.subtitle || 'GRID_MOD'}
                  </span>
                </div>
                
                <div className="border-b border-swiss-ink/10 p-2">
                  <p className="font-sans text-[9px] leading-relaxed text-swiss-ink/70 line-clamp-5">
                    {config.quote}
                  </p>
                </div>
                
                <div className="col-span-2 p-2 flex items-end justify-between font-mono text-[8px] uppercase text-swiss-ink/40">
                  <span>SYSTEM ARCHITECTURE // V04</span>
                  <span>GRID-SYSTEM-INDEX</span>
                </div>
              </div>
            )}

            {/* Poster Footer */}
            <div className="relative z-10 border-t border-swiss-ink pt-3 mt-4">
              <div className="flex justify-between items-end font-mono text-[8px] text-swiss-ink/50">
                <div>
                  <span className="block font-bold">ELI MÜLLER // DESIGN</span>
                  <span className="block">47.3769° N, ZURICH</span>
                </div>
                <span className="font-bold uppercase tracking-wider" style={{ color: config.accentColor }}>
                  {config.layout.toUpperCase()} // GRID COMPILATION
                </span>
              </div>
            </div>

          </div>

          <span className="font-mono text-[9px] uppercase text-swiss-ink/40 mt-3">
            ISO standard A4 layout grid structure (scaled down)
          </span>
        </div>

      </div>
    </section>
  );
}
