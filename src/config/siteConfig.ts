// Central place for copy, links, and content.
// Edit contact links (WhatsApp / email) here before going live.

export const contact = {
  whatsappHref: "https://wa.link/r2x9im",
  email: "marcello.sisniega@gmail.com",
  get emailHref() {
    return `mailto:${this.email}`;
  },
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/marcellosisniega",
  instagram: "https://www.instagram.com/sisniegadesign",
};

export const hero = {
  eyebrow: "Speaker · Innovación · Diseño estratégico",
  headline: ["INNOVACIÓN", "INCÓMODA"],
  name: "Marcello Sisniega",
  subheadline: "Conferencias y talleres para activar proyectos, equipos y decisiones.",
  primaryCta: "Contratar conferencia",
  secondaryCta: "Ver temas",
  image: {
    src: "/images/speaker/marcello-agexport-closeup.jpg",
    alt: "Marcello Sisniega hablando con micrófono en primer plano durante una conferencia",
  },
};

export const authority = [
  "Diseñador Industrial",
  "Consultor en innovación",
  "Docente universitario",
  "GIMI Professional in Innovation",
  "Facilitador WakeUpBrain",
  "Experiencia con empresas, universidades y programas de formación",
  "Evaluador de exámenes privados · UDV",
  "Facilitador del Reto Nacional de Innovación · Fundación Bi",
  "Entrevistado por la Universidad Nacional de Colombia",
];

export const problem = {
  title: "¿Por qué lo necesitas?",
  body: "Necesitas una sacudida inteligente: una forma clara de pensar, decidir y actuar cuando el mercado, la tecnología y las personas ya cambiaron.",
  painsLabel: "Diseñado para:",
  pains: [
    "Equipos que hablan de innovación, pero siguen trabajando igual.",
    "Ideas que mueren antes de convertirse en prototipos.",
    "Empresas que confunden creatividad con improvisación.",
  ],
};

export const promise = {
  title: "Conferencias que incomodan. Metodologías que aterrizan.",
  body: "Marcello combina diseño estratégico, innovación empresarial, inteligencia artificial y facilitación creativa para mover a los equipos de la inspiración a la ejecución.",
};

export const topicsIntro = {
  eyebrow: "Temas de conferencia",
  title: "Hablemos de lo importante",
};

export const topics = [
  {
    title: "Innovación incómoda",
    subtitle: "Para organizaciones que necesitan dejar de hablar de cambio y empezar a moverse.",
  },
  {
    title: "Design Thinking sin humo",
    subtitle: "Para equipos que quieren convertir ideas en decisiones, prototipos y aprendizajes.",
  },
  {
    title: "Retos de la innovación en tiempos de inteligencia artificial",
    subtitle: "Para empresas que quieren usar IA de forma práctica, estratégica y humana.",
  },
  {
    title: "Innovar cuando nadie tiene tiempo",
    subtitle: "Para organizaciones atrapadas en la operación diaria que necesitan crear sin detenerse.",
  },
  {
    title: "De ideas mortales a proyectos poderosos",
    subtitle: "Para convertir oportunidades en pruebas reales, no en presentaciones eternas.",
  },
];

export const formats = [
  {
    title: "Keynote",
    duration: "30–60 minutos",
    body: "Ideal para eventos, congresos, jornadas empresariales y conferencias de sensibilización.",
  },
  {
    title: "Taller práctico",
    duration: "2–4 horas",
    body: "Ideal para equipos que necesitan herramientas, ejercicios y aplicación inmediata.",
  },
  {
    title: "Workshop intensivo",
    duration: "1 día",
    body: "Ideal para retos estratégicos, innovación aplicada, prototipado o alineación de equipos.",
  },
  {
    title: "Programa de innovación",
    duration: "Varias sesiones",
    body: "Ideal para acompañar procesos de cambio, formación o transformación interna.",
  },
];

export const experience = {
  title: "Una mezcla poco común: pensamiento crítico, creatividad y acción en una misma experiencia.",
  body: "Marcello no llega únicamente a hablar de innovación. Llega a diseñar una experiencia: narrativa, participación, pensamiento crítico, herramientas visuales y ejercicios que conectan con la realidad del equipo.",
  images: [
    {
      src: "/images/speaker/marcello-stage-wide.jpg",
      alt: "Marcello Sisniega presentando de pie ante una audiencia en un auditorio",
    },
    {
      src: "/images/speaker/marcello-open-innovation.jpg",
      alt: "Marcello Sisniega facilitando el Open Innovation Program del Centro de Emprendimiento Landívar",
    },
    {
      src: "/images/speaker/marcello-bi-wide.jpg",
      alt: "Marcello Sisniega presentando ante una audiencia junto a banderas institucionales en un evento con Fundación BI",
    },
    {
      src: "/images/speaker/marcello-workshop-window.jpg",
      alt: "Marcello Sisniega facilitando un taller con micrófono frente a un grupo de participantes",
    },
    {
      src: "/images/speaker/marcello-agexport-audience.jpg",
      alt: "Marcello Sisniega presentando ante una sala amplia de asistentes en un evento corporativo",
    },
    {
      src: "/images/speaker/marcello-classroom-group.jpg",
      alt: "Marcello Sisniega en foto grupal con estudiantes al final de un taller de innovación en un salón universitario",
    },
    {
      src: "/images/speaker/marcello-keynote-closeup.jpg",
      alt: "Marcello Sisniega hablando por micrófono durante una conferencia, gesticulando",
    },
    {
      src: "/images/speaker/marcello-bi-side.jpg",
      alt: "Marcello Sisniega presentando con micrófono, vista lateral, junto a banderas institucionales",
    },
    {
      src: "/images/speaker/marcello-chalkboard.jpg",
      alt: "Marcello Sisniega frente a un pizarrón con la frase 'Hola innovadores' durante un taller universitario",
    },
    {
      src: "/images/speaker/marcello-agexport-closeup.jpg",
      alt: "Marcello Sisniega hablando por micrófono en primer plano durante una conferencia",
    },
    {
      src: "/images/speaker/marcello-audience.jpg",
      alt: "Audiencia atenta durante una charla de Marcello Sisniega",
    },
    {
      src: "/images/speaker/marcello-hero.jpg",
      alt: "Marcello Sisniega hablando con micrófono frente a una audiencia durante una conferencia",
    },
  ],
};

export type TrayectoriaImage = {
  src: string;
  alt: string;
  // CSS object-position so the person stays in frame when the photo is cropped.
  position?: string;
};

export type Milestone = {
  tag: string;
  title: string;
  body: string;
  wide?: boolean;
  images: TrayectoriaImage[];
};

export const trayectoria = {
  eyebrow: "Trayectoria",
  title: "Aulas, jurados, escenarios y programas nacionales.",
  body: "Docencia, evaluación académica, facilitación y presencia en los espacios donde se discute el futuro de la innovación y el diseño en Guatemala y fuera de ella.",
  stats: [
    { value: "4", label: "Universidades en Guatemala con participación activa: UFM, UNIS, URL y UDV" },
    { value: "2", label: "Programas nacionales: Reto Nacional de Innovación y Pilas Con Tu Futuro" },
    { value: "38 min", label: "De entrevista internacional como profesional del diseño industrial" },
  ],
  interview: {
    tag: "Entrevista internacional · Universidad Nacional de Colombia",
    title: "Entrevistado como profesional del diseño industrial por la Universidad Nacional de Colombia",
    body: "Desde la Universidad Nacional de Colombia, estudiantes de Diseño Industrial buscaron a Marcello para conocer de primera mano cómo se ejerce el diseño en Guatemala: su formación, su recorrido profesional, los retos del sector y el papel de la inteligencia artificial en la carrera.",
    meta: "Noviembre 2026 · Google Meet · 38 minutos",
    topics: [
      "Formación académica",
      "Trayectoria profesional",
      "Diseño industrial en Guatemala",
      "Retos e inteligencia artificial",
      "Consejos para estudiantes",
    ],
    image: {
      src: "/images/trayectoria/entrevista-colombia.jpg",
      alt: "Captura de la videollamada de la entrevista: la entrevistadora de la Universidad Nacional de Colombia y Marcello Sisniega en la esquina de la pantalla",
    },
  },
  milestones: [
    {
      tag: "Docencia · Universidad Rafael Landívar",
      title: "Docente universitario en la URL",
      body: "Formando a nuevas generaciones de diseñadores en la Universidad Rafael Landívar, entre pizarrones, murales y proyectos reales.",
      wide: true,
      images: [
        { src: "/images/trayectoria/url-docencia-pizarron.jpg", alt: "Marcello Sisniega frente al pizarrón de un aula de la Universidad Rafael Landívar", position: "50% 35%" },
        { src: "/images/trayectoria/url-docencia-mural.jpg", alt: "Marcello Sisniega sentado frente a un mural de colores en la Universidad Rafael Landívar", position: "60% 40%" },
        { src: "/images/trayectoria/url-docencia-mapa.jpg", alt: "Marcello Sisniega sentado frente a un mapamundi iluminado en un aula de la Universidad Rafael Landívar", position: "50% 50%" },
        { src: "/images/trayectoria/url-docencia-pizarron-2.jpg", alt: "Marcello Sisniega señalando el pizarrón durante una clase en la Universidad Rafael Landívar", position: "40% 45%" },
      ],
    },
    {
      tag: "Design Week GT",
      title: "Invitado a la Design Week Guatemala",
      body: "Con el honor de ver a sus estudiantes exponer sus propios trabajos de diseño.",
      images: [
        { src: "/images/trayectoria/design-week-gt-2.jpg", alt: "Marcello Sisniega con dos de sus estudiantes en la exhibición de la Design Week Guatemala", position: "50% 40%" },
        { src: "/images/trayectoria/design-week-gt-1.jpg", alt: "Marcello Sisniega sentado junto a dos asistentes en un espacio de la Design Week Guatemala", position: "50% 60%" },
        { src: "/images/trayectoria/design-week-gt-3.jpg", alt: "Marcello Sisniega junto a un estudiante y una lámpara escultórica en la Design Week Guatemala", position: "50% 45%" },
      ],
    },
    {
      tag: "Premio Nacional de Innovación 2026",
      title: "Invitado al Premio Nacional de Innovación",
      body: "Presente en el encuentro que reconoce a los proyectos más innovadores del país.",
      images: [
        { src: "/images/trayectoria/premio-nacional-innovacion-2026.jpg", alt: "Marcello Sisniega junto a otro invitado frente a las pantallas del Premio Nacional de Innovación 2026", position: "45% 50%" },
      ],
    },
    {
      tag: "Evaluación académica · UDV",
      title: "Evaluador de exámenes privados en la Universidad Da Vinci",
      body: "Parte del tribunal que evalúa a los estudiantes en su examen privado, uno de los últimos pasos antes de graduarse.",
      wide: true,
      images: [
        { src: "/images/trayectoria/udv-evaluador-privados.jpg", alt: "Selfie de Marcello Sisniega en la Universidad Da Vinci junto a un estudiante que sostiene sus documentos tras el examen privado", position: "50% 15%" },
      ],
    },
    {
      tag: "Pilas Con Tu Futuro · MINECO-PED",
      title: "Co-facilitador y creador de los materiales didácticos",
      body: "Co-facilitó el programa Pilas Con Tu Futuro del Ministerio de Economía y diseñó sus materiales didácticos. Jóvenes en acción durante el taller.",
      wide: true,
      images: [
        { src: "/images/trayectoria/pilas-con-tu-futuro-taller.jpg", alt: "Jóvenes trabajando con notas adhesivas de colores durante el taller Pilas Con Tu Futuro", position: "50% 45%" },
        { src: "/images/trayectoria/pilas-con-tu-futuro-podio.jpg", alt: "Marcello Sisniega en el podio del Ministerio de Economía presentando material del programa Pilas Con Tu Futuro", position: "50% 32%" },
        { src: "/images/trayectoria/pilas-con-tu-futuro-banderas.jpg", alt: "Marcello Sisniega junto a las banderas de Guatemala y la Unión Europea en el programa Pilas Con Tu Futuro", position: "50% 40%" },
      ],
    },
    {
      tag: "Fundación Bi",
      title: "Facilitador del Reto Nacional de Innovación",
      body: "Acompañando a los equipos participantes del reto impulsado por Fundación Bi.",
      images: [
        { src: "/images/trayectoria/fundacion-bi-reto-nacional.jpg", alt: "Marcello Sisniega junto al trofeo de primer lugar del Reto Nacional de Innovación de Fundación Bi", position: "50% 45%" },
      ],
    },
    {
      tag: "Programa de Empleo Digno · MINECO · Unión Europea",
      title: "Junto a Walda Arrecis",
      body: "Coordinadora del Programa de Empleo Digno del Ministerio de Economía de Guatemala, con apoyo de la Unión Europea.",
      images: [
        { src: "/images/trayectoria/mineco-ped-walda-arrecis.jpg", alt: "Marcello Sisniega junto a Walda Arrecis, Coordinadora del Programa de Empleo Digno del Ministerio de Economía de Guatemala", position: "50% 55%" },
      ],
    },
    {
      tag: "Wolf Mind 2026",
      title: "Con sus alumnos presentando WIDDI",
      body: "Acompañando a su equipo de estudiantes en la presentación de su emprendimiento WIDDI en el evento Wolf Mind 2026.",
      wide: true,
      images: [
        { src: "/images/trayectoria/wolf-mind-2026-widdi.jpg", alt: "Selfie de Marcello Sisniega con sus alumnos junto al stand de su emprendimiento WIDDI en Wolf Mind 2026", position: "50% 45%" },
      ],
    },
  ] satisfies Milestone[],
};

export const speakerReel = {
  title: "Ver a Marcello en escena",
  videoSrc: "/marcello-reel.mp4",
  poster: {
    src: "/images/speaker/marcello-open-innovation.jpg",
    alt: "Marcello Sisniega facilitando el Open Innovation Program del Centro de Emprendimiento Landívar",
  },
  note: "Un vistazo al enfoque: narrativa, participación y herramientas que aterrizan.",
};

export const socialProof = {
  title: "Confianza y trayectoria",
  body: "Lo que dicen las organizaciones después de la conferencia o el taller.",
  testimonials: [
    {
      quote:
        "La conferencia fue provocadora, práctica y muy aterrizada a la realidad de nuestras organizaciones. Marcello conecta muy bien con públicos empresariales porque habla de creatividad, tecnología y cambio sin caer en discursos genéricos.",
      author: "Coordinación de Evento Empresarial",
    },
    {
      quote:
        "Marcello tiene una forma poco común de hablar de innovación: no la vuelve abstracta ni la convierte en moda. Logra que los equipos se cuestionen, participen y salgan con ideas mucho más claras sobre qué necesitan cambiar.",
      author: "Dirección de Innovación y Transformación",
    },
    {
      quote:
        "Lo más valioso fue que Marcello no llegó solo a inspirar: llegó a incomodar las preguntas correctas. El equipo salió con otra energía, pero también con herramientas para convertir ideas en acciones reales.",
      author: "Participante de Workshop de Innovación",
    },
  ],
};

export const finalCta = {
  title: "¿Quieres una conferencia que la gente sí recuerde?",
  body: "Agenda una conversación y diseñemos una experiencia alineada al evento, audiencia y objetivos de tu organización.",
  whatsappLabel: "Escribir por WhatsApp",
  emailLabel: "Enviar correo",
};

export const footer = {
  name: "Marcello Sisniega",
  tagline: "Speaker · Innovación empresarial · Diseño estratégico · Inteligencia artificial aplicada",
  location: "Guatemala",
};
