import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Briefcase, 
  FolderGit2, 
  Users, 
  BadgeCheck, 
  User, 
  ChevronRight, 
  Grid,
  Heart,
  Star,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const ABOUT_DATA = [
  {
    id: 'education',
    label: { en: 'Education', zh: '教育背景' },
    icon: GraduationCap,
    content: {
      en: {
        title: 'Education & Academic Journey',
        subtitle: 'FOUNDATIONAL ARCHITECTURE',
        items: [
          {
            title: 'Jiangnan University',
            subtitle: 'Master of Fine Arts in Visual Communication',
            time: '2025.09 - Present',
            link: 'https://www.jiangnan.edu.cn/',
            details: [
              'Core Courses: Service Design, Interaction Design, Brand Design, Packaging Design, Information Visualization Design, Design Psychology.',
              'Academic Achievements: Coursework entered into the professional textbook database; awarded at Milan Design Week, 3rd Prize (Provincial) of Blue Bridge Cup, Silver Award of Huaxia Prize, and selected for the International Water Culture Poster Exhibition.'
            ]
          },
          {
            title: 'Jingdezhen Ceramic University',
            subtitle: 'Bachelor of Arts',
            time: '2020.09 - 2024.06',
            link: 'https://www.jcu.edu.cn/home.htm',
            details: [
              'Academic Achievements: Honored as "Merit Student" (Sanhao Student), multiple First & Second-Class Scholarships; won various awards in cultural & creative product design, provincial essay writing competitions, and the "Challenge Cup" contest.'
            ]
          }
        ]
      },
      zh: {
        title: '教育及学术背景',
        subtitle: '01 - 教育背景',
        items: [
          {
            title: '江南大学',
            subtitle: '视觉传达专业硕士',
            time: '2025.09 - 至今',
            link: 'https://www.jiangnan.edu.cn/',
            details: [
              '主修课程：服务设计、交互设计、品牌设计、包装设计、信息可视化设计、设计心理学。',
              '学业成果：课程成果录入专业教材资料库，获米兰设计周、蓝桥杯省三、华夏奖银奖、入选国际水水文化海报展。'
            ]
          },
          {
            title: '景德镇陶瓷大学',
            subtitle: '艺术学学士',
            time: '2020.09 - 2024.06',
            link: 'https://www.jcu.edu.cn/home.htm',
            details: [
              '学业成果：在校获评“三好学生”，多次获一、二等奖学金；拿下文创设计、省级征文、挑战杯等多项赛事奖项。'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'internships',
    label: { en: 'Internships', zh: '实习经历' },
    icon: Briefcase,
    content: {
      en: {
        title: 'Professional Internships',
        subtitle: '02 - INTERNSHIP EXPERIENCE',
        items: [
          {
            title: 'NIO Inc. (Shanghai Headquarters)',
            subtitle: 'Visual Design Intern',
            time: '2026.06 - 2026.09',
            details: [
              'App Product Detail Page Design: Refined differentiated product selling points through experience audits and layout optimization, independently completing and launching 9 sets of product detail pages across 3 major brands.',
              'Firefly App Self-Driven Experience Design: Optimized the Firefly community homepage content browsing and interaction flow using Codex, delivering complete pages and GUI solutions while establishing an AI-assisted UX workflow covering user research, competitive analysis, ideation, and generation.',
              'Brand Campaign Key Visual Design: Independently built the visual system for NIO Power 8th Anniversary, completing over 20 visual extensions including KVs and posters for multi-platform launch.',
              'NIO Power App Visual Design: Independently delivered over 10 sets of new product launch and operational key visuals plus 14 sets of topic illustrations, balancing brand consistency with delivery efficiency.'
            ]
          },
          {
            title: 'Chengdu Kema Interactive Advertising Design Co., Ltd.',
            subtitle: 'Visual Design Intern',
            time: '2026.01 - 2026.03',
            details: [
              'AIGC Visual Design: Completed e-commerce page designs using AIGC with successful launch, and curated over 100 design assets to enrich the team resource library.',
              'Key Visual Creation: Collaborated on the "Agora 2025" conference key visual design, unifying brand visual style and refining graphic details to elevate overall visual quality.',
              'Manual Redesign: Independently optimized the Manteia corporate brand visual manual, streamlining visual guidelines and delivering a comprehensive implementation plan.'
            ]
          },
          {
            title: 'Chengdu Kema Interactive Advertising Design Co., Ltd.',
            subtitle: 'Visual Design Intern',
            time: '2025.06 - 2025.08',
            details: [
              'Page Visual Design: Independently completed and delivered over 10 sets of Amazon week banner designs, strictly aligning with brand tone to ensure consistent visual output.',
              'Cross-departmental Collaboration: Participated in product UI audits, mapping against design specifications to resolve over 10 content hierarchy and page redirection issues, ensuring execution accuracy.',
              'Design Asset Integration: Collected and curated high-quality design cases, expanding the team design asset library to provide creative support for daily design workflows.'
            ]
          }
        ]
      },
      zh: {
        title: '行业实习经历',
        subtitle: '02 - 实习经历',
        items: [
          {
            title: '上海蔚来汽车有限公司（总部）',
            subtitle: '视觉设计实习生',
            time: '2026.06 - 2026.09',
            details: [
              'App商详页设计：通过体验走查与布局优化，提炼产品差异化卖点，独立完成3大品牌9套商详页设计并成功上线。',
              '萤火虫APP体验自驱设计：借助Codex优化萤地社区板块首页内容浏览与互动链路，输出全套页面与GUI方案，并沉淀出1套AI辅助UX工作流，覆盖用户调研、竞品分析、方案发散与生成等完整流程。',
              '品牌活动主视觉设计：独立构建蔚来能源八周年视觉体系，完成KV、海报等20余项视觉延展，实现多平台上线。',
              '蔚来加电App视觉设计：独立完成10余套新品宣发及运营主视觉、14套话题插画，兼顾品牌一致性与交付效率。'
            ]
          },
          {
            title: '成都渴马互动广告设计有限公司',
            subtitle: '视觉设计实习生',
            time: '2026.01 - 2026.03',
            details: [
              'AIGC视觉设计：运用AIGC完成电商页面设计，方案成功上线，整理百余张设计素材充实团队资源库。',
              '主视觉创作：协同完成“声网2025”会议主视觉设计，统一品牌视觉风格，优化画面细节提升整体视觉质感。',
              '手册改版设计：独立完成Manteia企业品牌视觉手册优化，梳理视觉规范，输出完整落地应用方案。'
            ]
          },
          {
            title: '成都渴马互动广告设计有限公司',
            subtitle: '视觉设计实习生',
            time: '2025.06 - 2025.08',
            details: [
              '页面视觉设计：独立完成并交付10余套亚马逊week banner设计，严格贴合品牌调性，保证视觉输出统一。',
              '跨部门协作：参与产品UI界面走查，对照设计规范推动修正十余处内容层级与页面跳转问题，保障落地精度。',
              '设计资产整合：搜集整理优质设计案例，扩充团队设计素材库，为日常设计工作提供创意支撑。'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'projects',
    label: { en: 'Projects', zh: '项目经历' },
    icon: FolderGit2,
    content: {
      en: {
        title: 'Key Design Projects',
        subtitle: '03 - PROJECT EXPERIENCE',
        items: [
          {
            title: 'Jiangnan University DESIS Lab "Heart Alliance" Public First-Aid Service Design Project',
            subtitle: 'Core Member',
            time: '2026.03 - 2026.05',
            details: [
              'Project Responsibilities: Focused on translating core project concepts into design directions, overseeing visual concepts and design guidelines to achieve accurate and distinctive visual expression of abstract ideas.',
              'Work Outcomes: Delivered complete design guidelines and over 50 product material designs including banners, posters, and roll-up stands, produced with differentiated craftsmanship.',
              'Project Feedback: Launched at Wuxi Nanfeng Primary School, engaging over 1,200 students and teachers and raising 9,106 RMB in donations to achieve the campus AED fundraising goal.'
            ]
          },
          {
            title: 'BYD Smart Cockpit HMI Design Competition',
            subtitle: 'Team Leader',
            time: '2025.10 - 2026.01',
            details: [
              'Project Responsibilities: Explored multiple visual concepts with Gemini, output design guidelines, completed the full icon and GUI interface suite, and built interactive Figma prototypes.',
              'Work Outcomes: Focused on in-vehicle social experience, delivering cohesive icon and GUI solutions and completing a 2-minute animated demo video using AI.',
              'Project Feedback: The design proposal earned recognition from industry designers, and the demo video clearly presented the design philosophy for a smooth competition submission.'
            ]
          }
        ]
      },
      zh: {
        title: '主导设计项目',
        subtitle: '03 - 项目经历',
        items: [
          {
            title: '江南大学DESIS lab“心光童盟”公众急救服务设计项目',
            subtitle: '核心成员',
            time: '2026.03 - 2026.05',
            details: [
              '项目职责：聚焦项目理念挖掘设计转化方向，把控视觉概念与设计规范，推动抽象理念实现准确独特的视觉转译。',
              '工作成果：产出完整设计规范与50余项产品物料设计，涵盖条幅、海报、易拉宝等，并采用差异化工艺落地。',
              '项目反馈：项目于无锡市南丰小学落地，吸引1200余名师生参与，共募集9106元善款，实现校园AED筹款目标。'
            ]
          },
          {
            title: '比亚迪智能座舱HMI设计大赛',
            subtitle: '组长',
            time: '2025.10 - 2026.01',
            details: [
              '项目职责：借助Gemini探索多种视觉方案；输出规范并完成全套icon与界面GUI方案；制作figma交互原型。',
              '工作成果：聚焦界面社交体验，产出符合调性的icon与GUI方案，并借助AI完成2分钟动画演示视频。',
              '项目反馈：设计方案获得行业设计师认可，视频演示内容清晰呈现设计思路，顺利完成赛事创作。'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'campus',
    label: { en: 'Campus Life', zh: '校园经历' },
    icon: Users,
    content: {
      en: {
        title: 'Campus Involvement & Initiatives',
        subtitle: '04 - CAMPUS EXPERIENCE',
        items: [
          {
            title: 'Literature Society',
            subtitle: 'President',
            time: '2021.09 - 2022.06',
            details: [
              'Activity Coordination & Planning: Organized university-wide reading series activities, managing overall event planning, personnel assignment, and process execution to ensure successful operations.',
              'Lecture Implementation: Organised offline literature and art sharing lectures, independently completing promotional designs and copywriting, and successfully executing events for over 100 people.'
            ]
          }
        ]
      },
      zh: {
        title: '大学社会实践与校园经历',
        subtitle: '04 - 校园经历',
        items: [
          {
            title: '文学社',
            subtitle: '社长',
            time: '2021.09 - 2022.06',
            details: [
              '活动统筹策划：组织全校读书系列活动，统筹活动策划、人员安排与流程执行，保障活动顺利开展。',
              '讲座落地执行：筹办线下文艺分享讲座，独立完成宣传设计与文案撰写，顺利完成百人规模活动。'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'skills',
    label: { en: 'Skills & Certs', zh: '专业技能和证书' },
    icon: BadgeCheck,
    content: {
      en: {
        title: 'Professional Skills & Certificates',
        subtitle: '05 - SKILLS & CERTIFICATES',
        items: [
          {
            title: 'Design Tools',
            subtitle: 'DESIGN TOOLS',
            details: [
              'Skilled in PS, AI, Figma, and Procreate; capable of independently managing full-process design across branding, e-commerce, and packaging.'
            ]
          },
          {
            title: 'AIGC Applications',
            subtitle: 'AIGC APPLICATIONS',
            details: [
              'Proficient in leveraging Gemini, Jimeng (即梦), ChatGPT, and other AI tools to efficiently generate illustrations, IP assets, and UI materials, significantly boosting design workflows.'
            ]
          },
          {
            title: 'Comprehensive Capabilities',
            subtitle: 'COMPREHENSIVE CAPABILITIES',
            details: [
              'Equipped with robust market research and user needs analysis skills; excel in cross-departmental communication to highly efficiently drive design implementation.'
            ]
          },
          {
            title: 'Qualifications & Certificates',
            subtitle: 'QUALIFICATIONS & CERTIFICATES',
            details: [
              'College English Test Band 6 (CET-6 500+); Putonghua Proficiency Test Grade 2 Class A; High School Art Teacher Qualification Certificate; Class C2 Driver\'s License.'
            ]
          }
        ]
      },
      zh: {
        title: '专业技能与证书',
        subtitle: '05 - 专业技能和证书',
        items: [
          {
            title: '设计工具',
            subtitle: 'DESIGN TOOLS',
            details: [
              '熟练使用 PS、AI、Figma、Procreate，可独立完成品牌、电商、包装等全流程设计。'
            ]
          },
          {
            title: 'AIGC 应用',
            subtitle: 'AIGC APPLICATIONS',
            details: [
              '熟练运用 Gemini、即梦、ChatGPT 等工具，高效生成插画、IP、界面素材，提升设计效率。'
            ]
          },
          {
            title: '综合能力',
            subtitle: 'COMPREHENSIVE CAPABILITIES',
            details: [
              '具备市场调研、用户需求分析能力；擅长跨部门沟通，可高效推进设计方案落地。'
            ]
          },
          {
            title: '资格证书',
            subtitle: 'QUALIFICATIONS & CERTIFICATES',
            details: [
              '大学英语六级（500+）；普通话二级甲等；高中美术教师资格证书；C2 驾驶证。'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'evaluation',
    label: { en: 'Evaluation', zh: '自我评价' },
    icon: User,
    content: {
      en: {
        title: 'Professional Self-Evaluation',
        subtitle: '06 - SELF EVALUATION',
        items: [
          {
            title: 'Professional Background',
            subtitle: 'BACKGROUND',
            details: [
              'Deeply rooted in visual design, with solid design theory and practical execution; rich experience in commercial internships and competition projects, and well-versed in the full-cycle design workflow.'
            ]
          },
          {
            title: 'Professionalism',
            subtitle: 'PROFESSIONALISM',
            details: [
              'Meticulous and rigorous, focus on refining design details, with good creative thinking and strong execution; able to efficiently deliver high-quality design work.'
            ]
          },
          {
            title: 'Comprehensive Quality',
            subtitle: 'COMPREHENSIVE QUALITY',
            details: [
              'Outgoing and communicative, with a strong sense of teamwork and learning agility; can rapidly adapt to internship pace and master new tasks.'
            ]
          }
        ]
      },
      zh: {
        title: '个人自我评价',
        subtitle: '06 - 自我评价',
        items: [
          {
            title: '专业背景',
            subtitle: 'BACKGROUND',
            details: [
              '深耕视觉设计专业，掌握扎实设计理论与实操能力，拥有丰富商业实习与竞赛项目经验，熟悉设计全流程工作。'
            ]
          },
          {
            title: '职业素养',
            subtitle: 'PROFESSIONALISM',
            details: [
              '做事细致严谨，注重设计细节打磨，创意思维良好，执行力强，能够高效保质完成各项设计工作。'
            ]
          },
          {
            title: '综合素质',
            subtitle: 'COMPREHENSIVE QUALITY',
            details: [
              '性格开朗善于沟通，团队协作意识强，学习能力强，能快速适配实习岗位节奏，上手新工作。'
            ]
          }
        ]
      }
    }
  }
];

function ToolsMarquee() {
  const tools = [
    {
      name: 'Photoshop',
      label: 'Ps',
      color: 'bg-[#001834] text-[#00c8ff] border-[#00c8ff]/25',
      logo: (
        <span className="font-sans font-black text-sm tracking-tighter leading-none select-none">Ps</span>
      )
    },
    {
      name: 'Illustrator',
      label: 'Ai',
      color: 'bg-[#331c00] text-[#ff9a00] border-[#ff9a00]/25',
      logo: (
        <span className="font-sans font-black text-sm tracking-tighter leading-none select-none">Ai</span>
      )
    },
    {
      name: 'Figma',
      label: 'Figma',
      color: 'bg-[#1e1e1e] text-white border-white/10',
      logo: (
        <svg viewBox="0 0 100 100" className="w-4 h-4 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 25C30 16.7157 36.7157 10 45 10C53.2843 10 60 16.7157 60 25C60 33.2843 53.2843 40 45 40H30V25Z" fill="#F24E1E"/>
          <path d="M30 50C30 41.7157 36.7157 35 45 35C53.2843 35 60 41.7157 60 50C60 58.2843 53.2843 65 45 65C36.7157 65 30 58.2843 30 50Z" fill="#A259FF"/>
          <path d="M30 75C30 66.7157 36.7157 60 45 60C53.2843 60 60 66.7157 60 75C60 83.2843 53.2843 90 45 90C36.7157 90 30 83.2843 30 75Z" fill="#1ABC9C"/>
          <path d="M60 25C60 16.7157 66.7157 10 75 10C83.2843 10 90 16.7157 90 25C90 33.2843 83.2843 40 75 40C66.7157 40 60 33.2843 60 25Z" fill="#FF7262"/>
          <path d="M60 50C60 41.7157 66.7157 35 75 35C83.2843 35 90 41.7157 90 50C90 58.2843 83.2843 65 75 65C66.7157 65 60 58.2843 60 50Z" fill="#18A0FB"/>
        </svg>
      )
    },
    {
      name: 'Procreate',
      label: 'Procreate',
      color: 'bg-[#18181b] text-white border-white/10',
      logo: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 18.5C8.41 18.5 5.5 15.59 5.5 12C5.5 8.41 8.41 5.5 12 5.5C15.59 5.5 18.5 8.41 18.5 12C18.5 15.59 15.59 18.5 12 18.5Z" fill="url(#procreate-grad)" />
          <path d="M12 7.5C9.51 7.5 7.5 9.51 7.5 12C7.5 14.49 9.51 16.5 12 16.5C14.49 16.5 16.5 14.49 16.5 12C16.5 9.51 14.49 7.5 12 7.5Z" fill="url(#procreate-grad-inner)" />
          <defs>
            <linearGradient id="procreate-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF3366"/>
              <stop offset="0.5" stopColor="#FF9933"/>
              <stop offset="1" stopColor="#33CCFF"/>
            </linearGradient>
            <linearGradient id="procreate-grad-inner" x1="7.5" y1="7.5" x2="16.5" y2="16.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#33CCFF"/>
              <stop offset="0.5" stopColor="#9933FF"/>
              <stop offset="1" stopColor="#FF3366"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: 'Canva',
      label: '可画',
      color: 'bg-[#00c4cc] text-white border-[#00c4cc]/20',
      logo: (
        <span className="font-display font-extrabold text-[9px] tracking-tight leading-none select-none">C</span>
      )
    },
    {
      name: 'Gemini',
      label: 'Gemini',
      color: 'bg-[#0b0f19] text-[#8ab4f8] border-purple-500/20',
      logo: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" fill="url(#gemini-marquee-grad)" />
          <defs>
            <linearGradient id="gemini-marquee-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9333EA"/>
              <stop offset="0.5" stopColor="#3B82F6"/>
              <stop offset="1" stopColor="#F43F5E"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: 'Jimeng',
      label: '即梦',
      color: 'bg-black text-white border-white/10',
      logo: (
        <div className="relative w-4 h-4 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#7000FF] to-[#00F0FF] p-[1.5px] shrink-0">
          <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
            <span className="font-sans font-black text-[7px] text-[#00F0FF] leading-none select-none">M</span>
          </div>
        </div>
      )
    },
    {
      name: 'ChatGPT',
      label: 'ChatGPT',
      color: 'bg-[#0b141a] text-[#10a37f] border-[#10a37f]/20',
      logo: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.5 10.1c.1-.6.1-1.2 0-1.8-.2-1.3-.9-2.5-1.9-3.3-.8-.6-1.8-.9-2.8-.9h-.5c-.3-.5-.7-.9-1.2-1.2C13 2.3 11.8 2 10.6 2c-1.3 0-2.5.4-3.5 1.2-.5.4-.8.9-1.1 1.4h-.3c-1.3 0-2.6.5-3.5 1.4-1 1-1.5 2.3-1.5 3.7v.5c-.5.3-.9.7-1.2 1.2C-.4 11.5-.7 12.8-.7 14c0 1.3.4 2.6 1.2 3.5.4.5.9.8 1.4 1.1v.3c0 1.3.5 2.6 1.4 3.5 1 1 2.3 1.5 3.7 1.5h.5c.3.5.7.9 1.2 1.2.9.6 2 .9 3.2.9 1.3 0 2.5-.4 3.5-1.2.5-.4.8-.9 1.1-1.4h.3c1.3 0 2.6-.5 3.5-1.4 1-1 1.5-2.3 1.5-3.7v-.5c.5-.3.9-.7 1.2-1.2.8-.9 1.1-2.1 1.1-3.3 0-1.3-.4-2.5-1.2-3.4-.4-.5-.9-.8-1.4-1.1zm-3.3-3.1c.2 0 .4.1.5.2l2.6 1.5c.4.2.6.7.6 1.2v3c0 .3-.1.6-.3.8L17.8 15c-.2.2-.5.3-.8.3h-3c-.5 0-.9-.4-.9-.9v-3.5c0-.2.1-.4.2-.5l3.1-1.8c.2-.1.5-.1.8.1zm-8.8-3.4c.1-.2.3-.3.5-.3h3c.5 0 .9.4.9.9v3.5c0 .2-.1.4-.2.5L9.3 10c-.2.1-.5.1-.8-.1l-2.6-1.5c-.4-.2-.6-.7-.6-1.2v-3c0-.3.1-.6.3-.8l3-1.8zm-5 7.6c0-.2.1-.4.2-.5l3.1-1.8c.2-.1.5-.1.8.1l2.6 1.5c.4.2.6.7.6 1.2v3c0 .3-.1.6-.3.8L11 17.2c-.2.2-.5.3-.8.3h-3c-.5 0-.9-.4-.9-.9v-3.5zm1.1 8c-.2 0-.4-.1-.5-.2L1.4 17.3c-.4-.2-.6-.7-.6-1.2v-3c0-.3.1-.6.3-.8l3.1-1.8c.2-.1.5-.1.8.1l2.6 1.5c.4.2.6.7.6 1.2v3c0 .3-.1.6-.3.8l-3.1 1.8c-.2.1-.5.1-.8-.1zm8.8 3.4c-.1.2-.3.3-.5.3h-3c-.5 0-.9-.4-.9-.9v-3.5c0-.2.1-.4.2-.5l3.1-1.8c.2-.1.5-.1.8.1l2.6 1.5c.4.2.6.7.6 1.2v3c0 .3-.1.6-.3.8l-3 1.8zm5-7.6c0 .2-.1.4-.2.5L13 14c-.2.1-.5.1-.8-.1l-2.6-1.5c-.4-.2-.6-.7-.6-1.2v-3c0-.3.1-.6.3-.8l3.1-1.8c.2-.2.5-.3.8-.3h3c.5 0 .9.4.9.9v3.5z"/>
        </svg>
      )
    },
    {
      name: 'Kimi',
      label: 'Kimi',
      color: 'bg-[#1a1a1c] text-white border-orange-500/20',
      logo: (
        <span className="font-display font-black text-xs text-[#ff5722] tracking-tighter leading-none select-none">K</span>
      )
    },
    {
      name: 'CapCut',
      label: '剪映',
      color: 'bg-black text-white border-white/10',
      logo: (
        <div className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
          <div className="absolute w-2 h-2 rotate-45 border border-white" />
          <div className="absolute w-2 h-2 rotate-45 border border-[#00FFFF] translate-x-[1.5px] translate-y-[1.5px] mix-blend-screen" />
        </div>
      )
    },
  ];

  const marqueeItems = [...tools, ...tools, ...tools];

  return (
    <div 
      className="w-full overflow-hidden relative py-2 select-none" 
      style={{ 
        maskImage: 'linear-gradient(to right, transparent, white 15%, white 85%, transparent)', 
        WebkitMaskImage: 'linear-gradient(to right, transparent, white 15%, white 85%, transparent)' 
      }}
    >
      <div className="animate-marquee flex gap-3 items-center">
        {marqueeItems.map((tool, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-sans font-bold shadow-2xs hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 ${tool.color}`}
          >
            <div className="shrink-0 flex items-center justify-center w-4 h-4">
              {tool.logo}
            </div>
            <span>{tool.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PhilosophySection() {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('education');

  const currentTabObj = ABOUT_DATA.find(tab => tab.id === activeTab) || ABOUT_DATA[0];
  const activeContent = language === 'en' ? currentTabObj.content.en : currentTabObj.content.zh;

  // Initial decorative positions around the portrait
  const [decorations] = useState<Array<{
    id: string;
    emoji: string;
  }>>([
    { id: 'init-1', emoji: '💕' },
    { id: 'init-2', emoji: '❤️' },
    { id: 'init-3', emoji: '✏️' },
    { id: 'init-4', emoji: '😚' },
    { id: 'init-5', emoji: '👍' },
    { id: 'init-6', emoji: '🤗' },
    { id: 'init-7', emoji: '🏃‍♀️' },
    { id: 'init-8', emoji: '📸' },
    { id: 'init-9', emoji: '💙' },
    { id: 'init-10', emoji: '🎨' },
  ]);

  return (
    <section id="philosophy-section" className="w-full py-16 scroll-mt-20">
      <div className="pb-4 mb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-swiss-ink/50 block mb-1">
          {language === 'en' ? 'CURRICULUM VITAE // PORTFOLIO PROFILE' : '个人履历与专业档案'}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-swiss-ink uppercase flex items-center justify-between">
          <span>02 // {language === 'en' ? 'ABOUT' : '个人介绍'}</span>
          <Grid className="text-swiss-ink/80" size={24} />
        </h2>
      </div>

      {/* Centered Profile with Stickers */}
      <div 
        className="w-full mb-12 relative flex flex-col items-center justify-center overflow-visible select-none cursor-pointer"
      >
        
        {/* DESKTOP VIEW: Floating absolute canvas (hidden on mobile, shown on md and up) */}
        <div className="hidden md:flex relative w-full max-w-4xl min-h-[520px] items-center justify-center overflow-visible">
          
          {/* Background grid/crosshair alignment guide */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-[1px] h-full bg-swiss-ink/40 dash-y" />
            <div className="h-[1px] w-full bg-swiss-ink/40 dash-x" />
            <div className="absolute w-48 h-48 rounded-full border border-swiss-ink/30 border-dashed animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-72 h-72 rounded-full border border-swiss-ink/10 border-dashed animate-[spin_65s_linear_infinite_reverse]" />
          </div>

          {/* Central Portrait Container */}
          <motion.div 
            className="relative z-20 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            {/* Outer rotating alignment brackets - enlarged to match the emoji orbit! */}
            <div 
              className="absolute border-2 border-swiss-red/35 rounded-full border-dashed animate-[spin_40s_linear_infinite]" 
              style={{ 
                left: '50%',
                top: '50%',
                width: '380px',
                height: '380px',
                marginLeft: '-190px',
                marginTop: '-190px'
              }}
            />
            <div className="absolute -inset-1.5 border-2 border-swiss-red/80 rounded-3xl" />
            
            {/* Stickers rotating along the enlarged circle */}
            {decorations.map((deco, index) => {
              const angle = (index / decorations.length) * 2 * Math.PI;
              const radius = 190; // Match the 380px diameter ring perfectly!

              // Generate circular orbit keyframes for desktop
              const steps = 12;
              const xKeyframes: number[] = [];
              const yKeyframes: number[] = [];
              for (let i = 0; i <= steps; i++) {
                const a = angle + (i / steps) * 2 * Math.PI;
                xKeyframes.push(Math.cos(a) * radius);
                yKeyframes.push(Math.sin(a) * radius);
              }

              return (
                <motion.div
                  key={deco.id}
                  className="absolute text-4xl md:text-5xl pointer-events-none z-40 select-none flex items-center justify-center w-12 h-12 -ml-6 -mt-6"
                  style={{ 
                    left: '50%', 
                    top: '50%',
                  }}
                  animate={{
                    x: xKeyframes,
                    y: yKeyframes
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 40, // Elegant, slow 40s rotation
                    ease: "linear"
                  }}
                >
                  {deco.emoji}
                </motion.div>
              );
            })}

            {/* Main Photo Card */}
            <div className="relative w-[192px] h-[192px] sm:w-[216px] sm:h-[216px] rounded-2xl overflow-hidden border-4 border-swiss-ink bg-white shadow-md">
              <img 
                src="https://i.ibb.co/dNY4rB0/19.jpg" 
                alt="Nalyn Wen Portrait" 
                className="w-full h-full object-cover grayscale contrast-115 hover:grayscale-0 transition-all duration-500 ease-in-out"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with grid cross lines */}
              <div className="absolute inset-0 border border-white/10 pointer-events-none mix-blend-overlay" />
            </div>

            {/* Speaking Status Beacon */}
            <div className="absolute -bottom-1 -right-1 bg-swiss-red text-white text-[9px] font-mono px-2 py-0.5 rounded-md font-bold uppercase tracking-wider flex items-center gap-1 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              <span>LIVE</span>
            </div>
          </motion.div>

          {/* Floating Bubble 1 (Top Left) */}
          <motion.div
            className="absolute max-w-[200px] sm:max-w-[240px] z-10"
            style={{
              left: 'calc(50% - 430px)',
              top: 'calc(50% - 225px)'
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02, zIndex: 30 }}
          >
            <div className="bg-transparent hover:bg-swiss-red border-2 border-swiss-red p-3 pb-8 rounded-2xl rounded-tr-none shadow-xs relative group transition-all duration-300 ease-in-out">
              <p className="font-sans text-[11px] sm:text-xs font-bold text-swiss-ink group-hover:text-white leading-relaxed transition-colors duration-300">
                {language === 'en' ? '"Design is order; layout is a strict modernist discipline."' : '“设计即秩序，版面即严苛的现代主义纪律。”'}
              </p>
              <div className="absolute top-0 right-[-8px] w-2 h-2 bg-transparent group-hover:bg-swiss-red border-r-2 border-t-2 border-swiss-red transform rotate-45 transition-all duration-300" />
              
              {/* Heart and Star Indicators */}
              <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-65 group-hover:opacity-100 transition-opacity duration-300">
                <Heart size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-swiss-red group-hover:hover:text-white transition-all duration-300 transform hover:scale-125 cursor-pointer" />
                <Star size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-amber-500 group-hover:hover:text-amber-300 transition-all duration-300 transform hover:scale-125 cursor-pointer" />
              </div>
            </div>
          </motion.div>

          {/* Floating Bubble 2 (Top Right) */}
          <motion.div
            className="absolute max-w-[200px] sm:max-w-[240px] z-10"
            style={{
              left: 'calc(50% + 190px)',
              top: 'calc(50% - 225px)'
            }}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02, zIndex: 30 }}
          >
            <div className="bg-transparent hover:bg-swiss-red border-2 border-swiss-red p-3 pb-8 rounded-2xl rounded-tl-none shadow-xs relative group transition-all duration-300 ease-in-out">
              <p className="font-sans text-[11px] sm:text-xs font-bold text-swiss-ink group-hover:text-white leading-relaxed transition-colors duration-300">
                {language === 'en' ? '"Transforming rigid, absolute structural grids into fluid digital code."' : '“将严苛、绝对的理性网格，化作灵动的数字交互代码。”'}
              </p>
              <div className="absolute top-0 left-[-8px] w-2 h-2 bg-transparent group-hover:bg-swiss-red border-l-2 border-t-2 border-swiss-red transform -rotate-45 transition-all duration-300" />
              
              {/* Heart and Star Indicators */}
              <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-65 group-hover:opacity-100 transition-opacity duration-300">
                <Heart size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-swiss-red group-hover:hover:text-white transition-all duration-300 transform hover:scale-125 cursor-pointer" />
                <Star size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-amber-500 group-hover:hover:text-amber-300 transition-all duration-300 transform hover:scale-125 cursor-pointer" />
              </div>
            </div>
          </motion.div>

          {/* Floating Bubble 3 (Bottom Left) */}
          <motion.div
            className="absolute max-w-[200px] sm:max-w-[240px] z-10"
            style={{
              left: 'calc(50% - 430px)',
              top: 'calc(50% + 105px)'
            }}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02, zIndex: 30 }}
          >
            <div className="bg-transparent hover:bg-swiss-red border-2 border-swiss-red p-3 pb-8 rounded-2xl rounded-br-none shadow-xs relative group transition-all duration-300 ease-in-out">
              <p className="font-sans text-[11px] sm:text-xs font-bold text-swiss-ink group-hover:text-white leading-relaxed transition-colors duration-300">
                {language === 'en' ? '"Whitespace is not empty space; it is active structure for deep breathing."' : '“留白并非虚无空间，而是支撑深度呼吸的活性秩序。”'}
              </p>
              <div className="absolute bottom-0 right-[-8px] w-2 h-2 bg-transparent group-hover:bg-swiss-red border-r-2 border-b-2 border-swiss-red transform -rotate-45 transition-all duration-300" />
              
              {/* Heart and Star Indicators */}
              <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-65 group-hover:opacity-100 transition-opacity duration-300">
                <Heart size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-swiss-red group-hover:hover:text-white transition-all duration-300 transform hover:scale-125 cursor-pointer" />
                <Star size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-amber-500 group-hover:hover:text-amber-300 transition-all duration-300 transform hover:scale-125 cursor-pointer" />
              </div>
            </div>
          </motion.div>

          {/* Floating Bubble 4 (Bottom Right) */}
          <motion.div
            className="absolute max-w-[200px] sm:max-w-[240px] z-10"
            style={{
              left: 'calc(50% + 190px)',
              top: 'calc(50% + 105px)'
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02, zIndex: 30 }}
          >
            <div className="bg-transparent hover:bg-swiss-red border-2 border-swiss-red p-3 pb-8 rounded-2xl rounded-bl-none shadow-xs relative group transition-all duration-300 ease-in-out">
              <p className="font-sans text-[11px] sm:text-xs font-bold text-swiss-ink group-hover:text-white leading-relaxed transition-colors duration-300">
                {language === 'en' ? '"Details make system integrity. Explore my professional CV below!"' : '“细节铸就系统完整。点击下方模块浏览我的专业履历吧！”'}
              </p>
              <div className="absolute bottom-0 left-[-8px] w-2 h-2 bg-transparent group-hover:bg-swiss-red border-l-2 border-b-2 border-swiss-red transform rotate-45 transition-all duration-300" />
              
              {/* Heart and Star Indicators */}
              <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-65 group-hover:opacity-100 transition-opacity duration-300">
                <Heart size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-swiss-red group-hover:hover:text-white transition-all duration-300 transform hover:scale-125 cursor-pointer" />
                <Star size={15} className="text-swiss-ink group-hover:text-white/80 fill-none hover:text-amber-500 group-hover:hover:text-amber-300 transition-all duration-300 transform hover:scale-125 cursor-pointer" />
              </div>
            </div>
          </motion.div>

        </div>

        {/* MOBILE VIEW: Staggered list layout (shown on mobile, hidden on md and up) */}
        <div className="flex md:hidden flex-col items-center gap-6 w-full px-2 max-w-md overflow-visible relative">
          {/* Central Portrait Container for Mobile */}
          <div className="relative cursor-pointer">
            {/* Outer rotating alignment brackets - enlarged to match the mobile emoji orbit! */}
            <div 
              className="absolute border border-swiss-red/30 rounded-full border-dashed animate-[spin_25s_linear_infinite]" 
              style={{ 
                left: '50%',
                top: '50%',
                width: '260px',
                height: '260px',
                marginLeft: '-130px',
                marginTop: '-130px'
              }}
            />
            <div className="absolute -inset-1 border border-swiss-red/80 rounded-2xl" />
            
            {/* Stickers on mobile rotating along the enlarged circle */}
            {decorations.map((deco, index) => {
              const angle = (index / decorations.length) * 2 * Math.PI;
              const radius = 130; // Match the 260px diameter ring perfectly on mobile!

              // Generate circular orbit keyframes for mobile
              const steps = 12;
              const xKeyframes: number[] = [];
              const yKeyframes: number[] = [];
              for (let i = 0; i <= steps; i++) {
                const a = angle + (i / steps) * 2 * Math.PI;
                xKeyframes.push(Math.cos(a) * radius);
                yKeyframes.push(Math.sin(a) * radius);
              }

              return (
                <motion.div
                  key={deco.id}
                  className="absolute text-3xl pointer-events-none z-40 select-none flex items-center justify-center w-10 h-10 -ml-5 -mt-5"
                  style={{ 
                    left: '50%', 
                    top: '50%',
                  }}
                  animate={{
                    x: xKeyframes,
                    y: yKeyframes
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 35, // Slow, elegant 35s rotation
                    ease: "linear"
                  }}
                >
                  {deco.emoji}
                </motion.div>
              );
            })}

            <div className="relative w-36 h-36 rounded-xl overflow-hidden border-2 border-swiss-ink bg-white shadow-xs">
              <img 
                src="https://i.ibb.co/dNY4rB0/19.jpg" 
                alt="Nalyn Wen Portrait" 
                className="w-full h-full object-cover grayscale contrast-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-swiss-red text-white text-[8px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-white animate-ping" />
              <span>LIVE</span>
            </div>
          </div>

          {/* Staggered vertical chat bubbles */}
          <div className="w-full space-y-3">
            {/* Bubble 1 */}
            <div className="flex justify-start w-full pr-8">
              <div className="bg-white border-2 border-swiss-ink p-3 pb-8 rounded-2xl rounded-tl-none shadow-xs text-left relative group w-full">
                <p className="font-sans text-xs font-bold text-swiss-ink leading-relaxed">
                  {language === 'en' ? '"Design is order; layout is a strict modernist discipline."' : '“设计即秩序，版面即严苛的现代主义纪律。”'}
                </p>
                {/* Mobile indicators */}
                <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-75">
                  <Heart size={15} className="text-swiss-ink fill-none active:text-swiss-red active:fill-swiss-red" />
                  <Star size={15} className="text-swiss-ink fill-none active:text-amber-500 active:fill-amber-500" />
                </div>
              </div>
            </div>

            {/* Bubble 2 */}
            <div className="flex justify-end w-full pl-8">
              <div className="bg-white border-2 border-swiss-ink p-3 pb-8 rounded-2xl rounded-tr-none shadow-xs text-left relative group w-full">
                <p className="font-sans text-xs font-bold text-swiss-ink leading-relaxed">
                  {language === 'en' ? '"Transforming rigid, absolute structural grids into fluid digital code."' : '“将严苛、绝对的理性网格，化作灵动的数字交互代码。”'}
                </p>
                {/* Mobile indicators */}
                <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-75">
                  <Heart size={15} className="text-swiss-ink fill-none active:text-swiss-red active:fill-swiss-red" />
                  <Star size={15} className="text-swiss-ink fill-none active:text-amber-500 active:fill-amber-500" />
                </div>
              </div>
            </div>

            {/* Bubble 3 */}
            <div className="flex justify-start w-full pr-8">
              <div className="bg-white border-2 border-swiss-ink p-3 pb-8 rounded-2xl rounded-tl-none shadow-xs text-left relative group w-full">
                <p className="font-sans text-xs font-bold text-swiss-ink leading-relaxed">
                  {language === 'en' ? '"Whitespace is not empty space; it is active structure for deep breathing."' : '“留白并非虚无空间，而是支撑深度呼吸的活性秩序。”'}
                </p>
                {/* Mobile indicators */}
                <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-75">
                  <Heart size={15} className="text-swiss-ink fill-none active:text-swiss-red active:fill-swiss-red" />
                  <Star size={15} className="text-swiss-ink fill-none active:text-amber-500 active:fill-amber-500" />
                </div>
              </div>
            </div>

            {/* Bubble 4 */}
            <div className="flex justify-end w-full pl-8">
              <div className="bg-swiss-ink border-2 border-swiss-ink text-white p-3 pb-8 rounded-2xl rounded-tr-none shadow-xs text-left relative group w-full">
                <p className="font-sans text-xs font-bold leading-relaxed">
                  {language === 'en' ? '"Details make system integrity. Explore my professional CV below!"' : '“细节铸就系统完整。点击下方模块浏览我的专业履历吧！”'}
                </p>
                {/* Mobile indicators */}
                <div className="absolute bottom-1 right-2.5 flex items-center gap-2 opacity-75">
                  <Heart size={15} className="text-white fill-none active:text-swiss-red active:fill-swiss-red" />
                  <Star size={15} className="text-white fill-none active:text-amber-500 active:fill-amber-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Left-Right Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Navigation Directory (Directory of Personal Profile) */}
        <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
          {ABOUT_DATA.map((item, index) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full text-left p-4 rounded-2xl border transition-all duration-300 select-none flex items-center justify-between cursor-pointer group ${
                  isActive
                    ? 'bg-swiss-ink text-white border-swiss-ink shadow-sm'
                    : 'bg-white text-swiss-ink border-swiss-ink/10 hover:border-swiss-ink/30 hover:bg-swiss-ink/[0.01]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <item.icon 
                    size={18} 
                    className={`shrink-0 transition-colors duration-300 ${isActive ? 'text-swiss-red' : 'text-swiss-ink/40 group-hover:text-swiss-red'}`} 
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-[9px] uppercase tracking-wider opacity-50 font-bold">
                      [{String(index + 1).padStart(2, '0')}]
                    </span>
                    <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-tight leading-none pt-0.5 truncate">
                      {language === 'en' ? item.label.en : item.label.zh}
                    </span>
                  </div>
                </div>
                <ChevronRight 
                  size={14} 
                  className={`hidden lg:block shrink-0 transition-all duration-300 ${
                    isActive 
                      ? 'translate-x-1 opacity-100 text-swiss-red' 
                      : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-swiss-ink/30'
                  }`} 
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Real-time Content Panel with frosted glass texture */}
        <div className="lg:col-span-8 bg-white/70 backdrop-blur-md rounded-3xl border border-swiss-ink/10 p-6 sm:p-8 min-h-[420px] sm:min-h-[460px] shadow-xs flex flex-col justify-between relative overflow-hidden swiss-grid-pattern-dense">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-6 flex-grow"
            >
              {/* Header inside Panel */}
              <div className="border-b border-swiss-ink/5 pb-4">
                <span className="font-mono text-[9px] text-swiss-red font-extrabold uppercase tracking-widest block mb-1">
                  {activeContent.subtitle}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-black text-swiss-ink uppercase tracking-tight">
                  {activeContent.title}
                </h3>
              </div>

              {/* Items Listing */}
              <div className="space-y-6">
                {(activeContent.items as Array<{ title: string; subtitle?: string; time?: string; details: string[]; link?: string }>).map((subItem, sIdx) => (
                  <div key={sIdx} className="space-y-3 group/sub">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-swiss-ink/5 pb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-swiss-ink/80 group-hover/sub:bg-swiss-red transition-colors animate-pulse" />
                        {subItem.link ? (
                          <a 
                            href={subItem.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="font-display text-sm sm:text-base font-extrabold uppercase text-swiss-ink hover:text-swiss-red tracking-tight inline-flex items-center gap-1.5 transition-all duration-300 group/link border-b border-dashed border-swiss-ink/25 hover:border-swiss-red/50 cursor-pointer"
                          >
                            <span>{subItem.title}</span>
                            <ExternalLink size={12} className="text-swiss-ink/40 group-hover/link:text-swiss-red transition-colors duration-300" />
                          </a>
                        ) : (
                          <h4 className="font-display text-sm sm:text-base font-extrabold uppercase text-swiss-ink tracking-tight">
                            {subItem.title}
                          </h4>
                        )}
                      </div>
                      {subItem.time && (
                        <span className="font-mono text-[9px] text-swiss-ink/40 font-bold uppercase bg-swiss-ink/5 px-2 py-0.5 rounded-md">
                          {subItem.time}
                        </span>
                      )}
                    </div>

                    {subItem.subtitle && (
                      <p className="font-mono text-[10px] uppercase text-swiss-ink/50 tracking-wider font-extrabold pl-3.5">
                        {subItem.subtitle}
                      </p>
                    )}

                    <ul className="space-y-2 pl-3.5">
                      {subItem.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm text-swiss-ink/80 leading-relaxed">
                          <span className="font-mono text-swiss-red text-[11px] pt-0.5 select-none font-bold">&mdash;</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeTab === 'skills' && (
                <div className="mt-8 pt-6 border-t border-swiss-ink/5">
                  <div className="text-[10px] font-mono text-swiss-ink/40 font-bold uppercase tracking-wider mb-3">
                    {language === 'en' ? 'Core Creative & AI Toolchain' : '核心工具与 AI 工作链'}
                  </div>
                  <ToolsMarquee />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Footer Metadata */}
          <div className="mt-8 pt-4 border-t border-swiss-ink/5 flex justify-between items-center text-[9px] font-mono text-swiss-ink/30 uppercase select-none font-extrabold">
            <span>NALYN WEN // SYSTEM INTEGRITY</span>
            <span>[NODE_ID: 02_ABOUT_{activeTab.toUpperCase()}]</span>
          </div>
        </div>

      </div>
    </section>
  );
}
