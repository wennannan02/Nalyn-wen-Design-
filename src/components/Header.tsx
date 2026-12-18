import { motion } from 'motion/react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t('nav.home'), id: 'hero-section' },
    { label: t('nav.about'), id: 'philosophy-section' },
    { label: t('nav.works'), id: 'works-section' },
    { label: t('nav.contact'), id: 'contact-section' },
  ];

  const scrollToSection = (id: string) => {
    if (id === 'hero-section') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // offset header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 bg-swiss-paper/90 backdrop-blur-md z-40 border-b border-swiss-ink/10 w-full select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 py-4 items-center">
          
          {/* Logo & Identity */}
          <div className="md:col-span-4 border-b md:border-b-0 pb-3 md:pb-0 border-swiss-ink/10 flex items-center justify-between">
            <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="font-display text-lg font-bold tracking-tight text-swiss-ink block leading-none">
                MÜLLER // DESIGN
              </span>
              <span className="font-mono text-[9px] text-swiss-ink/50 uppercase tracking-widest mt-1 block">
                {t('header.subtitle')}
              </span>
            </div>
            
            {/* Quick stats on mobile only */}
            <div className="md:hidden font-mono text-[10px] bg-swiss-red/10 text-swiss-red px-2.5 py-0.5 border border-swiss-red/20 font-bold uppercase rounded-full">
              {t('header.activeState')}
            </div>
          </div>

          {/* Navigation links (spanning 8 columns since location/time was removed) */}
          <nav className="md:col-span-8 flex justify-between md:justify-end items-center gap-4 mt-3 md:mt-0 py-1 md:py-0">
            <div className="overflow-x-auto whitespace-nowrap no-scrollbar py-1 flex items-center gap-2 sm:gap-4 lg:gap-6 flex-1 md:flex-initial">
              {navItems.map((item) => {
                const isSectionActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="relative py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-swiss-ink/70 hover:text-swiss-ink cursor-pointer transition-colors"
                  >
                    {item.label}
                    {isSectionActive && (
                      <motion.div
                        layoutId="nav-active-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-swiss-red"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Language Switcher */}
            <button
              id="language-toggle-btn"
              onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
              className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase border border-swiss-ink/10 rounded-full hover:bg-swiss-ink hover:text-white bg-white text-swiss-ink px-3 py-1.5 shadow-xs cursor-pointer transition-all hover:border-transparent shrink-0"
              title="Toggle Language / 切换语言"
            >
              <Languages size={11} />
              <span>{language === 'en' ? '中文' : 'EN'}</span>
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
}
