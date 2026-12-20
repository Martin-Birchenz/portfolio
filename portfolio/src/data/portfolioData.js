export const personalInfo = {
  brand: "MB Software",
  name: "Martín Birchenz",
  title:
    "Arquitectura SaaS Multi-Tenant, Gestión Operativa & Integraciones WhatsApp Cloud API",
  subtitle:
    "Estudiante avanzado de Ingeniería en Sistemas de Información y fundador de MB Software. Diseño y despliego plataformas web en producción para clubes, comercios, talleres, distribuidoras y el agro.",
  location: "Nogoyá, Entre Ríos, Argentina",
  about:
    "Construyo software de gestión que reemplaza planillas sueltas, cuadernos y procesos manuales por sistemas centralizados en la nube. Cada plataforma está pensada con arquitectura desacoplada cliente-servidor, control de accesos por roles, trazabilidad de datos e integración directa con WhatsApp Cloud API (Meta Tech Provider).",
  email: "birchenzmartin@gmail.com",
  phone: "+54 9 3435 611122",
  github: "https://github.com/Martin-Birchenz",
  linkedin: "https://www.linkedin.com/in/birchenz/",
  cvUrl: "/Birchenz-Martín-CV.pdf",
};

export const skillsData = {
  "Frontend & Experiencia": [
    "React 19 / Vite",
    "JavaScript (ES6+)",
    "React Router DOM",
    "Context API",
    "Bootstrap 5 / Tailwind CSS",
    "Diseño Responsive & UX Operativo",
  ],
  "Backend & Arquitectura": [
    "Node.js / Express",
    "Arquitectura por Capas",
    "APIs RESTful Multi-Tenant",
    "JWT & Roles Granulares (RBAC)",
    "Validación estricta con Zod",
    "Webhooks & Pasarelas (Mercado Pago)",
  ],
  "Datos & Infraestructura": [
    "MySQL (Aiven Cloud)",
    "Modelado Relacional & Transacciones",
    "Despliegue en Render & Vercel",
    "Cloudinary & Multer",
    "Seguridad de Credenciales",
  ],
  "Automatización & Hardware": [
    "WhatsApp Cloud API (Meta)",
    "Embedded Signup & Multi-WABA",
    "Motores Conversacionales IA",
    "Integración Balanzas / IoT",
    "Saneamiento & Migración Excel",
  ],
};

export const projectsData = [
  {
    id: 1,
    category: "clubes",
    vertical: "Clubes & Deporte",
    title: "Club Deportivo Nogoyá",
    subtitle: "Plataforma Integral Institucional y Deportiva",
    status: "production",
    description:
      "Sistema integral en producción para la gestión operativa de un club social y deportivo: portal institucional, padrón de socios, cobranza de cuotas, colonia de vacaciones, turnero de canchas y TPV de cantina con arqueo de caja.",
    tech: ["React", "Vite", "Node.js", "Express", "MySQL", "RBAC", "JWT"],
    demoUrl: "https://depor-git-main-birchenz.vercel.app/",
    codeUrl: "https://github.com/Martin-Birchenz/depor.git",
  },
  {
    id: 2,
    category: "clubes",
    vertical: "SaaS Deportivo",
    title: "SportCore",
    subtitle: "Plataforma Multi-Club & Carnet Digital con Mercado Pago",
    status: "production",
    description:
      "Evolución SaaS multi-tenant para instituciones deportivas: portal público personalizable por club, carnet digital con QR, cobro automatizado de cuotas con Mercado Pago y panel administrativo unificado.",
    tech: ["React", "Node.js", "Express", "MySQL Multi-Tenant", "Mercado Pago"],
    demoUrl: "https://sportcore.mbsoftware.com.ar",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 3,
    category: "ia",
    vertical: "WhatsApp Cloud API",
    title: "MB Chatbot Motor",
    subtitle: "Motor Conversacional Multi-Tenant + IA + Derivación Humana",
    status: "production",
    description:
      "Motor centralizado integrado con Meta WhatsApp Cloud API. Enruta mensajes por tenant y rubro, consulta bases SQL en tiempo real, asiste con IA y permite derivación a operador humano con pausa de sesión.",
    tech: ["Node.js", "Express", "WhatsApp Cloud API", "Gemini AI", "MySQL"],
    demoUrl: null,
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 4,
    category: "comercio",
    vertical: "E-commerce & Retail",
    title: "Nüdo e Hilarias",
    subtitle: "Tienda Online & Control de Inventario Comercial",
    status: "production",
    description:
      "Plataforma comercial para mercería, telas e hilados. Catálogo dinámico con variantes de medidas y colores, carrito con checkout guiado a WhatsApp y panel de stock con alertas de reposición.",
    tech: ["React", "Context API", "Node.js", "Express", "MySQL", "Cloudinary"],
    demoUrl: "https://nudo.mbsoftware.com.ar",
    codeUrl: "https://github.com/Martin-Birchenz/Kasanteria.git",
  },
  {
    id: 5,
    category: "comercio",
    vertical: "E-commerce SaaS",
    title: "E-commerce MT",
    subtitle: "Arquitectura Multi-Tienda Desacoplada",
    status: "production",
    description:
      "Motor de tiendas online preparado para múltiples comercios independientes bajo una misma infraestructura, con catálogos propios, gestión de pedidos y conexión directa con bots de WhatsApp.",
    tech: ["React", "Vite", "Node.js", "Express", "MySQL Multi-Tenant"],
    demoUrl: "https://ecommerce.mbsoftware.com.ar/t/demo",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 6,
    category: "operativo",
    vertical: "Talleres & Automotor",
    title: "GestorCar",
    subtitle: "ERP para Talleres Mecánicos y Rectificadoras",
    status: "production",
    description:
      "Sistema multi-taller para órdenes de trabajo, historial técnico por patente, presupuestos, control de repuestos, caja diaria y portal público de consulta de estado del vehículo.",
    tech: ["React", "Node.js", "Express", "MySQL", "JWT", "PDF"],
    demoUrl: "https://gestocar.mbsoftware.com.ar/login",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 7,
    category: "operativo",
    vertical: "Distribuidoras B2B",
    title: "GestorMayorista",
    subtitle: "Preventa Móvil, Reparto y Cuentas Corrientes",
    status: "production",
    description:
      "Plataforma B2B para distribuidoras: toma de pedidos en calle para preventistas, control de límites de crédito por comercio, libro mayor de cuentas corrientes y hoja de ruta de reparto.",
    tech: ["React", "Node.js", "Express", "MySQL", "RBAC"],
    demoUrl: "https://gestormayorista.mbsoftware.com.ar/login",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 8,
    category: "agro",
    vertical: "Agtech & Ganadería",
    title: "Agro Gestión",
    subtitle: "Trazabilidad Ganadera, Potreros y Balanzas IoT",
    status: "development",
    description:
      "Plataforma agropecuaria orientada a rodeos, carga animal por potrero, modelado zootécnico, campañas agrícolas e integración con balanzas electrónicas para pesaje en tiempo real.",
    tech: ["React", "Node.js", "Express", "MySQL", "IoT / Balanzas"],
    demoUrl: "https://agrogestion.mbsoftware.com.ar",
    codeUrl: "https://github.com/Martin-Birchenz",
  },
  {
    id: 9,
    category: "operativo",
    vertical: "Costos & Consultoría",
    title: "BT Costos & Gestión Productiva",
    subtitle: "Ingeniería de Costos, Márgenes y Control Operativo",
    status: "production",
    description:
      "Sistema desarrollado junto a consultoría contable para determinación de costos reales, simulación de márgenes, listas de precios y saneamiento administrativo de pymes.",
    tech: ["React", "Node.js", "Express", "MySQL", "Zod"],
    demoUrl: null,
    codeUrl: "https://github.com/Martin-Birchenz",
  },
];
