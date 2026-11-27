export const personalInfo = {
  name: "Martín Birchenz",
  title: "Full Stack Developer y Estudiante de Ingeniería en Sistemas",
  location: "Nogoyá, Entre Ríos, Argentina",
  about:
    "Estudiante de Ingeniería en Sistemas de Información con un enfoque práctico orientado a la resolución de problemas reales. Me especializo en el desarrollo de software escalable, modular y robusto de punta a punta, aplicando arquitecturas desacopladas cliente-servidor y código limpio en producción.",
  email: "birchenzmartin@gmail.com",
  phone: "+54 9 3435 611122",
  github: "https://github.com/Martin-Birchenz",
  linkedin: "https://www.linkedin.com/in/birchenz/",
  cvUrl: "/Birchenz-Martín-CV.pdf",
};

export const skillsData = {
  "Lenguajes & Frontend": [
    "JavaScript (ES6+)",
    "React",
    "React Router DOM",
    "Context API",
    "Vite",
    "Bootstrap 5",
    "Tailwind CSS",
    "HTML5 / CSS3",
  ],
  "Backend & Arquitectura": [
    "Node.js",
    "Express",
    "Arquitectura en Capas",
    "APIs RESTful",
    "JWT & RBAC",
    "Zod / Validaciones",
    "Multer",
    "Webhooks / Integraciones",
  ],
  "Bases de Datos & Cloud": [
    "MySQL (Modelado relacional)",
    "Aiven Cloud",
    "Cloudinary",
    "Render",
    "Vercel",
  ],
  "Herramientas & Enfoque": [
    "Git / GitHub",
    "Postman",
    "VS Code",
    "Integración con IA (Flujo dev)",
    "Integración Software / Hardware (IoT)",
  ],
};

export const projectsData = [
  {
    id: 1,
    title: "Nüdo e Hilarias",
    subtitle: "E-commerce y Sistema de Gestión Comercial",
    status: "production",
    description:
      "Plataforma comercial para negocio de telas, mercería e hilados con catálogo dinámico por variantes, carrito con derivación a WhatsApp y panel de administración con control de inventario y alertas de stock.",
    tech: ["React", "Node.js", "Express", "MySQL", "Cloudinary", "JWT"],
    demoUrl: "https://nudo.mbsoftware.com.ar/",
    codeUrl: "https://github.com/Martin-Birchenz/Kasanteria.git",
  },
  {
    id: 2,
    title: "Club Deportivo Nogoyá",
    subtitle: "Plataforma Integral de Gestión Institucional y Deportiva",
    status: "production",
    description:
      "Sistema web para la gestión de socios, cuotas, colonia de vacaciones, disciplinas, reserva de turnos y punto de venta para cantina con control de caja y roles (RBAC).",
    tech: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MySQL (Aiven)",
      "Bootstrap 5",
      "JWT",
      "Zod",
    ],
    demoUrl: "https://depor-git-main-birchenz.vercel.app/",
    codeUrl: "https://github.com/Martin-Birchenz/depor.git",
  },
  {
    id: 3,
    title: "GestorCar",
    subtitle: "Sistema de Gestión para Talleres y Servicios Automotores",
    status: "production",
    description:
      "Plataforma para administrar órdenes de trabajo, vehículos, clientes, presupuestos y seguimiento del estado de reparación con acceso autenticado.",
    tech: ["React", "Node.js", "Express", "MySQL", "JWT", "REST API"],
    demoUrl: "https://gestocar.mbsoftware.com.ar/login",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 4,
    title: "SaaS E-commerce Multi-Tienda",
    subtitle: "Catálogo y Comercio Electrónico Multi-Tenant",
    status: "production",
    description:
      "Motor de comercio electrónico multi-tienda con resolución por slug/tienda, gestión de catálogo, variantes, carrito y checkout adaptable a distintos comercios.",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MySQL",
      "Multi-Tenant",
    ],
    demoUrl: "https://ecommerce.mbsoftware.com.ar/t/demo",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 5,
    title: "GestorMayorista",
    subtitle: "Plataforma B2B y Gestión para Distribuidoras",
    status: "production",
    description:
      "Sistema multi-tenant para distribuidoras y mayoristas con listas de precios, clientes comerciales, toma de pedidos, control de stock y logística de reparto.",
    tech: ["React", "Node.js", "Express", "MySQL", "Zod", "Multi-Tenant"],
    demoUrl: "https://gestormayorista.mbsoftware.com.ar/login",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 6,
    title: "Agro Gestión",
    subtitle: "Trazabilidad y Automatización Agropecuaria",
    status: "production",
    description:
      "Plataforma orientada al sector agropecuario y ganadero para gestión de establecimientos, potreros, hacienda, labores y datos operativos en campo.",
    tech: ["React", "Node.js", "Express", "MySQL (Aiven)", "IoT / Sensores"],
    demoUrl: "https://agrogestion.mbsoftware.com.ar/",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 7,
    title: "SportCore",
    subtitle: "Plataforma Deportiva y Gestión de Actividad",
    status: "production",
    description:
      "Aplicación web orientada a la gestión deportiva y operativa con arquitectura modular frontend-backend y base de datos relacional.",
    tech: ["React", "Node.js", "Express", "MySQL", "REST API"],
    demoUrl: "https://sportcore.mbsoftware.com.ar/",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 8,
    title: "mb-chatbot-motor",
    subtitle: "Motor de Chatbot Multirubro por WhatsApp",
    status: "development",
    description:
      "Motor conversacional backend en Node.js y Express conectado a MySQL en Aiven y gateways de mensajería para operar múltiples rubros del ecosistema.",
    tech: ["Node.js", "Express", "MySQL (Aiven)", "Webhooks", "Render"],
    demoUrl: null,
    codeUrl: "https://github.com/Martin-Birchenz/chatbot",
  },
  {
    id: 9,
    title: "BT Consultoría — Sistema de Costos y Gestión",
    subtitle: "Gestión Productiva y Análisis de Costos para PyMEs",
    status: "development",
    description:
      "Sistema orientado a PyMEs productivas por lotes o fabricación desarrollado junto a mi socio contador, con estética de gestión de escritorio, centros de costos, relaciones técnicas (BOM), órdenes de producción, consumos reales y reportes/gráficos.",
    tech: [
      "Node.js",
      "Express",
      "MySQL",
      "Zod",
      "React",
      "Arquitectura en Capas",
    ],
    demoUrl: null,
    codeUrl: "https://github.com/Martin-Birchenz",
  },
];
