import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'zh';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav & Header
    'nav.home': '01 // Home',
    'nav.about': '02 // About',
    'nav.works': '03 // Work',
    'nav.contact': '04 // Contact',
    'header.subtitle': 'Swiss Grid-System & Code',
    'header.activeState': 'ACTIVE STATE',

    // Hero
    'hero.badge': 'SWISS TYPOGRAPHIC PORTFOLIO // CH_2026',
    'hero.title.design': 'ELI MÜLLER',
    'hero.title.accent': '— DESIGN',
    'hero.title.codes': '& CODES',
    'hero.description': 'A creative designer & developer reducing interaction architectures to their absolute functional essentials. Championing asymmetrical grid discipline, Swiss Grotesque typesetting, and fluid vector kinetic animations.',
    'hero.btn.browse': 'Browse Works [01]',
    'hero.btn.sandbox': 'About Me [02]',
    'hero.monitor.title': 'System Status Monitor',
    'hero.monitor.sandbox': 'Aesthetic Pillars',
    'hero.monitor.active': 'Active Shapes',
    'hero.monitor.concept': 'Current Core Concept',
    'hero.monitor.duration': 'ESTIMATED DURATION:',
    'hero.monitor.accuracy': 'GRID ACCURACY:',
    'hero.monitor.gravity': 'SUB-GRAVITY INDEX:',

    // Tickers
    'ticker.msg.0': 'INTELLIGENT LAYOUTS // REDUCED TO ESSENTIAL FUNCTION',
    'ticker.msg.1': 'MATHEMATICAL SYMMETRY REPLACED BY DYNAMIC KINETIC ORDER',
    'ticker.msg.2': 'GROTESQUE SANS-SERIF AS AN OBJECTIVE FORCE OF MEANING',
    'ticker.msg.3': 'DESIGN IS THE ARCHITECTURAL MANIFESTATION OF PURE IDEAS',

    // Works Section
    'works.tag': 'SELECTED CASE INDEX',
    'works.title': 'FORMALIST CASE INDEX',
    'works.subtitle': 'Curation of interactive grid-systems from Eli\'s studio archive.',
    'works.col.index': 'CASE INDEX',
    'works.col.title': 'PROJECT TITLE',
    'works.col.category': 'SYSTEM CATEGORY',
    'works.col.year': 'YEAR',
    'works.label.client': 'Client / Sponsor',
    'works.label.deliverables': 'Deliverables',
    'works.label.scale': 'Design Scale',
    'works.btn.prototype': 'Live Prototype',
    'works.btn.request': 'Request Case-Study File',
    'works.status.launching': 'Launching sandbox context ...',

    // Project 1
    'proj.1.title': 'KINETIC POSTER GENERATOR',
    'proj.1.desc': 'A modular web interface built to demonstrate strict mathematical alignments, grid variations, and live typography scaling.',
    'proj.1.client': 'Zurich Art Academy',
    'proj.1.deliverables': 'Design Tooling, React Logic',
    'proj.1.scale': 'Bespoke Platform',

    // Project 2
    'proj.2.title': 'VECTOR PHYSICS STAGE',
    'proj.2.desc': 'An open-ended micro sandbox enabling the creation, modification, and collision detection of standard Swiss-style geometric primitives.',
    'proj.2.client': 'Swiss Typographic Union',
    'proj.2.deliverables': 'Physics Sandbox, Vector Engine',
    'proj.2.scale': 'Interactive System',

    // Project 3
    'proj.3.title': 'BAVARIAN LAYOUT COMPILER',
    'proj.3.desc': 'A high-performance algorithmic compiler converting raw text datasets into beautiful print-ready CSS grid matrices based on classical principles.',
    'proj.3.client': 'Munich Tech Museum',
    'proj.3.deliverables': 'Algorithmic Layouts, CSS Matrices',
    'proj.3.scale': 'Enterprise Tool',

    // Sandbox Section
    'sandbox.tag': 'PHYSICAL VECTOR ENGINE',
    'sandbox.title': 'KINETIC SANDBOX ENGINE',
    'sandbox.subtitle': 'An interactive playground where you can instantiate mathematical shapes and analyze their properties.',
    'sandbox.canvas.title': 'Kinetic Sandbox (Interactive)',
    'sandbox.canvas.toggleGrid': 'Toggle Grid Type',
    'sandbox.guide.dismiss': 'Dismiss',
    'sandbox.guide.text': 'Drag shapes around. Spawn new primitives from the inspector panel.',
    'sandbox.spawn.circle': 'Circle',
    'sandbox.spawn.square': 'Square',
    'sandbox.spawn.star': 'Star',
    'sandbox.spawn.wedge': 'Wedge',
    'sandbox.inspector.title': 'System Inspector (Active)',
    'sandbox.inspector.none': 'Select any shape on the sandbox to analyze its structure.',
    'sandbox.inspector.uuid': 'Active UUID:',
    'sandbox.inspector.color': 'COLOR FORCE',
    'sandbox.inspector.fill': 'Flat Fill',
    'sandbox.inspector.wire': 'Wireframe',
    'sandbox.inspector.scale': 'SCALE INTENSITY',
    'sandbox.inspector.rotation': 'ROTATION FORCE',
    'sandbox.activeCount': 'Active Shapes:',
    'sandbox.precision': 'Swiss Precision: 100%',

    // Philosophy Section
    'phil.tag': 'THEORETICAL FRAMEWORK',
    'phil.title': 'AESTHETIC PHILOSOPHY',
    'phil.subtitle': 'Essential tenets governing Eli\'s aesthetic and programmatic solutions.',
    
    // Tenet 1
    'phil.t1.badge': 'TENET 01',
    'phil.t1.title': 'The Rule of the Grid',
    'phil.t1.desc': 'The grid is not a cage. It is an instrument of liberation. It structures space to make content legible, objective, and democratic.',
    'phil.t1.btn': 'Toggle Grid Overlays',
    'phil.t1.btn.active': 'Disable Grid Guides',

    // Tenet 2
    'phil.t2.badge': 'TENET 02',
    'phil.t2.title': 'Form Follows Function',
    'phil.t2.desc': 'Aesthetic quality is an inherent byproduct of mathematical order and direct utility. All decorative excess must be stripped away.',
    'phil.t2.comp': 'SYSTEM COMPONENT',
    'phil.t2.var': 'Active Variable: High Frequency',
    'phil.t2.status': 'Status: Optimal',
    'phil.t2.btn': 'Strip To Wireframe',
    'phil.t2.btn.active': 'Show Polish State',

    // Tenet 3
    'phil.t3.badge': 'TENET 03',
    'phil.t3.title': 'Typography is Voice',
    'phil.t3.desc': 'Selection of type dictates the psychological tone of communication. Sans-serif elements represent pure neutrality and objective truth.',
    'phil.t3.viewport': 'Live Text Viewport',
    'phil.t3.quote': 'TYPE IS THE ABSOLUTE VEHICLE OF MEANING.',
    'phil.t3.align': 'Alignment',
    'phil.t3.leading': 'Leading Options',
    'phil.t3.tracking': 'Tracking Options',

    // Tenet 4
    'phil.t4.badge': 'TENET 04',
    'phil.t4.title': 'Color as Relative Force',
    'phil.t4.desc': 'Color is used to emphasize focal weight and navigate hierarchy, not as background distraction. Single primary accents define focus.',
    'phil.t4.weight': 'FORCE COLOR WEIGHT:',
    'phil.t4.active': 'PRIMARY ACCENT ACTIVE',
    'phil.t4.mapper': 'PALETTE MAPPER',

    // Poster Section
    'poster.tag': 'KINETIC AUTHORING ENGINE',
    'poster.title': 'POSTER GENERATOR',
    'poster.subtitle': 'Interact with the parameters below to render a high-fidelity digital Swiss print.',
    'poster.tab.typo': '01. Typography',
    'poster.tab.geometry': '02. Geometry',
    'poster.tab.presets': '03. Presets',
    'poster.label.title': 'Primary Display Title',
    'poster.label.subtitle': 'Grid Alignment Subtitle',
    'poster.label.quote': 'System Tenets / Quotes',
    'poster.label.accent': 'Primary Accent Tint',
    'poster.label.layout': 'Grid Layout Preset',
    'poster.label.guides': 'Render Align Guides',
    'poster.label.spawn': 'Spawn Kinetic Primitives (Max 8)',
    'poster.btn.clear': 'Clear All',
    'poster.label.preconfigured': 'Pre-configured Architectural Themes',
    'poster.theme.zurich': '01 // Zurich Modern',
    'poster.theme.zurich.desc': 'Bold sans alignment, primary red focus',
    'poster.theme.bauhaus': '02 // Kinetic Bauhaus',
    'poster.theme.bauhaus.desc': 'Asymmetrical heavy structural circles',
    'poster.theme.basel': '03 // Basel Typographic',
    'poster.theme.basel.desc': 'Gridlines active, tight editorial column',
    'poster.btn.copy': 'Copy Spec',
    'poster.btn.copied': 'Copied',
    'poster.btn.compile': 'Compile Print',
    'poster.watermark': 'BAUHAUS',

    // Contact Section
    'contact.tag': 'COMMUNICATION TERMINAL',
    'contact.title': 'COMMUNICATION SLIP',
    'contact.subtitle': 'Establish transmission to commission digital and typographic architectural systems.',
    'contact.avail.badge': 'AVAILABILITY STATUS',
    'contact.avail.title': 'GRID SYSTEM STUDIO IS OPEN FOR COMMISSIONS',
    'contact.label.location': 'LOCATION:',
    'contact.label.inquiries': 'INQUIRIES:',
    'contact.label.precision': 'PRECISION RATE:',
    'contact.label.time': 'CURRENT TIME:',
    'contact.field.name': '01 // Client Identification Name',
    'contact.field.email': '02 // Client Electronic Mail',
    'contact.field.type': '03 // Intended Project Classification',
    'contact.field.budget': '04 // Estimated Precision Budget',
    'contact.field.message': '05 // Design Scope / Coordinates',
    'contact.type.identity': 'Identity',
    'contact.type.webapp': 'Web App',
    'contact.type.print': 'Print Design',
    'contact.btn.send': 'Send Communication Slip',
    'contact.btn.sending': 'Transmitting...',
    'contact.success': 'TRANSMISSION SUCCESSFUL',
    'contact.success.desc': 'Your transmission was digitized and indexed at Swiss standard time. A representative will contact you within 24 working hours.',
    'contact.error.fields': 'Please populate all fields in the system template.',

    // Footer & Global Grid
    'footer.desc': 'REDUCING NOISE, AMPLIFYING CLARITY. DESIGN IS CODE MADE OBJECTIVE.',
    'footer.feeds': 'Visual Feeds:',
    'global.grid.toggle': 'Toggle System Grid',
  },
  zh: {
    // Nav & Header
    'nav.home': '01 // 主页',
    'nav.about': '02 // 个人介绍',
    'nav.works': '03 // 作品',
    'nav.contact': '04 // 联系',
    'header.subtitle': '瑞士网格系统与代码规范',
    'header.activeState': '活跃状态',

    // Hero
    'hero.badge': '瑞士版式设计作品集 // CH_2026',
    'hero.title.design': 'ELI MÜLLER',
    'hero.title.accent': ' — 视觉设计',
    'hero.title.codes': '与 代码程序',
    'hero.description': '创意设计师与开发者，致力于将交互架构简化为绝对的功能精髓。坚守不对称网格秩序、瑞士 Grotesque 字体排版和流体矢量动力学动画。',
    'hero.btn.browse': '浏览精选作品 [01]',
    'hero.btn.sandbox': '了解个人介绍 [02]',
    'hero.monitor.title': '系统状态监测器',
    'hero.monitor.sandbox': '核心设计美学柱石',
    'hero.monitor.active': '活跃几何形体',
    'hero.monitor.concept': '当前核心美学信条',
    'hero.monitor.duration': '预计持续时间：',
    'hero.monitor.accuracy': '网格精确率：',
    'hero.monitor.gravity': '微重力指数：',

    // Tickers
    'ticker.msg.0': '智性布局 // 纯粹功能主义的极致简化',
    'ticker.msg.1': '数学对称 // 演绎为流动的动态秩序',
    'ticker.msg.2': '无衬线字形 // 传递客观语义的绝对载体',
    'ticker.msg.3': '设计美学 // 纯粹思想在空间中的具象呈示',

    // Works Section
    'works.tag': '精选案例索引',
    'works.title': '形式主义案例索引',
    'works.subtitle': '来自 Eli 工作室档案馆的交互式网格系统策划展。',
    'works.col.index': '案例索引',
    'works.col.title': '项目标题',
    'works.col.category': '系统类别',
    'works.col.year': '年份',
    'works.label.client': '委托客户 / 赞助人',
    'works.label.deliverables': '交付成果',
    'works.label.scale': '设计规模',
    'works.btn.prototype': '运行在线原型',
    'works.btn.request': '索取案例研究档案',
    'works.status.launching': '正在载入沙盒运行上下文 ...',

    // Project 1
    'proj.1.title': '动力学海报生成器',
    'proj.1.desc': '模块化网页交互界面，旨在展示严格的数学对齐、网格变化和实时字形缩放。',
    'proj.1.client': '苏黎世艺术学院',
    'proj.1.deliverables': '设计工具、React 交互逻辑',
    'proj.1.scale': '专属定制平台',

    // Project 2
    'proj.2.title': '矢量物理学舞台',
    'proj.2.desc': '开放式微型沙盒，支持瑞士风格经典几何原型的创建、修改及碰撞检测。',
    'proj.2.client': '瑞士排版师联盟',
    'proj.2.deliverables': '物理沙盒、矢量物理引擎',
    'proj.2.scale': '交互式系统',

    // Project 3
    'proj.3.title': '巴伐利亚排版编译器',
    'proj.3.desc': '高效的算法编译器，根据经典板式原则将原始文本数据集转换为印刷级 CSS 网格矩阵。',
    'proj.3.client': '慕尼黑科技博物馆',
    'proj.3.deliverables': '算法布局、CSS 矩阵引擎',
    'proj.3.scale': '企业级排版工具',

    // Sandbox Section
    'sandbox.tag': '物理矢量引擎',
    'sandbox.title': '动力学沙盒引擎',
    'sandbox.subtitle': '交互式创意游乐场，您可以在此实例化数学几何图形并分析其属性。',
    'sandbox.canvas.title': '动力学沙盒 (实时互动)',
    'sandbox.canvas.toggleGrid': '切换网格样式',
    'sandbox.guide.dismiss': '忽略',
    'sandbox.guide.text': '自由拖拽图形。可在右侧系统审查器中生成新的几何基元。',
    'sandbox.spawn.circle': '生成圆形',
    'sandbox.spawn.square': '生成方形',
    'sandbox.spawn.star': '生成星形',
    'sandbox.spawn.wedge': '生成楔形',
    'sandbox.inspector.title': '系统审查器 (已激活)',
    'sandbox.inspector.none': '请在左侧沙盒中选择任意图形，以分析其空间结构。',
    'sandbox.inspector.uuid': '活跃 UUID:',
    'sandbox.inspector.color': '色彩原力值',
    'sandbox.inspector.fill': '纯色填充',
    'sandbox.inspector.wire': '结构线框',
    'sandbox.inspector.scale': '尺寸缩放强度',
    'sandbox.inspector.rotation': '旋转动力强弱',
    'sandbox.activeCount': '活跃图形数量：',
    'sandbox.precision': '瑞士工艺精度：100%',

    // Philosophy Section
    'phil.tag': '理论学研究框架',
    'phil.title': '视觉美学哲学',
    'phil.subtitle': '主导 Eli 视觉美学与程序设计的核心美学信条。',
    
    // Tenet 1
    'phil.t1.badge': '信条 01',
    'phil.t1.title': '网格法则',
    'phil.t1.desc': '网格不是牢笼，而是通往解放空间的乐器。它重组了空间，使内容变得可读、客观和民主。',
    'phil.t1.btn': '切换网格叠加层',
    'phil.t1.btn.active': '禁用网格参考线',

    // Tenet 2
    'phil.t2.badge': '信条 02',
    'phil.t2.title': '形式追随功能',
    'phil.t2.desc': '美学品质是数学秩序与直接实用性相结合的自然产物。必须坚决剥离一切多余的装饰。',
    'phil.t2.comp': '系统核心组件',
    'phil.t2.var': '活动变量：高频谐振',
    'phil.t2.status': '状态：运行最佳',
    'phil.t2.btn': '剥离至骨架线框',
    'phil.t2.btn.active': '显示全渲染状态',

    // Tenet 3
    'phil.t3.badge': '信条 03',
    'phil.t3.title': '字体即是声音',
    'phil.t3.desc': '字体的选择决定了沟通的心理学基调。无衬线元素代表纯粹的中立性与客观的真理。',
    'phil.t3.viewport': '实时文本视口',
    'phil.t3.quote': '字形，是承载一切语义的绝对载体。',
    'phil.t3.align': '对齐排列方式',
    'phil.t3.leading': '行距排版选项',
    'phil.t3.tracking': '字距缩进选项',

    // Tenet 4
    'phil.t4.badge': '信条 04',
    'phil.t4.title': '色彩作为相对原力',
    'phil.t4.desc': '色彩应被用来强化视线权重、引导层级关系，而非分散注意力。单一的原色调主宰视觉焦点。',
    'phil.t4.weight': '色彩原力权重值：',
    'phil.t4.active': '主原色已激活',
    'phil.t4.mapper': '调色板映射器',

    // Poster Section
    'poster.tag': '动力学海报创作引擎',
    'poster.title': '排版海报生成器',
    'poster.subtitle': '调节下方版式参数，实时渲染一幅符合瑞士网格精度的数字海报。',
    'poster.tab.typo': '01. 字体与文本',
    'poster.tab.geometry': '02. 几何形体',
    'poster.tab.presets': '03. 风格预设',
    'poster.label.title': '海报大标题',
    'poster.label.subtitle': '网格对齐副标题',
    'poster.label.quote': '设计信条 / 格言',
    'poster.label.accent': '主轴色彩倾向',
    'poster.label.layout': '网格排版预设',
    'poster.label.guides': '渲染对齐辅助线',
    'poster.label.spawn': '实例化几何体 (上限 8 个)',
    'poster.btn.clear': '全部清除',
    'poster.label.preconfigured': '系统预配置架构主题',
    'poster.theme.zurich': '01 // 苏黎世现代经典',
    'poster.theme.zurich.desc': '醒目的大标题对齐，极致单红色聚焦',
    'poster.theme.bauhaus': '02 // 动力学包豪斯风格',
    'poster.theme.bauhaus.desc': '不对称的大圆几何结构，粗犷工业美学',
    'poster.theme.basel': '03 // 巴塞尔经典字形',
    'poster.theme.basel.desc': '网格辅助线激活，紧密紧凑的版面',
    'poster.btn.copy': '复制参数 spec',
    'poster.btn.copied': '复制成功',
    'poster.btn.compile': '编译印刷版式',
    'poster.watermark': '包豪斯',

    // Contact Section
    'contact.tag': '数字联络沟通终端',
    'contact.title': '联络沟通函单',
    'contact.subtitle': '发起数据传输，定制属于您的高精度数字与排版设计系统。',
    'contact.avail.badge': '工作室当前可用状态',
    'contact.avail.title': '网格系统工作室正面向全球开放设计委托',
    'contact.label.location': '物理坐标：',
    'contact.label.inquiries': '合作垂询：',
    'contact.label.precision': '系统精确率：',
    'contact.label.time': '当前瑞士时间：',
    'contact.field.name': '01 // 委托人姓名 / 机构称谓',
    'contact.field.email': '02 // 委托人电子邮箱',
    'contact.field.type': '03 // 项目预定类别',
    'contact.field.budget': '04 // 估值精算预算',
    'contact.field.message': '05 // 详细项目范围 / 协作坐标',
    'contact.type.identity': '品牌识别系统',
    'contact.type.webapp': '网络交互应用',
    'contact.type.print': '印刷与版式设计',
    'contact.btn.send': '发送设计委托单',
    'contact.btn.sending': '正在向服务器传输数据...',
    'contact.success': '数据传输成功',
    'contact.success.desc': '您的联络数据已成功数字化，并于瑞士标准时间完成建档索引。我们的代表将在24小时内与您联系。',
    'contact.error.fields': '请填写系统模板中的所有必填项。',

    // Footer & Global Grid
    'footer.desc': '减少嘈杂，放大清晰。设计即是客观化的代码。',
    'footer.feeds': '视觉流：',
    'global.grid.toggle': '切换系统全局网格',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('eli_portfolio_lang');
    if (saved === 'zh' || saved === 'en') return saved;
    // Fallback to browser language
    try {
      const isChinese = navigator.language.toLowerCase().includes('zh');
      return isChinese ? 'zh' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('eli_portfolio_lang', lang);
  };

  const t = (key: string): string => {
    const translation = translations[language]?.[key] || translations['en']?.[key];
    if (!translation) {
      // Return key if no translation exists
      return key;
    }
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
