'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export const translations = {
  pt: {
    systemStatus: "Status: Conectado / Porta: 3000",
    loading: "Carregando Ativos...",
    heroSubtitle: "Arquitetando Soluções Digitais",
    heroTitle: "Engenharia de Software",
    heroTitleAccent: "Multitenant",
    heroDesc: "Sistemas escaláveis e interfaces de alta performance.",
    heroCta: "Ver Arquiteturas",
    systemOnline: "Sistema Online // 2026",
    nav: { projects: "Projetos", about: "Sobre", contact: "Contato" },
    navUi: {
      menu: "MENU",
      close: "FECHAR",
      index: "NAVEGAÇÃO",
      openAria: "Abrir menu de navegação",
      closeAria: "Fechar menu de navegação",
      langAria: "Alternar idioma para Inglês",
      homeAria: "Voltar ao início",
      cursorView: "Ver",
    },

    // PROFILE REVEAL
    profile: {
      tag: "PERFIL // 00",
      role: "ENGENHEIRO FULL STACK",
      location: "BRASIL // REMOTO",
    },

    // ABOUT SECTION
    aboutSubtitle: "ORIGEM_DO_SISTEMA",
    aboutTitle: "Arquitetura & Evolução",
    aboutBio: "Desenvolvedor Full Stack apaixonado por resolver problemas complexos com código limpo. Foco na criação de sistemas escaláveis e interfaces de alta performance que conectam criatividade com engenharia.",
    aboutMetrics: [
      { label: "SYSTEM_UPTIME", value: "4+ ANOS", detail: "Desde 2022 // EDSystems" },
      { label: "CORE_BACKEND", value: "JAVA / SPRING", detail: "Multitenant & API REST" },
      { label: "FRONTEND_WEB", value: "TS & REACT", detail: "Next.js 15 & Angular" },
      { label: "DEGREE_STATUS", value: "B.S. COMP SCI", detail: "FACENS // 2026" },
    ],
    aboutLog: {
      active: "ATIVO",
      executed: "EXECUTADO",
    },

    // PROJECTS SECTION
    projectsUi: {
      live: "EM PRODUÇÃO",
      dev: "EM DESENVOLVIMENTO",
      devTitle: "Projeto em Desenvolvimento",
      caseStudy: "Case Study",
      visitLive: "Acessar Site",
      viewCode: "GitHub",
      mockupHint: "MOCKUP // PREVIEW PENDENTE",
      cursorView: "Explorar",
      scrollHint: "ROLE PARA ORBITAR",
      stackLabel: "STACK",
    },

    // CASE STUDY PAGE
    caseStudyUi: {
      back: "Voltar aos Projetos",
      tag: "CASE STUDY // ENGENHARIA",
      overviewLabel: "01 // OBJETIVO & CONTEXTO",
      overviewTitle: "O Problema",
      architectureLabel: "02 // ARQUITETURA",
      architectureTitle: "Estrutura do Sistema",
      challengesLabel: "03 // DESAFIOS TÉCNICOS",
      challengesTitle: "Problemas Reais em Produção",
      decisionsLabel: "04 // DECISÕES DE ENGENHARIA",
      decisionsTitle: "Trade-offs & Soluções",
      stackLabel: "STACK UTILIZADA",
      yearLabel: "ANO",
      statusLabel: "STATUS",
      visitLive: "Acessar em Produção",
      viewCode: "Ver Código no GitHub",
    },
    timeline: [
      { year: "2026", title: "Arquitetura & Projetos Complexos", desc: "Desenvolvimento de projetos robustos como o SaaS HelpDesk e arquiteturas modulares orientadas a servidor. Explorando mensageria com Kafka e conteinerização com Docker." },
      { year: "2025", title: "Imersão Full Stack", desc: "Atuando como PJ e aprofundando conhecimentos no ecossistema Java (Spring Boot, Hibernate) no back-end, aliado a frameworks modernos como React, Next.js e Angular no front-end." },
      { year: "2024", title: "Fundamentos & Lógica", desc: "Ingressei na faculdade para cursar Análise e Desenvolvimento de Sistemas (ADS). Foco na consolidação de estruturas de dados, algoritmos e fundamentos da computação." },
      { year: "2023", title: "Fundamentos Web", desc: "Aprofundamento em desenvolvimento Front-end estrutural. Domínio de HTML, CSS e JavaScript puro para a construção das primeiras interfaces estáticas." },
      { year: "2022", title: "Primeiro Contato", desc: "O início da jornada. Primeiros contatos com lógica de programação e fundamentos de algoritmos." }
    ],

    // CONTACT SECTION
    contactSubtitle: "SYSTEM_CONNECT",
    contactTitle: "Vamos Construir Algo?",
    contactDesc: "Tem uma ideia inovadora, uma oportunidade de projeto ou precisa escalar seu sistema? Meu terminal está aberto para novas conexões.",
    btnWhatsapp: "Iniciar Conexão Direta",
    waMessage: "Olá Luiz! Vi seu portfólio e gostaria de conversar sobre uma oportunidade/projeto.",
    btnEmail: "E-mail",
    contactUi: {
      statusBadge: "DISPONÍVEL PARA PROJETOS & CONTRATOS",
      directLabel: "CONEXÃO DIRETA // WHATSAPP",
      encryptedNote: "Roteamento protegido via Route Handler contra scraping.",
      channelsLabel: "CANAIS DISPONÍVEIS",
      protocol: "HTTPS // DIRETO",
      integrity: "DISPONIBILIDADE VERIFICADA",
      footerRole: "LUIZ EDUARDO // ENGENHEIRO FULL STACK",
      footerBuilt: "NEXT.JS 15 · TYPESCRIPT · THREE.JS · GSAP",
      footerStatus: "SISTEMA OPERACIONAL",
      backToTopAria: "Voltar ao topo",
    },

    headers: {
      projects: { step: "01", subtitle: "ARQUITETURA_EM_ESCALA", title: "Projetos & Sistemas", status: "PROD_ACTIVE" },
      about: { step: "02", subtitle: "ORIGEM_DO_SISTEMA", title: "Arquitetura & Evolução", status: "STABLE" },
      contact: { step: "03", subtitle: "SYSTEM_CONNECT", title: "Vamos Construir Algo?", status: "LISTENING" }
    }

  },
  en: {
    systemStatus: "Status: Connected / Port: 3000",
    loading: "Loading Assets...",
    heroSubtitle: "Architecting Digital Solutions",
    heroTitle: "Software Engineering",
    heroTitleAccent: "Multitenant",
    heroDesc: "Scalable systems and high-performance interfaces.",
    heroCta: "View Architectures",
    systemOnline: "System Online // 2026",
    nav: { projects: "Projects", about: "About", contact: "Contact" },
    navUi: {
      menu: "MENU",
      close: "CLOSE",
      index: "NAVIGATION",
      openAria: "Open navigation menu",
      closeAria: "Close navigation menu",
      langAria: "Switch language to Portuguese",
      homeAria: "Back to top",
      cursorView: "View",
    },

    // PROFILE REVEAL
    profile: {
      tag: "PROFILE // 00",
      role: "FULL STACK ENGINEER",
      location: "BRAZIL // REMOTE",
    },

    // ABOUT SECTION
    aboutSubtitle: "SYSTEM_ORIGIN",
    aboutTitle: "Architecture & Evolution",
    aboutBio: "Full Stack Developer passionate about solving complex problems with clean code. Focused on creating scalable systems and high-performance interfaces that bridge creativity and engineering.",
    aboutMetrics: [
      { label: "SYSTEM_UPTIME", value: "4+ YEARS", detail: "Since 2022 // EDSystems" },
      { label: "CORE_BACKEND", value: "JAVA / SPRING", detail: "Multitenant & REST API" },
      { label: "FRONTEND_WEB", value: "TS & REACT", detail: "Next.js 15 & Angular" },
      { label: "DEGREE_STATUS", value: "B.S. COMP SCI", detail: "FACENS // 2026" },
    ],
    aboutLog: {
      active: "ACTIVE",
      executed: "EXECUTED",
    },

    // PROJECTS SECTION
    projectsUi: {
      live: "LIVE",
      dev: "IN DEVELOPMENT",
      devTitle: "Project in Development",
      caseStudy: "Case Study",
      visitLive: "Visit Site",
      viewCode: "GitHub",
      mockupHint: "MOCKUP // PREVIEW PENDING",
      cursorView: "Explore",
      scrollHint: "SCROLL TO ORBIT",
      stackLabel: "STACK",
    },

    // CASE STUDY PAGE
    caseStudyUi: {
      back: "Back to Projects",
      tag: "CASE STUDY // ENGINEERING",
      overviewLabel: "01 // GOAL & CONTEXT",
      overviewTitle: "The Problem",
      architectureLabel: "02 // ARCHITECTURE",
      architectureTitle: "System Structure",
      challengesLabel: "03 // TECHNICAL CHALLENGES",
      challengesTitle: "Real Production Constraints",
      decisionsLabel: "04 // ENGINEERING DECISIONS",
      decisionsTitle: "Trade-offs & Solutions",
      stackLabel: "TECH STACK",
      yearLabel: "YEAR",
      statusLabel: "STATUS",
      visitLive: "Open Live Site",
      viewCode: "View Source on GitHub",
    },
    timeline: [
      { year: "2026", title: "Architecture & Complex Projects", desc: "Developing robust projects like a SaaS HelpDesk and server-driven modular architectures. Exploring message brokering with Kafka and containerization with Docker." },
      { year: "2025", title: "Full Stack Immersion", desc: "Working as a contractor (PJ) and deepening knowledge in the Java ecosystem (Spring Boot, Hibernate) on the backend, paired with modern frameworks like React, Next.js, and Angular on the frontend." },
      { year: "2024", title: "Fundamentals & Logic", desc: "Started my degree in Systems Analysis and Development (ADS). Focused on consolidating data structures, algorithms, and computer science fundamentals." },
      { year: "2023", title: "Web Fundamentals", desc: "Deep dive into structural Front-end development. Mastering HTML, CSS, and vanilla JavaScript to build early static interfaces." },
      { year: "2022", title: "First Contact", desc: "The beginning of the journey. First interactions with programming logic and core algorithm fundamentals." }
    ],
    // CONTACT SECTION
    contactSubtitle: "SYSTEM_CONNECT",
    contactTitle: "Let's Build Something?",
    contactDesc: "Have an innovative idea, a project opportunity, or need to scale your system? My terminal is open for new connections.",
    btnWhatsapp: "Initialize Direct Link",
    waMessage: "Hi Luiz! I saw your portfolio and would like to chat about an opportunity/project.",
    btnEmail: "E-mail",
    contactUi: {
      statusBadge: "OPEN FOR PROJECTS & CONTRACTS",
      directLabel: "DIRECT LINK // WHATSAPP",
      encryptedNote: "Protected routing via Route Handler to prevent scraping.",
      channelsLabel: "AVAILABLE CHANNELS",
      protocol: "HTTPS // DIRECT",
      integrity: "AVAILABILITY VERIFIED",
      footerRole: "LUIZ EDUARDO // FULL STACK ENGINEER",
      footerBuilt: "NEXT.JS 15 · TYPESCRIPT · THREE.JS · GSAP",
      footerStatus: "ALL SYSTEMS NOMINAL",
      backToTopAria: "Back to top",
    },

    headers: {
      projects: { step: "01", subtitle: "SCALE_ARCHITECTURE", title: "Projects & Systems", status: "PROD_ACTIVE" },
      about: { step: "02", subtitle: "SYSTEM_ORIGIN", title: "Architecture & Evolution", status: "STABLE" },
      contact: { step: "03", subtitle: "SYSTEM_CONNECT", title: "Let's Build Something?", status: "LISTENING" }
    }

  }
};

type Language = 'pt' | 'en';

interface LanguageContextType {
  lang: Language;
  t: typeof translations.pt;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Language>('pt');

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // 1. O site carregou. Vamos olhar o Local Storage primeiro.
    const storedLang = localStorage.getItem('portfolio_lang') as Language;

    if (storedLang && (storedLang === 'pt' || storedLang === 'en')) {
      // Se o usuário já escolheu antes, respeitamos a escolha dele
      setLang(storedLang);
    } else {
      // 2. Se é a primeira vez, olhamos o idioma do navegador
      const browserLang = navigator.language.toLowerCase();
      // Se o navegador estiver em inglês (en-US, en-GB, etc), mudamos para 'en'
      if (browserLang.startsWith('en')) {
        setLang('en');
        localStorage.setItem('portfolio_lang', 'en'); // Já salva a decisão
      } else {
        localStorage.setItem('portfolio_lang', 'pt'); // Salva PT como default
      }
    }

    // Libera a renderização do site agora que sabemos a língua certa
    setIsMounted(true);
  }, []);

  const toggleLang = () => {
    setLang((prev) => {
      const newLang = prev === 'pt' ? 'en' : 'pt';
      localStorage.setItem('portfolio_lang', newLang);
      return newLang;
    });
  };

  const t = translations[lang];

  // Enquanto não descobre a língua (fração de segundo), mostra uma tela preta 
  // que se mistura perfeitamente com o começo do seu Boot System.
  if (!isMounted) {
    return <div className="min-h-screen w-full bg-black" />;
  }

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};