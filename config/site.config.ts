import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://outboxdesign.com",
    defaultLocale: "es",
  },
  business: {
    name: "Out.Box Design Studio",
    legalName: "Out.Box Design Studio",
    logoText: "OUT.BOX",
    logo: "/outbox-logo.png",
    phone: "+54 9 2901 30-9535",
    whatsapp: "5492901309535",
    instagram: "out.box.design",
    behance: "outboxdesign2",
  },
  brand: {
    headingFont: "Space Grotesk",
    bodyFont: "Space Grotesk",
  },
  sections: ["hero", "offerings", "portfolio", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Estudio de diseño gráfico",
      en: "Graphic design studio",
    },
    title: {
      es: "Sin reglas. Sin límites. Tu marca, fuera de la caja.",
      en: "No rules. No limits. Your brand, out of the box.",
    },
    subtitle: {
      es: "Diseñamos identidades visuales que rompen el molde: portadas, redes y marcas que se ven distintas y se recuerdan.",
      en: "We craft visual identities that break the mold: covers, social and brands that look different and stick.",
    },
    ctaText: {
      es: "Empezá tu proyecto",
      en: "Start your project",
    },
  },
  offerings: {
    kind: "services",
    title: {
      es: "Servicios",
      en: "Services",
    },
    subtitle: {
      es: "Lo que hacemos para que tu marca pegue fuerte.",
      en: "What we do to make your brand hit hard.",
    },
    items: [
      {
        name: { es: "Portadas", en: "Covers" },
        description: {
          es: "Portadas y artes que frenan el scroll y te dan identidad propia en cada pieza.",
          en: "Covers and artwork that stop the scroll and give every piece its own identity.",
        },
        icon: "cover",
      },
      {
        name: { es: "Redes sociales", en: "Social media" },
        description: {
          es: "Contenido y plantillas con estilo consistente para que tu feed se vea pro.",
          en: "Content and templates with a consistent style so your feed looks pro.",
        },
        icon: "social",
      },
      {
        name: { es: "Identidad visual", en: "Visual identity" },
        description: {
          es: "Logo, paleta y tipografía: el sistema completo que hace única a tu marca.",
          en: "Logo, palette and type: the full system that makes your brand unique.",
        },
        icon: "identity",
      },
      {
        name: { es: "Construcción de marca", en: "Brand building" },
        description: {
          es: "Estrategia y diseño de punta a punta para construir una marca sólida desde cero.",
          en: "End-to-end strategy and design to build a solid brand from scratch.",
        },
        icon: "brand",
      },
    ],
  },
  portfolio: {
    eyebrow: {
      es: "Portfolio",
      en: "Portfolio",
    },
    title: {
      es: "Marcas que ya rompieron el molde",
      en: "Brands that already broke the mold",
    },
    subtitle: {
      es: "Una selección de identidades visuales que diseñamos de principio a fin.",
      en: "A selection of visual identities we designed from start to finish.",
    },
    projects: [
      {
        name: "Frumento",
        slug: "frumento",
        category: {
          es: "Identidad visual · Panadería",
          en: "Visual identity · Bakery",
        },
        summary: {
          es: "Una identidad rústica y artesanal para una panadería & focaccería.",
          en: "A rustic, artisanal identity for a bakery & focacceria.",
        },
        body: {
          es: [
            "Frumento necesitaba una marca que transmitiera lo artesanal del pan de masa madre sin caer en lo genérico. Diseñamos un logotipo con la espiga y el monograma F, una paleta de verdes profundos, bordó y crema, y una textura impresa que se siente hecha a mano.",
            "Llevamos el sistema a todo el universo de la marca: packaging, posavasos, tarjetas y piezas para redes, manteniendo una coherencia que hace que cada punto de contacto se reconozca de inmediato.",
          ],
          en: [
            "Frumento needed a brand that conveyed the craft of sourdough without feeling generic. We designed a wordmark with a wheat spike and the F monogram, a palette of deep greens, burgundy and cream, and a printed texture that feels handmade.",
            "We rolled the system across the whole brand universe: packaging, coasters, cards and social pieces, keeping a consistency that makes every touchpoint instantly recognizable.",
          ],
        },
        image: "/portfolio/frumento/cover.png",
        gallery: [
          "/portfolio/frumento/01.png",
          "/portfolio/frumento/02.png",
          "/portfolio/frumento/03.png",
        ],
        url: "https://www.behance.net/outboxdesign2",
      },
      {
        name: "By Erica",
        slug: "by-erica",
        category: {
          es: "Marca & packaging · Café de especialidad",
          en: "Brand & packaging · Specialty coffee",
        },
        summary: {
          es: "Marca y packaging para un café de especialidad, origen por origen.",
          en: "Brand and packaging for a specialty coffee, origin by origin.",
        },
        body: {
          es: [
            "By Erica es café de especialidad de verdad, y la marca tenía que estar a la altura. Creamos un monograma elegante y un sistema de etiquetas que cambia de color según el origen del grano —Brasil, Guatemala, Colombia— para que cada bolsa cuente su historia.",
            "Diseñamos el packaging completo, los sachets, los filtros V-60 / Chemex y el contenido para redes, con una estética cálida y premium que funciona tanto en la góndola como en el feed.",
          ],
          en: [
            "By Erica is true specialty coffee, and the brand had to live up to it. We created an elegant monogram and a label system that shifts color by bean origin —Brazil, Guatemala, Colombia— so every bag tells its own story.",
            "We designed the full packaging, the sachets, the V-60 / Chemex filters and the social content, with a warm, premium aesthetic that works both on the shelf and in the feed.",
          ],
        },
        image: "/portfolio/by-erica/cover.png",
        gallery: [
          "/portfolio/by-erica/01.png",
          "/portfolio/by-erica/02.png",
          "/portfolio/by-erica/03.png",
        ],
        url: "https://www.behance.net/outboxdesign2",
      },
      {
        name: "Barkeel",
        slug: "barkeel",
        category: {
          es: "Identidad visual · Coffee store",
          en: "Visual identity · Coffee store",
        },
        summary: {
          es: "Un sistema de identidad minimalista y flexible para una coffee store.",
          en: "A minimal, flexible identity system for a coffee store.",
        },
        body: {
          es: [
            "Barkeel buscaba una identidad moderna y minimalista para su coffee store. Diseñamos un isotipo de taza, un monograma B y varias lockups que funcionan en sello, horizontal y circular, para que la marca se adapte a cualquier formato.",
            "La paleta combina un navy profundo con un magenta vibrante que le da personalidad. Aplicamos el sistema en packaging premium, posters y piezas de comunicación con una coherencia impecable.",
          ],
          en: [
            "Barkeel wanted a modern, minimal identity for its coffee store. We designed a cup mark, a B monogram and several lockups that work as a stamp, horizontal and circular, so the brand adapts to any format.",
            "The palette pairs a deep navy with a vibrant magenta that gives it personality. We applied the system to premium packaging, posters and communication pieces with flawless consistency.",
          ],
        },
        image: "/portfolio/barkeel/cover.png",
        gallery: [
          "/portfolio/barkeel/01.png",
          "/portfolio/barkeel/02.png",
          "/portfolio/barkeel/03.png",
        ],
        url: "https://www.behance.net/outboxdesign2",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Sobre el estudio",
      en: "About the studio",
    },
    title: {
      es: "Diseño que no le tiene miedo a salirse de la caja",
      en: "Design that isn't afraid to step out of the box",
    },
    body: {
      es: [
        "Out.Box nació de una idea simple: las marcas que se quedan en lo seguro pasan desapercibidas. Por eso diseñamos sin reglas heredadas, buscando siempre la vuelta que hace que una marca se vea distinta y se recuerde.",
        "Trabajamos codo a codo con cada cliente, desde la primera idea hasta la última pieza. Identidad, redes y construcción de marca pensadas con estrategia y ejecutadas con un ojo obsesivo por el detalle.",
      ],
      en: [
        "Out.Box was born from a simple idea: brands that play it safe go unnoticed. That's why we design without inherited rules, always chasing the twist that makes a brand look different and unforgettable.",
        "We work side by side with every client, from the first idea to the last asset. Identity, social and brand building thought with strategy and executed with an obsessive eye for detail.",
      ],
    },
    highlights: [
      { value: "+30", label: { es: "Marcas diseñadas", en: "Brands designed" } },
      { value: "100%", label: { es: "Proyectos a medida", en: "Custom projects" } },
      { value: "0", label: { es: "Plantillas genéricas", en: "Generic templates" } },
    ],
    image: "/outbox-banner.png",
  },
  contact: {
    title: {
      es: "Llevemos tu marca fuera de la caja",
      en: "Let's take your brand out of the box",
    },
    subtitle: {
      es: "Contanos tu proyecto y te respondemos al toque por WhatsApp.",
      en: "Tell us about your project and we'll reply right away on WhatsApp.",
    },
    whatsappMessage: {
      es: "¡Hola Out.Box! Quiero diseñar mi marca.",
      en: "Hi Out.Box! I'd like to design my brand.",
    },
  },
  seo: {
    title: {
      es: "Out.Box Design Studio — Diseño gráfico e identidad de marca",
      en: "Out.Box Design Studio — Graphic design & brand identity",
    },
    description: {
      es: "Estudio de diseño gráfico: portadas, redes sociales, identidad visual y construcción de marca. Sin reglas, sin límites. Diseñamos marcas que se recuerdan.",
      en: "Graphic design studio: covers, social media, visual identity and brand building. No rules, no limits. We design brands people remember.",
    },
    keywords: [
      "diseño gráfico",
      "identidad visual",
      "branding",
      "redes sociales",
      "construcción de marca",
      "estudio de diseño",
    ],
    ogImage: "/outbox-banner.png",
  },
};
