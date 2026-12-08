import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hubApi } from "../services/hubApi";
import { playbookData } from "../data/portfolioData";
import EmbeddedSignupCard from "../components/EmbeddedSignupCard";

const formatARS = (num) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(Number(num || 0));

const ESTADOS_PROSPECTO = [
  { value: "CONTACTADO", label: "Contactado" },
  { value: "RESPUESTA", label: "Respondió" },
  { value: "DEMO_AGENDADA", label: "Demo Agendada" },
  { value: "PROPUESTA_ENVIADA", label: "Propuesta Enviada" },
  { value: "CERRADO_GANADO", label: "Cerrado Ganado" },
  { value: "DESCARTADO", label: "Descartado" },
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

export default function PanelPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("verticales");
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  // Datos principales
  const [verticales, setVerticales] = useState([]);
  const [prospectos, setProspectos] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [tenantsError, setTenantsError] = useState("");
  const [presupuesto, setPresupuesto] = useState([]);
  const [movimientos, setMovimientos] = useState([]);

  // Filtros CRM
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [filtroVertical, setFiltroVertical] = useState("TODAS");

  // Formularios
  const todayISO = new Date().toISOString().slice(0, 10);
  const currentMonthISO = todayISO.slice(0, 7);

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
      setTenants(tRes.tenants || []);
      setTenantsError("");
    } catch (err) {
      setTenantsError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarTodo();
  }, []);

  // --- HANDLERS VERTICALES & SIMULADOR ---
  async function handleUpdateVertical(id, patch) {
    try {
      const res = await hubApi.updateVertical(id, patch);
      setVerticales((prev) =>
        prev.map((v) => (v.id === id ? res.vertical : v)),
      );
      showToast("success", "Vertical actualizada");
    } catch (err) {
      showToast("danger", err.message);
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

  // --- HANDLERS CRM B2B ---
  const contactosHoy = useMemo(() => {
    return prospectos.filter(
      (p) => String(p.fecha_contacto).slice(0, 10) === todayISO,
    ).length;
  }, [prospectos, todayISO]);

  const prospectosFiltrados = useMemo(() => {
    return prospectos.filter((p) => {
      if (filtroEstado !== "TODOS" && p.estado !== filtroEstado) return false;
      if (filtroVertical !== "TODAS" && p.vertical_codigo !== filtroVertical)
        return false;
      return true;
    });
  }, [prospectos, filtroEstado, filtroVertical]);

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
    try {
      await hubApi.vincularTenant({
        rubro: nuevoTenant.rubro,
        empresaId: Number(nuevoTenant.empresaId),
        nombreMostrar: nuevoTenant.nombreMostrar,
        phoneNumberId: nuevoTenant.phoneNumberId,
        wabaId: nuevoTenant.wabaId || undefined,
        accessToken: nuevoTenant.accessToken || undefined,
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
    const nuevoEstado = tenant.estado === "activo" ? "pausado" : "activo";
    try {
      await hubApi.cambiarEstadoTenant({
        rubro: tenant.rubro,
        empresaId: tenant.empresaId ?? tenant.empresa_id,
        estado: nuevoEstado,
      });
      const tRes = await hubApi.getTenants();
      setTenants(tRes.tenants || []);
      showToast("success", `Bot ${nuevoEstado}`);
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

  return (
    <div className="bg-dark text-light min-vh-100 d-flex flex-column">
      {/* TOPBAR */}
      <nav className="navbar navbar-dark bg-black border-bottom border-secondary py-3 sticky-top">
        <div className="container-fluid px-4">
          <div className="d-flex align-items-center gap-3">
            <span className="navbar-brand fw-bold font-mono mb-0">
              MB<span className="text-primary">.command</span>
            </span>
            <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 font-mono d-none d-sm-inline">
              MRR Core Actual: {formatARS(mrrRealActual)}
            </span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary small font-mono d-none d-md-inline">
              {user?.nombre || user?.email}
            </span>
            <Link to="/" className="btn btn-outline-secondary btn-sm font-mono">
              Ver Web Pública
            </Link>
            <button
              onClick={logout}
              className="btn btn-outline-danger btn-sm font-mono"
            >
              Salir
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid px-4 py-4 flex-grow-1">
        {feedback.text && (
          <div
            className={`alert alert-${feedback.type} py-2 small font-mono`}
            role="alert"
          >
            {feedback.text}
          </div>
        )}

        {/* NAVEGACIÓN POR PESTAÑAS */}
        <ul className="nav nav-pills gap-2 mb-4 pb-2 border-bottom border-secondary">
          <li className="nav-item">
            <button
              className={`nav-link font-mono small ${
                activeTab === "verticales"
                  ? "active"
                  : "text-light bg-black border border-secondary"
              }`}
              onClick={() => setActiveTab("verticales")}
            >
              1. Tablero & Verticales
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link font-mono small ${
                activeTab === "simulador"
                  ? "active"
                  : "text-light bg-black border border-secondary"
              }`}
              onClick={() => setActiveTab("simulador")}
            >
              2. Simulador MRR
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link font-mono small ${
                activeTab === "crm"
                  ? "active"
                  : "text-light bg-black border border-secondary"
              }`}
              onClick={() => setActiveTab("crm")}
            >
              3. CRM Prospección ({contactosHoy}/5 hoy)
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link font-mono small ${
                activeTab === "bots"
                  ? "active"
                  : "text-light bg-black border border-secondary"
              }`}
              onClick={() => setActiveTab("bots")}
            >
              4. Bots & Tenants ({tenants.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link font-mono small ${
                activeTab === "playbook"
                  ? "active"
                  : "text-light bg-black border border-secondary"
              }`}
              onClick={() => setActiveTab("playbook")}
            >
              5. Playbook & SLA
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link font-mono small ${
                activeTab === "finanzas"
                  ? "active"
                  : "text-light bg-black border border-secondary"
              }`}
              onClick={() => setActiveTab("finanzas")}
            >
              6. Finanzas & Independencia
            </button>
          </li>
        </ul>

        {loading ? (
          <div className="text-center py-5 text-secondary font-mono">
            Cargando datos operativos...
          </div>
        ) : (
          <>
            {/* TAB 1: TABLERO & VERTICALES */}
            {activeTab === "verticales" && (
              <div className="d-flex flex-column gap-4">
                <div className="row g-3">
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        Clientes Activos
                      </div>
                      <div className="fs-3 fw-bold text-white">
                        {verticales.reduce(
                          (a, b) => a + Number(b.clientes_activos || 0),
                          0,
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        MRR Core Base
                      </div>
                      <div className="fs-3 fw-bold text-success">
                        {formatARS(mrrRealActual)}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        Hora Ingeniería / Excel
                      </div>
                      <div className="fs-3 fw-bold text-primary">
                        $22.000 ARS
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        Ajuste / Mora
                      </div>
                      <div className="fs-6 fw-bold text-warning mt-2">
                        IPC INDEC Trim. • Mora &gt;15d
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row g-4">
                  {verticales.map((v) => (
                    <div key={v.id} className="col-lg-6">
                      <div className="card bg-black border-secondary p-3 h-100">
                        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                          <div>
                            <h5 className="fw-bold text-white mb-0">
                              {v.nombre}
                            </h5>
                            <span className="text-secondary small font-mono">
                              {v.nota_tarifa}
                            </span>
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
                            <option value="DEMO_LISTA">🔵 Demo Lista</option>
                            <option value="EN_DESARROLLO">
                              🟡 En Desarrollo
                            </option>
                          </select>
                        </div>

                        <div className="table-responsive my-2">
                          <table className="table table-dark table-sm table-bordered border-secondary mb-0 small font-mono">
                            <thead>
                              <tr>
                                <th>Módulo</th>
                                <th>Setup (50/50)</th>
                                <th>Abono Mensual</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>Core SaaS</td>
                                <td>{formatARS(v.setup_core)}</td>
                                <td className="text-success">
                                  {formatARS(v.abono_core)}
                                </td>
                              </tr>
                              {Number(v.setup_web) > 0 && (
                                <tr>
                                  <td>Add-on Web</td>
                                  <td>{formatARS(v.setup_web)}</td>
                                  <td>{formatARS(v.abono_web)}</td>
                                </tr>
                              )}
                              {Number(v.setup_bot) > 0 && (
                                <tr>
                                  <td>Add-on Bot IA</td>
                                  <td>{formatARS(v.setup_bot)}</td>
                                  <td>{formatARS(v.abono_bot)}</td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>

                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-2 pt-2 border-top border-secondary">
                          <div className="d-flex align-items-center gap-2">
                            <span className="small text-secondary font-mono">
                              Clientes:
                            </span>
                            <input
                              type="number"
                              min="0"
                              className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
                              style={{ width: "70px" }}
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
                            <label className="form-check-label d-flex align-items-center gap-1">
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
                            <label className="form-check-label d-flex align-items-center gap-1">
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
                            <label className="form-check-label d-flex align-items-center gap-1">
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
                              if (e.target.value !== (v.proximo_hito || "")) {
                                handleUpdateVertical(v.id, {
                                  proximo_hito: e.target.value,
                                });
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: SIMULADOR MRR */}
            {activeTab === "simulador" && (
              <div className="d-flex flex-column gap-4">
                <div className="row g-3">
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        Clientes Meta
                      </div>
                      <div className="fs-3 fw-bold text-white">
                        {metricasSimulador.totalClientesMeta}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        Setups Únicos Totales
                      </div>
                      <div className="fs-3 fw-bold text-info">
                        {formatARS(metricasSimulador.setupsUnicos)}
                      </div>
                      <div className="text-secondary small font-mono">
                        Anticipo 50%:{" "}
                        {formatARS(metricasSimulador.setupsUnicos / 2)}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary">
                      <div className="text-secondary small font-mono">
                        MRR Total Proyectado
                      </div>
                      <div className="fs-3 fw-bold text-success">
                        {formatARS(metricasSimulador.mrrTotal)}
                      </div>
                      <div className="text-secondary small font-mono">
                        Core {formatARS(metricasSimulador.mrrCore)} + Add-ons{" "}
                        {formatARS(metricasSimulador.mrrAddons)}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-primary">
                      <div className="text-primary small font-mono">
                        Proyección 12m + Setups
                      </div>
                      <div className="fs-3 fw-bold text-white">
                        {formatARS(metricasSimulador.anualizadoConSetups)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card bg-black border-secondary p-3">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">
                      Configuración de Metas por Vertical
                    </h5>
                    <span className="text-secondary small font-mono">
                      Ajustá los valores y guardá en la base de datos
                    </span>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-dark table-hover align-middle small font-mono mb-0">
                      <thead>
                        <tr>
                          <th>Vertical</th>
                          <th>Clientes Meta</th>
                          <th>Con Add-on Web</th>
                          <th>Con Add-on Bot IA</th>
                          <th>Setup Acum.</th>
                          <th>MRR Vertical</th>
                          <th></th>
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
                              <td style={{ width: "110px" }}>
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
                              <td style={{ width: "110px" }}>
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
                              <td style={{ width: "110px" }}>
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
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() =>
                                    handleUpdateVertical(v.id, {
                                      meta_clientes: Number(
                                        v.meta_clientes || 0,
                                      ),
                                      meta_con_web: Number(v.meta_con_web || 0),
                                      meta_con_bot: Number(v.meta_con_bot || 0),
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

            {/* TAB 3: CRM PROSPECCIÓN B2B */}
            {activeTab === "crm" && (
              <div className="d-flex flex-column gap-4">
                <div className="card bg-black border-secondary p-3">
                  <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <h5 className="fw-bold mb-0">
                      Registrar Nuevo Contacto B2B
                    </h5>
                    <span
                      className={`badge font-mono px-3 py-2 ${
                        contactosHoy >= 5
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      Progreso Hoy ({todayISO}): {contactosHoy} / 5 contactos
                      diarios
                    </span>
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

                <div className="card bg-black border-secondary p-3">
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <select
                      className="form-select form-select-sm bg-dark text-light border-secondary w-auto font-mono"
                      value={filtroEstado}
                      onChange={(e) => setFiltroEstado(e.target.value)}
                    >
                      <option value="TODOS">Todos los estados</option>
                      {ESTADOS_PROSPECTO.map((st) => (
                        <option key={st.value} value={st.value}>
                          {st.label}
                        </option>
                      ))}
                    </select>

                    <select
                      className="form-select form-select-sm bg-dark text-light border-secondary w-auto font-mono"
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

                  <div className="table-responsive">
                    <table className="table table-dark table-hover align-middle small mb-0">
                      <thead className="font-mono">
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
                              <td className="font-mono">{p.vertical_codigo}</td>
                              <td className="font-mono">{p.telefono_canal}</td>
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
                                  className="btn btn-outline-danger btn-sm"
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

            {/* TAB 4: BOTS & TENANTS */}
            {activeTab === "bots" && (
              <div className="d-flex flex-column gap-4">
                <div className="alert alert-info bg-black border-info text-light small mb-0">
                  <strong>Estado de Operación Meta / Tech Provider:</strong> Tu
                  número comercial/personal sigue activo como canal principal.
                  Desde acá administrás los tenants conectados a{" "}
                  <code>mb-chatbot-motor</code> sin exponer tokens en el
                  navegador.
                </div>

                {tenantsError && (
                  <div className="alert alert-warning small font-mono mb-0">
                    Aviso motor chatbot: {tenantsError}
                  </div>
                )}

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

                <div className="card bg-black border-secondary p-3">
                  <h5 className="fw-bold mb-3">
                    Vincular / Dar de Alta Tenant WhatsApp (Manual)
                  </h5>
                  <form onSubmit={handleVincularTenant} className="row g-2">
                    <div className="col-md-2">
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
                      <input
                        type="number"
                        placeholder="ID Empresa / Club *"
                        className="form-control form-control-sm bg-dark text-light border-secondary"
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
                    <div className="col-md-2">
                      <input
                        type="text"
                        placeholder="Nombre Comercial *"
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
                    <div className="col-md-2">
                      <input
                        type="text"
                        placeholder="Phone Number ID (Meta) *"
                        className="form-control form-control-sm bg-dark text-light border-secondary"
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
                      <input
                        type="text"
                        placeholder="WABA ID (opcional)"
                        className="form-control form-control-sm bg-dark text-light border-secondary"
                        value={nuevoTenant.wabaId}
                        onChange={(e) =>
                          setNuevoTenant({
                            ...nuevoTenant,
                            wabaId: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="col-md-2">
                      <button
                        type="submit"
                        className="btn btn-primary btn-sm w-100 fw-semibold"
                      >
                        Vincular Tenant
                      </button>
                    </div>
                    <div className="col-12">
                      <input
                        type="password"
                        placeholder="Access Token permanente de Meta (se envía cifrado al backend y nunca vuelve al frontend)"
                        className="form-control form-control-sm bg-dark text-light border-secondary"
                        value={nuevoTenant.accessToken}
                        onChange={(e) =>
                          setNuevoTenant({
                            ...nuevoTenant,
                            accessToken: e.target.value,
                          })
                        }
                      />
                    </div>
                  </form>
                </div>

                <div className="card bg-black border-secondary p-3">
                  <h5 className="fw-bold mb-3">
                    Tenants Configurados en mb-chatbot-motor
                  </h5>
                  <div className="table-responsive">
                    <table className="table table-dark table-hover align-middle small font-mono mb-0">
                      <thead>
                        <tr>
                          <th>Rubro</th>
                          <th>Empresa ID</th>
                          <th>Nombre</th>
                          <th>Phone Number ID</th>
                          <th>Token Meta</th>
                          <th>Estado</th>
                          <th>Acción</th>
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
                          tenants.map((t, idx) => (
                            <tr key={idx}>
                              <td className="text-primary">{t.rubro}</td>
                              <td>{t.empresaId ?? t.empresa_id}</td>
                              <td className="text-white fw-bold">
                                {t.nombreMostrar || t.nombre_mostrar || "—"}
                              </td>
                              <td>{t.phoneNumberId || t.phone_number_id}</td>
                              <td>
                                {t.hasToken ? (
                                  <span className="badge bg-success bg-opacity-10 text-success">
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
                                    t.estado === "activo"
                                      ? "bg-success"
                                      : "bg-warning text-dark"
                                  }`}
                                >
                                  {t.estado}
                                </span>
                              </td>
                              <td>
                                <button
                                  className="btn btn-sm btn-outline-light"
                                  onClick={() => handleToggleEstadoTenant(t)}
                                >
                                  {t.estado === "activo" ? "Pausar" : "Activar"}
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

            {/* TAB 5: PLAYBOOK & SLA */}
            {activeTab === "playbook" && (
              <div className="row g-4">
                <div className="col-lg-6">
                  <div className="card bg-black border-secondary p-3 h-100">
                    <h5 className="fw-bold text-primary mb-3">
                      Guiones de Apertura B2B
                    </h5>
                    <div className="d-flex flex-column gap-3">
                      {playbookData.guiones.map((g, i) => (
                        <div
                          key={i}
                          className="p-3 rounded bg-dark border border-secondary"
                        >
                          <div className="fw-bold text-white mb-1">
                            {g.vertical}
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
                  <div className="card bg-black border-secondary p-3">
                    <h5 className="fw-bold text-primary mb-3">
                      Manejo de Objeciones
                    </h5>
                    <div className="d-flex flex-column gap-3">
                      {playbookData.objeciones.map((o, i) => (
                        <div
                          key={i}
                          className="p-3 rounded bg-dark border border-secondary"
                        >
                          <div className="fw-bold text-warning small mb-1">
                            {o.objecion}
                          </div>
                          <p className="small text-light mb-0">{o.respuesta}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card bg-black border-secondary p-3">
                    <h5 className="fw-bold text-primary mb-3">
                      Condiciones Comerciales & Cláusulas SLA
                    </h5>
                    <div className="d-flex flex-column gap-3">
                      {playbookData.sla.map((s, i) => (
                        <div
                          key={i}
                          className="p-3 rounded bg-dark border border-secondary"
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
            {/* TAB 6: FINANZAS PERSONALES & SIMULADOR DE INDEPENDENCIA   */}
            {/* ========================================================= */}
            {activeTab === "finanzas" && (
              <div className="d-flex flex-column gap-4">
                {/* Tarjetas de Diagnóstico de Independencia */}
                <div className="row g-3">
                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary h-100">
                      <div className="text-secondary small font-mono">
                        Mis Gastos Mensuales
                      </div>
                      <div className="fs-4 fw-bold text-info">
                        {formatARS(resumenFinanzas.totalYo)}
                      </div>
                      <div className="text-secondary small font-mono mt-1">
                        Autonomía propia: {resumenFinanzas.pctAutonomiaPropia}%
                      </div>
                    </div>
                  </div>

                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary h-100">
                      <div className="text-secondary small font-mono">
                        Cubierto Hoy por Papá
                      </div>
                      <div className="fs-4 fw-bold text-warning">
                        {formatARS(resumenFinanzas.totalPapa)}
                      </div>
                      <div className="text-secondary small font-mono mt-1">
                        Auto, Facu, OSPE, Casa, Mascotas
                      </div>
                    </div>
                  </div>

                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-primary h-100">
                      <div className="text-primary small font-mono">
                        Meta Independencia (En Casa)
                      </div>
                      <div className="fs-4 fw-bold text-white">
                        {formatARS(resumenFinanzas.independenciaCasa)}
                      </div>
                      <div className="progress mt-2" style={{ height: "6px" }}>
                        <div
                          className="progress-bar bg-success"
                          style={{
                            width: `${resumenFinanzas.pctIndependenciaTotal}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-success small font-mono mt-1">
                        Cobertura SaaS actual:{" "}
                        {resumenFinanzas.pctIndependenciaTotal}%
                      </div>
                    </div>
                  </div>

                  <div className="col-md-3">
                    <div className="p-3 rounded bg-black border border-secondary h-100">
                      <div className="text-secondary small font-mono">
                        Meta Emancipación (+Alquiler)
                      </div>
                      <div className="fs-4 fw-bold text-success">
                        {formatARS(resumenFinanzas.independenciaMudado)}
                      </div>
                      <div className="text-secondary small font-mono mt-1">
                        Caja Mes ({currentMonthISO}): +
                        {formatARS(resumenFinanzas.ingresosMes)} / -
                        {formatARS(resumenFinanzas.gastosMesYo)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Registro Rápido de Movimiento Diario (Mercado Pago / Santander) */}
                <div className="card bg-black border-secondary p-3">
                  <h5 className="fw-bold mb-3">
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
                          <tr>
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

                {/* Matriz de Costos Fijos Mensuales (Míos vs Papá vs Futuro Alquiler) */}
                <div className="card bg-black border-secondary p-3">
                  <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <div>
                      <h5 className="fw-bold mb-0">
                        Mapa de Costo de Vida Mensual (Editá los montos reales)
                      </h5>
                      <span className="text-secondary small font-mono">
                        Separá lo que pagás hoy de lo que cubre tu papá para
                        saber tu número exacto
                      </span>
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
                        <option value="FUTURO_ALQUILER">Futuro Alquiler</option>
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
                        <tr>
                          <th>Responsable</th>
                          <th>Categoría</th>
                          <th>Concepto</th>
                          <th>Notas</th>
                          <th style={{ width: "150px" }}>Monto Mensual</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {presupuesto.map((item) => (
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
                            <td className="text-secondary">{item.categoria}</td>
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
      </div>
    </div>
  );
}
