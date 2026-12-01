export const SITE_INFO = {
  brand: "M-IA Studios",
  author: "Michel Soler",
  fullName: "Michel Soler Poisson",
  tagline: "Apps prácticas con IA, herramientas para construcción y contenido en redes",
  description:
    "Hub oficial de M-IA Studios (Michel Soler): prueba mis aplicaciones creadas con Inteligencia Artificial y sígueme en YouTube, Instagram, TikTok y LinkedIn.",
  location: "Ibiza, España",
  avatar: "/images/profile.jpg",
  siteUrl: "https://michel-ia.eu",
};

export const SOCIAL_CHANNELS = [
  {
    id: "youtube",
    name: "YouTube",
    brandName: "M-IA Studios",
    handle: "@M-IA-Studios",
    url: "https://www.youtube.com/@M-IA-Studios",
    description:
      "Demos en directo de mis apps, tutoriales de IA aplicada y proyectos explicados paso a paso.",
    cta: "Suscribirse",
    accent: "#ff0033",
    badge: "Videos & Demos",
  },
  {
    id: "instagram",
    name: "Instagram",
    brandName: "Michel IA Studios",
    handle: "@michel_ia_studios",
    url: "https://www.instagram.com/michel_ia_studios/",
    description:
      "Reels visuales, avances diarios, lanzamientos de nuevas herramientas y detrás de cámaras.",
    cta: "Seguir",
    accent: "#e1306c",
    badge: "Reels & Avances",
  },
  {
    id: "tiktok",
    name: "TikTok",
    brandName: "Michel IA Studios",
    handle: "@micheliastudios",
    url: "https://www.tiktok.com/@micheliastudios",
    description:
      "Píldoras rápidas de Inteligencia Artificial, trucos prácticos y novedades de mis apps.",
    cta: "Seguir",
    accent: "#00f2ea",
    badge: "Clips Rápidos",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    brandName: "Michel Soler Poisson",
    handle: "michel-poisson",
    url: "https://www.linkedin.com/in/michel-poisson-6603067b/",
    description:
      "Más de 30 años en construcción unidos a la innovación con IA, networking y colaboraciones.",
    cta: "Conectar",
    accent: "#0a66c2",
    badge: "Profesional",
  },
  {
    id: "github",
    name: "GitHub",
    brandName: "michelsoler74",
    handle: "@michelsoler74",
    url: "https://github.com/michelsoler74?tab=repositories",
    description:
      "Código fuente, experimentos y aplicaciones web abiertas a la comunidad.",
    cta: "Ver repos",
    accent: "#94a3b8",
    badge: "Código Abierto",
  },
];

export const APPS = [
  {
    id: "control-de-obras",
    name: "Control de Obras",
    tagline:
      "Gestión integral de obras, partes diarios, albaranes, BIM 3D y Presupuestos IA",
    description:
      "Plataforma profesional pensada desde más de 30 años de experiencia real en obra: panel financiero, control de cuadrillas, partes diarios, auditor BIM/IFC y presupuestos con IA. Incluye modo demostración interactivo listo para probar sin registro.",
    category: "Construcción",
    status: "Demo en vivo",
    featured: true,
    liveUrl: "https://controldeobras.michel-ia.eu/",
    repoUrl: "",
    image: "/images/control-de-obras.png",
    tags: [
      "Gestión de Obras",
      "Partes Diarios",
      "BIM 3D / IFC",
      "Presupuestos IA",
    ],
    accent: "#38bdf8",
  },
  {
    id: "ahiesta",
    name: "AhíEstá",
    tagline: "Encuentra tus objetos al instante y recuerda dónde aparcaste",
    description:
      "App móvil en Flutter para Android que guarda la ubicación de tus llaves, documentos y objetos con fotos y etiquetas, e incluye función GPS para volver hasta tu coche aparcado. Únete gratis a la beta cerrada en 2 clics: primero al grupo y luego instala desde Google Play.",
    category: "Productividad",
    status: "Beta abierta · 2 pasos",
    featured: false,
    liveUrl: "https://groups.google.com/g/ahiesta-testers",
    primaryLabel: "1. Unirse al Grupo",
    secondaryUrl: "https://play.google.com/apps/testing/com.memolugar.ahiesta",
    secondaryLabel: "2. Instalar en Play",
    repoUrl: "",
    image: "",
    tags: ["Flutter", "Android", "GPS", "Google Play Beta"],
    accent: "#14b8a6",
  },
  {
    id: "ai-architect",
    name: "AI Architect",
    tagline: "Simulador y juego interactivo para dominar el Prompt Engineering",
    description:
      "Aprende a escribir mejores prompts practicando con retos reales, comparación entre modelos de IA, retroalimentación inmediata y progresión por niveles.",
    category: "IA & Educación",
    status: "En vivo",
    featured: false,
    liveUrl: "https://ai-architect-red.vercel.app",
    repoUrl: "https://github.com/michelsoler74/ai-architect",
    image: "",
    tags: ["Next.js", "TypeScript", "Prompt Engineering", "IA"],
    accent: "#38bdf8",
  },
  {
    id: "partes-obra-app",
    name: "Partes de Obra App",
    tagline: "Gestión ágil de partes diarios de trabajo con exportación PDF",
    description:
      "Aplicación web ligera creada para simplificar el registro, control y exportación en PDF de partes diarios en obra.",
    category: "Construcción",
    status: "Próximamente en vivo",
    featured: false,
    liveUrl: "",
    repoUrl: "https://github.com/asisparatodo-droid/partes-obra-app",
    image: "",
    tags: ["React", "Vite", "Tailwind CSS", "PDF"],
    accent: "#f59e0b",
  },
  {
    id: "estimacion-presupuesto",
    name: "Estimación de Presupuestos",
    tagline: "Estimador inteligente de presupuestos para construcción",
    description:
      "Combina experiencia real en construcción con Inteligencia Artificial (Gemini) para generar estimaciones rápidas y estructuradas de presupuestos.",
    category: "Construcción",
    status: "En preparación",
    featured: false,
    liveUrl: "",
    repoUrl: "https://github.com/michelsoler74/estimacionPresupuesto",
    image: "",
    tags: ["TypeScript", "Gemini AI", "Presupuestos"],
    accent: "#10b981",
  },
  {
    id: "instagram-images",
    name: "Instagram Image Optimizer",
    tagline: "Optimizador rápido de imágenes para Instagram, Reels y YouTube",
    description:
      "Herramienta gratuita 100% en tu navegador: adapta fotos a Vertical 4:5, Cuadrado 1:1, Story/Reel 9:16 y Miniatura YouTube, con fondo blur, zoom/encuadre y exportación JPG/WEBP/PNG.",
    category: "Creadores",
    status: "En vivo",
    featured: false,
    liveUrl: "https://instagram-image-optimizer.vercel.app",
    repoUrl: "https://github.com/michelsoler74/instagramimages",
    image: "",
    tags: ["Next.js 16", "Fondo Blur", "JPG/WEBP/PNG", "100% Privado"],
    accent: "#ec4899",
  },
  {
    id: "scooby-chat",
    name: "Scooby — Tu Amigo Mentor",
    tagline: "Asistente educativo interactivo por voz y texto para niños (6–16 años)",
    description:
      "Avatar animado con IA y voz natural en español (Kokoro-82M) adaptado por edad: responde dudas escolares, cuenta cuentos, propone acertijos y charla por voz o texto.",
    category: "IA & Educación",
    status: "En vivo · Voz IA",
    featured: false,
    liveUrl: "https://scooby-chat.vercel.app",
    repoUrl: "https://github.com/michelsoler74/scooby-chat",
    image: "",
    tags: ["IA Educativa", "Voz Kokoro", "Avatar Video", "6–16 años"],
    accent: "#a855f7",
  },
  {
    id: "organizador-carreras",
    name: "Organizador de Carreras Virtuales",
    tagline: "Gestor web para campeonatos y carreras virtuales",
    description:
      "Aplicación web ligera para organizar eventos, gestionar pilotos, registrar resultados y llevar clasificaciones de campeonatos y carreras virtuales.",
    category: "Gaming",
    status: "En vivo",
    featured: false,
    liveUrl: "https://michelsoler74.github.io/organizador-de-carreras-virtuales/",
    repoUrl:
      "https://github.com/michelsoler74/organizador-de-carreras-virtuales",
    image: "",
    tags: ["HTML", "CSS", "JavaScript", "Campeonatos"],
    accent: "#ef4444",
  },
];

export const APP_CATEGORIES = [
  "Todas",
  "Construcción",
  "Productividad",
  "IA & Educación",
  "Creadores",
  "Gaming",
];

export const CREATIVE_LAB = [
  {
    title: "Galería de Imágenes IA",
    description: "Colección visual generada con flujos de IA y ComfyUI.",
    href: "/gallery",
    badge: "Imágenes",
  },
  {
    title: "Videos & Experimentos",
    description: "Clips de IA, avatares interactivos y pruebas audiovisuales.",
    href: "/videos",
    badge: "Videos",
  },
  {
    title: "Música Original IA",
    description: "Composiciones musicales creadas explorando audio e IA.",
    href: "/songs",
    badge: "Audio",
  },
];
