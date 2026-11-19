import { DEPLOY_SITE } from "../../deploy.config.mjs";

export const SITE = {
  name: "Novvys",
  legalName: "Novvys Engineering",
  tagline: "Software House",
  url: DEPLOY_SITE,
  email: "joao@novvys.com",
  phone: "+5531987010072",
  twitterHandle: "@novvys",
  location: {
    city: "Belo Horizonte",
    region: "MG",
    country: "BR",
  },
  /** Markets we actively serve (HQ remains Belo Horizonte). */
  markets: ["United States", "Europe", "Brazil"] as const,
  projectsDelivered: 10,
} as const;

export const localeOgLocale = {
  pt: "pt_BR",
  en: "en_US",
  es: "es_ES",
} as const;
