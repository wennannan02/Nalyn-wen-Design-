import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Image as ImageIcon, ExternalLink, MessageCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const SLIDE_DATA = [
  {
    num: '01',
    image: 'https://i.ibb.co/DP5MZ2n6/5.png',
    title: { en: '01 - Background & Social Pain Points', zh: '01 - 前期调研：社会痛点与背景分析' },
    desc: {
      en: 'Investigating key community challenges: slow childhood medical rescue response times, lack of intuitive first-aid teaching aids, and highly scattered volunteer networks.',
      zh: '深度剖析社区公共卫生急救痛点：幼童急救黄金时间窗口窄、传统科普教材晦涩枯燥、以及社区志愿者响应链路离散等关键社会挑战。'
    }
  },
  {
    num: '02',
    image: 'https://i.ibb.co/N2VHRF5D/6.png',
    title: { en: '02 - AIGC-Enhanced Visual Identity', zh: '02 - AIGC 辅助视觉识别系统与品牌设计' },
    desc: {
      en: 'Co-creating warm, trustworthy mascot identities and community credentials with generative AI, ensuring high emotional resonance and lower anxiety for children.',
      zh: '利用 AIGC 生成式人工智能设计温暖可亲、极具亲和力的“心光”IP形象与视觉资产。通过低饱和暖调配色与拟人化形象，缓解突发紧急状况下儿童的焦虑感与恐惧感。'
    }
  },
  {
    num: '03',
    image: 'https://i.ibb.co/m5vsjgnw/7.png',
    title: { en: '03 - Service Blueprint & Offline Workflow', zh: '03 - 服务蓝图与线下触点体验流程设计' },
    desc: {
      en: 'Formulating a dual-loop offline rescue system spanning emergency trigger, local helper notification, hardware locker dispatch, and real-time medical guidance.',
      zh: '规划涵盖“紧急呼救、邻近志愿者响应、公共急救硬舱响应、远程专业医疗协同”的线上线下闭环服务蓝图。缩短信息同步延迟，打通院前救援生命线。'
    }
  },
  {
    num: '04',
    image: 'https://i.ibb.co/7dCHTz5R/8.png',
    title: { en: '04 - Interactive Educational Toolkit for Kids', zh: '04 - 面向儿童的交互式急救启蒙工具包' },
    desc: {
      en: 'A modular tactile kit containing illustrative cards, gamified badge rewards, and simplified CPR training modules tailored to cognitive developmental stages of school-aged children.',
      zh: '设计针对学龄期儿童认知的实体急救工具包：包含游戏化成就徽章、简易心肺复苏（CPR）发声训练玩具及科普插画卡片，通过触觉体验完成急救科普教育。'
    }
  },
  {
    num: '05',
    image: 'https://i.ibb.co/7tdDC36C/9.png',
    title: { en: '05 - Mobile Rescue Dispatch Interface', zh: '05 - 志愿者移动端呼救与调度软件界面' },
    desc: {
      en: 'Clean digital UX design for first-aid responders, featuring automated high-contrast routing maps, simple interactive trigger screens, and voice-assisted instructions.',
      zh: '为社区“守护者”志愿者定制的呼救响应系统：高对比度触控卡片设计，支持自动智能避堵导航、语音辅助急救节拍器与多源危机实况同步，辅助降低施救决策门槛。'
    }
  },
  {
    num: '06',
    image: 'https://i.ibb.co/WbTx3wF/10.png',
    title: { en: '06 - Smart Community First-Aid Cabinet', zh: '06 - 社区智能应急共享物联终端硬件设计' },
    desc: {
      en: 'Designing the physical IoT hardware cabinet with responsive visual indicators, dynamic QR code access, and automatic internal temperature/humidity telemetry.',
      zh: '社区物联网急救硬舱硬件工业及交互设计：高醒目色系布局，支持一键扫码开箱、实时音视频呼救引导、舱门自动灯光反馈及自动温湿度环境监控管理。'
    }
  },
  {
    num: '07',
    image: 'https://i.ibb.co/SDtJrrfN/11.png',
    title: { en: '07 - Community Training & Co-Creation Workshops', zh: '07 - 社区协同共创与志愿者培训方案' },
    desc: {
      en: 'Developing rapid training exercises and modular simulations, enabling community managers to co-design customized micro-hubs in dense urban neighborhoods.',
      zh: '规划常态化社区应急科普演练方案，利用轻量卡片和沙盘演习，让社区骨干与街坊共创专属“微应急站点”，形成自治共建的微循环急救防护网。'
    }
  },
  {
    num: '08',
    image: 'https://i.ibb.co/B2v2cwDB/12.png',
    title: { en: '08 - Spatial Integration & Urban Touchpoints', zh: '08 - 空间整合与公共场所多维触点布局' },
    desc: {
      en: 'Integrating modular emergency signage and first-aid kits within primary schools, neighborhood parks, and residential entrances to secure immediate utility.',
      zh: '将模块化的公共指示标牌、应急急救包融入学校、社区口袋公园及住宅单元大堂等空间触点。通过高辨识度的视觉识别系统，织就全天候公共安全网络。'
    }
  },
  {
    num: '09',
    image: 'https://i.ibb.co/GfGrK6fP/13.png',
    title: { en: '09 - First-Aid Hardware Casing & Internal Layout', zh: '09 - 物理急救硬舱工业结构与内部布局' },
    desc: {
      en: 'Fine-grained 3D design of the smart medical cabinet, separating AED zones, child breathing packs, and foundational trauma gear under weight-telemetry safety protocols.',
      zh: '智能急救柜精细化三维结构设计，科学划分 AED 区、儿童呼吸包区和基础外伤防护区，配备重力测定传感器，确保药品存取状态实时掌握。'
    }
  },
  {
    num: '10',
    image: 'https://i.ibb.co/Fb0f6hBd/13-5.png',
    title: { en: '10 - User Journey Mapping & Mood Flow Analysis', zh: '10 - 用户旅程地图与触点情绪分析' },
    desc: {
      en: 'Drafting multi-role emotional curve journeys for rescuers, victims, and community managers, identifying high-stress nodes to introduce responsive lighting aids.',
      zh: '梳理施救者、受害者与社区管理者多方视角的动态旅程地图，标示高焦虑情绪节点，并针对性地引入自发光视觉引导与暖调色彩安抚。'
    }
  },
  {
    num: '11',
    image: 'https://i.ibb.co/HLy4jTmz/14.png',
    title: { en: '11 - CPR Educational Graphic Cards Design', zh: '11 - 心肺复苏科普插画卡片设计' },
    desc: {
      en: 'Deploying simplified humanoid illustrations to convert complex CPR instructions into easy-to-digest guides, allowing normal citizens to learn rescue basics in 30 seconds.',
      zh: '采用温和的拟人化插画风格重新绘制复杂的急救动作指令，极大降低非专业市民的认知负荷，让普通人可在 30 秒内看懂心肺复苏的核心操作。'
    }
  },
  {
    num: '12',
    image: 'https://i.ibb.co/B5hzpGqV/15.png',
    title: { en: '12 - Smart Dashboard for Community Administrators', zh: '12 - 社区应急智慧管理云端看板' },
    desc: {
      en: 'A cloud-based telemetry workspace monitoring medical inventory shelf-lives, AED power metrics, volunteer heatmaps, and local emergency response response times.',
      zh: '社区管理员专用云端物联监控中心，动态展示全辖区急救柜物资保质期、AED 电量、志愿者分布热力图以及应急事件一键响应历史。'
    }
  },
  {
    num: '13',
    image: 'https://i.ibb.co/MD1rgrzs/16.png',
    title: { en: '13 - Mobile Mini-Program Client', zh: '13 - 居民端一键呼救小程序客户端' },
    desc: {
      en: 'A highly streamlined mobile widget hosting instant voice calling, offline localization hints, and seamless sync-up with residential property management security.',
      zh: '面向普通居民的超极简一键救助小程序：整合实时声波定位、离线无网急救指引、并实现与社区物业、网格安防的无缝紧急派单联动。'
    }
  },
  {
    num: '14',
    image: 'https://i.ibb.co/7JtCZM2v/17.png',
    title: { en: '14 - Inclusive First-Aid Toolkit Box', zh: '14 - 包容性急救包实体包装与盲触引导' },
    desc: {
      en: 'Applying dynamic physical textures and localized backlight tracks to guide low-vision or colorblind responders during zero-light emergency situations.',
      zh: '适合全年龄及障碍人群的急救包外观结构设计：运用触觉凸点、分区盲触凹槽与感应型亮轨灯带，确保在黑夜或极度惊慌中可盲操获取物品。'
    }
  },
  {
    num: '15',
    image: 'https://i.ibb.co/5XjTKgrt/18.png',
    title: { en: '15 - Sustainable Service Ecosystem & Operations', zh: '15 - 可持续服务生态与长效运营机制' },
    desc: {
      en: 'Formulating "Heart Credits" gamification: rewarding citizens for taking periodic CPR drills and trivia, redeemable for local merchant discounts to maintain high civic engagement.',
      zh: '构建“心光积分”长效治理与自运转机制：居民通过定期急救知识打卡、实战模拟演练获取积分，可兑换社区周边爱心商家折扣，激发基层自治活力。'
    }
  }
];

interface HeartAlliancePresentationProps {
  onBack: () => void;
  onZoomChange?: (isZoomed: boolean) => void;
}

export default function HeartAlliancePresentation({ onBack, onZoomChange }: HeartAlliancePresentationProps) {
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

        <div className="flex items-center gap-2 font-mono text-[10px] text-purple-600 font-extrabold uppercase">
          <ImageIcon size={12} />
          <span>{language === 'en' ? 'HEART ALLIANCE SYSTEM' : '心光同盟服务设计系统'}</span>
        </div>
      </div>

      {/* Intro Header Section */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-[10px] text-purple-600 font-extrabold tracking-widest uppercase bg-purple-50 px-3 py-1 rounded-full inline-block">
          {language === 'en' ? 'SERVICE DESIGN PORTFOLIO' : '服务设计与社会创新作品集'}
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight leading-none">
          {language === 'en' ? 'Heart Alliance Service Design Presentation' : '心光同盟医疗应急服务设计方案展示'}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          {language === 'en'
            ? 'Below is the full high-fidelity visual design presentation of the Heart Alliance Service System. Click on any slide to inspect detailed layouts, service touchpoints, co-creation blueprints, and interactive hardware in high resolution.'
            : '以下为“心光同盟”医疗急救服务设计方案的全套展示。点击任意幻灯片卡片可进入全屏高保真浏览模式，支持键盘左右键或点击天窗箭头进行顺畅切换，以便审查服务触点布局、视觉资产及智能硬件系统细节。'}
        </p>
      </div>

      {/* WeChat Official Account Article Link Section */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 sm:p-6">
        <a
          href="https://mp.weixin.qq.com/s/YXFV0EeXXcpgC9jqiV66Bw"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200/80 hover:border-emerald-400 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/60 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
              <MessageCircle size={22} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-emerald-600 font-extrabold tracking-widest uppercase bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {language === 'en' ? 'WECHAT OFFICIAL ACCOUNT' : '微信公众号文章'}
                </span>
              </div>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-800 group-hover:text-emerald-700 transition-colors">
                {language === 'en'
                  ? 'Heart Alliance Service Design — Full Article'
                  : '心光同盟公众急救创新服务设计 — 公众号图文详情'}
              </h2>
              <p className="font-mono text-xs text-slate-400 break-all">
                https://mp.weixin.qq.com/s/YXFV0EeXXcpgC9jqiV66Bw
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center shrink-0 font-mono text-[10px] font-bold uppercase bg-emerald-600 group-hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full shadow-xs transition-all">
            <span>{language === 'en' ? 'Open Article' : '前往阅读'}</span>
            <ExternalLink size={12} />
          </div>
        </a>
      </div>

      {/* Sequential Image Stack - Arranged Directly and in Order */}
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
              <span className="font-mono text-[11px] text-purple-600 font-extrabold uppercase tracking-wider block">
                {language === 'en' ? `SLIDE ${slide.num} // 15` : `页面 ${slide.num} // 15`}
              </span>
            </div>

            {/* Slide Image Frame */}
            <div 
              onClick={() => setZoomIndex(index)}
              className="relative w-full bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden cursor-zoom-in group shadow-xs hover:border-purple-400 hover:shadow-md transition-all duration-300"
            >
              <img
                src={slide.image}
                alt={slide.title.en}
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
          className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full cursor-pointer transition-all shadow-md hover:scale-102"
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
                <span className="font-mono text-[10px] text-purple-400 font-extrabold uppercase">
                  {language === 'en' ? `SLIDE ${SLIDE_DATA[zoomIndex].num} OF 15` : `页面 ${SLIDE_DATA[zoomIndex].num} / 15`}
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
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-300 font-bold">
                  {language === 'en' ? 'SERVICE DETAILS' : '设计说明'}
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
