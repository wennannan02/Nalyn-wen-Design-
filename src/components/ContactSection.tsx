import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Home, 
  Copy, 
  Check,
  Hash
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function ContactSection() {
  const { language } = useLanguage();
  
  // States for copy-to-clipboard feedback
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact-section" className="w-full py-12 scroll-mt-20">
      {/* Header Illustration Image */}
      <div className="w-full flex justify-center mb-8 bg-white p-0">
        <img 
          src="https://i.ibb.co/jZD8DK68/Group-4.png" 
          alt="Contact Illustration" 
          className="w-full max-w-md h-auto object-contain block mx-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Header Info */}
      <div className="pb-4 mb-8 border-b border-slate-100 max-w-4xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-extrabold block mb-1">
          {language === 'en' ? 'COMMUNICATION INDEX' : '联络与通讯档案'}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-slate-800 uppercase flex items-center justify-between">
          <span>04 // {language === 'en' ? 'CONTACT & DIRECTORY' : '联系合作 & 个人档案'}</span>
          <Mail className="text-blue-600 animate-pulse" size={24} />
        </h2>
      </div>

      {/* ==================== SINGLE POLISHED CONTACT CARD DIRECTORY ==================== */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-xs">
          
          {/* Top Indicator */}
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
            <div>
              <span className="font-mono text-[9px] text-blue-600 font-extrabold uppercase tracking-wider block">
                DIRECTORY DATABASE
              </span>
              <span className="font-display text-base font-black text-slate-800 uppercase tracking-tight">
                {language === 'en' ? 'PERSONAL COORDINATES' : '个人通讯档案'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-green-50 text-green-600 px-2.5 py-1 rounded-full border border-green-200">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
              <span className="font-mono text-[9px] font-bold tracking-wider uppercase">ONLINE</span>
            </div>
          </div>

          {/* Help text */}
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            {language === 'en' 
              ? '💡 Click any card below to quickly copy the details to your clipboard!' 
              : '💡 点击下方任意联系卡，即可一键复制对应信息至剪贴板！'
            }
          </p>

          {/* CONTACT CARDS GRID - HORIZONTAL LAYOUT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* COLUMN 1: VIRTUAL COMMUNICATION (Phone, WeChat, Email, QQ) */}
            <div className="space-y-4">
              <div className="font-mono text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">
                {language === 'en' ? '// DIGITAL CHANNELS' : '// 线上数字通道'}
              </div>

              {/* Phone & WeChat Card */}
              <div 
                onClick={() => handleCopy('13308053738', 'phone')}
                className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-xs group transition-all hover:border-blue-300 hover:shadow-md cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <Phone size={10} className="text-blue-500" />
                    {language === 'en' ? 'PHONE & WECHAT' : '电话 & 微信'}
                  </span>
                  <span className="font-mono text-[8px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-extrabold uppercase">
                    {language === 'en' ? 'SAME VALUE' : '同号'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between gap-2">
                  <div className="font-mono text-base font-black text-slate-800 tracking-tight group-hover:text-blue-600 transition-colors">
                    13308053738
                  </div>
                  <div className="p-1.5 bg-slate-50 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 rounded-xl transition-all flex items-center gap-1 font-mono text-[9px] font-bold">
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={11} className="text-green-500" />
                        <span className="text-green-600 text-[8px]">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} />
                        <span>COPY</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Email & QQ Card */}
              <div 
                onClick={() => handleCopy('754143502@qq.com', 'email')}
                className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-xs group transition-all hover:border-blue-300 hover:shadow-md cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-100">
                  <span className="font-mono text-[9px] text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <Mail size={10} className="text-blue-500" />
                    {language === 'en' ? 'ELECTRONIC MAIL' : '电子邮箱'}
                  </span>
                  <div className="p-1.5 bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 rounded-lg transition-all text-[9px] flex items-center gap-1 font-mono">
                    {copiedField === 'email' ? <Check size={10} className="text-green-500" /> : <Copy size={10} />}
                  </div>
                </div>
                <div className="font-mono text-sm font-bold text-slate-800 tracking-tight mb-3 group-hover:text-blue-600 transition-colors">
                  754143502@qq.com
                </div>

                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy('754143502', 'qq');
                  }}
                  className="flex items-center justify-between border-t border-slate-50 pt-2.5 hover:bg-slate-50/50 p-1 rounded-xl transition-all"
                >
                  <span className="font-mono text-[9px] text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <Hash size={10} className="text-blue-500" />
                    QQ
                  </span>
                  <div className="p-1 bg-slate-100 text-slate-500 rounded-md text-[8px] font-mono flex items-center gap-1">
                    {copiedField === 'qq' ? <Check size={8} className="text-green-500" /> : <Copy size={8} />}
                    <span>{copiedField === 'qq' ? 'DONE' : 'COPY'}</span>
                  </div>
                </div>
                <div className="font-mono text-sm font-bold text-slate-800 tracking-tight mt-1">
                  754143502
                </div>
              </div>
            </div>

            {/* COLUMN 2: PHYSICAL LOCATIONS (Current Residence, Family Home) */}
            <div className="space-y-4">
              <div className="font-mono text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">
                {language === 'en' ? '// PHYSICAL GEOGRAPHY' : '// 实体地理坐标'}
              </div>

              {/* Current Residence */}
              <div 
                onClick={() => handleCopy('江苏省无锡市江南大学', 'residence')}
                className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-xs group transition-all hover:border-blue-300 hover:shadow-md cursor-pointer relative overflow-hidden h-[calc(50%-8px)] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[9px] text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <MapPin size={10} className="text-blue-500" />
                    {language === 'en' ? 'CURRENT RESIDENCE' : '现住址'}
                  </span>
                  <span className="font-mono text-[8px] bg-blue-50 text-blue-600 px-1.5 py-0.25 rounded-full font-bold uppercase tracking-wider scale-90">
                    STUDY
                  </span>
                </div>
                <div className="font-display text-sm font-bold text-slate-800 leading-normal pl-3 border-l-2 border-blue-200 group-hover:text-blue-600 transition-colors my-auto">
                  {language === 'en' ? 'Jiangnan University, Wuxi, Jiangsu, China' : '中国 · 江苏省 · 无锡市 · 江南大学'}
                </div>
                <div className="text-[10px] text-slate-400 font-mono text-right mt-2">
                  {copiedField === 'residence' ? 'COPIED ✓' : 'CLICK TO COPY'}
                </div>
              </div>

              {/* Home Address */}
              <div 
                onClick={() => handleCopy('四川省成都市', 'home')}
                className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-xs group transition-all hover:border-blue-300 hover:shadow-md cursor-pointer relative overflow-hidden h-[calc(50%-8px)] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[9px] text-slate-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <Home size={10} className="text-blue-500" />
                    {language === 'en' ? 'HOMETOWN / FAMILY' : '家庭住址'}
                  </span>
                  <span className="font-mono text-[8px] bg-rose-50 text-rose-600 px-1.5 py-0.25 rounded-full font-bold uppercase tracking-wider scale-90">
                    NATIVE
                  </span>
                </div>
                <div className="font-display text-sm font-bold text-slate-800 leading-normal pl-3 border-l-2 border-rose-200 group-hover:text-blue-600 transition-colors my-auto">
                  {language === 'en' ? 'Chengdu, Sichuan, China' : '中国 · 四川省 · 成都市'}
                </div>
                <div className="text-[10px] text-slate-400 font-mono text-right mt-2">
                  {copiedField === 'home' ? 'COPIED ✓' : 'CLICK TO COPY'}
                </div>
              </div>
            </div>

          </div>

          {/* Footnote */}
          <div className="pt-3 border-t border-slate-200/80 text-center">
            <span className="font-mono text-[8px] text-slate-400/80 uppercase tracking-widest block">
              TOUCH AN ITEM TO COPY DIRECTLY TO CLIPBOARD
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
