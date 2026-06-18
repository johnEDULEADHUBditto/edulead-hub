import type { FAQItem, MiniResidencia, Program } from "@/types";

export const programs: Program[] = [
  {
    id: "aof",
    name: "AOF (Armonización Oro Facial)",
    description: "Enfoque integral en función, oclusión y rehabilitación oral.",
  },
  {
    id: "implantologia",
    name: "Implantología",
    description: "Desde casos básicos hasta protocolos avanzados de carga inmediata.",
  },
  {
    id: "ortodoncia",
    name: "Ortodoncia y Ortopedia Facial",
    description: "Técnicas actualizadas con enfoque en estética y función.",
  },
  {
    id: "dentistica",
    name: "Dentística",
    description: "Restauraciones directas e indirectas con materiales de vanguardia.",
  },
];

export const miniResidencias: MiniResidencia[] = [
  { id: "biomecanica", name: "Biomecánica Avanzada" },
  { id: "mini-implantes", name: "Mini Implantes" },
  { id: "ortodoncia-interceptiva", name: "Ortodoncia Interceptiva" },
  { id: "alineadores", name: "Alineadores Ortodóncicos" },
  { id: "carillas", name: "Carillas Directas" },
  { id: "exodoncia", name: "Exodoncia Terceros Molares" },
  { id: "armonizacion", name: "Mini Residencia Armonización Orofacial" },
  { id: "flujo-digital", name: "Flujo Digital y Cirugía Guiada" },
];

export const faqItems: FAQItem[] = [
  {
    question: "¿Necesito hablar portugués?",
    answer:
      "No. Todos los programas son en español con instructores especializados en atender odontólogos internacionales. Las clases, los materiales y el soporte son completamente en español.",
  },
  {
    question: "¿Cuánto tiempo dura la especialización?",
    answer:
      "Entre 2 y 3 años, con módulos presenciales cada 2 meses. El resto del tiempo trabajas con normalidad en tu consultorio y en tu país.",
  },
  {
    question: "¿El título brasileño es válido en mi país?",
    answer:
      "Sí. Los títulos de especialización brasileños tienen reconocimiento en toda LATAM, respaldados por una de las tradiciones académicas en odontología más sólidas del mundo.",
  },
  {
    question: "¿Cuánto cuesta especializarse?",
    answer:
      "El costo varía según el programa y la institución. Contáctanos y te damos información personalizada y detallada sin ningún compromiso.",
  },
  {
    question: "¿Cómo es el proceso de visa para Brasil?",
    answer:
      "Te acompañamos y guiamos en todo el proceso de documentación necesaria para que tu experiencia en Brasil sea completamente tranquila.",
  },
];

export const countries = [
  "Perú",
  "Ecuador",
  "Chile",
  "Colombia",
  "Venezuela",
  "Costa Rica",
  "Honduras",
  "Guatemala",
  "El Salvador",
  "España",
  "Otro",
];

export const specializationOptions = [
  // Especializaciones
  "AOF (Armonización Oro Facial)",
  "Implantología",
  "Ortodoncia y Ortopedia Facial",
  "Dentística",
  // Mini Residencias
  "Biomecánica Avanzada",
  "Mini Implantes",
  "Ortodoncia Interceptiva",
  "Alineadores Ortodóncicos",
  "Carillas Directas",
  "Exodoncia Terceros Molares",
  "Armonización Orofacial (Mini Residencia)",
  "Flujo Digital y Cirugía Guiada",
  "Otra",
];
