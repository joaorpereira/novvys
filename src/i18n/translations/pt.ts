import type { Translations } from "./types";

export const pt: Translations = {
  meta: {
    title: "Novvys — Software house",
    description:
      "Software house sênior remota para EUA, Europa e Brasil. Desenvolvimento sob medida, dados e produtos digitais com qualidade — experiência em 10+ projetos.",
  },
  notFound: {
    title: "Página não encontrada",
    description: "O endereço que você acessou não existe ou foi movido. Volte ao início ou explore o blog.",
    backHome: "Ir para o início",
    backBlog: "Ver o blog",
  },
  a11y: {
    skipToContent: "Ir para o conteúdo principal",
    mainContent: "Conteúdo principal",
    socialLinks: "Redes sociais",
    heroImageAlt:
      "Ecossistema digital com laptop, código, nuvem, dados e resultados — engenharia de software Novvys",
    linkedIn: "Novvys Engineering no LinkedIn (abre em nova aba)",
    gitHub: "Novvys Engineering no GitHub (abre em nova aba)",
    instagram: "Novvys Engineering no Instagram (abre em nova aba)",
  },
  nav: {
    services: "Serviços",
    solutions: "Soluções",
    cases: "Cases",
    contact: "Contato",
    blog: "Blog",
    cta: "Falar com especialista",
  },
  header: {
    logoName: "NOVVYS",
    tagline: "Software House",
    logoAria: "Novvys Software House — Início",
    navAria: "Navegação principal",
    mobileNavAria: "Menu mobile",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    selectLanguage: "Selecionar idioma",
    languageMenu: "Idiomas disponíveis",
  },
  hero: {
    badge: "Software · Dados · UX",
    title: "Sua software house para construir o",
    titleHighlight: "futuro.",
    subtitle:
      "Somos uma software house remota formada por desenvolvedores sênior com experiência em mais de 10 projetos. Atendemos times nos EUA, Europa e Brasil com software sob medida, dados e produtos digitais de alta qualidade.",
    ctaPrimary: "Conhecer serviços",
    ctaSecondary: "Ver cases",
    highlights: [
      { value: "10+", label: "Projetos" },
      { value: "3", label: "Devs sênior" },
      { value: "100%", label: "Qualidade" },
    ],
    trustLabel: "Indicadores de confiança",
    trustBadges: [
      { title: "10+ Projetos", subtitle: "Experiência acumulada do time" },
      { title: "Time Sênior", subtitle: "Especialistas dedicados" },
      { title: "Qualidade", subtitle: "Engenharia com excelência" },
    ],
    scrollLabel: "Scroll",
    scrollAria: "Rolar para métricas",
  },
  definition: {
    title: "O que é a Novvys?",
    body: "A Novvys é uma software house remota: uma empresa de engenharia que projeta, constrói e evolui produtos digitais para times nos EUA, Europa e Brasil. Com time sênior enxuto, entregamos software sob medida, dados, nuvem e mobile de ponta a ponta — da descoberta ao go-live e à evolução contínua.",
  },
  faq: {
    sectionLabel: "Perguntas frequentes",
    title: "Dúvidas comuns sobre a Novvys",
    description:
      "Respostas diretas para quem avalia contratar uma software house sênior remota — com foco em clientes nos Estados Unidos, Europa e Brasil.",
    items: [
      {
        question: "O que faz uma software house?",
        answer:
          "Uma software house é uma empresa especializada em projetar e desenvolver software para outras organizações. Na Novvys, isso inclui descoberta, arquitetura, implementação, deploy e evolução — com accountability de um time sênior, não só alocação de horas avulsas.",
      },
      {
        question: "Quando contratar a Novvys em vez de freelancers?",
        answer:
          "Escolha a Novvys quando o problema exige ownership de ponta a ponta: arquitetura, qualidade, prazo e operação. Freelancers isolados funcionam bem para tarefas pontuais; produtos com risco técnico e integrações costumam precisar de um time coordenado.",
      },
      {
        question: "Qual stack e senioridade o time usa?",
        answer:
          "Trabalhamos principalmente com TypeScript/React, Node.js, Python, PostgreSQL e AWS, escolhendo a stack pelo problema — não por moda. O time é composto por desenvolvedores sênior com experiência em mais de 10 projetos entregues.",
      },
      {
        question: "Como funciona o engajamento e o preço?",
        answer:
          "Começamos com discovery, depois propomos projeto, sprints/retainer ou suporte contínuo. O preço é sob medida conforme escopo, integrações e prazo — sem planos SaaS genéricos. Detalhes em /services.md ou falando com a gente pelo WhatsApp.",
      },
      {
        question: "Vocês trabalham só no Brasil?",
        answer:
          "Não. Somos remote-first worldwide, com HQ em Belo Horizonte e foco principal em clientes nos Estados Unidos e na Europa (também Brasil e LatAm). Planejamos janelas de overlap com horários US e europeus. Atendemos em português, inglês e espanhol.",
      },
      {
        question: "Quanto tempo leva um projeto típico?",
        answer:
          "Discovery costuma ser curto (dias a poucas semanas). MVPs e incrementos de produto geralmente avançam em sprints semanais ou quinzenais. O prazo total depende do escopo — alinhamos marcos antes de iniciar.",
      },
      {
        question: "Quais tipos de produto vocês já entregaram?",
        answer:
          "Entre os cases públicos estão MFCheck (fintech de crédito e compliance), Climatebase (empregos em clima) e Climate Week Network (rede global de Climate Weeks). Também construímos sistemas internos, APIs e plataformas de dados.",
      },
    ],
  },
  clients: {
    label: "Tecnologias que dominamos",
  },
  stats: {
    ariaLabel: "Métricas da empresa",
    items: [
      { label: "Projetos entregues" },
      { label: "Desenvolvedores sênior" },
      { label: "Foco em qualidade" },
    ],
  },
  services: {
    sectionLabel: "O que fazemos",
    title: "Software house enxuta para empresas que valorizam qualidade",
    description:
      "Time sênior de desenvolvedores com experiência em 10+ projetos. Combinamos engenharia de software, dados e design para entregar produtos digitais com expertise e atenção aos detalhes.",
    learnMore: "Saiba mais sobre",
    items: [
      {
        title: "Desenvolvimento de Software",
        description:
          "Aplicações web e sistemas corporativos sob medida, construídos para escalar.",
      },
      {
        title: "Aplicações Mobile",
        description: "Apps nativos e híbridos com performance e UX de alto nível.",
      },
      {
        title: "Infraestrutura e Nuvem",
        description: "Arquitetura cloud, DevOps e infraestrutura resiliente e segura.",
      },
      {
        title: "Integrações e APIs",
        description:
          "Conectamos sistemas, automatizamos fluxos e criamos ecossistemas digitais.",
      },
      {
        title: "Dados & Inteligência",
        description:
          "Pipelines de dados, analytics e IA aplicada para decisões estratégicas.",
      },
      {
        title: "Suporte & Evolução",
        description:
          "Manutenção contínua, monitoramento e evolução dos seus produtos digitais.",
      },
    ],
  },
  cases: {
    sectionLabel: "Projetos",
    title: "Produtos que desenvolvemos",
    viewAll: "Ver projetos",
    viewCase: "Visitar projeto",
    items: [
      {
        tag: "Fintech",
        title: "MFCheck",
        description:
          "Plataforma de crédito, risco e compliance com consultas CPF/CNPJ, score inteligente e relatórios para decisões de crédito.",
        url: "https://www.mfcheck.com.br/",
      },
      {
        tag: "Clima",
        title: "Climatebase",
        description:
          "Plataforma global de empregos e talentos em clima, conectando profissionais a oportunidades no setor de sustentabilidade.",
        url: "https://climatebase.org/",
      },
      {
        tag: "Clima",
        title: "Climate Week Network",
        description:
          "Rede global que conecta Climate Weeks em cidades do mundo todo, com calendário de eventos e ferramentas para organizadores.",
        url: "https://climateweeknetwork.org/",
      },
    ],
  },
  process: {
    sectionLabel: "Como trabalhamos",
    title: "Um processo ágil, transparente e eficiente",
    ariaLabel: "Nosso processo de trabalho",
    steps: [
      {
        title: "Descoberta",
        description: "Entendemos profundamente o seu negócio, desafios e objetivos.",
      },
      {
        title: "Planejamento",
        description: "Definimos arquitetura, roadmap e entregas incrementais.",
      },
      {
        title: "Desenvolvimento",
        description: "Sprints ágeis com entregas contínuas e feedback constante.",
      },
      {
        title: "Entrega",
        description: "Deploy seguro, testes rigorosos e go-live acompanhado.",
      },
      {
        title: "Evolução",
        description: "Monitoramento, otimização e evolução contínua do produto.",
      },
    ],
  },
  cta: {
    title: "Vamos construir algo incrível juntos?",
    subtitle:
      "Fale com nosso time sênior e descubra como podemos ajudar sua empresa com software de qualidade, feito por quem entende de engenharia.",
    button: "Falar com especialista",
    ariaLabel: "Entre em contato",
  },
  footer: {
    desc: "Software house remota com time sênior — EUA, Europa e Brasil. Experiência em 10+ projetos e foco em qualidade em cada entrega.",
    navigation: "Navegação",
    services: "Serviços",
    solutions: "Soluções",
    contact: "Contato",
    location: "Remoto worldwide · HQ Belo Horizonte, Brasil",
    copyright: "Novvys Engineering. Todos os direitos reservados.",
    privacy: "Política de Privacidade",
    terms: "Termos de Uso",
    logoAria: "Novvys Software House",
    llmsTxt: "llms.txt",
    servicesMd: "Serviços & engajamento",
    serviceLinks: [
      "Desenvolvimento de Software",
      "Aplicações Mobile",
      "Infraestrutura e Nuvem",
      "Integrações e APIs",
      "Dados & Inteligência",
      "Suporte & Evolução",
    ],
    solutionLinks: [
      "Fintech",
      "Logística",
      "Saúde",
      "E-commerce",
      "Educação",
      "Indústria",
    ],
  },
  whatsapp: {
    ariaLabel: "Falar no WhatsApp",
    message: "Oi João, vim pelo site da Novvys e gostaria de conversar sobre um projeto.",
  },
  consent: {
    ariaLabel: "Consentimento de cookies",
    title: "Mensuração de anúncios",
    body: "Com sua permissão, usamos o Google Ads para medir se um anúncio levou a um clique no WhatsApp. Isso grava identificadores de anúncio neste navegador; não usamos para personalizar anúncios. Você pode mudar a escolha quando quiser em “Preferências de cookies”, no rodapé.",
    accept: "Aceitar mensuração",
    reject: "Recusar",
    manage: "Preferências de cookies",
  },
  blog: {
    sectionLabel: "Conteúdo & Insights",
    title: "Blog Novvys",
    description:
      "Artigos sobre engenharia de software, arquitetura, dados e melhores práticas para times que querem construir produtos digitais de alto impacto.",
    readMore: "Ler artigo",
    readMinutes: "min de leitura",
    backToBlog: "Voltar ao blog",
    publishedOn: "Publicado em",
    updatedOn: "Atualizado em",
    by: "por",
    authorRole: "Engenharia de software · Novvys",
    allPosts: "Todos os artigos",
    noPostsFound: "Nenhum artigo encontrado.",
    metaTitle: "Blog — Novvys Engineering",
    metaDescription:
      "Artigos sobre engenharia de software, arquitetura, dados e tecnologia para times que constroem produtos digitais de alto impacto.",
    postMetaTitle: (title: string) => `${title} — Novvys Blog`,
  },
};
