import { useEffect, useRef, useState } from "react";
import HeroGraph from "../components/home/HeroGraph";
import { panels } from "../components/home/SistemaPanels";
import "./home.css";

const WHATSAPP = "https://wa.me/5491176850348";
const EMAIL = "mailto:birchenzmartin@gmail.com";
// Cuando tengas el canal, poné acá su dirección y aparece en el footer.
const YOUTUBE = null;

// video: ruta a un clip corto en /public/videos (mp4, sin sonido, en loop)
// que se ve a la izquierda del panel. Al lado va un .jpg con el mismo nombre
// (primer cuadro) que se muestra mientras carga. youtube: link al video completo.
// Mientras no haya video, se muestra la mini pantalla dibujada.
const sistemas = [
  { id: "sportcore", nombre: "SportCore", rubro: "Clubes", demo: "https://sportcore.mbsoftware.com.ar/promo", video: null, youtube: null },
  { id: "depor", nombre: "Club Deportivo Nogoyá", rubro: "Web de club", demo: "https://depor-git-main-birchenz.vercel.app/", video: null, youtube: null },
  { id: "nudo", nombre: "Nüdo", rubro: "Tienda online", demo: "https://nudo.mbsoftware.com.ar", video: null, youtube: null },
  { id: "ecom", nombre: "E-commerce MT", rubro: "Comercios", demo: "https://ecommerce.mbsoftware.com.ar/t/demo", video: null, youtube: null },
  { id: "gestocar", nombre: "GestoCar", rubro: "Talleres", demo: "https://gestocar.mbsoftware.com.ar/login", video: "/videos/gestocar.mp4", youtube: null },
  { id: "mayorista", nombre: "GestorMayorista", rubro: "Distribuidoras", demo: "https://gestormayorista.mbsoftware.com.ar/", video: "/videos/mayorista.mp4", youtube: null },
  { id: "agro", nombre: "Agro Gestión", rubro: "Campo", demo: "https://agrogestion.mbsoftware.com.ar", video: null, youtube: null },
  { id: "bot", nombre: "Asistente de WhatsApp", rubro: "Todos los rubros", demo: null, video: null, youtube: null },
];

// Clip del sistema: arranca solo cuando el panel está abierto.
function SistemaVideo({ src, youtube, nombre, open }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open && !quieto) v.play().catch(() => {});
    else v.pause();
  }, [open]);
  return (
    <div className="mbh-video">
      <video ref={ref} src={src} poster={src.replace(/\.mp4$/, ".jpg")} muted loop playsInline preload="none" aria-label={`Recorrido por ${nombre}`} />
      {youtube && (
        <a className="mbh-video-yt" href={youtube} target="_blank" rel="noreferrer">
          Ver el video completo
        </a>
      )}
    </div>
  );
}

const pasos = [
  ["Te escuchamos", "Vemos cómo trabajás hoy y qué te cuesta tiempo o plata."],
  ["Pasamos tus datos", "Ordenamos tus planillas y las cargamos por vos."],
  ["Capacitamos a tu equipo", "Arrancás con tu información desde el primer día."],
  ["Seguimos ahí", "Soporte directo por WhatsApp, copias de seguridad y mejoras."],
];

const preguntas = [
  ["¿Tengo que instalar algo?", "No. Funciona en el navegador, desde la computadora, la tablet o el celular."],
  ["Tengo todo en Excel, ¿se puede pasar?", "Sí. Ordenamos tus planillas y las cargamos nosotros, para que arranques con tu información desde el primer día."],
  ["¿Mis datos están separados de los de otros clientes?", "Sí. Cada negocio tiene sus datos separados, con copias de seguridad en la nube."],
  ["¿Y si necesito algo que no está?", "Lo desarrollamos. Contanos qué necesitás y te pasamos una propuesta."],
  ["¿Cuánto cuesta?", "Se paga una implementación inicial y un abono mensual fijo, según el sistema y lo que use tu negocio. Escribinos y te pasamos los valores."],
];

// Muestra cada bloque marcado con .rv o .line cuando entra en pantalla.
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll(".mbh .rv, .mbh .line");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Pregunta que se abre y se cierra con transición (details cierra de golpe).
function Pregunta({ q, a }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${q.length}-${q.charCodeAt(1)}`;
  return (
    <div className={`mbh-q${open ? " is-open" : ""}`}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {q}
        <span className="pl" aria-hidden="true">+</span>
      </button>
      <div id={id} className="mbh-q-wrap" inert={!open}>
        <div className="mbh-q-inner">
          <p>{a}</p>
        </div>
      </div>
    </div>
  );
}

// Avance de "Cómo trabajamos": la línea se llena con el scroll y cada paso
// se enciende cuando la línea lo alcanza.
function usePasos() {
  const ref = useRef(null);
  const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [avance, setAvance] = useState(() => (quieto() ? 1 : 0));
  useEffect(() => {
    if (quieto()) return;
    let raf = 0;
    const medir = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando el bloque asoma abajo, 1 cuando llega a un tercio de la pantalla
      const p = (vh * 0.9 - r.top) / (vh * 0.9 - vh * 0.33);
      setAvance(Math.max(0, Math.min(1, p)));
    };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(medir); };
    pedir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);
  return [ref, avance];
}

function Punto() {
  return <span className="mbh-dot-accent">.</span>;
}

export default function HomePage() {
  const [abierto, setAbierto] = useState("sportcore");
  const [pasosRef, avance] = usePasos();
  useReveal();

  useEffect(() => {
    document.title = "MB Software | Software que hace funcionar tu negocio";
  }, []);

  return (
    <div className="mbh">
      <section className="mbh-hero">
        <HeroGraph />
        <header className="mbh-wrap mbh-nav">
          <a href="#" className="mbh-logo" aria-label="MB Software, inicio">
            <span className="mbh-logo-mark">
              MB<Punto />
            </span>
            <span className="mbh-logo-sub">Software</span>
          </a>
          <nav aria-label="Principal">
            <a href="#sistemas">Sistemas</a>
            <a href="#como">Cómo trabajamos</a>
            <a href="#preguntas">Preguntas</a>
            <a href="#contacto" className="mbh-btn mbh-btn-light">Pedí una demo</a>
          </nav>
        </header>
        <div className="mbh-wrap mbh-hero-body">
          <span className="up mbh-pill">
            <span className="dot" />
            Disponibles · respondemos por WhatsApp
          </span>
          <h1>
            <span className="up d1">Software que hace</span>
            <span className="up d2">
              funcionar tu negocio<Punto />
            </span>
          </h1>
          <p className="up d3">
            Sistemas de gestión, tiendas online, webs y asistentes de WhatsApp
            con IA, para clubes, comercios, talleres, distribuidoras y el campo.
            Y una empresa que sigue ahí cuando la necesitás.
          </p>
          <div className="up d4 mbh-actions">
            <a className="mbh-btn mbh-btn-light" href={WHATSAPP}>Hablemos por WhatsApp</a>
            <a className="mbh-btn mbh-btn-ghost" href="#sistemas">Ver los sistemas</a>
          </div>
        </div>
      </section>

      <section id="sistemas" className="mbh-wrap mbh-section">
        <div className="rv mbh-head">
          <div>
            <span className="mbh-eyebrow">Los sistemas</span>
            <h2>Cada uno, con su propia cara.</h2>
          </div>
          <p>
            Tocá un sistema para abrirlo y verlo con su diseño. Cada rubro
            trabaja distinto, así que cada sistema se diseña para quien lo usa
            todos los días.
          </p>
        </div>
        <div className="mbh-list">
          {sistemas.map((s, i) => {
            const open = abierto === s.id;
            return (
              <div key={s.id}>
                <button
                  type="button"
                  className="mbh-row"
                  aria-expanded={open}
                  aria-controls={`panel-${s.id}`}
                  onClick={() => setAbierto(open ? null : s.id)}
                >
                  <span className="mbh-row-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mbh-row-name">{s.nombre}</span>
                  <span className="mbh-row-rubro">{s.rubro}</span>
                  <span className={`mbh-row-plus${open ? " is-open" : ""}`} aria-hidden="true">+</span>
                </button>
                <div
                  id={`panel-${s.id}`}
                  className={`mbh-panel-wrap${open ? " is-open" : ""}`}
                  inert={!open}
                >
                  <div className="mbh-panel-inner">
                    <div className="mbh-panel">
                      {panels[s.id](
                        s.video ? (
                          <SistemaVideo src={s.video} youtube={s.youtube} nombre={s.nombre} open={open} />
                        ) : null,
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mbh-note">
          ¿No ves tu rubro? También desarrollamos a medida: costos y márgenes,
          procesos internos e integraciones.
        </p>
      </section>

      <section id="como" className="mbh-como">
        <div className="mbh-wrap mbh-section">
          <h2 className="rv">No te dejamos solo después de instalarlo.</h2>
          <div className="mbh-pasos" ref={pasosRef}>
            <div className="mbh-pasos-track" aria-hidden="true">
              <span style={{ transform: `scaleX(${avance})` }} />
            </div>
            {pasos.map(([t, d], i) => {
              const activo = avance >= (i + 0.5) / pasos.length - 0.02;
              return (
                <div key={t} className={`mbh-paso${activo ? " is-on" : ""}`}>
                  <span className="mbh-paso-n">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="preguntas" className="mbh-faq">
        <div className="mbh-wrap mbh-section mbh-narrow">
          <h2 className="rv">Preguntas frecuentes</h2>
          <div className="mbh-faq-list">
            {preguntas.map(([q, a]) => (
              <Pregunta key={q} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="mbh-contacto">
        <div className="mbh-wrap mbh-contacto-top">
          <h2 className="rv">
            Contanos qué necesita tu negocio<Punto />
          </h2>
          <div className="mbh-actions">
            <a className="mbh-btn mbh-btn-light" href={WHATSAPP}>WhatsApp</a>
            <a className="mbh-btn mbh-btn-ghost" href={EMAIL}>Mandar un mail</a>
          </div>
        </div>
        <footer className="mbh-wrap mbh-footer">
          <div className="mbh-foot-cols">
            <div className="mbh-foot-brand">
              <span className="mbh-logo-mark">
                MB<Punto />
              </span>
              <p>
                Sistemas de gestión, tiendas online, webs y asistentes de
                WhatsApp para negocios que quieren crecer ordenados.
              </p>
            </div>
            <div>
              <h3>Sistemas</h3>
              {sistemas.map((s) =>
                s.demo ? (
                  <a key={s.id} href={s.demo} target="_blank" rel="noreferrer">{s.nombre}</a>
                ) : null,
              )}
            </div>
            <div>
              <h3>Empresa</h3>
              <a href="#como">Cómo trabajamos</a>
              <a href="#preguntas">Preguntas frecuentes</a>
              <a href="#contacto">Pedí una demo</a>
              {YOUTUBE ? (
                <a href={YOUTUBE} target="_blank" rel="noreferrer">Canal de YouTube</a>
              ) : (
                <span>Canal de YouTube · próximamente</span>
              )}
            </div>
            <div>
              <h3>Contacto</h3>
              <a href={WHATSAPP}>WhatsApp +54 9 11 7685-0348</a>
              <a href={EMAIL}>birchenzmartin@gmail.com</a>
              <span className="mbh-horario">
                <span className="mbh-dot-static" />
                Lunes a viernes, 9 a 18 h
              </span>
              <span>Nogoyá, Entre Ríos, Argentina</span>
            </div>
          </div>
          <div className="mbh-foot-bottom">
            <span>© {new Date().getFullYear()} MB Software</span>
            <nav aria-label="Legales">
              <a href="/privacy-policy">Política de privacidad</a>
              <a href="/terms-of-service">Términos del servicio</a>
              <a href="/data-deletion">Eliminación de datos</a>
            </nav>
          </div>
        </footer>
      </section>
    </div>
  );
}
