import type { Locale } from "../i18n/config";
import type { FaqItem } from "./faq";

const stackFaqs: Record<Locale, FaqItem[]> = {
  pt: [
    {
      question: "O que é stack tecnológica de um produto?",
      answer:
        "É o conjunto de linguagens, frameworks, bancos de dados e infraestrutura usados para construir e operar o produto. A escolha afeta velocidade de entrega, custo de contratação, risco operacional e capacidade de escala.",
    },
    {
      question: "Devo começar com microsserviços?",
      answer:
        "Na maioria dos produtos novos, não. Um monólito bem estruturado costuma ser mais rápido e barato no início. Microsserviços entram quando há domínios claros, times independentes e necessidade real de deploy separado.",
    },
    {
      question: "Como a Novvys escolhe stack com clientes?",
      answer:
        "Partimos do problema, do conhecimento do time, do ecossistema de contratação e do custo total — não só do primeiro sprint. A recomendação vira critérios explícitos antes do primeiro commit.",
    },
    {
      question: "Qual stack a Novvys usa com frequência?",
      answer:
        "Combinamos com frequência TypeScript/React, Node.js, PostgreSQL e AWS, ajustando por domínio (dados, mobile, integrações). A stack muda quando o problema exige — não por hype.",
    },
  ],
  en: [
    {
      question: "What is a product tech stack?",
      answer:
        "It is the set of languages, frameworks, databases, and infrastructure used to build and run the product. The choice affects delivery speed, hiring cost, operational risk, and ability to scale.",
    },
    {
      question: "Should we start with microservices?",
      answer:
        "For most new products, no. A well-structured monolith is usually faster and cheaper early on. Microservices make sense when domains are clear, teams are independent, and separate deploys are truly needed.",
    },
    {
      question: "How does Novvys choose a stack with clients?",
      answer:
        "We start from the problem, team skills, hiring ecosystem, and total cost — not just the first sprint. The recommendation becomes explicit criteria before the first commit.",
    },
    {
      question: "What stack does Novvys use often?",
      answer:
        "We often combine TypeScript/React, Node.js, PostgreSQL, and AWS, adjusting for domain needs (data, mobile, integrations). The stack changes when the problem demands it — not for hype.",
    },
  ],
  es: [
    {
      question: "¿Qué es el stack tecnológico de un producto?",
      answer:
        "Es el conjunto de lenguajes, frameworks, bases de datos e infraestructura usados para construir y operar el producto. La elección afecta velocidad de entrega, costo de contratación, riesgo operativo y capacidad de escala.",
    },
    {
      question: "¿Debo empezar con microservicios?",
      answer:
        "En la mayoría de productos nuevos, no. Un monolito bien estructurado suele ser más rápido y barato al inicio. Los microservicios entran cuando hay dominios claros, equipos independientes y necesidad real de deploy separado.",
    },
    {
      question: "¿Cómo elige Novvys el stack con clientes?",
      answer:
        "Partimos del problema, del conocimiento del equipo, del ecosistema de contratación y del costo total — no solo del primer sprint. La recomendación se vuelve criterios explícitos antes del primer commit.",
    },
    {
      question: "¿Qué stack usa Novvys con frecuencia?",
      answer:
        "Combinamos con frecuencia TypeScript/React, Node.js, PostgreSQL y AWS, ajustando por dominio (datos, mobile, integraciones). El stack cambia cuando el problema lo exige — no por moda.",
    },
  ],
};

const microFaqs: Record<Locale, FaqItem[]> = {
  pt: [
    {
      question: "Quando microsserviços valem a pena?",
      answer:
        "Quando há limites de domínio claros, times que precisam publicar de forma independente e gargalos reais de escala ou organização. Sem isso, a complexidade operacional costuma superar o benefício.",
    },
    {
      question: "Monólito é arquitetura atrasada?",
      answer:
        "Não. Muitos produtos de sucesso começaram — e seguem — como monólitos bem modulados. O problema é o monólito desestruturado, não a unidade de deploy única.",
    },
    {
      question: "Qual o primeiro passo antes de migrar?",
      answer:
        "Mapear domínios, custos de coordenação e o que realmente precisa de ciclo de release próprio. Só então extrair serviços com contratos claros e observabilidade.",
    },
  ],
  en: [
    {
      question: "When are microservices worth it?",
      answer:
        "When domain boundaries are clear, teams need independent releases, and there are real scale or org bottlenecks. Without that, operational complexity usually outweighs the benefit.",
    },
    {
      question: "Is a monolith outdated architecture?",
      answer:
        "No. Many successful products started — and still run — as well-modularized monoliths. The problem is an unstructured monolith, not a single deployable unit.",
    },
    {
      question: "What is the first step before migrating?",
      answer:
        "Map domains, coordination costs, and what truly needs its own release cycle. Only then extract services with clear contracts and observability.",
    },
  ],
  es: [
    {
      question: "¿Cuándo valen la pena los microservicios?",
      answer:
        "Cuando hay límites de dominio claros, equipos que necesitan publicar de forma independiente y cuellos de botella reales de escala u organización. Sin eso, la complejidad operativa suele superar el beneficio.",
    },
    {
      question: "¿Un monolito es arquitectura atrasada?",
      answer:
        "No. Muchos productos exitosos empezaron — y siguen — como monolitos bien modulados. El problema es el monolito desestructurado, no la unidad de deploy única.",
    },
    {
      question: "¿Cuál es el primer paso antes de migrar?",
      answer:
        "Mapear dominios, costos de coordinación y qué necesita realmente un ciclo de release propio. Solo entonces extraer servicios con contratos claros y observabilidad.",
    },
  ],
};

const faqsBySlug: Record<string, Record<Locale, FaqItem[]>> = {
  "como-escolher-stack-tecnologica-para-seu-produto": stackFaqs,
  "arquitetura-de-microsservicos-quando-faz-sentido": microFaqs,
};

export function getPostFaqs(slug: string, locale: Locale): FaqItem[] {
  return faqsBySlug[slug]?.[locale] ?? [];
}
