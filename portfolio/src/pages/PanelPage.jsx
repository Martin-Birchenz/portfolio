import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hubApi } from "../services/hubApi";
import EmbeddedSignupCard from "../components/EmbeddedSignupCard";

const formatARS = (num) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(Number(num || 0));

const ESTADOS_PROSPECTO = [
  { value: "CONTACTADO", label: "Contactado", badge: "bg-secondary" },
  { value: "RESPUESTA", label: "Respondió", badge: "bg-info text-dark" },
  { value: "DEMO_AGENDADA", label: "Demo Agendada", badge: "bg-primary" },
  {
    value: "PROPUESTA_ENVIADA",
    label: "Propuesta Enviada",
    badge: "bg-warning text-dark",
  },
  { value: "CERRADO_GANADO", label: "Cerrado Ganado", badge: "bg-success" },
  { value: "DESCARTADO", label: "Descartado", badge: "bg-danger" },
];

const RUBROS_BOT = [
  { value: "sportcore", label: "Clubes Deportivos (sportcore)" },
  { value: "ecommerce_mt", label: "E-commerce Multi-Tienda (ecommerce_mt)" },
  { value: "nudo", label: "Nüdo e Hilarias (nudo)" },
  { value: "gestorcar", label: "Talleres Mecánicos (gestorcar)" },
  { value: "mayorista", label: "Distribuidoras (mayorista)" },
  { value: "agro", label: "Agro Gestión (agro)" },
  { value: "general", label: "General / Consultas (general)" },
];

const CATEGORIAS_FINANZAS = [
  "Software & Dev",
  "Deporte & Salud",
  "Ocio & Social",
  "Educación",
  "Auto Propio",
  "Vivienda & Servicios",
  "Alimentación & Mascotas",
  "Cuidado Personal",
  "Cobro SaaS / Cliente",
  "Otros",
];

function isTenantActivo(t) {
  if (typeof t?.activo !== "undefined" && t?.activo !== null) {
    return Number(t.activo) === 1 || t.activo === true;
  }
  const st = String(t?.estado || "").toLowerCase();
  return st === "activo" || st === "active";
}

function getTenantNombre(t) {
  return (
    t?.nombreMostrar ||
    t?.nombre_mostrar ||
    t?.nombreComercial ||
    t?.nombre_comercial ||
    t?.nombre ||
    "—"
  );
}

export default function PanelPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("verticales");
  // El playbook comercial vive en el backend: solo llega con sesión iniciada.
  const [playbookData, setPlaybookData] = useState({
    guiones: [],
    objeciones: [],
    sla: [],
  });

  useEffect(() => {
    hubApi
      .getPlaybook()
      .then((data) => setPlaybookData(data.playbook))
      .catch(() => {});
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [showManualTenant, setShowManualTenant] = useState(false);

  // Datos principales
  const [verticales, setVerticales] = useState([]);
  const [prospectos, setProspectos] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [tenantsError, setTenantsError] = useState("");
  const [presupuesto, setPresupuesto] = useState([]);
  const [movimientos, setMovimientos] = useState([]);

  // Estados Inbox Conversaciones & Templates
  const [selectedTenantKey, setSelectedTenantKey] = useState("");
  const [conversaciones, setConversaciones] = useState([]);
  const [loadingConvs, setLoadingConvs] = useState(false);
  const [selectedTelefono, setSelectedTelefono] = useState("");
  const [chatMensajes, setChatMensajes] = useState([]);
  const [loadingChat, setLoadingChat] = useState(false);
  const [textoRespuesta, setTextoRespuesta] = useState("");
  const [pausarBotAlResponder, setPausarBotAlResponder] = useState(true);
  const [enviandoMsg, setEnviandoMsg] = useState(false);

  const [templates, setTemplates] = useState([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [creandoTemplate, setCreandoTemplate] = useState(false);
  const [nuevoTemplate, setNuevoTemplate] = useState({
    name: "",
    category: "UTILITY",
    language: "es_AR",
    bodyText: "",
  });

  // Filtros CRM y Finanzas
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [filtroVertical, setFiltroVertical] = useState("TODAS");
  const [busquedaCrm, setBusquedaCrm] = useState("");
  const [filtroPagador, setFiltroPagador] = useState("TODOS");

  // Fechas
  const todayISO = new Date().toISOString().slice(0, 10);
  const currentMonthISO = todayISO.slice(0, 7);

  // Formularios
  const [nuevoProspecto, setNuevoProspecto] = useState({
    fecha_contacto: todayISO,
    vertical_codigo: "sportcore",
    empresa: "",
    contacto_nombre: "",
    telefono_canal: "",
    estado: "CONTACTADO",
    dolor_detectado: "",
    proxima_accion: "",
    fecha_seguimiento: "",
  });

  const [nuevoTenant, setNuevoTenant] = useState({
    rubro: "sportcore",
    empresaId: "",
    nombreMostrar: "",
    phoneNumberId: "",
    wabaId: "",
    accessToken: "",
  });

  const [nuevoPresupuestoItem, setNuevoPresupuestoItem] = useState({
    categoria: "Deporte & Salud",
    concepto: "",
    pagador: "YO",
    monto_mensual: "",
    medio_pago: "Mercado Pago",
    notas: "",
  });

  const [nuevoMovimiento, setNuevoMovimiento] = useState({
    fecha: todayISO,
    tipo: "GASTO",
    categoria: "Ocio & Social",
    descripcion: "",
    monto: "",
    medio_pago: "Mercado Pago",
    pagador: "YO",
  });

  function showToast(type, text) {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: "", text: "" }), 4000);
  }

  function handleCopyText(text, label = "Texto") {
    navigator.clipboard?.writeText(text);
    showToast("success", `${label} copiado al portapapeles`);
  }

  async function cargarTodo() {
    setLoading(true);
    try {
      const [vRes, pRes, fRes] = await Promise.all([
        hubApi.getVerticales(),
        hubApi.getProspectos(),
        hubApi.getFinanzas(),
      ]);
      setVerticales(vRes.verticales || []);
      setProspectos(pRes.prospectos || []);
      setPresupuesto(fRes.presupuesto || []);
      setMovimientos(fRes.movimientos || []);
    } catch (err) {
      showToast("danger", err.message);
    }

    try {
      const tRes = await hubApi.getTenants();
      const list = tRes.tenants || [];
      setTenants(list);
      setTenantsError("");
      if (list.length > 0 && !selectedTenantKey) {
        const first = list[0];
        const empId = first.empresaId ?? first.empresa_id;
        setSelectedTenantKey(`${first.rubro}:${empId}`);
      }
    } catch (err) {
      setTenantsError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarTodo();
  }, []);

  // Tenant seleccionado para Conversaciones y Templates
  const selectedTenant = useMemo(() => {
    if (!selectedTenantKey) return null;
    const [rubro, empIdStr] = selectedTenantKey.split(":");
    return (
      tenants.find(
        (t) =>
          t.rubro === rubro && String(t.empresaId ?? t.empresa_id) === empIdStr,
      ) || null
    );
  }, [tenants, selectedTenantKey]);

  // Cargar conversaciones al entrar a la pestaña o cambiar tenant
  async function cargarConversaciones(tenantObj = selectedTenant) {
    if (!tenantObj) return;
    const empId = tenantObj.empresaId ?? tenantObj.empresa_id;
    setLoadingConvs(true);
    try {
      const res = await hubApi.getConversaciones(tenantObj.rubro, empId);
      setConversaciones(res.conversaciones || res.data || []);
    } catch (err) {
      showToast("danger", err.message);
    } finally {
      setLoadingConvs(false);
    }
  }

  async function cargarChat(telefono, tenantObj = selectedTenant) {
    if (!tenantObj || !telefono) return;
    const empId = tenantObj.empresaId ?? tenantObj.empresa_id;
    setSelectedTelefono(telefono);
    setLoadingChat(true);
    try {
      const res = await hubApi.getChatMensajes(
        tenantObj.rubro,
        empId,
        telefono,
      );
      setChatMensajes(res.mensajes || res.messages || res.data || []);
    } catch (err) {
      showToast("danger", err.message);
    } finally {
      setLoadingChat(false);
    }
  }

  async function handleEnviarMensajeWa(e) {
    e.preventDefault();
    if (!selectedTenant || !selectedTelefono || !textoRespuesta.trim()) return;
    const empId = selectedTenant.empresaId ?? selectedTenant.empresa_id;
    setEnviandoMsg(true);
    try {
      await hubApi.enviarMensajeWa({
        rubro: selectedTenant.rubro,
        empresaId: Number(empId),
        telefono: selectedTelefono,
        texto: textoRespuesta.trim(),
        pausarBot: pausarBotAlResponder,
      });
      setTextoRespuesta("");
      await cargarChat(selectedTelefono, selectedTenant);
      await cargarConversaciones(selectedTenant);
      showToast(
        "success",
        pausarBotAlResponder
          ? "Mensaje enviado (bot pausado para este contacto)"
          : "Mensaje enviado por WhatsApp",
      );
    } catch (err) {
      showToast("danger", err.message);
    } finally {
      setEnviandoMsg(false);
    }
  }

  async function handleReactivarBotContacto() {
    if (!selectedTenant || !selectedTelefono) return;
    const empId = selectedTenant.empresaId ?? selectedTenant.empresa_id;
    try {
      await hubApi.resolverHandoff({
        rubro: selectedTenant.rubro,
        empresaId: Number(empId),
        telefono: selectedTelefono,
      });
      showToast("success", "Bot reactivado para este contacto");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  // Cargar templates al entrar a la pestaña o cambiar tenant
  async function cargarTemplates(tenantObj = selectedTenant) {
    if (!tenantObj) return;
    const empId = tenantObj.empresaId ?? tenantObj.empresa_id;
    setLoadingTemplates(true);
    try {
      const res = await hubApi.getTemplates(tenantObj.rubro, empId);
      setTemplates(res.templates || res.data || []);
    } catch (err) {
      showToast("danger", err.message);
    } finally {
      setLoadingTemplates(false);
    }
  }

  async function handleCrearTemplate(e) {
    e.preventDefault();
    if (!selectedTenant) return;
    const empId = selectedTenant.empresaId ?? selectedTenant.empresa_id;
    setCreandoTemplate(true);
    try {
      const cleanName = nuevoTemplate.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, "_");
      await hubApi.createTemplate({
        rubro: selectedTenant.rubro,
        empresaId: Number(empId),
        name: cleanName,
        category: nuevoTemplate.category,
        language: nuevoTemplate.language,
        bodyText: nuevoTemplate.bodyText.trim(),
      });
      setNuevoTemplate({
        name: "",
        category: "UTILITY",
        language: "es_AR",
        bodyText: "",
      });
      await cargarTemplates(selectedTenant);
      showToast("success", "Plantilla enviada a Meta para aprobación");
    } catch (err) {
      showToast("danger", err.message);
    } finally {
      setCreandoTemplate(false);
    }
  }

  useEffect(() => {
    if (activeTab === "conversaciones" && selectedTenant) {
      setSelectedTelefono("");
      setChatMensajes([]);
      cargarConversaciones(selectedTenant);
    }
    if (activeTab === "templates" && selectedTenant) {
      cargarTemplates(selectedTenant);
    }
  }, [activeTab, selectedTenantKey]);

  // --- HANDLERS VERTICALES & SIMULADOR ---
  async function handleUpdateVertical(id, patch) {
    try {
      const res = await hubApi.updateVertical(id, patch);
      setVerticales((prev) =>
        prev.map((v) => (v.id === id ? res.vertical : v)),
      );
      showToast("success", "Vertical y tarifas actualizadas");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  function handleTarifaBlur(v, field, rawValue) {
    const val = Math.max(0, Number(rawValue) || 0);
    if (val !== Number(v[field] || 0)) {
      handleUpdateVertical(v.id, { [field]: val });
    }
  }

  function handleLocalSimChange(id, field, value) {
    const num = Math.max(0, Number(value) || 0);
    setVerticales((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: num } : v)),
    );
  }

  const metricasSimulador = useMemo(() => {
    let setupsUnicos = 0;
    let mrrCore = 0;
    let mrrAddons = 0;
    let totalClientesMeta = 0;

    for (const v of verticales) {
      const c = Number(v.meta_clientes || 0);
      const w = Math.min(c, Number(v.meta_con_web || 0));
      const b = Math.min(c, Number(v.meta_con_bot || 0));

      totalClientesMeta += c;
      setupsUnicos +=
        c * Number(v.setup_core || 0) +
        w * Number(v.setup_web || 0) +
        b * Number(v.setup_bot || 0);

      mrrCore += c * Number(v.abono_core || 0);
      mrrAddons += w * Number(v.abono_web || 0) + b * Number(v.abono_bot || 0);
    }

    const mrrTotal = mrrCore + mrrAddons;
    const anualizadoConSetups = mrrTotal * 12 + setupsUnicos;

    return {
      totalClientesMeta,
      setupsUnicos,
      mrrCore,
      mrrAddons,
      mrrTotal,
      anualizadoConSetups,
    };
  }, [verticales]);

  const mrrRealActual = useMemo(() => {
    return verticales.reduce(
      (acc, v) =>
        acc + Number(v.clientes_activos || 0) * Number(v.abono_core || 0),
      0,
    );
  }, [verticales]);

  const totalClientesActivos = useMemo(() => {
    return verticales.reduce(
      (acc, v) => acc + Number(v.clientes_activos || 0),
      0,
    );
  }, [verticales]);

  // --- HANDLERS CRM B2B ---
  const contactosHoy = useMemo(() => {
    return prospectos.filter(
      (p) => String(p.fecha_contacto).slice(0, 10) === todayISO,
    ).length;
  }, [prospectos, todayISO]);

  const prospectosFiltrados = useMemo(() => {
    const q = busquedaCrm.trim().toLowerCase();
    return prospectos.filter((p) => {
      if (filtroEstado !== "TODOS" && p.estado !== filtroEstado) return false;
      if (filtroVertical !== "TODAS" && p.vertical_codigo !== filtroVertical)
        return false;
      if (q) {
        const matchEmpresa = (p.empresa || "").toLowerCase().includes(q);
        const matchContacto = (p.contacto_nombre || "")
          .toLowerCase()
          .includes(q);
        const matchCanal = (p.telefono_canal || "").toLowerCase().includes(q);
        if (!matchEmpresa && !matchContacto && !matchCanal) return false;
      }
      return true;
    });
  }, [prospectos, filtroEstado, filtroVertical, busquedaCrm]);

  async function handleCrearProspecto(e) {
    e.preventDefault();
    try {
      const payload = {
        ...nuevoProspecto,
        fecha_seguimiento: nuevoProspecto.fecha_seguimiento || null,
      };
      const res = await hubApi.createProspecto(payload);
      setProspectos((prev) => [res.prospecto, ...prev]);
      setNuevoProspecto({
        fecha_contacto: todayISO,
        vertical_codigo: nuevoProspecto.vertical_codigo,
        empresa: "",
        contacto_nombre: "",
        telefono_canal: "",
        estado: "CONTACTADO",
        dolor_detectado: "",
        proxima_accion: "",
        fecha_seguimiento: "",
      });
      showToast("success", "Prospecto agregado al CRM");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleUpdateProspecto(id, patch) {
    try {
      const res = await hubApi.updateProspecto(id, patch);
      setProspectos((prev) =>
        prev.map((p) => (p.id === id ? res.prospecto : p)),
      );
      showToast("success", "Prospecto actualizado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleDeleteProspecto(id) {
    if (!window.confirm("¿Eliminar este prospecto del CRM?")) return;
    try {
      await hubApi.deleteProspecto(id);
      setProspectos((prev) => prev.filter((p) => p.id !== id));
      showToast("success", "Prospecto eliminado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  // --- HANDLERS BOTS & TENANTS ---
  async function handleVincularTenant(e) {
    e.preventDefault();
    const empresaNum = Number(nuevoTenant.empresaId);
    const phoneId = nuevoTenant.phoneNumberId.trim();
    const nombre = nuevoTenant.nombreMostrar.trim();

    if (!empresaNum || empresaNum < 1 || !nombre || !phoneId) {
      showToast(
        "danger",
        "Completá ID Empresa válido, Nombre Comercial y Phone Number ID.",
      );
      return;
    }

    try {
      await hubApi.vincularTenant({
        rubro: nuevoTenant.rubro,
        empresaId: empresaNum,
        nombreMostrar: nombre,
        phoneNumberId: phoneId,
        wabaId: nuevoTenant.wabaId.trim() || undefined,
        accessToken: nuevoTenant.accessToken.trim() || undefined,
      });
      setNuevoTenant({
        rubro: "sportcore",
        empresaId: "",
        nombreMostrar: "",
        phoneNumberId: "",
        wabaId: "",
        accessToken: "",
      });
      const tRes = await hubApi.getTenants();
      setTenants(tRes.tenants || []);
      showToast(
        "success",
        "Tenant vinculado correctamente en mb-chatbot-motor",
      );
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleToggleEstadoTenant(tenant) {
    const actualmenteActivo = isTenantActivo(tenant);
    const nuevoEstado = actualmenteActivo ? "pausado" : "activo";
    const empId = tenant.empresaId ?? tenant.empresa_id;
    try {
      await hubApi.cambiarEstadoTenant({
        id: tenant.id,
        rubro: tenant.rubro,
        empresaId: Number(empId),
        estado: nuevoEstado,
        activo: !actualmenteActivo,
      });
      const tRes = await hubApi.getTenants();
      setTenants(tRes.tenants || []);
      showToast("success", `Bot ${nuevoEstado}`);
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleEliminarTenant(tenant) {
    const rubro = tenant.rubro;
    const empId = tenant.empresaId ?? tenant.empresa_id;
    const nombre = getTenantNombre(tenant);
    if (
      !window.confirm(`¿Eliminar el tenant "${nombre}" (${rubro} #${empId})?`)
    ) {
      return;
    }
    try {
      await hubApi.eliminarTenant(rubro, empId);
      setTenants((prev) =>
        prev.filter(
          (t) =>
            !(
              t.rubro === rubro &&
              String(t.empresaId ?? t.empresa_id) === String(empId)
            ),
        ),
      );
      if (selectedTenantKey === `${rubro}:${empId}`) {
        setSelectedTenantKey("");
      }
      showToast("success", "Tenant eliminado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  // --- HANDLERS FINANZAS & INDEPENDENCIA ---
  const resumenFinanzas = useMemo(() => {
    const activos = presupuesto.filter((i) => Number(i.activo) === 1);
    const totalYo = activos
      .filter((i) => i.pagador === "YO")
      .reduce((acc, i) => acc + Number(i.monto_mensual || 0), 0);
    const totalPapa = activos
      .filter((i) => i.pagador === "PAPA")
      .reduce((acc, i) => acc + Number(i.monto_mensual || 0), 0);
    const totalAlquiler = activos
      .filter((i) => i.pagador === "FUTURO_ALQUILER")
      .reduce((acc, i) => acc + Number(i.monto_mensual || 0), 0);

    const independenciaCasa = totalYo + totalPapa;
    const independenciaMudado = independenciaCasa + totalAlquiler;

    const movMes = movimientos.filter(
      (m) => String(m.fecha).slice(0, 7) === currentMonthISO,
    );
    const ingresosMes = movMes
      .filter((m) => m.tipo === "INGRESO")
      .reduce((acc, m) => acc + Number(m.monto || 0), 0);
    const gastosMesYo = movMes
      .filter((m) => m.tipo === "GASTO" && m.pagador === "YO")
      .reduce((acc, m) => acc + Number(m.monto || 0), 0);

    const baseIngresoComparacion = Math.max(mrrRealActual, ingresosMes);
    const pctAutonomiaPropia =
      totalYo > 0
        ? Math.min(100, Math.round((baseIngresoComparacion / totalYo) * 100))
        : 100;
    const pctIndependenciaTotal =
      independenciaCasa > 0
        ? Math.min(
            100,
            Math.round((baseIngresoComparacion / independenciaCasa) * 100),
          )
        : 0;

    return {
      totalYo,
      totalPapa,
      totalAlquiler,
      independenciaCasa,
      independenciaMudado,
      ingresosMes,
      gastosMesYo,
      pctAutonomiaPropia,
      pctIndependenciaTotal,
    };
  }, [presupuesto, movimientos, currentMonthISO, mrrRealActual]);

  const presupuestoFiltrado = useMemo(() => {
    if (filtroPagador === "TODOS") return presupuesto;
    return presupuesto.filter((i) => i.pagador === filtroPagador);
  }, [presupuesto, filtroPagador]);

  async function handleCrearPresupuestoItem(e) {
    e.preventDefault();
    try {
      const res = await hubApi.createPresupuestoItem({
        ...nuevoPresupuestoItem,
        monto_mensual: Number(nuevoPresupuestoItem.monto_mensual),
      });
      setPresupuesto((prev) => [...prev, res.item]);
      setNuevoPresupuestoItem({
        categoria: nuevoPresupuestoItem.categoria,
        concepto: "",
        pagador: nuevoPresupuestoItem.pagador,
        monto_mensual: "",
        medio_pago: "Mercado Pago",
        notas: "",
      });
      showToast("success", "Ítem agregado a la estructura mensual");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleUpdatePresupuestoItem(id, patch) {
    try {
      const res = await hubApi.updatePresupuestoItem(id, patch);
      setPresupuesto((prev) => prev.map((i) => (i.id === id ? res.item : i)));
      showToast("success", "Presupuesto actualizado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleDeletePresupuestoItem(id) {
    if (!window.confirm("¿Eliminar este concepto de tu estructura mensual?"))
      return;
    try {
      await hubApi.deletePresupuestoItem(id);
      setPresupuesto((prev) => prev.filter((i) => i.id !== id));
      showToast("success", "Concepto eliminado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleCrearMovimiento(e) {
    e.preventDefault();
    try {
      const res = await hubApi.createMovimiento({
        ...nuevoMovimiento,
        monto: Number(nuevoMovimiento.monto),
      });
      setMovimientos((prev) => [res.movimiento, ...prev]);
      setNuevoMovimiento({
        fecha: todayISO,
        tipo: nuevoMovimiento.tipo,
        categoria: nuevoMovimiento.categoria,
        descripcion: "",
        monto: "",
        medio_pago: nuevoMovimiento.medio_pago,
        pagador: nuevoMovimiento.pagador,
      });
      showToast("success", "Movimiento registrado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  async function handleDeleteMovimiento(id) {
    try {
      await hubApi.deleteMovimiento(id);
      setMovimientos((prev) => prev.filter((m) => m.id !== id));
      showToast("success", "Movimiento borrado");
    } catch (err) {
      showToast("danger", err.message);
    }
  }

  // --- CONFIGURACIÓN DE NAVEGACIÓN LATERAL ---
  const navGroups = [
    {
      group: "OPERACIÓN SAAS",
      items: [
        {
          id: "verticales",
          label: "Tablero & Verticales",
          subtitle:
            "Estado de productos, clientes activos, tarifas editables y entregables",
          icon: "bi-grid-1x2-fill",
          badge: `${totalClientesActivos} act.`,
        },
        {
          id: "simulador",
          label: "Simulador MRR",
          subtitle: "Proyección de ingresos recurrentes y setups por vertical",
          icon: "bi-graph-up-arrow",
          badge: formatARS(metricasSimulador.mrrTotal),
        },
        {
          id: "bots",
          label: "Bots & Tenants",
          subtitle: "Conexión Meta Tech Provider (Embedded Signup) y motor IA",
          icon: "bi-whatsapp",
          badge: `${tenants.length}`,
        },
        {
          id: "conversaciones",
          label: "Conversaciones",
          subtitle:
            "Inbox en vivo de WhatsApp, respuestas manuales y control de handoff",
          icon: "bi-chat-dots-fill",
        },
        {
          id: "templates",
          label: "Templates WA",
          subtitle:
            "Creación y estado de aprobación de plantillas en WhatsApp Business",
          icon: "bi-file-earmark-text-fill",
        },
      ],
    },
    {
      group: "CRECIMIENTO & FINANZAS",
      items: [
        {
          id: "crm",
          label: "CRM Prospección",
          subtitle: "Seguimiento comercial B2B y meta diaria de 5 contactos",
          icon: "bi-people-fill",
          badge: `${contactosHoy}/5`,
          badgeHighlight:
            contactosHoy >= 5 ? "bg-success" : "bg-warning text-dark",
        },
        {
          id: "playbook",
          label: "Playbook & SLA",
          subtitle: "Guiones de venta, objeciones y cláusulas de contrato",
          icon: "bi-journal-check",
        },
        {
          id: "finanzas",
          label: "Finanzas & Libertad",
          subtitle:
            "Flujo de caja diario y simulador de independencia económica",
          icon: "bi-wallet2",
          badge: `${resumenFinanzas.pctIndependenciaTotal}%`,
        },
      ],
    },
  ];

  const currentSection = useMemo(() => {
    for (const g of navGroups) {
      const found = g.items.find((i) => i.id === activeTab);
      if (found) return found;
    }
    return navGroups[0].items[0];
  }, [
    activeTab,
    totalClientesActivos,
    metricasSimulador.mrrTotal,
    tenants.length,
    contactosHoy,
    resumenFinanzas.pctIndependenciaTotal,
  ]);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <div
      className="min-vh-100 d-flex text-light"
      style={{ backgroundColor: "#090b10" }}
    >
      {/* BACKDROP MOBILE SIDEBAR */}
      {mobileMenuOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-lg-none"
          style={{ backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1035 }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR LATERAL FIJO */}
      <aside
        className={`d-flex flex-column justify-content-between border-end border-secondary border-opacity-25 ${
          mobileMenuOpen
            ? "position-fixed top-0 start-0 h-100"
            : "d-none d-lg-flex"
        }`}
        style={{
          width: "268px",
          minWidth: "268px",
          backgroundColor: "#0d1117",
          zIndex: 1040,
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {/* Marca + KPI MRR Lateral */}
        <div className="p-3 border-bottom border-secondary border-opacity-25">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div className="d-flex align-items-center gap-2">
              <div
                className="rounded-2 d-flex align-items-center justify-content-center fw-bold font-mono text-white"
                style={{
                  width: "34px",
                  height: "34px",
                  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                }}
              >
                MB
              </div>
              <div>
                <div className="fw-bold font-mono text-white lh-1">
                  MB<span className="text-primary">.command</span>
                </div>
                <small
                  className="text-secondary font-mono"
                  style={{ fontSize: "11px" }}
                >
                  SaaS Operations Hub
                </small>
              </div>
            </div>
            <button
              className="btn btn-sm btn-outline-secondary d-lg-none"
              onClick={() => setMobileMenuOpen(false)}
            >
              ×
            </button>
          </div>

          <div
            className="p-2.5 rounded-2 border border-primary border-opacity-25"
            style={{
              backgroundColor: "rgba(37, 99, 235, 0.08)",
              padding: "10px",
            }}
          >
            <div className="d-flex justify-content-between align-items-center">
              <span
                className="text-secondary font-mono"
                style={{ fontSize: "11px" }}
              >
                MRR CORE ACTUAL
              </span>
              <span
                className="badge bg-success bg-opacity-25 text-success font-mono"
                style={{ fontSize: "10px" }}
              >
                ACTIVO
              </span>
            </div>
            <div className="fs-5 fw-bold text-white font-mono mt-1">
              {formatARS(mrrRealActual)}
            </div>
          </div>
        </div>

        {/* Menú de Navegación */}
        <div className="flex-grow-1 overflow-auto p-3 d-flex flex-column gap-4">
          {navGroups.map((group) => (
            <div key={group.group}>
              <div
                className="text-secondary fw-bold font-mono px-2 mb-2"
                style={{ fontSize: "10px", letterSpacing: "0.08em" }}
              >
                {group.group}
              </div>
              <div className="d-flex flex-column gap-1">
                {group.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-2 border-0 transition-all ${
                        isActive
                          ? "text-white fw-semibold"
                          : "text-secondary bg-transparent"
                      }`}
                      style={{
                        backgroundColor: isActive ? "#1e293b" : "transparent",
                        borderLeft: isActive
                          ? "3px solid #3b82f6"
                          : "3px solid transparent",
                        fontSize: "13px",
                      }}
                    >
                      <span className="d-flex align-items-center gap-2 text-truncate">
                        <i
                          className={`bi ${item.icon} ${isActive ? "text-primary" : ""}`}
                        />
                        <span className="text-truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`badge font-mono ms-2 ${
                            item.badgeHighlight
                              ? item.badgeHighlight
                              : isActive
                                ? "bg-primary text-white"
                                : "bg-dark text-secondary border border-secondary border-opacity-50"
                          }`}
                          style={{ fontSize: "10px" }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer del Sidebar: Usuario & Acciones */}
        <div className="p-3 border-top border-secondary border-opacity-25">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <div className="text-truncate pe-2">
              <div className="small fw-semibold text-white text-truncate">
                {user?.nombre || "Martín Birchenz"}
              </div>
              <div
                className="text-secondary font-mono text-truncate"
                style={{ fontSize: "11px" }}
              >
                {user?.email || "Founder & Tech Lead"}
              </div>
            </div>
          </div>
          <div className="d-flex gap-2">
            <Link
              to="/"
              className="btn btn-outline-secondary btn-sm flex-grow-1 font-mono"
              style={{ fontSize: "11px" }}
            >
              Web Pública ↗
            </Link>
            <button
              onClick={logout}
              className="btn btn-outline-danger btn-sm font-mono"
              style={{ fontSize: "11px" }}
            >
              Salir
            </button>
          </div>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-grow-1 d-flex flex-column min-w-0">
        {/* TOPBAR CONTEXTUAL */}
        <header
          className="border-bottom border-secondary border-opacity-25 px-4 py-3 sticky-top d-flex align-items-center justify-content-between gap-3"
          style={{
            backgroundColor: "rgba(13, 17, 23, 0.92)",
            backdropFilter: "blur(8px)",
            zIndex: 1020,
          }}
        >
          <div className="d-flex align-items-center gap-3 min-w-0">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-lg-none"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú"
            >
              ☰
            </button>
            <div className="min-w-0">
              <h1 className="h5 fw-bold text-white mb-0 text-truncate">
                {currentSection.label}
              </h1>
              <p className="text-secondary small mb-0 text-truncate d-none sm-block d-sm-block">
                {currentSection.subtitle}
              </p>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={cargarTodo}
              className="btn btn-outline-secondary btn-sm font-mono"
              title="Refrescar datos"
            >
              ↻ Sync
            </button>
          </div>
        </header>

        <main className="p-3 p-md-4 flex-grow-1">
          {feedback.text && (
            <div
              className={`alert alert-${feedback.type} py-2 small font-mono shadow-sm`}
              role="alert"
            >
              {feedback.text}
            </div>
          )}

          {loading ? (
            <div className="text-center py-5 text-secondary font-mono">
              Cargando centro de operaciones...
            </div>
          ) : (
            <>
              {/* ========================================================= */}
              {/* 1. TABLERO & VERTICALES (CON PRECIOS EDITABLES)           */}
              {/* ========================================================= */}
              {activeTab === "verticales" && (
                <div className="d-flex flex-column gap-4">
                  {/* KPIs Ejecutivos */}
                  <div className="row g-3">
                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #3b82f6",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          CLIENTES ACTIVOS
                        </div>
                        <div className="fs-3 fw-bold text-white mt-1">
                          {totalClientesActivos}
                        </div>
                        <div className="text-secondary small font-mono">
                          En {verticales.length} verticales SaaS
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #10b981",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          MRR CORE BASE
                        </div>
                        <div className="fs-3 fw-bold text-success mt-1">
                          {formatARS(mrrRealActual)}
                        </div>
                        <div className="text-secondary small font-mono">
                          Facturación recurrente mensual
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #8b5cf6",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          HORA INGENIERÍA / EXCEL
                        </div>
                        <div className="fs-3 fw-bold text-white mt-1">
                          $22.000{" "}
                          <span className="fs-6 text-secondary">ARS</span>
                        </div>
                        <div className="text-secondary small font-mono">
                          Desarrollos fuera de alcance SLA
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #f59e0b",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          CLÁUSULA AJUSTE & MORA
                        </div>
                        <div className="fs-6 fw-bold text-warning mt-2">
                          IPC INDEC Trimestral
                        </div>
                        <div className="text-secondary small font-mono mt-1">
                          Corte automático &gt; 15 días
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Grilla de Verticales */}
                  <div className="row g-3">
                    {verticales.map((v) => {
                      const checklistCount =
                        Number(Boolean(v.tiene_loom)) +
                        Number(Boolean(v.tiene_folleto)) +
                        Number(Boolean(v.tiene_sla));

                      return (
                        <div key={v.id} className="col-lg-6">
                          <div
                            className="card border-secondary border-opacity-25 p-3 h-100 rounded-3"
                            style={{ backgroundColor: "#11161f" }}
                          >
                            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                              <div className="flex-grow-1">
                                <div className="d-flex align-items-center gap-2 mb-1">
                                  <h5 className="fw-bold text-white mb-0">
                                    {v.nombre}
                                  </h5>
                                  <span className="badge bg-dark border border-secondary border-opacity-50 text-secondary font-mono">
                                    {checklistCount}/3 kit comercial
                                  </span>
                                </div>
                                <input
                                  type="text"
                                  className="form-control form-control-sm bg-transparent text-secondary border-0 px-0 py-0 small font-mono"
                                  placeholder="Nota tarifaria (ej. incluye 3 preventistas)..."
                                  defaultValue={v.nota_tarifa || ""}
                                  onBlur={(e) => {
                                    if (
                                      e.target.value !== (v.nota_tarifa || "")
                                    ) {
                                      handleUpdateVertical(v.id, {
                                        nota_tarifa: e.target.value,
                                      });
                                    }
                                  }}
                                />
                              </div>
                              <select
                                className="form-select form-select-sm bg-dark text-light border-secondary w-auto font-mono"
                                value={v.estado_demo}
                                onChange={(e) =>
                                  handleUpdateVertical(v.id, {
                                    estado_demo: e.target.value,
                                  })
                                }
                              >
                                <option value="EN_PRODUCCION">
                                  🟢 En Producción
                                </option>
                                <option value="DEMO_LISTA">
                                  🔵 Demo Lista
                                </option>
                                <option value="EN_DESARROLLO">
                                  🟡 En Desarrollo
                                </option>
                              </select>
                            </div>

                            {/* Tabla de Tarifas Editables en Línea */}
                            <div className="table-responsive mb-3">
                              <table className="table table-dark table-sm table-bordered border-secondary border-opacity-50 align-middle mb-0 small font-mono">
                                <thead className="table-active">
                                  <tr>
                                    <th>Módulo</th>
                                    <th>Setup 50/50 (ARS)</th>
                                    <th>Abono Mes (ARS)</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {/* Core SaaS */}
                                  <tr>
                                    <td className="text-white fw-semibold">
                                      Core SaaS
                                    </td>
                                    <td>
                                      <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-black text-secondary border-secondary">
                                          $
                                        </span>
                                        <input
                                          key={`setup_core_${v.id}_${v.setup_core}`}
                                          type="number"
                                          min="0"
                                          step="1000"
                                          className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                                          defaultValue={v.setup_core}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.target.blur();
                                            }
                                          }}
                                          onBlur={(e) =>
                                            handleTarifaBlur(
                                              v,
                                              "setup_core",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </div>
                                    </td>
                                    <td>
                                      <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-black text-success border-secondary">
                                          $
                                        </span>
                                        <input
                                          key={`abono_core_${v.id}_${v.abono_core}`}
                                          type="number"
                                          min="0"
                                          step="1000"
                                          className="form-control form-control-sm bg-dark text-success fw-bold border-secondary font-mono"
                                          defaultValue={v.abono_core}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.target.blur();
                                            }
                                          }}
                                          onBlur={(e) =>
                                            handleTarifaBlur(
                                              v,
                                              "abono_core",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </div>
                                    </td>
                                  </tr>

                                  {/* Add-on Web */}
                                  <tr>
                                    <td className="text-secondary">
                                      Add-on Web
                                    </td>
                                    <td>
                                      <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-black text-secondary border-secondary">
                                          $
                                        </span>
                                        <input
                                          key={`setup_web_${v.id}_${v.setup_web}`}
                                          type="number"
                                          min="0"
                                          step="1000"
                                          className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                                          defaultValue={v.setup_web}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.target.blur();
                                            }
                                          }}
                                          onBlur={(e) =>
                                            handleTarifaBlur(
                                              v,
                                              "setup_web",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </div>
                                    </td>
                                    <td>
                                      <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-black text-secondary border-secondary">
                                          $
                                        </span>
                                        <input
                                          key={`abono_web_${v.id}_${v.abono_web}`}
                                          type="number"
                                          min="0"
                                          step="1000"
                                          className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                                          defaultValue={v.abono_web}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.target.blur();
                                            }
                                          }}
                                          onBlur={(e) =>
                                            handleTarifaBlur(
                                              v,
                                              "abono_web",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </div>
                                    </td>
                                  </tr>

                                  {/* Add-on Bot IA */}
                                  <tr>
                                    <td className="text-secondary">
                                      Add-on Bot IA
                                    </td>
                                    <td>
                                      <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-black text-secondary border-secondary">
                                          $
                                        </span>
                                        <input
                                          key={`setup_bot_${v.id}_${v.setup_bot}`}
                                          type="number"
                                          min="0"
                                          step="1000"
                                          className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                                          defaultValue={v.setup_bot}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.target.blur();
                                            }
                                          }}
                                          onBlur={(e) =>
                                            handleTarifaBlur(
                                              v,
                                              "setup_bot",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </div>
                                    </td>
                                    <td>
                                      <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-black text-secondary border-secondary">
                                          $
                                        </span>
                                        <input
                                          key={`abono_bot_${v.id}_${v.abono_bot}`}
                                          type="number"
                                          min="0"
                                          step="1000"
                                          className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                                          defaultValue={v.abono_bot}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.target.blur();
                                            }
                                          }}
                                          onBlur={(e) =>
                                            handleTarifaBlur(
                                              v,
                                              "abono_bot",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </div>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>

                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2 border-top border-secondary border-opacity-25">
                              <div className="d-flex align-items-center gap-2">
                                <span className="small text-secondary font-mono">
                                  Clientes activos:
                                </span>
                                <input
                                  type="number"
                                  min="0"
                                  className="form-control form-control-sm bg-dark text-light border-secondary font-mono text-center fw-bold"
                                  style={{ width: "68px" }}
                                  value={v.clientes_activos}
                                  onChange={(e) =>
                                    handleUpdateVertical(v.id, {
                                      clientes_activos: Math.max(
                                        0,
                                        Number(e.target.value) || 0,
                                      ),
                                    })
                                  }
                                />
                              </div>

                              <div className="d-flex flex-wrap gap-3 small font-mono">
                                <label className="form-check-label d-flex align-items-center gap-1 text-light">
                                  <input
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={Boolean(v.tiene_loom)}
                                    onChange={(e) =>
                                      handleUpdateVertical(v.id, {
                                        tiene_loom: e.target.checked,
                                      })
                                    }
                                  />
                                  Loom 90s
                                </label>
                                <label className="form-check-label d-flex align-items-center gap-1 text-light">
                                  <input
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={Boolean(v.tiene_folleto)}
                                    onChange={(e) =>
                                      handleUpdateVertical(v.id, {
                                        tiene_folleto: e.target.checked,
                                      })
                                    }
                                  />
                                  Folleto PDF
                                </label>
                                <label className="form-check-label d-flex align-items-center gap-1 text-light">
                                  <input
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={Boolean(v.tiene_sla)}
                                    onChange={(e) =>
                                      handleUpdateVertical(v.id, {
                                        tiene_sla: e.target.checked,
                                      })
                                    }
                                  />
                                  Contrato SLA
                                </label>
                              </div>
                            </div>

                            <div className="mt-3">
                              <label className="small text-secondary font-mono mb-1">
                                Próximo hito técnico / comercial:
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm bg-dark text-light border-secondary"
                                defaultValue={v.proximo_hito || ""}
                                onBlur={(e) => {
                                  if (
                                    e.target.value !== (v.proximo_hito || "")
                                  ) {
                                    handleUpdateVertical(v.id, {
                                      proximo_hito: e.target.value,
                                    });
                                  }
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 2. SIMULADOR MRR                                          */}
              {/* ========================================================= */}
              {activeTab === "simulador" && (
                <div className="d-flex flex-column gap-4">
                  <div className="row g-3">
                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #64748b",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          CLIENTES META
                        </div>
                        <div className="fs-3 fw-bold text-white mt-1">
                          {metricasSimulador.totalClientesMeta}
                        </div>
                        <div className="text-secondary small font-mono">
                          Objetivo de cartera activa
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #06b6d4",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          SETUPS ÚNICOS TOTALES
                        </div>
                        <div className="fs-3 fw-bold text-info mt-1">
                          {formatARS(metricasSimulador.setupsUnicos)}
                        </div>
                        <div className="text-secondary small font-mono">
                          Anticipo 50%:{" "}
                          {formatARS(metricasSimulador.setupsUnicos / 2)}
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #10b981",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          MRR TOTAL PROYECTADO
                        </div>
                        <div className="fs-3 fw-bold text-success mt-1">
                          {formatARS(metricasSimulador.mrrTotal)}
                        </div>
                        <div className="text-secondary small font-mono">
                          Core {formatARS(metricasSimulador.mrrCore)} + Add-ons{" "}
                          {formatARS(metricasSimulador.mrrAddons)}
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-primary border-opacity-50 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #3b82f6",
                        }}
                      >
                        <div className="text-primary small font-mono">
                          PROYECCIÓN 12M + SETUPS
                        </div>
                        <div className="fs-3 fw-bold text-white mt-1">
                          {formatARS(metricasSimulador.anualizadoConSetups)}
                        </div>
                        <div className="text-secondary small font-mono">
                          ARR estimado anualizado
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                      <div>
                        <h5 className="fw-bold text-white mb-0">
                          Configuración de Metas por Vertical
                        </h5>
                        <span className="text-secondary small font-mono">
                          Simulá cuántos clientes cerrás con Core, Web y Bot IA
                          y guardá cada escenario
                        </span>
                      </div>
                    </div>

                    <div className="table-responsive">
                      <table className="table table-dark table-hover align-middle small font-mono mb-0">
                        <thead>
                          <tr className="text-secondary">
                            <th>Vertical</th>
                            <th>Clientes Meta</th>
                            <th>Con Add-on Web</th>
                            <th>Con Add-on Bot IA</th>
                            <th>Setup Acum.</th>
                            <th>MRR Vertical</th>
                            <th className="text-end">Guardar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {verticales.map((v) => {
                            const c = Number(v.meta_clientes || 0);
                            const w = Math.min(c, Number(v.meta_con_web || 0));
                            const b = Math.min(c, Number(v.meta_con_bot || 0));
                            const setupRow =
                              c * Number(v.setup_core) +
                              w * Number(v.setup_web) +
                              b * Number(v.setup_bot);
                            const mrrRow =
                              c * Number(v.abono_core) +
                              w * Number(v.abono_web) +
                              b * Number(v.abono_bot);

                            return (
                              <tr key={v.id}>
                                <td className="fw-semibold text-white">
                                  {v.nombre}
                                </td>
                                <td style={{ width: "120px" }}>
                                  <input
                                    type="number"
                                    min="0"
                                    className="form-control form-control-sm bg-dark text-light border-secondary"
                                    value={v.meta_clientes}
                                    onChange={(e) =>
                                      handleLocalSimChange(
                                        v.id,
                                        "meta_clientes",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </td>
                                <td style={{ width: "120px" }}>
                                  <input
                                    type="number"
                                    min="0"
                                    max={v.meta_clientes}
                                    disabled={Number(v.setup_web) === 0}
                                    className="form-control form-control-sm bg-dark text-light border-secondary"
                                    value={v.meta_con_web}
                                    onChange={(e) =>
                                      handleLocalSimChange(
                                        v.id,
                                        "meta_con_web",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </td>
                                <td style={{ width: "120px" }}>
                                  <input
                                    type="number"
                                    min="0"
                                    max={v.meta_clientes}
                                    disabled={Number(v.setup_bot) === 0}
                                    className="form-control form-control-sm bg-dark text-light border-secondary"
                                    value={v.meta_con_bot}
                                    onChange={(e) =>
                                      handleLocalSimChange(
                                        v.id,
                                        "meta_con_bot",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </td>
                                <td className="text-info">
                                  {formatARS(setupRow)}
                                </td>
                                <td className="text-success fw-bold">
                                  {formatARS(mrrRow)}
                                </td>
                                <td className="text-end">
                                  <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() =>
                                      handleUpdateVertical(v.id, {
                                        meta_clientes: Number(
                                          v.meta_clientes || 0,
                                        ),
                                        meta_con_web: Number(
                                          v.meta_con_web || 0,
                                        ),
                                        meta_con_bot: Number(
                                          v.meta_con_bot || 0,
                                        ),
                                      })
                                    }
                                  >
                                    Guardar
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 3. BOTS & TENANTS (CON EMBEDDED SIGNUP)                   */}
              {/* ========================================================= */}
              {activeTab === "bots" && (
                <div className="d-flex flex-column gap-4">
                  {tenantsError && (
                    <div className="alert alert-warning small font-mono mb-0">
                      Aviso motor chatbot: {tenantsError}
                    </div>
                  )}

                  {/* Flujo Automático Tech Provider */}
                  <EmbeddedSignupCard
                    rubros={RUBROS_BOT}
                    onSuccess={async () => {
                      const tRes = await hubApi.getTenants();
                      setTenants(tRes.tenants || []);
                      showToast(
                        "success",
                        "WhatsApp vinculado y webhook suscrito automáticamente",
                      );
                    }}
                    onError={(msg) => showToast("danger", msg)}
                  />

                  {/* Alta Manual Colapsable */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex justify-content-between align-items-center gap-2">
                      <div>
                        <h6 className="fw-bold text-white mb-0">
                          Vinculación Manual (Modo Avanzado / Contingencia)
                        </h6>
                        <span className="text-secondary small font-mono">
                          Cargá Phone Number ID, WABA ID y Token si no usás el
                          popup de Meta
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm font-mono shrink-0"
                        onClick={() => setShowManualTenant(!showManualTenant)}
                      >
                        {showManualTenant
                          ? "Ocultar formulario ▲"
                          : "Mostrar formulario ▼"}
                      </button>
                    </div>

                    {showManualTenant && (
                      <form
                        onSubmit={handleVincularTenant}
                        className="row g-2 mt-3 pt-3 border-top border-secondary border-opacity-25"
                      >
                        <div className="col-md-2">
                          <label className="form-label small text-secondary font-mono mb-1">
                            Rubro *
                          </label>
                          <select
                            className="form-select form-select-sm bg-dark text-light border-secondary"
                            value={nuevoTenant.rubro}
                            onChange={(e) =>
                              setNuevoTenant({
                                ...nuevoTenant,
                                rubro: e.target.value,
                              })
                            }
                          >
                            {RUBROS_BOT.map((r) => (
                              <option key={r.value} value={r.value}>
                                {r.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-md-2">
                          <label className="form-label small text-secondary font-mono mb-1">
                            ID Empresa *
                          </label>
                          <input
                            type="number"
                            min="1"
                            placeholder="Ej: 1"
                            className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                            value={nuevoTenant.empresaId}
                            onChange={(e) =>
                              setNuevoTenant({
                                ...nuevoTenant,
                                empresaId: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="col-md-3">
                          <label className="form-label small text-secondary font-mono mb-1">
                            Nombre Comercial *
                          </label>
                          <input
                            type="text"
                            placeholder="Ej: Club Atlético Central"
                            className="form-control form-control-sm bg-dark text-light border-secondary"
                            value={nuevoTenant.nombreMostrar}
                            onChange={(e) =>
                              setNuevoTenant({
                                ...nuevoTenant,
                                nombreMostrar: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="col-md-3">
                          <label className="form-label small text-secondary font-mono mb-1">
                            Phone Number ID *
                          </label>
                          <input
                            type="text"
                            placeholder="Ej: 109876543210987"
                            className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                            value={nuevoTenant.phoneNumberId}
                            onChange={(e) =>
                              setNuevoTenant({
                                ...nuevoTenant,
                                phoneNumberId: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="col-md-2">
                          <label className="form-label small text-secondary font-mono mb-1">
                            WABA ID
                          </label>
                          <input
                            type="text"
                            placeholder="Ej: 987654321012345"
                            className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                            value={nuevoTenant.wabaId}
                            onChange={(e) =>
                              setNuevoTenant({
                                ...nuevoTenant,
                                wabaId: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="col-md-9">
                          <label className="form-label small text-secondary font-mono mb-1">
                            Access Token de Meta
                          </label>
                          <input
                            type="password"
                            placeholder="Pegá el token de Meta (EAAB...); se envía al backend y no se expone en la UI"
                            className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                            value={nuevoTenant.accessToken}
                            onChange={(e) =>
                              setNuevoTenant({
                                ...nuevoTenant,
                                accessToken: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="col-md-3 d-flex align-items-end">
                          <button
                            type="submit"
                            className="btn btn-primary btn-sm w-100 fw-semibold"
                          >
                            Vincular Tenant
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Tabla de Tenants */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold text-white mb-0">
                        Tenants Configurados en mb-chatbot-motor
                      </h5>
                      <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 font-mono">
                        Total: {tenants.length}
                      </span>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-dark table-hover align-middle small font-mono mb-0">
                        <thead>
                          <tr className="text-secondary">
                            <th>Rubro</th>
                            <th>Empresa ID</th>
                            <th>Nombre Comercial</th>
                            <th>Phone Number ID</th>
                            <th>Token Meta</th>
                            <th>Estado</th>
                            <th className="text-end">Acción</th>
                          </tr>
                        </thead>
                        <tbody>
                          {tenants.length === 0 ? (
                            <tr>
                              <td
                                colSpan="7"
                                className="text-center text-secondary py-4"
                              >
                                No hay tenants registrados o el motor está
                                despertando.
                              </td>
                            </tr>
                          ) : (
                            tenants.map((t, idx) => {
                              const activo = isTenantActivo(t);
                              const nombre = getTenantNombre(t);
                              return (
                                <tr key={t.id || idx}>
                                  <td className="text-primary fw-semibold">
                                    {t.rubro}
                                  </td>
                                  <td>{t.empresaId ?? t.empresa_id}</td>
                                  <td className="text-white fw-bold">
                                    {nombre}
                                  </td>
                                  <td>
                                    {t.phoneNumberId || t.phone_number_id}
                                  </td>
                                  <td>
                                    {t.hasToken ? (
                                      <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25">
                                        Configurado
                                      </span>
                                    ) : (
                                      <span className="badge bg-secondary">
                                        Token Global
                                      </span>
                                    )}
                                  </td>
                                  <td>
                                    <span
                                      className={`badge ${
                                        activo
                                          ? "bg-success"
                                          : "bg-warning text-dark"
                                      }`}
                                    >
                                      {activo ? "activo" : "pausado"}
                                    </span>
                                  </td>
                                  <td className="text-end">
                                    <div className="d-inline-flex gap-2">
                                      <button
                                        type="button"
                                        className="btn btn-sm btn-outline-light"
                                        onClick={() =>
                                          handleToggleEstadoTenant(t)
                                        }
                                      >
                                        {activo ? "Pausar" : "Activar"}
                                      </button>
                                      <button
                                        type="button"
                                        className="btn btn-sm btn-outline-danger"
                                        title="Eliminar tenant"
                                        onClick={() => handleEliminarTenant(t)}
                                      >
                                        ×
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 4. INBOX DE CONVERSACIONES (whatsapp_business_messaging)  */}
              {/* ========================================================= */}
              {activeTab === "conversaciones" && (
                <div className="d-flex flex-column gap-3">
                  {/* Selector de Tenant */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3 d-flex flex-md-row align-items-md-center justify-content-between gap-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex flex-wrap align-items-center gap-2">
                      <span className="small text-secondary font-mono">
                        TENANT ACTIVO:
                      </span>
                      <select
                        className="form-select form-select-sm bg-dark text-light border-secondary w-auto font-mono"
                        value={selectedTenantKey}
                        onChange={(e) => setSelectedTenantKey(e.target.value)}
                      >
                        {tenants.length === 0 && (
                          <option value="">Sin tenants vinculados</option>
                        )}
                        {tenants.map((t, idx) => {
                          const empId = t.empresaId ?? t.empresa_id;
                          const key = `${t.rubro}:${empId}`;
                          return (
                            <option key={idx} value={key}>
                              [{t.rubro}] {getTenantNombre(t)}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm font-mono"
                      disabled={!selectedTenant || loadingConvs}
                      onClick={() => cargarConversaciones(selectedTenant)}
                    >
                      {loadingConvs
                        ? "Actualizando..."
                        : "↻ Actualizar bandeja"}
                    </button>
                  </div>

                  {/* Vista Split: Lista de Chats + Hilo de Mensajes */}
                  <div className="row g-3">
                    {/* Columna Izquierda: Contactos */}
                    <div className="col-lg-4">
                      <div
                        className="card border-secondary border-opacity-25 rounded-3 overflow-hidden h-100"
                        style={{
                          backgroundColor: "#11161f",
                          minHeight: "480px",
                        }}
                      >
                        <div className="p-3 border-bottom border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
                          <span className="fw-bold text-white small font-mono">
                            CONVERSACIONES ({conversaciones.length})
                          </span>
                        </div>
                        <div
                          className="list-group list-group-flush overflow-auto"
                          style={{ maxHeight: "520px" }}
                        >
                          {conversaciones.length === 0 ? (
                            <div className="p-4 text-center text-secondary small font-mono">
                              No hay conversaciones registradas para este
                              tenant.
                            </div>
                          ) : (
                            conversaciones.map((c, idx) => {
                              const tel =
                                c.cliente_telefono || c.telefono || "";
                              const active = selectedTelefono === tel;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => cargarChat(tel)}
                                  className={`list-group-item list-group-item-action border-secondary border-opacity-25 text-start p-3 ${
                                    active
                                      ? "bg-primary bg-opacity-25 text-white"
                                      : "bg-transparent text-light"
                                  }`}
                                >
                                  <div className="d-flex justify-content-between align-items-center mb-1">
                                    <span className="fw-bold small">
                                      {c.cliente_nombre || tel}
                                    </span>
                                    <span
                                      className="text-secondary font-mono"
                                      style={{ fontSize: "10px" }}
                                    >
                                      {c.ultima_fecha || c.created_at
                                        ? String(
                                            c.ultima_fecha || c.created_at,
                                          ).slice(0, 16)
                                        : ""}
                                    </span>
                                  </div>
                                  <div className="text-secondary small font-mono mb-1">
                                    +{tel}
                                  </div>
                                  <div className="text-truncate small opacity-75">
                                    {c.ultimo_mensaje || c.contenido || "—"}
                                  </div>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Columna Derecha: Hilo del Chat */}
                    <div className="col-lg-8">
                      <div
                        className="card border-secondary border-opacity-25 rounded-3 d-flex flex-column justify-content-between h-100"
                        style={{
                          backgroundColor: "#11161f",
                          minHeight: "480px",
                        }}
                      >
                        {!selectedTelefono ? (
                          <div className="m-auto text-center text-secondary p-4 font-mono small">
                            Seleccioná una conversación de la izquierda para ver
                            los mensajes y responder por WhatsApp.
                          </div>
                        ) : (
                          <>
                            {/* Header del Chat */}
                            <div className="p-3 border-bottom border-secondary border-opacity-25 d-flex flex-wrap justify-content-between align-items-center gap-2">
                              <div>
                                <div className="fw-bold text-white font-mono">
                                  +{selectedTelefono}
                                </div>
                                <small className="text-secondary font-mono">
                                  Mensajería en vivo vía Meta Cloud API
                                </small>
                              </div>
                              <div className="d-flex gap-2">
                                <button
                                  type="button"
                                  className="btn btn-outline-secondary btn-sm font-mono"
                                  onClick={() => cargarChat(selectedTelefono)}
                                >
                                  ↻ Refrescar chat
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-outline-success btn-sm font-mono"
                                  onClick={handleReactivarBotContacto}
                                >
                                  ▶ Reactivar Bot IA
                                </button>
                              </div>
                            </div>

                            {/* Burbujas de mensajes */}
                            <div
                              className="p-3 overflow-auto flex-grow-1 d-flex flex-column gap-2"
                              style={{
                                maxHeight: "380px",
                                backgroundColor: "#0a0d14",
                              }}
                            >
                              {loadingChat ? (
                                <div className="text-center text-secondary small font-mono my-auto">
                                  Cargando historial...
                                </div>
                              ) : chatMensajes.length === 0 ? (
                                <div className="text-center text-secondary small font-mono my-auto">
                                  Sin mensajes en este hilo.
                                </div>
                              ) : (
                                chatMensajes.map((m, i) => {
                                  const isOut =
                                    String(m.direccion).toUpperCase() === "OUT";
                                  return (
                                    <div
                                      key={m.id || i}
                                      className={`d-flex flex-column ${
                                        isOut
                                          ? "align-items-end"
                                          : "align-items-start"
                                      }`}
                                    >
                                      <div
                                        className={`px-3 py-2 rounded-3 small ${
                                          isOut
                                            ? "bg-success bg-opacity-25 border border-success border-opacity-50 text-white"
                                            : "bg-dark border border-secondary border-opacity-50 text-light"
                                        }`}
                                        style={{
                                          maxWidth: "78%",
                                          whiteSpace: "pre-wrap",
                                        }}
                                      >
                                        {m.contenido}
                                      </div>
                                      <span
                                        className="text-secondary font-mono mt-1"
                                        style={{ fontSize: "10px" }}
                                      >
                                        {isOut ? "Enviado" : "Cliente"} •{" "}
                                        {m.created_at
                                          ? String(m.created_at).slice(11, 16)
                                          : ""}
                                      </span>
                                    </div>
                                  );
                                })
                              )}
                            </div>

                            {/* Input de Respuesta */}
                            <form
                              onSubmit={handleEnviarMensajeWa}
                              className="p-3 border-top border-secondary border-opacity-25"
                            >
                              <div className="d-flex gap-2 mb-2">
                                <input
                                  type="text"
                                  className="form-control form-control-sm bg-dark text-light border-secondary"
                                  placeholder="Escribí una respuesta para enviar por WhatsApp..."
                                  value={textoRespuesta}
                                  onChange={(e) =>
                                    setTextoRespuesta(e.target.value)
                                  }
                                  disabled={enviandoMsg}
                                />
                                <button
                                  type="submit"
                                  className="btn btn-success btn-sm px-4 fw-semibold font-mono"
                                  disabled={
                                    enviandoMsg || !textoRespuesta.trim()
                                  }
                                >
                                  {enviandoMsg ? "Enviando..." : "Enviar"}
                                </button>
                              </div>
                              <label className="form-check-label d-flex align-items-center gap-2 small text-secondary font-mono">
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  checked={pausarBotAlResponder}
                                  onChange={(e) =>
                                    setPausarBotAlResponder(e.target.checked)
                                  }
                                />
                                Pausar respuestas automáticas del bot para este
                                cliente al intervenir manualmente
                              </label>
                            </form>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 5. TEMPLATES WHATSAPP (whatsapp_business_management)      */}
              {/* ========================================================= */}
              {activeTab === "templates" && (
                <div className="d-flex flex-column gap-4">
                  {/* Selector de Tenant + Formulario Crear Template */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3 pb-3 border-bottom border-secondary border-opacity-25">
                      <div>
                        <h5 className="fw-bold text-white mb-0">
                          Crear Nueva Plantilla de Mensaje (Meta)
                        </h5>
                        <span className="text-secondary small font-mono">
                          Sincronizado directo con la WABA del cliente mediante
                          Graph API
                        </span>
                      </div>

                      <div className="d-flex align-items-center gap-2">
                        <span className="small text-secondary font-mono">
                          WABA TENANT:
                        </span>
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary w-auto font-mono"
                          value={selectedTenantKey}
                          onChange={(e) => setSelectedTenantKey(e.target.value)}
                        >
                          {tenants.length === 0 && (
                            <option value="">Sin tenants vinculados</option>
                          )}
                          {tenants.map((t, idx) => {
                            const empId = t.empresaId ?? t.empresa_id;
                            const key = `${t.rubro}:${empId}`;
                            return (
                              <option key={idx} value={key}>
                                [{t.rubro}] {getTenantNombre(t)}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>

                    <form onSubmit={handleCrearTemplate} className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label small text-secondary font-mono mb-1">
                          NOMBRE DE PLANTILLA (minúsculas y _) *
                        </label>
                        <input
                          type="text"
                          placeholder="ej. recordatorio_cuota_vencida"
                          className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                          value={nuevoTemplate.name}
                          onChange={(e) =>
                            setNuevoTemplate({
                              ...nuevoTemplate,
                              name: e.target.value,
                            })
                          }
                          required
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label small text-secondary font-mono mb-1">
                          CATEGORÍA META *
                        </label>
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                          value={nuevoTemplate.category}
                          onChange={(e) =>
                            setNuevoTemplate({
                              ...nuevoTemplate,
                              category: e.target.value,
                            })
                          }
                        >
                          <option value="UTILITY">
                            UTILITY (Utilidad / Recordatorios)
                          </option>
                          <option value="MARKETING">
                            MARKETING (Promociones / Campañas)
                          </option>
                        </select>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label small text-secondary font-mono mb-1">
                          IDIOMA *
                        </label>
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                          value={nuevoTemplate.language}
                          onChange={(e) =>
                            setNuevoTemplate({
                              ...nuevoTemplate,
                              language: e.target.value,
                            })
                          }
                        >
                          <option value="es_AR">
                            Español Argentina (es_AR)
                          </option>
                          <option value="es">Español General (es)</option>
                          <option value="en_US">Inglés (en_US)</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label small text-secondary font-mono mb-1">
                          CUERPO DEL MENSAJE (usá {"{{1}}"}, {"{{2}}"} para
                          variables dinámicas) *
                        </label>
                        <textarea
                          rows="3"
                          placeholder="Hola {{1}}, te recordamos que tu cuota de {{2}} vence el día {{3}}. Podés abonar desde nuestro portal."
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoTemplate.bodyText}
                          onChange={(e) =>
                            setNuevoTemplate({
                              ...nuevoTemplate,
                              bodyText: e.target.value,
                            })
                          }
                          required
                        />
                      </div>

                      <div className="col-12 d-flex justify-content-end">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm px-4 fw-semibold font-mono"
                          disabled={creandoTemplate || !selectedTenant}
                        >
                          {creandoTemplate
                            ? "Enviando a Meta..."
                            : "+ Crear Template en Meta"}
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Listado de Templates de la WABA */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold text-white mb-0">
                        Plantillas Registradas en la Cuenta Comercial (WABA)
                      </h5>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm font-mono"
                        disabled={!selectedTenant || loadingTemplates}
                        onClick={() => cargarTemplates(selectedTenant)}
                      >
                        {loadingTemplates
                          ? "Consultando Meta..."
                          : "↻ Sincronizar estados"}
                      </button>
                    </div>

                    <div className="table-responsive">
                      <table className="table table-dark table-hover align-middle small font-mono mb-0">
                        <thead>
                          <tr className="text-secondary">
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Idioma</th>
                            <th>Estado Meta</th>
                            <th>Vista previa cuerpo</th>
                          </tr>
                        </thead>
                        <tbody>
                          {templates.length === 0 ? (
                            <tr>
                              <td
                                colSpan="5"
                                className="text-center text-secondary py-4"
                              >
                                No se encontraron templates o el tenant no tiene
                                WABA ID configurado.
                              </td>
                            </tr>
                          ) : (
                            templates.map((tpl, idx) => {
                              const st = String(tpl.status || "").toUpperCase();
                              const badgeClass =
                                st === "APPROVED"
                                  ? "bg-success"
                                  : st === "REJECTED"
                                    ? "bg-danger"
                                    : "bg-warning text-dark";
                              const bodyComp = (tpl.components || []).find(
                                (c) => c.type === "BODY",
                              );
                              return (
                                <tr key={tpl.id || idx}>
                                  <td className="text-white fw-bold">
                                    {tpl.name}
                                  </td>
                                  <td>{tpl.category}</td>
                                  <td>{tpl.language}</td>
                                  <td>
                                    <span className={`badge ${badgeClass}`}>
                                      {st || "UNKNOWN"}
                                    </span>
                                  </td>
                                  <td
                                    className="text-secondary text-truncate"
                                    style={{ maxWidth: "340px" }}
                                  >
                                    {bodyComp?.text || tpl.bodyText || "—"}
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 6. CRM PROSPECCIÓN B2B                                    */}
              {/* ========================================================= */}
              {activeTab === "crm" && (
                <div className="d-flex flex-column gap-4">
                  {/* Barra de Meta Diaria + Formulario */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-2 gap-2">
                      <div>
                        <h5 className="fw-bold text-white mb-0">
                          Registrar Nuevo Contacto B2B
                        </h5>
                        <span className="text-secondary small font-mono">
                          Regla de oro: 5 contactos salientes por día hacia
                          decisores reales
                        </span>
                      </div>
                      <span
                        className={`badge font-mono px-3 py-2 ${
                          contactosHoy >= 5
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
                        Hoy ({todayISO}): {contactosHoy} / 5 contactos
                      </span>
                    </div>

                    <div
                      className="progress mb-3"
                      style={{ height: "6px", backgroundColor: "#1e293b" }}
                    >
                      <div
                        className={`progress-bar ${contactosHoy >= 5 ? "bg-success" : "bg-primary"}`}
                        style={{
                          width: `${Math.min(100, (contactosHoy / 5) * 100)}%`,
                        }}
                      />
                    </div>

                    <form onSubmit={handleCrearProspecto} className="row g-2">
                      <div className="col-md-2">
                        <input
                          type="date"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.fecha_contacto}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              fecha_contacto: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.vertical_codigo}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              vertical_codigo: e.target.value,
                            })
                          }
                        >
                          {verticales.map((v) => (
                            <option key={v.codigo} value={v.codigo}>
                              {v.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-2">
                        <input
                          type="text"
                          placeholder="Empresa / Club *"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.empresa}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              empresa: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <input
                          type="text"
                          placeholder="Contacto (Nombre)"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.contacto_nombre}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              contacto_nombre: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-2">
                        <input
                          type="text"
                          placeholder="WhatsApp / Tel / IG *"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.telefono_canal}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              telefono_canal: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.estado}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              estado: e.target.value,
                            })
                          }
                        >
                          {ESTADOS_PROSPECTO.map((st) => (
                            <option key={st.value} value={st.value}>
                              {st.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-5">
                        <input
                          type="text"
                          placeholder="Dolor detectado / notas"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.dolor_detectado}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              dolor_detectado: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-3">
                        <input
                          type="text"
                          placeholder="Próxima acción (ej. Enviar Loom)"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.proxima_accion}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              proxima_accion: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-2">
                        <input
                          type="date"
                          title="Fecha seguimiento"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoProspecto.fecha_seguimiento}
                          onChange={(e) =>
                            setNuevoProspecto({
                              ...nuevoProspecto,
                              fecha_seguimiento: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-2">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm w-100 fw-semibold"
                        >
                          + Agregar
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Tabla con Buscador y Filtros */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="row g-2 mb-3 align-items-center">
                      <div className="col-md-4">
                        <input
                          type="text"
                          placeholder="Buscar por empresa, contacto o canal..."
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={busquedaCrm}
                          onChange={(e) => setBusquedaCrm(e.target.value)}
                        />
                      </div>
                      <div className="col-md-3">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                          value={filtroEstado}
                          onChange={(e) => setFiltroEstado(e.target.value)}
                        >
                          <option value="TODOS">
                            Todos los estados ({prospectos.length})
                          </option>
                          {ESTADOS_PROSPECTO.map((st) => (
                            <option key={st.value} value={st.value}>
                              {st.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                          value={filtroVertical}
                          onChange={(e) => setFiltroVertical(e.target.value)}
                        >
                          <option value="TODAS">Todas las verticales</option>
                          {verticales.map((v) => (
                            <option key={v.codigo} value={v.codigo}>
                              {v.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-2 text-end">
                        <span className="text-secondary small font-mono">
                          Mostrando: {prospectosFiltrados.length}
                        </span>
                      </div>
                    </div>

                    <div className="table-responsive">
                      <table className="table table-dark table-hover align-middle small mb-0">
                        <thead className="font-mono text-secondary">
                          <tr>
                            <th>Fecha</th>
                            <th>Empresa / Contacto</th>
                            <th>Vertical</th>
                            <th>Canal</th>
                            <th>Estado</th>
                            <th>Dolor / Próxima Acción</th>
                            <th>Seguimiento</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {prospectosFiltrados.length === 0 ? (
                            <tr>
                              <td
                                colSpan="8"
                                className="text-center text-secondary py-4 font-mono"
                              >
                                No hay prospectos cargados con este filtro.
                              </td>
                            </tr>
                          ) : (
                            prospectosFiltrados.map((p) => (
                              <tr key={p.id}>
                                <td className="font-mono text-secondary">
                                  {String(p.fecha_contacto).slice(0, 10)}
                                </td>
                                <td>
                                  <div className="fw-bold text-white">
                                    {p.empresa}
                                  </div>
                                  <div className="text-secondary">
                                    {p.contacto_nombre || "—"}
                                  </div>
                                </td>
                                <td>
                                  <span className="badge bg-dark border border-secondary border-opacity-50 text-info font-mono">
                                    {p.vertical_codigo}
                                  </span>
                                </td>
                                <td className="font-mono">
                                  {p.telefono_canal}
                                </td>
                                <td>
                                  <select
                                    className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                                    value={p.estado}
                                    onChange={(e) =>
                                      handleUpdateProspecto(p.id, {
                                        estado: e.target.value,
                                      })
                                    }
                                  >
                                    {ESTADOS_PROSPECTO.map((st) => (
                                      <option key={st.value} value={st.value}>
                                        {st.label}
                                      </option>
                                    ))}
                                  </select>
                                </td>
                                <td>
                                  <div className="text-light">
                                    {p.dolor_detectado || "—"}
                                  </div>
                                  <div className="text-primary small">
                                    {p.proxima_accion
                                      ? `→ ${p.proxima_accion}`
                                      : ""}
                                  </div>
                                </td>
                                <td className="font-mono text-warning">
                                  {p.fecha_seguimiento
                                    ? String(p.fecha_seguimiento).slice(0, 10)
                                    : "—"}
                                </td>
                                <td className="text-end">
                                  <button
                                    className="btn btn-outline-danger btn-sm py-0 px-2"
                                    onClick={() => handleDeleteProspecto(p.id)}
                                  >
                                    ×
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 7. PLAYBOOK & SLA                                         */}
              {/* ========================================================= */}
              {activeTab === "playbook" && (
                <div className="row g-4">
                  <div className="col-lg-6">
                    <div
                      className="card border-secondary border-opacity-25 p-3 h-100 rounded-3"
                      style={{ backgroundColor: "#11161f" }}
                    >
                      <h5 className="fw-bold text-primary mb-3">
                        Guiones de Apertura B2B
                      </h5>
                      <div className="d-flex flex-column gap-3">
                        {playbookData.guiones.map((g, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-2 bg-dark border border-secondary border-opacity-50"
                          >
                            <div className="d-flex justify-content-between align-items-center mb-2">
                              <span className="fw-bold text-white">
                                {g.vertical}
                              </span>
                              <button
                                type="button"
                                className="btn btn-outline-primary btn-sm py-0 px-2 font-mono"
                                style={{ fontSize: "11px" }}
                                onClick={() =>
                                  handleCopyText(
                                    g.apertura,
                                    `Guión ${g.vertical}`,
                                  )
                                }
                              >
                                Copiar guión
                              </button>
                            </div>
                            <p className="small text-light mb-2">
                              “{g.apertura}”
                            </p>
                            <div className="small text-warning font-mono">
                              Dolor clave: {g.dolor}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 d-flex flex-column gap-4">
                    <div
                      className="card border-secondary border-opacity-25 p-3 rounded-3"
                      style={{ backgroundColor: "#11161f" }}
                    >
                      <h5 className="fw-bold text-primary mb-3">
                        Manejo de Objeciones
                      </h5>
                      <div className="d-flex flex-column gap-3">
                        {playbookData.objeciones.map((o, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-2 bg-dark border border-secondary border-opacity-50"
                          >
                            <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                              <div className="fw-bold text-warning small">
                                {o.objecion}
                              </div>
                              <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm py-0 px-2 font-mono shrink-0"
                                style={{ fontSize: "11px" }}
                                onClick={() =>
                                  handleCopyText(o.respuesta, "Respuesta")
                                }
                              >
                                Copiar
                              </button>
                            </div>
                            <p className="small text-light mb-0">
                              {o.respuesta}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      className="card border-secondary border-opacity-25 p-3 rounded-3"
                      style={{ backgroundColor: "#11161f" }}
                    >
                      <h5 className="fw-bold text-primary mb-3">
                        Condiciones Comerciales & Cláusulas SLA
                      </h5>
                      <div className="d-flex flex-column gap-3">
                        {playbookData.sla.map((s, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-2 bg-dark border border-secondary border-opacity-50"
                          >
                            <div className="fw-bold text-white small mb-1">
                              {s.titulo}
                            </div>
                            <p className="small text-secondary mb-0">
                              {s.detalle}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 8. FINANZAS PERSONALES & SIMULADOR DE INDEPENDENCIA       */}
              {/* ========================================================= */}
              {activeTab === "finanzas" && (
                <div className="d-flex flex-column gap-4">
                  {/* Tarjetas de Diagnóstico de Independencia */}
                  <div className="row g-3">
                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #06b6d4",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          MIS GASTOS MENSUALES (YO)
                        </div>
                        <div className="fs-4 fw-bold text-info mt-1">
                          {formatARS(resumenFinanzas.totalYo)}
                        </div>
                        <div
                          className="progress mt-2"
                          style={{ height: "5px", backgroundColor: "#1e293b" }}
                        >
                          <div
                            className="progress-bar bg-info"
                            style={{
                              width: `${resumenFinanzas.pctAutonomiaPropia}%`,
                            }}
                          />
                        </div>
                        <div className="text-secondary small font-mono mt-1">
                          Autonomía propia: {resumenFinanzas.pctAutonomiaPropia}
                          %
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #f59e0b",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          CUBIERTO HOY POR PAPÁ
                        </div>
                        <div className="fs-4 fw-bold text-warning mt-1">
                          {formatARS(resumenFinanzas.totalPapa)}
                        </div>
                        <div className="text-secondary small font-mono mt-1">
                          Auto, Facu, OSPE, Casa, Mascotas
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-primary border-opacity-50 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #10b981",
                        }}
                      >
                        <div className="text-primary small font-mono">
                          META INDEPENDENCIA (EN CASA)
                        </div>
                        <div className="fs-4 fw-bold text-white mt-1">
                          {formatARS(resumenFinanzas.independenciaCasa)}
                        </div>
                        <div
                          className="progress mt-2"
                          style={{ height: "5px", backgroundColor: "#1e293b" }}
                        >
                          <div
                            className="progress-bar bg-success"
                            style={{
                              width: `${resumenFinanzas.pctIndependenciaTotal}%`,
                            }}
                          />
                        </div>
                        <div className="text-success small font-mono mt-1">
                          Cobertura SaaS actual:{" "}
                          {resumenFinanzas.pctIndependenciaTotal}%
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-xl-3">
                      <div
                        className="p-3 rounded-3 border border-secondary border-opacity-25 h-100"
                        style={{
                          backgroundColor: "#11161f",
                          borderLeft: "4px solid #8b5cf6",
                        }}
                      >
                        <div className="text-secondary small font-mono">
                          META EMANCIPACIÓN (+ALQUILER)
                        </div>
                        <div className="fs-4 fw-bold text-white mt-1">
                          {formatARS(resumenFinanzas.independenciaMudado)}
                        </div>
                        <div className="text-secondary small font-mono mt-1">
                          Caja {currentMonthISO}: +
                          {formatARS(resumenFinanzas.ingresosMes)} / -
                          {formatARS(resumenFinanzas.gastosMesYo)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Registro Rápido de Movimiento Diario */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <h5 className="fw-bold text-white mb-3">
                      Registrar Movimiento Diario (Mercado Pago / Santander /
                      Efectivo)
                    </h5>
                    <form onSubmit={handleCrearMovimiento} className="row g-2">
                      <div className="col-md-2">
                        <input
                          type="date"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoMovimiento.fecha}
                          onChange={(e) =>
                            setNuevoMovimiento({
                              ...nuevoMovimiento,
                              fecha: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-1">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                          value={nuevoMovimiento.tipo}
                          onChange={(e) =>
                            setNuevoMovimiento({
                              ...nuevoMovimiento,
                              tipo: e.target.value,
                            })
                          }
                        >
                          <option value="GASTO">Gasto</option>
                          <option value="INGRESO">Ingreso</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary"
                          value={nuevoMovimiento.categoria}
                          onChange={(e) =>
                            setNuevoMovimiento({
                              ...nuevoMovimiento,
                              categoria: e.target.value,
                            })
                          }
                        >
                          {CATEGORIAS_FINANZAS.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <input
                          type="text"
                          placeholder="Detalle (ej. Creatina, Salida, Abono Club) *"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoMovimiento.descripcion}
                          onChange={(e) =>
                            setNuevoMovimiento({
                              ...nuevoMovimiento,
                              descripcion: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <input
                          type="number"
                          min="1"
                          step="1"
                          placeholder="Monto ARS *"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoMovimiento.monto}
                          onChange={(e) =>
                            setNuevoMovimiento({
                              ...nuevoMovimiento,
                              monto: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-1">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary font-mono"
                          value={nuevoMovimiento.medio_pago}
                          onChange={(e) =>
                            setNuevoMovimiento({
                              ...nuevoMovimiento,
                              medio_pago: e.target.value,
                            })
                          }
                        >
                          <option value="Mercado Pago">MP</option>
                          <option value="Santander">Santander</option>
                          <option value="Efectivo">Efectivo</option>
                        </select>
                      </div>
                      <div className="col-md-1">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm w-100 fw-semibold"
                        >
                          +
                        </button>
                      </div>
                    </form>

                    {/* Últimos movimientos */}
                    {movimientos.length > 0 && (
                      <div className="table-responsive mt-3">
                        <table className="table table-dark table-sm table-hover align-middle small font-mono mb-0">
                          <thead>
                            <tr className="text-secondary">
                              <th>Fecha</th>
                              <th>Tipo</th>
                              <th>Categoría</th>
                              <th>Descripción</th>
                              <th>Medio</th>
                              <th>Monto</th>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            {movimientos.slice(0, 12).map((m) => (
                              <tr key={m.id}>
                                <td>{String(m.fecha).slice(0, 10)}</td>
                                <td>
                                  <span
                                    className={`badge ${
                                      m.tipo === "INGRESO"
                                        ? "bg-success"
                                        : "bg-danger"
                                    }`}
                                  >
                                    {m.tipo}
                                  </span>
                                </td>
                                <td>{m.categoria}</td>
                                <td className="text-white">{m.descripcion}</td>
                                <td>{m.medio_pago}</td>
                                <td
                                  className={
                                    m.tipo === "INGRESO"
                                      ? "text-success fw-bold"
                                      : "text-danger fw-bold"
                                  }
                                >
                                  {m.tipo === "INGRESO" ? "+" : "-"}
                                  {formatARS(m.monto)}
                                </td>
                                <td className="text-end">
                                  <button
                                    className="btn btn-outline-danger btn-sm py-0 px-2"
                                    onClick={() => handleDeleteMovimiento(m.id)}
                                  >
                                    ×
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Matriz de Costos Fijos Mensuales */}
                  <div
                    className="card border-secondary border-opacity-25 p-3 rounded-3"
                    style={{ backgroundColor: "#11161f" }}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                      <div>
                        <h5 className="fw-bold text-white mb-0">
                          Mapa de Costo de Vida Mensual
                        </h5>
                        <span className="text-secondary small font-mono">
                          Filtrá por responsable y editá montos en línea para
                          proyectar tu salto
                        </span>
                      </div>

                      <div className="btn-group btn-group-sm font-mono">
                        <button
                          type="button"
                          className={`btn ${filtroPagador === "TODOS" ? "btn-primary" : "btn-outline-secondary"}`}
                          onClick={() => setFiltroPagador("TODOS")}
                        >
                          Todos
                        </button>
                        <button
                          type="button"
                          className={`btn ${filtroPagador === "YO" ? "btn-info text-dark fw-bold" : "btn-outline-secondary"}`}
                          onClick={() => setFiltroPagador("YO")}
                        >
                          Yo ({formatARS(resumenFinanzas.totalYo)})
                        </button>
                        <button
                          type="button"
                          className={`btn ${filtroPagador === "PAPA" ? "btn-warning text-dark fw-bold" : "btn-outline-secondary"}`}
                          onClick={() => setFiltroPagador("PAPA")}
                        >
                          Papá ({formatARS(resumenFinanzas.totalPapa)})
                        </button>
                        <button
                          type="button"
                          className={`btn ${filtroPagador === "FUTURO_ALQUILER" ? "btn-light text-dark fw-bold" : "btn-outline-secondary"}`}
                          onClick={() => setFiltroPagador("FUTURO_ALQUILER")}
                        >
                          Alquiler ({formatARS(resumenFinanzas.totalAlquiler)})
                        </button>
                      </div>
                    </div>

                    {/* Agregar concepto al mapa */}
                    <form
                      onSubmit={handleCrearPresupuestoItem}
                      className="row g-2 mb-3"
                    >
                      <div className="col-md-2">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary"
                          value={nuevoPresupuestoItem.pagador}
                          onChange={(e) =>
                            setNuevoPresupuestoItem({
                              ...nuevoPresupuestoItem,
                              pagador: e.target.value,
                            })
                          }
                        >
                          <option value="YO">Lo pago YO</option>
                          <option value="PAPA">Lo paga PAPÁ</option>
                          <option value="FUTURO_ALQUILER">
                            Futuro Alquiler
                          </option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <select
                          className="form-select form-select-sm bg-dark text-light border-secondary"
                          value={nuevoPresupuestoItem.categoria}
                          onChange={(e) =>
                            setNuevoPresupuestoItem({
                              ...nuevoPresupuestoItem,
                              categoria: e.target.value,
                            })
                          }
                        >
                          {CATEGORIAS_FINANZAS.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <input
                          type="text"
                          placeholder="Concepto (ej. Seguro Auto, OSPE) *"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoPresupuestoItem.concepto}
                          onChange={(e) =>
                            setNuevoPresupuestoItem({
                              ...nuevoPresupuestoItem,
                              concepto: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <input
                          type="number"
                          min="0"
                          placeholder="Monto Mensual *"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoPresupuestoItem.monto_mensual}
                          onChange={(e) =>
                            setNuevoPresupuestoItem({
                              ...nuevoPresupuestoItem,
                              monto_mensual: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <input
                          type="text"
                          placeholder="Nota / Medio"
                          className="form-control form-control-sm bg-dark text-light border-secondary"
                          value={nuevoPresupuestoItem.notas}
                          onChange={(e) =>
                            setNuevoPresupuestoItem({
                              ...nuevoPresupuestoItem,
                              notas: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-1">
                        <button
                          type="submit"
                          className="btn btn-outline-primary btn-sm w-100"
                        >
                          +
                        </button>
                      </div>
                    </form>

                    <div className="table-responsive">
                      <table className="table table-dark table-hover align-middle small font-mono mb-0">
                        <thead>
                          <tr className="text-secondary">
                            <th>Responsable</th>
                            <th>Categoría</th>
                            <th>Concepto</th>
                            <th>Notas</th>
                            <th style={{ width: "150px" }}>Monto Mensual</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {presupuestoFiltrado.map((item) => (
                            <tr key={item.id}>
                              <td>
                                <select
                                  className="form-select form-select-sm bg-dark text-light border-secondary"
                                  value={item.pagador}
                                  onChange={(e) =>
                                    handleUpdatePresupuestoItem(item.id, {
                                      pagador: e.target.value,
                                    })
                                  }
                                >
                                  <option value="YO">🔵 YO</option>
                                  <option value="PAPA">🟡 PAPÁ</option>
                                  <option value="FUTURO_ALQUILER">
                                    🟣 ALQUILER
                                  </option>
                                </select>
                              </td>
                              <td className="text-secondary">
                                {item.categoria}
                              </td>
                              <td className="text-white fw-semibold">
                                {item.concepto}
                              </td>
                              <td className="text-secondary">
                                {item.notas || "—"}
                              </td>
                              <td>
                                <input
                                  type="number"
                                  min="0"
                                  className="form-control form-control-sm bg-dark text-light border-secondary"
                                  defaultValue={item.monto_mensual}
                                  onBlur={(e) => {
                                    const val = Math.max(
                                      0,
                                      Number(e.target.value) || 0,
                                    );
                                    if (val !== Number(item.monto_mensual)) {
                                      handleUpdatePresupuestoItem(item.id, {
                                        monto_mensual: val,
                                      });
                                    }
                                  }}
                                />
                              </td>
                              <td className="text-end">
                                <button
                                  className="btn btn-outline-danger btn-sm py-0 px-2"
                                  onClick={() =>
                                    handleDeletePresupuestoItem(item.id)
                                  }
                                >
                                  ×
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
