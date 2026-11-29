export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
    backBlog: string;
  };
  a11y: {
    skipToContent: string;
    mainContent: string;
    socialLinks: string;
    heroImageAlt: string;
    linkedIn: string;
    gitHub: string;
    instagram: string;
  };
  nav: {
    services: string;
    solutions: string;
    cases: string;
    contact: string;
    blog: string;
    cta: string;
  };
  header: {
    logoName: string;
    tagline: string;
    logoAria: string;
    navAria: string;
    mobileNavAria: string;
    openMenu: string;
    closeMenu: string;
    selectLanguage: string;
    languageMenu: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    highlights: { value: string; label: string }[];
    trustLabel: string;
    trustBadges: { title: string; subtitle: string }[];
    scrollLabel: string;
    scrollAria: string;
  };
  definition: {
    title: string;
    body: string;
  };
  faq: {
    sectionLabel: string;
    title: string;
    description: string;
    items: { question: string; answer: string }[];
  };
  clients: {
    label: string;
  };
  stats: {
    ariaLabel: string;
    items: { label: string }[];
  };
  services: {
    sectionLabel: string;
    title: string;
    description: string;
    learnMore: string;
    items: { title: string; description: string }[];
  };
  cases: {
    sectionLabel: string;
    title: string;
    viewAll: string;
    viewCase: string;
    items: { tag: string; title: string; description: string; url: string }[];
  };
  process: {
    sectionLabel: string;
    title: string;
    ariaLabel: string;
    steps: { title: string; description: string }[];
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
    ariaLabel: string;
  };
  footer: {
    desc: string;
    navigation: string;
    services: string;
    solutions: string;
    contact: string;
    location: string;
    copyright: string;
    privacy: string;
    terms: string;
    logoAria: string;
    llmsTxt: string;
    servicesMd: string;
    serviceLinks: string[];
    solutionLinks: string[];
  };
  whatsapp: {
    ariaLabel: string;
    message: string;
  };
  consent: {
    ariaLabel: string;
    title: string;
    body: string;
    accept: string;
    reject: string;
    manage: string;
  };
  blog: {
    sectionLabel: string;
    title: string;
    description: string;
    readMore: string;
    readMinutes: string;
    backToBlog: string;
    publishedOn: string;
    updatedOn: string;
    by: string;
    authorRole: string;
    allPosts: string;
    noPostsFound: string;
    metaTitle: string;
    metaDescription: string;
    postMetaTitle: (title: string) => string;
  };
}
