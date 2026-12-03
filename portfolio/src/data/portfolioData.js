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

export const playbookData = {
  guiones: [
    {
      vertical: "Clubes Deportivos y Sociales",
      apertura:
        "Hola [Nombre], soy Martín de MB Software. Desarrollamos el sistema integral del Club Deportivo Nogoyá (socios, cuotas online con Mercado Pago, turnero de canchas y cantina). ¿Cómo están llevando hoy el padrón y la cobranza de cuotas?",
      dolor:
        "Cuotas atrasadas sin seguimiento, planillas sueltas entre subcomisiones y descontrol de caja en cantina/canchas.",
    },
    {
      vertical: "Talleres Mecánicos y Rectificadoras",
      apertura:
        "Hola [Nombre], soy Martín de MB Software. Armamos GestorCar para talleres: cargás la orden por patente, el cliente consulta el estado desde el celular y cerrás la caja diaria con saldos pendientes claros. ¿Te muestro en 2 minutos cómo funciona?",
      dolor:
        "Presupuestos perdidos en papel, clientes llamando todo el día para preguntar si está el auto y cuentas corrientes sin cobrar.",
    },
    {
      vertical: "Distribuidoras y Mayoristas",
      apertura:
        "Hola [Nombre], soy Martín de MB Software. Tenemos un sistema para distribuidoras con app para preventistas, control de tope de crédito por comercio y armado automático de hoja de ruta de reparto. ¿Cuántos preventistas tienen en la calle hoy?",
      dolor:
        "Pedidos por WhatsApp mal cargados, comercios excedidos de límite de cuenta corriente y errores en el armado de reparto.",
    },
    {
      vertical: "E-commerce / Retail y Comercios",
      apertura:
        "Hola [Nombre], soy Martín de MB Software. Implementamos tiendas con stock real por talle/color conectadas a un bot de WhatsApp que responde consultas y toma pedidos 24/7. ¿Hoy responden todo manual por mensaje?",
      dolor:
        "Pérdida de ventas por demora en responder WhatsApp y quiebres de stock por no tener catálogo sincronizado.",
    },
  ],
  objeciones: [
    {
      objecion: "“Ya nos manejamos con Excel / cuaderno y nos alcanza.”",
      respuesta:
        "Excel sirve hasta que querés saber en tiempo real quién te debe, cuánto stock real tenés o cuando dos personas tocan el mismo archivo. Además, si tienen planillas desordenadas, hacemos el saneamiento y migración inicial para que arranquen sin perder un solo dato.",
    },
    {
      objecion: "“Es caro el setup inicial.”",
      respuesta:
        "El setup se paga 50% al iniciar y 50% recién cuando te entrego el sistema funcionando con tus datos cargados y tu equipo capacitado. Se amortiza en el primer mes recuperando cobranzas o evitando errores de stock.",
    },
    {
      objecion: "“¿Qué pasa si aumenta mucho el abono mensual?”",
      respuesta:
        "El abono es transparente y previsible: solo se actualiza de forma trimestral según el índice oficial IPC del INDEC, sin sorpresas ni cargos ocultos.",
    },
    {
      objecion: "“No tenemos tiempo para cargar todo desde cero.”",
      respuesta:
        "Nosotros nos encargamos de la puesta en marcha inicial en el setup. Si tenés listados en Excel, los normalizamos e importamos para que el día 1 ya operes.",
    },
  ],
  sla: [
    {
      titulo: "Propiedad Intelectual (Ley 11.723)",
      detalle:
        "El código fuente, arquitectura, motores y diseños base son propiedad intelectual exclusiva de Martín Birchenz / MB Software (Ley 11.723). El cliente adquiere una licencia de uso SaaS intransferible mientras mantenga activo su abono.",
    },
    {
      titulo: "Esquema de Pagos y Actualización",
      detalle:
        "Setup inicial: 50% de anticipo contra orden de inicio y 50% contra entrega y puesta en producción. Abono mensual: ajuste trimestral automático por índice IPC (INDEC). Mora superior a 15 días corridos habilita la suspensión preventiva del servicio hasta regularizar.",
    },
    {
      titulo: "Alcance de Soporte Técnico",
      detalle:
        "Atención de incidencias y soporte operativo de Lunes a Viernes de 9:00 a 18:00 hs (Argentina) vía canal oficial de WhatsApp / ticket. Incluye mantenimiento preventivo, backups en nube y corrección de bugs del core.",
    },
    {
      titulo: "Exclusiones y Horas de Ingeniería",
      detalle:
        "No incluye carga manual recurrente de datos, diseño gráfico publicitario ni desarrollos a medida fuera del alcance contratado. Hora de ingeniería a medida / saneamiento de Excel sucio: $22.000 ARS/hora (100% adelantado contra alcance aprobado).",
    },
  ],
};
