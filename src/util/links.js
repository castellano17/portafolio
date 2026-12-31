export const DIGITAL_CARD_URL = "https://vinkard.com/noel/esmir";
export const GITHUB_URL = "https://github.com/castellano17";
export const LINKEDIN_URL = "https://www.linkedin.com/in/esmir-roque/";

const WHATSAPP_NUMBER = "50586498505";

export const getWhatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const getCvUrl = (language) =>
  language === "es" ? "/EsmirRoque_es.pdf" : "/EsmirRoque_en.pdf";
