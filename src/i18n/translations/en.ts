import type { Translations } from "../types";

export const en: Translations = {
  meta: {
    title: "Novvys — Software house",
    description:
      "Senior remote software house for the US, Europe, and Brazil. Custom software, data platforms, and digital products — experience across 10+ projects.",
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
      "We are a remote-first software house of senior developers with experience across 10+ projects. We partner with teams in the US, Europe, and Brazil on custom software, data platforms, and digital products.",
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
  definition: {
    title: "What is Novvys?",
    body: "Novvys is a remote-first software house: an engineering company that designs, builds, and evolves digital products for teams in the United States, Europe, and Brazil. With a lean senior team, we deliver custom software, data, cloud, and mobile end to end — from discovery through go-live and ongoing evolution.",
  },
  faq: {
    sectionLabel: "FAQ",
    title: "Common questions about Novvys",
    description:
      "Straight answers for teams evaluating a senior remote software house — focused on clients in the United States, Europe, and Brazil.",
    items: [
      {
        question: "What does a software house do?",
        answer:
          "A software house designs and builds software for other organizations. At Novvys that means discovery, architecture, implementation, deploy, and evolution — with a senior team accountable for outcomes, not just ad-hoc hours.",
      },
      {
        question: "When should we hire Novvys instead of freelancers?",
        answer:
          "Choose Novvys when you need end-to-end ownership: architecture, quality, timeline, and operations. Freelancers work well for narrow tasks; products with technical risk and integrations usually need a coordinated team.",
      },
      {
        question: "What stack and seniority do you use?",
        answer:
          "We mainly use TypeScript/React, Node.js, Python, PostgreSQL, and AWS, choosing the stack for the problem — not the trend. The team is senior engineers with experience across 10+ shipped projects.",
      },
      {
        question: "How do engagement and pricing work?",
        answer:
          "We start with discovery, then propose a project, sprint/retainer capacity, or ongoing support. Pricing is custom based on scope, integrations, and timeline — no generic SaaS plans. See /services.md or reach out to us on WhatsApp.",
      },
      {
        question: "Do you only work in Brazil?",
        answer:
          "No. We are remote-first worldwide, with HQ in Belo Horizonte and a primary focus on clients in the United States and Europe (also Brazil and LatAm). We plan overlap windows for US and European business hours. We work in Portuguese, English, and Spanish.",
      },
      {
        question: "How long does a typical project take?",
        answer:
          "Discovery is usually short (days to a few weeks). MVPs and product increments move in weekly or biweekly sprints. Overall timeline depends on scope — we align milestones before kickoff.",
      },
      {
        question: "What kinds of products have you shipped?",
        answer:
          "Public cases include MFCheck (fintech credit/compliance), Climatebase (climate jobs), and Climate Week Network (global Climate Weeks). We also build internal systems, APIs, and data platforms.",
      },
    ],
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
    desc: "Remote senior software house serving the US, Europe, and Brazil. Experience across 10+ projects with a focus on quality in every delivery.",
    navigation: "Navigation",
    services: "Services",
    solutions: "Solutions",
    contact: "Contact",
    location: "Remote worldwide · HQ Belo Horizonte, Brazil",
    copyright: "Novvys Engineering. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    logoAria: "Novvys Software House",
    llmsTxt: "llms.txt",
    servicesMd: "Services & engagement",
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
  whatsapp: {
    ariaLabel: "Chat on WhatsApp",
    message: "Hi João, I came from the Novvys website and would like to talk about a project.",
  },
  consent: {
    ariaLabel: "Cookie consent",
    title: "Ad measurement",
    body: "With your permission, we use Google Ads to measure whether an ad led to a WhatsApp click. This stores ad identifiers in this browser; we do not use it to personalize ads. You can change your choice anytime under “Cookie preferences” in the footer.",
    accept: "Allow measurement",
    reject: "Decline",
    manage: "Cookie preferences",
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
    updatedOn: "Updated on",
    by: "by",
    authorRole: "Software engineering · Novvys",
    allPosts: "All articles",
    noPostsFound: "No articles found.",
    metaTitle: "Blog — Novvys Engineering",
    metaDescription:
      "Articles on software engineering, architecture, data, and technology for teams building high-impact digital products.",
    postMetaTitle: (title: string) => `${title} — Novvys Blog`,
  },
};
