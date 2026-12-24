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

export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withoutLocale = cleanPath.replace(/^\/es(?=\/|$)/, "") || "/";

  if (targetLocale === "es") {
    return withoutLocale === "/" ? "/es/" : `/es${withoutLocale.endsWith("/") ? withoutLocale : `${withoutLocale}/`}`;
  }

  return withoutLocale === "/" ? "/" : withoutLocale.endsWith("/") ? withoutLocale : `${withoutLocale}/`;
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
        "Software Developer and Computer Systems Engineering graduate building clean web and mobile apps with TypeScript, React, React Native, Node.js, and Laravel.",
      ogImageAlt: "Mario Mendoza — Software Developer portfolio preview",
      linksTitle: "Links — Mario Mendoza",
      linksDescription:
        "Quick links to Mario Mendoza's portfolio, resume, social profiles, and contact details.",
      notFoundTitle: "Page not found — Mario Mendoza",
      notFoundDescription:
        "The page you're looking for doesn't exist or may have been moved.",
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
      description:
        "Software Developer from Yucatán, México, focused on backend systems, clean interfaces, and scalable applications.",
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
      liveDemoLabel: "Live Demo",
      viewRepositoryLabel: "View Repository",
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
    },
    about: {
      title: "About",
      bio: "Computer Systems Engineering graduate from Instituto Tecnológico de Mérida. Currently looking for my first role to ship real features and grow with a strong team.",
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
      subtitle: "Software Developer · Yucatán, MX",
      socialNavAria: "Social profiles",
      mainNavAria: "Main links",
      newTabSuffix: "(opens in a new tab)",
      links: baseLinks.links,
    },
    notFound: {
      badge: "Error 404",
      title: "Page not found.",
      description:
        "The page you're looking for doesn't exist or may have been moved.",
      homeCta: { label: "Back to Home", href: "/" },
      projectsCta: { label: "View Projects", href: "/#projects" },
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
        "Desarrollador de Software y egresado de Ingeniería en Sistemas Computacionales creando aplicaciones web y móviles con TypeScript, React, React Native, Node.js y Laravel.",
      ogImageAlt: "Mario Mendoza — Vista previa del portafolio de Desarrollador de Software",
      linksTitle: "Enlaces — Mario Mendoza",
      linksDescription:
        "Enlaces rápidos al portafolio, currículum, perfiles sociales y contacto de Mario Mendoza.",
      notFoundTitle: "Página no encontrada — Mario Mendoza",
      notFoundDescription:
        "La página que buscas no existe o pudo haber sido movida.",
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
      description:
        "Desarrollador de software en Yucatán, México, enfocado en backend, interfaces limpias y aplicaciones escalables.",
      statusText: "Disponible para trabajar",
      primaryCta: { label: "Ver proyectos", href: "#projects" },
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
    },
    about: {
      title: "Sobre mí",
      bio: "Egresado de Ingeniería en Sistemas Computacionales por el Instituto Tecnológico de Mérida. Busco mi primera oportunidad para aportar con funcionalidades reales y crecer junto a un gran equipo.",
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
      subtitle: "Desarrollador de Software · Yucatán, MX",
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
    notFound: {
      badge: "Error 404",
      title: "Página no encontrada.",
      description:
        "La página que buscas no existe o pudo haber sido movida.",
      homeCta: { label: "Volver al inicio", href: "/es/" },
      projectsCta: { label: "Ver proyectos", href: "/es/#projects" },
    },
  },
} as const;

const projectsEsBySlug: Record<
  string,
  Pick<ProjectItem, "description" | "caseStudy">
> = {
  dailyquo: {
    description:
      "Aplicación web construida con React que muestra una frase inspiradora para cada día del año consumiendo una API externa.",
    caseStudy: {
      tagline: "Aplicación web de frases inspiradoras diarias",
      overview:
        "Una aplicación web minimalista diseñada para mostrar una frase inspiradora distinta cada día del año, manteniendo una lectura rápida, serena y sin distracciones.",
      highlights: [
        "Consume datos desde una API REST externa con estados limpios de carga y respaldo.",
        "Asigna a cada día del año una frase fija para ofrecer una experiencia consistente.",
        "Interfaz responsiva en React desplegada en producción en Vercel.",
      ],
      architecture:
        "Estructurada con componentes modulares en React que separan la obtención de datos de la presentación para mantener un estado predecible y fácil de mantener.",
    },
  },
  plate: {
    description:
      "Aplicación móvil multiplataforma de fitness social inspirada en Hevy, impulsada por Supabase e integrada con una API pública de ejercicios.",
    caseStudy: {
      tagline: "App móvil multiplataforma de entrenamiento social",
      overview:
        "Una aplicación móvil inspirada en Hevy diseñada para registrar entrenamientos, explorar rutinas de ejercicios y mantener constancia desde iOS y Android.",
      highlights: [
        "Desarrollada con React Native para ofrecer una experiencia móvil unificada en múltiples plataformas.",
        "Utiliza Supabase para autenticación de usuarios, persistencia relacional de entrenamientos y sincronización.",
        "Integra una API REST pública de ejercicios para buscar y consultar catálogos estructurados.",
      ],
      architecture:
        "Combina un cliente en React Native con Supabase como Backend-as-a-Service y una API externa de ejercicios, equilibrando iteración rápida con modelado relacional.",
    },
  },
  dsac: {
    description:
      "Sistema de gestión contable con autenticación, manejo de roles, agenda de citas, generación de PDFs, notificaciones por correo y carga de documentos.",
    caseStudy: {
      tagline: "Plataforma full-stack de gestión contable y clientes",
      overview:
        "Una plataforma web construida para centralizar la operación de un despacho contable, agilizando citas, flujos por roles y administración documental en un solo lugar.",
      highlights: [
        "Autenticación y control de acceso basado en roles separando funciones administrativas y de clientes.",
        "Módulo de agendamiento de citas integrado con notificaciones automáticas por correo electrónico.",
        "Generación de reportes en PDF bajo demanda y carga segura de documentos respaldada en MySQL.",
      ],
      architecture:
        "Construida sobre la arquitectura MVC de Laravel con esquemas relacionales en MySQL que conectan usuarios, roles, citas y documentos cargados.",
    },
  },
};

const experienceEs: ExperienceItem[] = [
  {
    role: "Participante — NASA Space Hackathon",
    period: "2026",
    description:
      "Desarrollo de software de monitoreo de salud para astronautas en misiones espaciales.",
  },
  {
    role: "Ing. en Sistemas Computacionales — ITM",
    period: "2022 — 2026",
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
