import { useEffect, useRef } from "react";

// Grafo de fondo del hero: nodos que derivan despacio y se conectan entre sí.
// Con el cursor encima, la zona cercana se ilumina, los nodos se acercan
// y aparecen los nombres de lo que un negocio maneja con sus sistemas.
const PALABRAS = [
  "Socios", "Cuotas", "Stock", "Pedidos", "Caja", "Turnos", "Clientes",
  "Facturas", "Reparto", "Órdenes", "Cobros", "Rodeos", "Ventas", "Proveedores",
  "Cheques", "Pesadas", "Presupuestos", "WhatsApp", "Catálogo", "Cantina",
];

const LINK = 150; // distancia máxima para unir dos nodos
const RADIO = 220; // alcance del cursor

export default function HeroGraph({ accent = "125, 150, 160" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, dpr = 1, nodos = [], raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999, activo: false };

    function crear() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cantidad = Math.round(Math.min(140, (w * h) / 9000));
      nodos = Array.from({ length: cantidad }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 1,
        palabra: i < PALABRAS.length ? PALABRAS[i] : null,
        luz: 0,
      }));
    }

    function dibujar(mover) {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodos) {
        if (mover) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        const cerca = mouse.activo && d < RADIO ? 1 - d / RADIO : 0;
        if (mover && cerca > 0) {
          n.x += (mouse.x - n.x) * 0.004 * cerca;
          n.y += (mouse.y - n.y) * 0.004 * cerca;
        }
        n.luz += (cerca - n.luz) * 0.08;
      }
      for (let i = 0; i < nodos.length; i++) {
        const a = nodos[i];
        for (let j = i + 1; j < nodos.length; j++) {
          const b = nodos[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK) continue;
          const base = (1 - d / LINK) * 0.16;
          const luz = Math.max(a.luz, b.luz);
          ctx.strokeStyle = `rgba(${accent}, ${base + luz * 0.7})`;
          ctx.lineWidth = 1 + luz;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.font = "500 13px 'Funnel Sans', system-ui, sans-serif";
      for (const n of nodos) {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + n.luz * 0.75})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + n.luz * 2.5, 0, Math.PI * 2);
        ctx.fill();
        if (n.palabra) {
          ctx.fillStyle = `rgba(212, 212, 216, ${0.1 + n.luz * 0.9})`;
          ctx.fillText(n.palabra, n.x + 8, n.y - 8);
        }
      }
    }

    function loop() {
      dibujar(true);
      raf = requestAnimationFrame(loop);
    }

    function arrancar() {
      cancelAnimationFrame(raf);
      if (quieto.matches || !visible || document.hidden) {
        dibujar(false);
      } else {
        raf = requestAnimationFrame(loop);
      }
    }

    const zona = canvas.parentElement;
    const mover = (e) => {
      const r = zona.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.activo = true;
      if (quieto.matches) dibujar(false);
    };
    const salir = () => {
      mouse.activo = false;
      if (quieto.matches) dibujar(false);
    };
    const redimensionar = () => {
      crear();
      arrancar();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      arrancar();
    });

    crear();
    arrancar();
    io.observe(zona);
    zona.addEventListener("pointermove", mover);
    zona.addEventListener("pointerleave", salir);
    window.addEventListener("resize", redimensionar);
    document.addEventListener("visibilitychange", arrancar);
    quieto.addEventListener("change", arrancar);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      zona.removeEventListener("pointermove", mover);
      zona.removeEventListener("pointerleave", salir);
      window.removeEventListener("resize", redimensionar);
      document.removeEventListener("visibilitychange", arrancar);
      quieto.removeEventListener("change", arrancar);
    };
  }, [accent]);

  return <canvas ref={ref} className="mbh-graph" aria-hidden="true" />;
}
