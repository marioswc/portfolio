import baseProjects from "@/data/project.json";
import baseExperience from "@/data/experience.json";
import baseLinks from "@/data/links.json";
import type { ProjectItem } from "@/components/sections/ProjectsSection.astro";
import type { ExperienceItem } from "@/components/sections/ExperienceSection.astro";

export type Locale = "en" | "es";

export const defaultLocale: Locale = "en";

export function resolveLocale(locale?: string): Locale {
  return locale === "es" ? "es" : "en";
}

const localizedRoutes = new Set(["/", "/links/"]);

export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withoutLocale = cleanPath.replace(/^\/es(?=\/|$)/, "") || "/";
  const normalized =
    withoutLocale === "/"
      ? "/"
      : withoutLocale.endsWith("/")
        ? withoutLocale
        : `${withoutLocale}/`;

  const safePath = localizedRoutes.has(normalized) ? normalized : "/";

  if (targetLocale === "es") {
    return safePath === "/" ? "/es/" : `/es${safePath}`;
  }

  return safePath;
}

export const translations = {
  en: {
    lang: "en" as Locale,
    ogLocale: "en_US",
    ogLocaleAlternate: "es_MX",
    seo: {
      siteName: "Mario Mendoza — Portfolio",
      title: "Mario Mendoza — Software Developer",
      description:
        "Full-stack Software Developer based in Mexico City building web and mobile apps with JavaScript, React, React Native, Node.js, Express, and PostgreSQL.",
      ogImageAlt: "Mario Mendoza — Software Developer portfolio preview",
      linksTitle: "Links — Mario Mendoza",
      linksDescription:
        "Quick links to Mario Mendoza's portfolio, resume, social profiles, and contact details.",
    },
    header: {
      homeHref: "/#home",
      brandAriaLabel: "Mario Mendoza — Home",
      navAriaLabel: "Main navigation",
      mobileNavAriaLabel: "Mobile navigation",
      nav: [
        { label: "Home", href: "/#home" },
        { label: "Projects", href: "/#projects" },
        { label: "About", href: "/#about" },
        { label: "Contact", href: "/#contact" },
      ],
      githubAriaLabel: "Mario Mendoza on GitHub (opens in a new tab)",
      menuToggleLabel: "Toggle navigation menu",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      languageCode: "EN",
      languageSwitchLabel: "Cambiar a Español",
    },
    hero: {
      greeting: "Hey, I'm Mario.",
      headline: "Building better software.",
      description: {
        role: "Full-stack developer",
        focus: "focused on clean interfaces and scalable backend systems.",
        locationPrefix: "Based in",
        location: "Mexico City",
      },
      statusText: "Available for work",
      primaryCta: { label: "View Projects", href: "#projects" },
      secondaryCta: { label: "Get in Touch", href: "#contact" },
    },
    techStack: {
      title: "Tech stack",
    },
    projects: {
      title: "Featured projects",
      detailsLabel: "Details",
      githubLabel: "GitHub",
      liveDemoLabel: "Demo",
      viewRepositoryLabel: "View Repository",
      closeDialogLabel: "Close project details",
      overviewHeading: "Overview",
      highlightsHeading: "Key Highlights",
      architectureHeading: "Technical Notes",
      openCaseStudyPrefix: "Open",
      openCaseStudySuffix: "case study",
      readDetailsPrefix: "Read details for",
      technologiesPrefix: "Technologies used in",
      closeDetailsPrefix: "Close",
      closeDetailsSuffix: "details",
      openDemoPrefix: "Open live demo for",
      openRepoPrefix: "View",
      openRepoSuffix: "repository on GitHub",
      newTabSuffix: "(opens in a new tab)",
      previewSuffix: "preview",
      previewPendingLabel: "Preview coming soon",
    },
    about: {
      title: "About",
      bio: "I build reliable web and mobile apps from UI to database. Looking for my first role to ship real features and grow with a strong team.",
      portraitAlt: "Childhood photo of Mario Mendoza",
      educationLabel: "Education",
      degree: "Computer Systems Engineering",
      school: "Instituto Tecnológico de Mérida · 2022–2026",
      languagesLabel: "Languages",
      languages: "Spanish (Native) · English (B1)",
    },
    experience: {
      title: "Journey",
    },
    contact: {
      title: "Contact",
      headlineTop: "Let's build",
      headlineBottom: "something useful.",
      contactCta: "Contact Me",
      sendEmailPrefix: "Send email to",
      copyLabel: "Copy email",
      copiedLabel: "Email copied",
      resumeLabel: "Download Resume",
      resumeUrl: "/resumeEN.pdf",
      resumeFilename: "Mario-Mendoza-Resume.pdf",
      resumeAriaLabel: "Download Mario Mendoza resume (PDF)",
      socialLinksAria: "Social links",
      githubAriaLabel: "Mario Mendoza on GitHub (opens in a new tab)",
      linkedinAriaLabel: "Mario Mendoza on LinkedIn (opens in a new tab)",
    },
    footer: {
      rights: "All rights reserved.",
    },
    linksPage: {
      role: "Software Developer",
      location: "Mexico City",
      socialNavAria: "Social profiles",
      mainNavAria: "Main links",
      newTabSuffix: "(opens in a new tab)",
      links: baseLinks.links,
    },
  },
  es: {
    lang: "es" as Locale,
    ogLocale: "es_MX",
    ogLocaleAlternate: "en_US",
    seo: {
      siteName: "Mario Mendoza — Portafolio",
      title: "Mario Mendoza — Desarrollador de Software",
      description:
        "Desarrollador de Software full-stack en Ciudad de México creando aplicaciones web y móviles con JavaScript, React, React Native, Node.js, Express y PostgreSQL.",
      ogImageAlt: "Mario Mendoza — Vista previa del portafolio de Desarrollador de Software",
      linksTitle: "Enlaces — Mario Mendoza",
      linksDescription:
        "Enlaces rápidos al portafolio, currículum, perfiles sociales y contacto de Mario Mendoza.",
    },
    header: {
      homeHref: "/es/#home",
      brandAriaLabel: "Mario Mendoza — Inicio",
      navAriaLabel: "Navegación principal",
      mobileNavAriaLabel: "Navegación móvil",
      nav: [
        { label: "Inicio", href: "/es/#home" },
        { label: "Proyectos", href: "/es/#projects" },
        { label: "Sobre mí", href: "/es/#about" },
        { label: "Contacto", href: "/es/#contact" },
      ],
      githubAriaLabel: "Mario Mendoza en GitHub (se abre en una nueva pestaña)",
      menuToggleLabel: "Abrir o cerrar menú de navegación",
      themeToLight: "Cambiar a modo claro",
      themeToDark: "Cambiar a modo oscuro",
      languageCode: "ES",
      languageSwitchLabel: "Switch to English",
    },
    hero: {
      greeting: "Hey, soy Mario.",
      headline: "Creando mejor software.",
      description: {
        role: "Desarrollador full-stack",
        focus: "enfocado en interfaces limpias y sistemas backend escalables.",
        locationPrefix: "Ubicado en",
        location: "Ciudad de México",
      },
      statusText: "Disponible para trabajar",
      primaryCta: { label: "Ver Proyectos", href: "#projects" },
      secondaryCta: { label: "Contáctame", href: "#contact" },
    },
    techStack: {
      title: "Tecnologías",
    },
    projects: {
      title: "Proyectos destacados",
      detailsLabel: "Detalles",
      githubLabel: "GitHub",
      liveDemoLabel: "Demo",
      viewRepositoryLabel: "Ver repositorio",
      closeDialogLabel: "Cerrar detalles del proyecto",
      overviewHeading: "Resumen",
      highlightsHeading: "Aspectos clave",
      architectureHeading: "Notas técnicas",
      openCaseStudyPrefix: "Abrir caso de estudio de",
      openCaseStudySuffix: "",
      readDetailsPrefix: "Ver detalles de",
      technologiesPrefix: "Tecnologías utilizadas en",
      closeDetailsPrefix: "Cerrar detalles de",
      closeDetailsSuffix: "",
      openDemoPrefix: "Abrir demo en vivo de",
      openRepoPrefix: "Ver repositorio de",
      openRepoSuffix: "en GitHub",
      newTabSuffix: "(se abre en una nueva pestaña)",
      previewSuffix: "vista previa",
      previewPendingLabel: "Vista previa pronto",
    },
    about: {
      title: "Sobre mí",
      bio: "Creo apps web y móviles sólidas, de la UI a la base de datos. Busco mi primera oportunidad para aportar y crecer en equipo.",
      portraitAlt: "Foto de infancia de Mario Mendoza",
      educationLabel: "Educación",
      degree: "Ing. en Sistemas Computacionales",
      school: "Instituto Tecnológico de Mérida · 2022–2026",
      languagesLabel: "Idiomas",
      languages: "Español (Nativo) · Inglés (B1)",
    },
    experience: {
      title: "Trayectoria",
    },
    contact: {
      title: "Contacto",
      headlineTop: "Construyamos",
      headlineBottom: "algo útil.",
      contactCta: "Contáctame",
      sendEmailPrefix: "Enviar correo a",
      copyLabel: "Copiar correo",
      copiedLabel: "Correo copiado",
      resumeLabel: "Descargar CV",
      resumeUrl: "/resumeES.pdf",
      resumeFilename: "Mario-Mendoza-CV.pdf",
      resumeAriaLabel: "Descargar currículum de Mario Mendoza (PDF)",
      socialLinksAria: "Redes sociales",
      githubAriaLabel: "Mario Mendoza en GitHub (se abre en una nueva pestaña)",
      linkedinAriaLabel: "Mario Mendoza en LinkedIn (se abre en una nueva pestaña)",
    },
    footer: {
      rights: "Todos los derechos reservados.",
    },
    linksPage: {
      role: "Desarrollador de Software",
      location: "Ciudad de México",
      socialNavAria: "Perfiles sociales",
      mainNavAria: "Enlaces principales",
      newTabSuffix: "(se abre en una nueva pestaña)",
      links: [
        {
          label: "Portafolio",
          href: "/es/",
          icon: "globe",
          featured: true,
        },
        {
          label: "Currículum (PDF)",
          href: "/resumeES.pdf",
          download: "Mario-Mendoza-CV.pdf",
          icon: "file",
        },
        {
          label: "Contáctame",
          href: "mailto:mario.mendozac@icloud.com",
          icon: "mail",
        },
      ],
    },
  },
} as const;

const projectsEsBySlug: Record<
  string,
  Pick<ProjectItem, "description" | "caseStudy">
> = {
  nutrishop: {
    description:
      "Tienda web full-stack de suplementos deportivos con filtrado en servidor, carrito persistente con control de stock, API REST validada con Zod y 46 pruebas en CI.",
    caseStudy: {
      tagline: "Tienda web full-stack de nutrición deportiva y API REST",
      overview:
        "Tienda web full-stack de suplementos deportivos construida con React 19, Tailwind CSS v4, Express 5 y PostgreSQL, combinando una interfaz accesible (WCAG 2.1 AAA) y carrito persistente con una API REST probada y validada por esquemas.",
      highlights: [
        "Filtrado por categorías en servidor, búsqueda parcial (ILIKE) y paginación sincronizada en la URL sobre 96 productos, con debounce y cancelación vía AbortController.",
        "Carrito persistente con React Context y localStorage validando límites de stock, además de vistas de detalle, skeleton loaders y estados de error reintentables.",
        "API REST de 13 endpoints con validación en Zod, SQL parametrizado, rate limiting y 46 pruebas automatizadas (node:test + Supertest) en 2 pipelines de GitHub Actions.",
      ],
      architecture:
        "Backend por capas en Express 5 (routes → controllers → services → schemas) con migraciones versionadas en PostgreSQL y seed idempotente en Render, conectado a una SPA en React 19 + Vite desplegada en Vercel.",
    },
  },
  plate: {
    description:
      "Aplicación móvil multiplataforma para registro de entrenamientos inspirada en Hevy, impulsada por Supabase e integrada con una API pública de ejercicios.",
    caseStudy: {
      tagline: "App móvil multiplataforma de entrenamiento y fitness",
      overview:
        "Aplicación móvil multiplataforma inspirada en Hevy, desarrollada con React Native y Supabase para el registro estructurado de rutinas y persistencia en la nube.",
      highlights: [
        "Experiencia móvil multiplataforma desarrollada con React Native para iOS y Android.",
        "Registro estructurado de entrenamientos con autenticación y persistencia en la nube en Supabase.",
        "Integración con una API REST pública de ejercicios para explorar y buscar catálogos.",
      ],
      architecture:
        "Combina un cliente en React Native con Supabase como Backend-as-a-Service y una API externa de ejercicios, equilibrando iteración rápida con modelado relacional.",
    },
  },
  dailyquo: {
    description:
      "Aplicación web responsiva que muestra una frase inspiradora diaria mapeada al año calendario, con caché en localStorage y copiado al portapapeles.",
    caseStudy: {
      tagline: "Aplicación web de frases inspiradoras diarias",
      overview:
        "Aplicación web responsiva construida con React, JavaScript y Tailwind CSS que entrega una frase inspiradora distinta mapeada a cada día del año calendario.",
      highlights: [
        "Consumo asíncrono de API combinado con caché en localStorage para reducir peticiones redundantes.",
        "Hooks personalizados en React que separan la obtención de datos, el caché y el estado de la interfaz.",
        "Funcionalidad de copiado al portapapeles en un clic, desplegada en Vercel.",
      ],
      architecture:
        "Encapsula el consumo asíncrono de API, el mapeo diario y el caché en localStorage dentro de hooks personalizados de React para mantener componentes limpios y predecibles.",
    },
  },
};

const experienceEs: ExperienceItem[] = [
  {
    role: "NASA Space Apps Challenge",
    organization: "Hackathon",
    period: "Nov 2026",
    description:
      "Colaboración en equipo de 5 personas diseñando un software de monitoreo de salud para misiones espaciales de larga duración.",
  },
  {
    role: "Desarrollador Web Freelance",
    organization: "Independiente",
    period: "2024 — 2026",
    description:
      "Diseño, desarrollo y despliegue de un sitio web corporativo con filtrado por categorías, SEO y diseño responsivo.",
  },
];

export function getTranslations(locale?: string) {
  return translations[resolveLocale(locale)];
}

export function getProjects(locale?: string): ProjectItem[] {
  const resolved = resolveLocale(locale);
  const items = baseProjects as ProjectItem[];
  if (resolved === "en") return items;

  return items.map((project) => {
    const localized = projectsEsBySlug[project.slug];
    return localized ? { ...project, ...localized } : project;
  });
}

export function getExperience(locale?: string): ExperienceItem[] {
  const resolved = resolveLocale(locale);
  if (resolved === "en") return baseExperience as ExperienceItem[];
  return experienceEs;
}
