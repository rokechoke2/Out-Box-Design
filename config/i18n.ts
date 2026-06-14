import type { Localized, SectionId } from "./site.types";

interface UiStrings {
  nav: Record<SectionId, Localized>;
  languageToggle: {
    label: Localized;
  };
  menu: {
    open: Localized;
    close: Localized;
  };
  whatsapp: {
    cta: Localized;
    aria: Localized;
  };
  offerings: {
    viewAll: Localized;
    viewMore: Localized;
  };
  hero: {
    secondaryCta: Localized;
  };
  portfolio: {
    viewProject: Localized;
  };
  portfolioDetail: {
    back: Localized;
    challenge: Localized;
    gallery: Localized;
    behance: Localized;
    ctaTitle: Localized;
    ctaText: Localized;
    cta: Localized;
    whatsappMessage: Localized;
  };
  offeringDetail: {
    back: Localized;
    addToCart: Localized;
    requestService: Localized;
    whatsappIntro: Localized;
  };
  contact: {
    phone: Localized;
    email: Localized;
    address: Localized;
    hours: Localized;
    detailsTitle: Localized;
    formTitle: Localized;
    nameLabel: Localized;
    namePlaceholder: Localized;
    messageLabel: Localized;
    messagePlaceholder: Localized;
    submit: Localized;
  };
  footer: {
    rights: Localized;
    follow: Localized;
    sections: Localized;
    legal: Localized;
    privacy: Localized;
    terms: Localized;
    cookies: Localized;
    designedBy: Localized;
    agencyTagline: Localized;
  };
}

export const ui: UiStrings = {
  nav: {
    hero: { es: "Inicio", en: "Home" },
    offerings: { es: "Servicios", en: "Services" },
    portfolio: { es: "Portfolio", en: "Portfolio" },
    about: { es: "Estudio", en: "Studio" },
    contact: { es: "Contacto", en: "Contact" },
  },
  languageToggle: {
    label: { es: "Cambiar idioma", en: "Switch language" },
  },
  menu: {
    open: { es: "Abrir menú", en: "Open menu" },
    close: { es: "Cerrar menú", en: "Close menu" },
  },
  whatsapp: {
    cta: { es: "Escribinos por WhatsApp", en: "Message us on WhatsApp" },
    aria: { es: "Abrir chat de WhatsApp", en: "Open WhatsApp chat" },
  },
  offerings: {
    viewAll: { es: "Ver todos los servicios", en: "View all services" },
    viewMore: { es: "Ver más", en: "Learn more" },
  },
  hero: {
    secondaryCta: { es: "Ver portfolio", en: "View portfolio" },
  },
  portfolio: {
    viewProject: { es: "Ver proyecto", en: "View project" },
  },
  portfolioDetail: {
    back: { es: "Volver al portfolio", en: "Back to portfolio" },
    challenge: { es: "El proyecto", en: "The project" },
    gallery: { es: "Galería", en: "Gallery" },
    behance: { es: "Ver más en Behance", en: "See more on Behance" },
    ctaTitle: {
      es: "¿Tu marca puede ser la próxima?",
      en: "Could your brand be next?",
    },
    ctaText: {
      es: "Diseñamos identidades como esta de principio a fin. Contanos tu proyecto.",
      en: "We design identities like this from start to finish. Tell us about your project.",
    },
    cta: { es: "Quiero algo así", en: "I want something like this" },
    whatsappMessage: {
      es: "¡Hola Out.Box! Vi el proyecto de {project} y quiero algo así para mi marca.",
      en: "Hi Out.Box! I saw the {project} project and I'd like something like that for my brand.",
    },
  },
  offeringDetail: {
    back: { es: "Volver", en: "Back" },
    addToCart: { es: "Agregar al carrito", en: "Add to cart" },
    requestService: { es: "Solicitar servicio", en: "Request service" },
    whatsappIntro: { es: "¡Hola! Me interesa:", en: "Hi! I'm interested in:" },
  },
  contact: {
    phone: { es: "Teléfono", en: "Phone" },
    email: { es: "Email", en: "Email" },
    address: { es: "Dirección", en: "Address" },
    hours: { es: "Horarios", en: "Hours" },
    detailsTitle: { es: "Hablemos", en: "Let's talk" },
    formTitle: { es: "Contanos tu proyecto", en: "Tell us about your project" },
    nameLabel: { es: "Nombre", en: "Name" },
    namePlaceholder: { es: "¿Cómo te llamás?", en: "What's your name?" },
    messageLabel: { es: "Mensaje", en: "Message" },
    messagePlaceholder: {
      es: "Contanos sobre tu marca o proyecto…",
      en: "Tell us about your brand or project…",
    },
    submit: { es: "Enviar por WhatsApp", en: "Send via WhatsApp" },
  },
  footer: {
    rights: { es: "Todos los derechos reservados.", en: "All rights reserved." },
    follow: { es: "Seguinos", en: "Follow us" },
    sections: { es: "Secciones", en: "Sections" },
    legal: { es: "Legal", en: "Legal" },
    privacy: { es: "Privacidad", en: "Privacy" },
    terms: { es: "Términos", en: "Terms" },
    cookies: { es: "Cookies", en: "Cookies" },
    designedBy: { es: "Diseñado por", en: "Designed by" },
    agencyTagline: {
      es: "Agencia de Desarrollo de Software",
      en: "Software Development Agency",
    },
  },
};
