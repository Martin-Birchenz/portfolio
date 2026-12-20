// Material comercial interno: solo se sirve con sesión iniciada.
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
