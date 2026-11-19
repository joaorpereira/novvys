import type { Translations } from "../types";

export const en: Translations = {
  meta: {
    title: "Novvys — Software house",
    description:
      "Senior software house in Belo Horizonte. Custom software, data platforms, and digital products — experience across 10+ projects.",
  },
  notFound: {
    title: "Page not found",
    description: "The address you requested does not exist or has moved. Head home or browse the blog.",
    backHome: "Go to homepage",
    backBlog: "View the blog",
  },
  a11y: {
    skipToContent: "Skip to main content",
    mainContent: "Main content",
    socialLinks: "Social media",
    heroImageAlt:
      "Digital ecosystem with laptop, code, cloud, data, and results — Novvys software engineering",
    linkedIn: "Novvys Engineering on LinkedIn (opens in a new tab)",
    gitHub: "Novvys Engineering on GitHub (opens in a new tab)",
    instagram: "Novvys Engineering on Instagram (opens in a new tab)",
  },
  nav: {
    services: "Services",
    solutions: "Solutions",
    cases: "Cases",
    contact: "Contact",
    blog: "Blog",
    cta: "Talk to an expert",
  },
  header: {
    logoName: "NOVVYS",
    tagline: "Software House",
    logoAria: "Novvys Software House — Home",
    navAria: "Main navigation",
    mobileNavAria: "Mobile menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    selectLanguage: "Select language",
    languageMenu: "Available languages",
  },
  hero: {
    badge: "Software · Data · UX",
    title: "Your software house to build the",
    titleHighlight: "future.",
    subtitle:
      "We are an emerging software house: senior developers with experience across 10+ projects. We deliver custom software, data platforms, and digital products with technical expertise and a focus on quality.",
    ctaPrimary: "Explore services",
    ctaSecondary: "View cases",
    highlights: [
      { value: "10+", label: "Projects" },
      { value: "3", label: "Senior devs" },
      { value: "100%", label: "Quality" },
    ],
    trustLabel: "Trust indicators",
    trustBadges: [
      { title: "10+ Projects", subtitle: "Collective team experience" },
      { title: "Senior Team", subtitle: "Dedicated specialists" },
      { title: "Quality", subtitle: "Engineering excellence" },
    ],
    scrollLabel: "Scroll",
    scrollAria: "Scroll to metrics",
  },
  clients: {
    label: "Technologies we master",
  },
  stats: {
    ariaLabel: "Company metrics",
    items: [
      { label: "Projects delivered" },
      { label: "Senior developers" },
      { label: "Quality focus" },
    ],
  },
  services: {
    sectionLabel: "What we do",
    title: "A lean software house for companies that value quality",
    description:
      "A senior team of developers with experience across 10+ projects. We combine software engineering, data, and design to deliver digital products with expertise and attention to detail.",
    learnMore: "Learn more about",
    items: [
      {
        title: "Software Development",
        description: "Custom web applications and enterprise systems built to scale.",
      },
      {
        title: "Mobile Applications",
        description: "Native and hybrid apps with high-performance UX.",
      },
      {
        title: "Cloud Infrastructure",
        description: "Cloud architecture, DevOps, and resilient secure infrastructure.",
      },
      {
        title: "Integrations & APIs",
        description: "We connect systems, automate workflows, and build digital ecosystems.",
      },
      {
        title: "Data & Intelligence",
        description: "Data pipelines, analytics, and applied AI for strategic decisions.",
      },
      {
        title: "Support & Evolution",
        description: "Continuous maintenance, monitoring, and product evolution.",
      },
    ],
  },
  cases: {
    sectionLabel: "Projects",
    title: "Products we've built",
    viewAll: "View projects",
    viewCase: "Visit project",
    items: [
      {
        tag: "Fintech",
        title: "MFCheck",
        description:
          "Credit, risk, and compliance platform with CPF/CNPJ lookups, intelligent scoring, and reports for credit decisions.",
        url: "https://www.mfcheck.com.br/",
      },
      {
        tag: "Climate",
        title: "Climatebase",
        description:
          "Global climate jobs platform connecting professionals with sustainability career opportunities worldwide.",
        url: "https://climatebase.org/",
      },
      {
        tag: "Climate",
        title: "Climate Week Network",
        description:
          "Global network connecting Climate Weeks across cities worldwide, with event calendars and tools for organizers.",
        url: "https://climateweeknetwork.org/",
      },
    ],
  },
  process: {
    sectionLabel: "How we work",
    title: "An agile, transparent, and efficient process",
    ariaLabel: "Our work process",
    steps: [
      {
        title: "Discovery",
        description: "We deeply understand your business, challenges, and goals.",
      },
      {
        title: "Planning",
        description: "We define architecture, roadmap, and incremental deliveries.",
      },
      {
        title: "Development",
        description: "Agile sprints with continuous delivery and constant feedback.",
      },
      {
        title: "Delivery",
        description: "Secure deployment, rigorous testing, and supported go-live.",
      },
      {
        title: "Evolution",
        description: "Monitoring, optimization, and continuous product improvement.",
      },
    ],
  },
  cta: {
    title: "Let's build something incredible together?",
    subtitle:
      "Talk to our senior team and discover how we can help your company with quality software built by engineers who care about craft.",
    button: "Talk to an expert",
    ariaLabel: "Get in touch",
  },
  footer: {
    desc: "Software house in Belo Horizonte with a senior team of developers. Experience across 10+ projects with a focus on quality in every delivery.",
    navigation: "Navigation",
    services: "Services",
    solutions: "Solutions",
    contact: "Contact",
    location: "Belo Horizonte, Brazil",
    copyright: "Novvys Engineering. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    logoAria: "Novvys Software House",
    serviceLinks: [
      "Software Development",
      "Mobile Applications",
      "Cloud Infrastructure",
      "Integrations & APIs",
      "Data & Intelligence",
      "Support & Evolution",
    ],
    solutionLinks: [
      "Fintech",
      "Logistics",
      "Healthcare",
      "E-commerce",
      "Education",
      "Industry",
    ],
  },
  blog: {
    sectionLabel: "Content & Insights",
    title: "Novvys Blog",
    description:
      "Articles on software engineering, architecture, data, and best practices for teams building high-impact digital products.",
    readMore: "Read article",
    readMinutes: "min read",
    backToBlog: "Back to blog",
    publishedOn: "Published on",
    by: "by",
    allPosts: "All articles",
    noPostsFound: "No articles found.",
    metaTitle: "Blog — Novvys Engineering",
    metaDescription:
      "Articles on software engineering, architecture, data, and technology for teams building high-impact digital products.",
    postMetaTitle: (title: string) => `${title} — Novvys Blog`,
  },
};
