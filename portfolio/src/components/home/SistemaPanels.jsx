// Cada panel usa el diseño propio de su sistema (colores y letras de su demo).

// Cada panel recibe `media`: si el sistema tiene video, ocupa la izquierda;
// si no, se muestra la mini pantalla dibujada.
export const panels = {
  sportcore: (media) => (
<article className="card" style={{ background: "#f3ecdd", color: "#2b2118", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", fontFamily: "'Work Sans', sans-serif", border: "1px solid #d8c9b0" }}>
{media ?? (
<div className="vig" style={{ position: "relative", flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", background: "#1e6b3a", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "10px", border: "1.5px solid #6f9e7e" }}></div>
<div style={{ position: "absolute", top: "10px", bottom: "10px", left: "50%", borderLeft: "1.5px solid #6f9e7e" }}></div>
<div style={{ position: "absolute", width: "90px", height: "90px", borderRadius: "50%", border: "1.5px solid #6f9e7e", left: "calc(50% - 46px)", top: "calc(50% - 46px)" }}></div>
<div style={{ position: "relative", width: "250px", background: "#a3122a", color: "#ffffff", borderRadius: "12px", overflow: "hidden" }}>
<div style={{ height: "8px", background: "repeating-linear-gradient(90deg, #ffffff 0 10px, #a3122a 10px 20px)" }}></div>
<div style={{ padding: "12px 14px 14px", display: "flex", flexDirection: "column", gap: "8px" }}>
<span style={{ fontFamily: "'Alfa Slab One', serif", fontSize: "15px" }}>Club de ejemplo</span>
<div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
<svg width="52" height="52" viewBox="0 0 8 8" aria-hidden="true" style={{ background: "#ffffff", padding: "4px", borderRadius: "3px" }}><path fill="#2b2118" d="M0 0h3v3H0zM5 0h3v3H5zM0 5h3v3H0zM4 4h1v1H4zM5 5h1v1H5zM6 6h2v1H6zM4 6h1v2H4zM6 4h2v1H6zM1 1h1v1H1zM6 1h1v1H6zM1 6h1v1H1z"/></svg>
<div style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontWeight: "600", fontSize: "13px" }}>Socia de ejemplo</span><span style={{ fontSize: "12px" }}>N° 0218 · Activo</span><span style={{ alignSelf: "flex-start", border: "2px solid #ffffff", fontSize: "11px", fontWeight: "700", padding: "2px 7px", borderRadius: "4px" }}>AL DÍA</span></div>
</div>
</div>
</div>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b5a48" }}>Software para clubes</span>
<h3 style={{ margin: "0", fontFamily: "'Alfa Slab One', serif", fontWeight: "400", fontSize: "27px" }}>SportCore</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5b4a3a", flexGrow: "1" }}>Socios, cuotas, cobro online, carnet con QR, turnos, cantina, portería y la web del club.</p>
<a href="https://sportcore.mbsoftware.com.ar/promo" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#2b2118", color: "#f3ecdd", fontWeight: "600", fontSize: "14px", padding: "11px 16px" }}>Conocer SportCore</a>
</div>
</article>
  ),
  depor: (media) => (
<article className="card" style={{ fontFamily: "Inter, sans-serif", background: "#ffffff", color: "#000000", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", border: "1px solid #e5e5e5" }}>
{media ?? (
<div className="vig" style={{ position: "relative", flex: "1 1 440px", minHeight: "320px", background: "#111111", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "0", background: "#1c1c1c", color: "#8a8a8a", fontSize: "12px", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: "10px" }}>Foto del plantel</div>
<div style={{ position: "absolute", top: "0", left: "0", right: "0", background: "#000000", color: "#ffffff", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", fontWeight: "600" }}><span style={{ fontSize: "13px", fontWeight: "700" }}>DEPORTIVO NOGOYÁ</span><span style={{ background: "#ffffff", color: "#000000", padding: "4px 8px", borderRadius: "5px" }}>Pagar cuota</span></div>
<div style={{ position: "absolute", left: "0", right: "0", bottom: "30px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", color: "#ffffff" }}>
<span style={{ fontFamily: "'Playfair Display', serif", fontSize: "23px", fontWeight: "700" }}>CLUB DEPORTIVO NOGOYÁ</span>
<span style={{ fontFamily: "'Playfair Display', serif", fontSize: "12px", fontWeight: "700", border: "1.5px solid #ffffff", borderRadius: "6px", padding: "5px 12px" }}>Hacete Socio Hoy</span>
</div>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#525252" }}>Club social · desde 1944</span>
<h3 style={{ margin: "0", fontFamily: "'Playfair Display', serif", fontSize: "26px" }}>Club Deportivo Nogoyá</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#404040", flexGrow: "1" }}>Web del club, socios, pago de cuotas, turnos, pileta e indumentaria oficial.</p>
<a href="https://depor-git-main-birchenz.vercel.app/" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#000000", color: "#ffffff", fontWeight: "600", fontSize: "14px", padding: "11px 16px", borderRadius: "8px" }}>Ver la web del club</a>
</div>
</article>
  ),
  nudo: (media) => (
<article className="card" style={{ background: "#faf7f2", color: "#2a2421", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid #e5dcd0" }}>
{media ?? (
<div className="vig" style={{ flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ background: "#3f4e37", color: "#f5f1ea", fontSize: "11px", textAlign: "center", padding: "6px" }}>Envíos a todo el país · Retiro sin cargo en local</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderBottom: "1px solid #e5dcd0" }}>
<div style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: "700", lineHeight: "1" }}>Nüdo</span><span style={{ fontSize: "9px", fontWeight: "600", letterSpacing: "0.14em", color: "#9e5a44" }}>MERCERÍA &amp; TELAS</span></div>
<span style={{ fontSize: "11px", fontWeight: "600", border: "1px solid #e5dcd0", background: "#ffffff", padding: "5px 10px", borderRadius: "999px" }}>Mi carrito <span style={{ background: "#9e5a44", color: "#ffffff", borderRadius: "999px", padding: "1px 6px" }}>2</span></span>
</div>
<div style={{ flexGrow: "1", display: "flex", alignItems: "center", gap: "14px", padding: "0 16px" }}>
<div style={{ width: "76px", height: "76px", borderRadius: "12px", background: "#c9917a" }}></div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: "700" }}>Hilo de algodón</span>
<div style={{ display: "flex", gap: "6px" }} aria-hidden="true"><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#9e5a44" }}></span><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#5e7153" }}></span><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#2a2421" }}></span><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#e5dcd0" }}></span></div>
<span style={{ alignSelf: "flex-start", background: "#edf1eb", color: "#3f4e37", fontSize: "11px", fontWeight: "600", padding: "4px 10px", borderRadius: "999px" }}>Asesoramiento WhatsApp ↗</span>
</div>
</div>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px", borderTop: "3px solid #9e5a44" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#5e7153" }}>Mercería, telas &amp; hilados</span>
<h3 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontSize: "31px", fontWeight: "700" }}>Nüdo</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#6e6259", flexGrow: "1" }}>Tienda online con catálogo por medidas y colores, carrito con pedido por WhatsApp y control de stock.</p>
<a href="https://nudo.mbsoftware.com.ar" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#9e5a44", color: "#ffffff", fontWeight: "600", fontSize: "14px", padding: "11px 16px", borderRadius: "999px" }}>Visitar la tienda</a>
</div>
</article>
  ),
  ecom: (media) => (
<article className="card" style={{ background: "#0b0d12", color: "#e9ebf0", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", fontFamily: "Manrope, sans-serif", border: "1px solid #232734" }}>
{media ?? (
<div className="vig" style={{ flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", padding: "18px", display: "flex", alignItems: "center" }}>
<div style={{ width: "100%", display: "flex", border: "1px solid #232734", borderRadius: "10px", overflow: "hidden" }}>
<div style={{ flex: "1", background: "#151821", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
<span style={{ fontSize: "9px", fontWeight: "700", letterSpacing: "0.18em" }}>MB SOFTWARE</span>
<span style={{ fontFamily: "Sora, sans-serif", fontSize: "17px", fontWeight: "700", lineHeight: "1.1" }}>Tu tienda, tus pedidos y tu stock en un solo lugar.</span>
</div>
<div style={{ flex: "1", padding: "16px", display: "flex", flexDirection: "column", gap: "8px", justifyContent: "center" }}>
<span style={{ fontFamily: "Sora, sans-serif", fontSize: "15px", fontWeight: "700" }}>Ingresar</span>
<span style={{ height: "22px", background: "#151821", border: "1px solid #232734", borderRadius: "5px" }}></span>
<span style={{ height: "22px", background: "#151821", border: "1px solid #232734", borderRadius: "5px" }}></span>
<span style={{ background: "#f5b544", color: "#0b0d12", fontSize: "11px", fontWeight: "700", textAlign: "center", padding: "6px", borderRadius: "5px" }}>Ingresar al panel →</span>
</div>
</div>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px", borderTop: "1px solid #232734" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#9ba1ae" }}>Comercios · multi-tienda</span>
<h3 style={{ margin: "0", fontFamily: "Sora, sans-serif", fontSize: "25px", fontWeight: "700" }}>E-commerce MT</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#c5c9d3", flexGrow: "1" }}>Tienda propia para cada comercio, con stock que se descuenta solo, cobros y etiquetas de envío.</p>
<a href="https://ecommerce.mbsoftware.com.ar/t/demo" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#f5b544", color: "#0b0d12", fontWeight: "700", fontSize: "14px", padding: "11px 16px", borderRadius: "8px" }}>Ver tienda demo →</a>
</div>
</article>
  ),
  gestocar: (media) => (
<article className="card" style={{ background: "#ffffff", color: "#1c1917", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", fontFamily: "Inter, sans-serif", border: "1px solid #d6d3d1" }}>
{media ?? (
<div className="vig" style={{ flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", background: "#e7e5e4", display: "flex", alignItems: "center", justifyContent: "center" }}>
<div style={{ width: "230px", background: "#ffffff", border: "2px solid #d6d3d1", borderRadius: "16px", padding: "18px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
<span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#f59e0b", border: "2px solid #1c1917", display: "flex", alignItems: "center", justifyContent: "center" }}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1c1917" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg></span>
<span style={{ fontSize: "17px", fontWeight: "800" }}>GestoCar</span>
<span style={{ width: "100%", height: "18px", background: "#f5f5f4", border: "1.5px solid #d6d3d1", borderRadius: "6px" }}></span>
<span style={{ width: "100%", background: "#1c1917", color: "#ffffff", fontSize: "10px", fontWeight: "800", textAlign: "center", padding: "7px", borderRadius: "6px" }}>ENTRAR AL PANEL</span>
</div>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
<span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#92400e" }}>Talleres mecánicos</span>
<h3 style={{ margin: "0", fontSize: "26px", fontWeight: "800", letterSpacing: "-0.02em" }}>GestoCar</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#57534e", flexGrow: "1" }}>Órdenes por patente, presupuestos, repuestos y caja. El cliente consulta el estado de su auto.</p>
<a href="https://gestocar.mbsoftware.com.ar/login" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#f59e0b", color: "#1c1917", border: "2px solid #1c1917", fontWeight: "800", fontSize: "14px", padding: "10px 16px", borderRadius: "10px" }}>Ver el sistema</a>
</div>
</article>
  ),
  mayorista: (media) => (
<article className="card" style={{ background: "#ededea", color: "#16191d", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", fontFamily: "'IBM Plex Sans', sans-serif", border: "1px solid #cfcfca" }}>
{media ?? (
<div className="vig" style={{ flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", background: "#16191d", color: "#ffffff", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "600", letterSpacing: "0.12em" }}>
<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="0" y="9" width="3" height="5" fill="#ffffff"/><rect x="4" y="6" width="3" height="8" fill="#ffffff"/><rect x="8" y="3" width="3" height="11" fill="#ffffff"/><rect x="11" y="0" width="3" height="3" fill="#f97316"/></svg>GESTOR·MAYORISTA</span>
<span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.14em", color: "#f97316" }}>PARA DISTRIBUIDORAS Y MAYORISTAS</span>
<span style={{ fontFamily: "'Archivo Narrow', sans-serif", fontSize: "30px", fontWeight: "700", lineHeight: "1", letterSpacing: "0.01em" }}>DEL PEDIDO AL COBRO, EN UN SOLO SISTEMA.</span>
<span style={{ alignSelf: "flex-start", background: "#f97316", color: "#16191d", fontSize: "12px", fontWeight: "600", padding: "7px 12px", borderRadius: "4px" }}>Pedir una demo →</span>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#c2410c" }}>Distribuidoras B2B</span>
<h3 style={{ margin: "0", fontFamily: "'Archivo Narrow', sans-serif", fontSize: "30px", fontWeight: "700" }}>GESTOR·MAYORISTA</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#3a3f46", flexGrow: "1" }}>Preventa sin señal, depósito, reparto, factura ARCA, cheques, banco y rentabilidad.</p>
<a href="https://gestormayorista.mbsoftware.com.ar/" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#1e3a8a", color: "#ffffff", fontWeight: "600", fontSize: "14px", padding: "11px 16px", borderRadius: "4px" }}>Conocer el sistema</a>
</div>
</article>
  ),
  agro: (media) => (
<article className="card" style={{ background: "#ffffff", color: "#18221b", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid #e2e0d8" }}>
{media ?? (
<div className="vig" style={{ flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", background: "#eef2ec", display: "flex", alignItems: "center", justifyContent: "center" }}>
<div style={{ width: "240px", background: "#ffffff", border: "1px solid #e2e0d8", borderRadius: "16px", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span style={{ width: "30px", height: "30px", borderRadius: "7px", background: "#132116", display: "flex", alignItems: "center", justifyContent: "center" }}>
<svg width="18" height="14" viewBox="0 0 18 14" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M2 8c3-2 5-2 7 0s4 2 7 0" stroke="#c87d32"/><path d="M2 12c3-2 5-2 7 0s4 2 7 0" stroke="#438256"/><path d="M9 1v4" stroke="#f3f7f4"/></svg></span>
<div style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: "14px", fontWeight: "700" }}>Agro Gestión</span><span style={{ fontSize: "9px", fontWeight: "600", letterSpacing: "0.08em", color: "#5a665d" }}>MB SOFTWARE</span></div>
</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "1px solid #e2e0d8", paddingTop: "10px" }}><span style={{ fontSize: "12px", color: "#5a665d" }}>Lote 14 · Potrero Norte</span><span style={{ fontSize: "20px", fontWeight: "700" }}>482 kg</span></div>
<span style={{ background: "#356844", color: "#ffffff", fontSize: "12px", fontWeight: "600", textAlign: "center", padding: "8px", borderRadius: "7px" }}>Ingresar</span>
</div>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#356844" }}>Ganadero y agrícola</span>
<span style={{ fontSize: "12px", fontWeight: "700", color: "#8a4f17", background: "#fdf6ee", border: "1px solid #c87d32", padding: "3px 9px", borderRadius: "999px" }}>En desarrollo</span>
</div>
<h3 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em" }}>Agro Gestión</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5a665d", flexGrow: "1" }}>Establecimientos, rodeos, potreros, campañas y pesadas desde la balanza electrónica.</p>
<a href="https://agrogestion.mbsoftware.com.ar" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#356844", color: "#ffffff", fontWeight: "600", fontSize: "14px", padding: "11px 16px", borderRadius: "8px" }}>Ver el avance</a>
</div>
</article>
  ),
  bot: (media) => (
<article className="card" style={{ background: "#0a0a0a", color: "#ffffff", borderRadius: "18px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
{media ?? (
<div className="vig" style={{ flex: "1 1 440px", minHeight: "320px", boxSizing: "border-box", background: "var(--accent)", padding: "20px", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", fontSize: "13px", lineHeight: "1.4" }}>
<span style={{ alignSelf: "flex-start", maxWidth: "80%", background: "#ffffff", color: "#0a0a0a", padding: "8px 12px", borderRadius: "12px 12px 12px 4px" }}>¿Tienen el hilo verde en 5 mm?</span>
<span style={{ alignSelf: "flex-end", maxWidth: "80%", background: "#0a0a0a", padding: "8px 12px", borderRadius: "12px 12px 4px 12px" }}>Sí, quedan 12 en stock. ¿Te lo reservo?</span>
<span style={{ alignSelf: "flex-start", maxWidth: "80%", background: "#ffffff", color: "#0a0a0a", padding: "8px 12px", borderRadius: "12px 12px 12px 4px" }}>Dale, paso a la tarde</span>
</div>
)}
<div style={{ flex: "1 1 360px", boxSizing: "border-box", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
<span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#a1a1aa" }}>Para todos los sistemas</span>
<h3 style={{ margin: "0", fontFamily: "'Schibsted Grotesk', sans-serif", fontSize: "26px", fontWeight: "900", letterSpacing: "-0.02em" }}>Asistente de WhatsApp</h3>
<p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#d4d4d8", flexGrow: "1" }}>Responde con los datos reales de tu sistema, a cualquier hora, y deriva a una persona cuando hace falta.</p>
<a href="#contacto" style={{ alignSelf: "flex-start", marginTop: "8px", background: "#ffffff", color: "#0a0a0a", fontWeight: "700", fontSize: "14px", padding: "11px 16px", borderRadius: "10px" }}>Quiero probarlo</a>
</div>
</article>
  ),
};
