// ============================================================
// Mi plan — plan diario automático (plan.html)
// Tareas: 🎓 clase · 🎬 vídeo del profe · 📖 tema · ✍️ test · 🔁 repaso (curva del olvido) · 📝 simulacro
// ============================================================
const PLAN_EMAIL = "esmeraldaparaiso7@gmail.com";
// 🗓️ 2.º trimestre (1-ene-2027, ella): desde el 2-ene, ETC I (4) y Mat. Discreta (8) con la UD1 del año pasado,
// 2 h al día como mucho. Laboratorio de Programación (7) entrará cuando haya material.
const PLAN_T2_DESDE = "2027-01-01";
const PLAN_T2_ASIGS = [4, 8, 7];
const PLAN_T2_MIN = 120;
// 1-ene-2027 (ella): cuando empiecen las clases (11-ene), 5 h los días de teletrabajo, 4 h los de oficina y 6 h findes y festivos.
const PLAN_T2_CLASES = "2027-01-11";
function planT2Min(f) { return f < PLAN_T2_CLASES ? PLAN_T2_MIN : planEsFinde(f) ? 360 : planEsTele(f) ? 300 : 240; }
// 📝 Exámenes del 2.º trimestre: entre el 9 y el 11 de abril de 2027 (hora y reparto por asignatura sin publicar).
const PLAN_T2_EXAMEN = "2027-04-09";
function planEsT2(f) { return f >= PLAN_T2_DESDE; }
const PLAN_ASIGNATURAS = planEsT2(new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" })) ? PLAN_T2_ASIGS : [1, 6, 24]; // T1: Cálculo, FFE, Interfaces
const PLAN_INTERFACES = 24;
const PLAN_REPASOS = [1, 3, 7, 14, 30]; // curva del olvido; después, cada 21 días hasta el examen
const PLAN_REPASO_LUEGO = 21;
const PLAN_EXAMEN = "2026-12-12"; // primer día de exámenes (el plan se intensifica antes de esta fecha)
// Exámenes del primer trimestre (hora peninsular), según el calendario de la universidad.
const PLAN_EXAMENES = [
  { asig: 1, nombre: "Cálculo y Análisis Matemático", fecha: "2026-12-12", hora: "11:00 - 12:30" },
  { asig: 6, nombre: "Fundamentos Físicos y Electrónica", fecha: "2026-12-12", hora: "19:30 - 21:00" },
  { asig: 24, nombre: "Interfaces de Usuario", fecha: "2026-12-13", hora: "11:00 - 12:30" },
];
// 6 unidades por asignatura; entra una nueva cada dos semanas (la UD3 empezó el 21-oct).
const PLAN_UNIDADES_FECHAS = [[4, "2026-11-04"], [5, "2026-11-18"], [6, "2026-12-02"]];
/** Días en que toca repasar algo terminado el día `dia`: 1, 3, 7, 14, 30 y luego cada 21 hasta el examen. */
function planDiasRepaso(dia) {
  const ks = [...PLAN_REPASOS];
  let k = PLAN_REPASOS[PLAN_REPASOS.length - 1] + PLAN_REPASO_LUEGO;
  while (planSumarDias(dia, k) <= PLAN_EXAMEN) { ks.push(k); k += PLAN_REPASO_LUEGO; }
  return ks;
}
// Minutos de estudio de cada día: fin de semana 5 h; teletrabajo (lunes, jueves y viernes) 4 h; el resto 3 h.
const PLAN_TELETRABAJO = [1, 4, 5];
// Días de oficina sueltos (sin teletrabajo): 3 h aunque sean lunes, jueves o viernes.
const PLAN_OFICINA = ["2026-11-23", "2026-11-26", "2026-11-27"];
// Vacaciones (del 7 al 13 de diciembre): 6 h todos los días, también el festivo y el finde.
const PLAN_VACACIONES = ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"];
function planEsTele(f) { return !planEsFinde(f) && !PLAN_OFICINA.includes(f) && PLAN_TELETRABAJO.includes(planDiaSemana(f)); }
// Festivos: se tratan como fin de semana (5 h y tareas de finde).
const PLAN_FESTIVOS = ["2026-11-09", "2026-12-08", "2026-12-25", "2027-01-01", "2027-01-06"];
function planEsFinde(f) { return [0, 6].includes(planDiaSemana(f)) || PLAN_FESTIVOS.includes(f); }
// Test de práctica «estudio completo de una función» (examen 91): una función por tarjeta.
const PLAN_ESTUDIO_FUNCION = [
  { fx: "f(x) = 2x/(x² − 4)", ids: "2403,2404,2405,2406,2407" },
  { fx: "f(x) = x²/(x − 1)", ids: "2408,2409,2410,2411,2412" },
  { fx: "f(x) = x·e^(−x)", ids: "2413,2414,2415,2416,2417" },
  { fx: "f(x) = ln(x² + 1)", ids: "2418,2419,2420,2421,2422" },
  { fx: "f(x) = x/(x² + 1)", ids: "2423,2424,2425,2426,2427" },
];
// 🎯 Semana de vacaciones antes de los exámenes (2-dic, ella): 8 horas al día hasta el 11; el 12 y el 13 son días de examen.
const PLAN_OCHO_HORAS = ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11"];
// 🎯 Cálculo, recta final (2-dic): un tema cada día con su resumen de teoría para escuchar y TODAS sus
// preguntas de los tests de la universidad y de los exámenes oficiales (las cuentas se hacen en los tests).
const PLAN_FOCO_CALCULO = {
  "2026-12-03": { ud: 1 }, "2026-12-04": { ud: 2 }, "2026-12-05": { ud: 3 }, "2026-12-06": { ud: 4 },
  "2026-12-07": { ud: 5 }, "2026-12-08": { ud: 6 },
  "2026-12-09": { sims: [1] }, "2026-12-10": { sims: [2, 3], clase: 10, ids: { tit: "Lo que dijo el profe en la última clase: rectángulos, trapecio, propagación con derivadas y derivada numérica", ids: [3460, 3461, 3462, 3463, 3464, 3465, 3466, 3467, 3468, 3469, 3470] } },
  "2026-12-11": { fallos: true, ids: { tit: "Tema 6 que dijo el profe: bisección, Newton, rectángulos, trapecio y errores (cuadernillo y clase 9)", ids: [3084, 3085, 3086, 3088, 3089, 3090, 3099, 3281, 3282, 3283, 3284, 3286, 3287, 3288, 3289, 3292, 3299, 3306, 3308, 3309, 3315, 3316] } },
};
// 🎄 Semana de vacaciones (2-dic, ella): cada día simulacros completos de las 3 asignaturas (oficiales),
// tests de la universidad enteros de FFE e Interfaces, y las 12 y las 20 funciones del profe de Cálculo.
// Ids de examenes: Cálculo oficiales 1-5 y 8; FFE oficiales 9-15; Interfaces oficiales 17-21.
const PLAN_VAC = {
  "2026-12-07": { sims: { 1: [4], 6: [13], 24: [17] }, tests: { 24: [42] }, f12: [1, 2, 3], f20: [1, 2, 3, 4] },
  "2026-12-08": { sims: { 1: [5], 6: [12], 24: [18] }, tests: { 24: [59] }, f12: [4, 5, 6], f20: [5, 6, 7, 8] },
  "2026-12-09": { sims: { 6: [11, 15], 24: [19] }, tests: { 24: [60] }, f12: [7, 8, 9], f20: [9, 10, 11, 12] },
  "2026-12-10": { sims: { 6: [10], 24: [20] }, tests: { 24: [96, 97] }, f12: [10, 11, 12], f20: [13, 14, 15, 16] },
  "2026-12-11": { sims: { 1: [8], 6: [9, 14], 24: [21] }, tests: { 24: [106, 120, 130, 132] }, f12: [], f20: [17, 18, 19, 20] },
};
const PLAN_FX12 = ["x³/(x² − 4)", "(x² − 1)/(x² + 2x)", "√(x² − 4)/x", "(x² + 1)/(x² − 1)", "(x³ − 4x)/(x² − 4)", "x/√(x² − 9)",
  "ln((x + 1)/(x − 1))", "ln(x²/(x² − 4))", "e^(1/x)", "e^(−1/x²)", "e^(1/x)/x", "x·e^(1/x)"];
// 🎯 Fundamentos, recta final (2-dic): un tema cada día con TODAS sus preguntas de los tests de la universidad y de
// los exámenes oficiales. El primer día, la clase 9 (resumen del trimestre) y su práctica (examen 129).
const PLAN_FOCO_FFE = {
  "2026-12-03": { ud: 1, clase: 9, practica: 129 }, "2026-12-04": { ud: 2 }, "2026-12-05": { ud: 3 }, "2026-12-06": { ud: 4 },
  "2026-12-07": { ud: 5 }, "2026-12-08": { ud: 6 },
};
// 🔁 Segunda vuelta (2-dic, ella: «tienen que salir todas, no porque la acierte, porque se me olvida»):
// del 9 al 11, otra vez TODAS las preguntas de los tests de la universidad de Cálculo y Fundamentos, dos temas por día.
// Las de los oficiales vuelven en los simulacros completos de esa semana.
const PLAN_SEGUNDA = { "2026-12-09": [1, 2], "2026-12-10": [3, 4], "2026-12-11": [5, 6] };
// 🎯 Interfaces, recta final (2-dic, ella: «igual que en las otras dos»): del 3 al 6, cada día dos tests de la
// universidad enteros y un examen oficial entero. Del 7 al 11 vuelven todos otra vez (PLAN_VAC): cada pregunta sale 2 veces.
const PLAN_FOCO_IU = {
  "2026-12-03": { tests: [42, 59], sims: [18] }, "2026-12-04": { tests: [60, 96], sims: [20] },
  "2026-12-05": { tests: [97, 106], sims: [21] }, "2026-12-06": { tests: [120, 130, 132], sims: [17], clase: 9 },
};
function planMetaMin(f) {
  if (planEsT2(f)) return planT2Min(f);
  if (PLAN_OCHO_HORAS.includes(f)) return 480;
  if (PLAN_VACACIONES.includes(f)) return 360;
  return planEsFinde(f) ? 300 : planEsTele(f) ? 240 : 180;
}
function planDiasHasta(desde, hasta) {
  return Math.round((new Date(hasta + "T12:00:00Z") - new Date(desde + "T12:00:00Z")) / 86400000);
}
// ¿Es un vídeo suelto de YouTube (no una lista)? Esos se ven dentro de la web.
function planEsYoutube(url) {
  return /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))[\w-]{11}/.test(String(url || "")) && !/[?&]list=/.test(String(url || "")) ;
}
// ¿Se ve dentro de la web? YouTube, PDF pasado a imágenes (paginas) o página que se puede incrustar (embed_url).
let PLAN_RECURSOS_DENTRO = new Set();
function planDentro(v) {
  return planEsYoutube(v.url) || (Array.isArray(v.paginas) && v.paginas.length > 0) || !!v.embed_url;
}
// 🎓 Cálculo: lo que hizo el profe en cada clase, convertido en preguntas (ids de preguntas, seguidos).
const PLAN_CLASES_PREG = [
  { clase: 2, tema: "f(x) = x · e^(1/x)", desde: 2679, hasta: 2683 },
  { clase: 2, tema: "f(x) = ln(√(x²/(x² − 4))) con la tabla de signos", desde: 2684, hasta: 2688 },
  { clase: 3, tema: "f(x) = e^(−x)/(x − 1) entera", desde: 2689, hasta: 2694 },
  { clase: 4, tema: "el límite con raíz y la caja de 500 dm³", desde: 2695, hasta: 2697 },
  { clase: 4, tema: "f(x) = e^(−1/x)/x² entera", desde: 2698, hasta: 2703 },
  { clase: 5, tema: "los límites 1^∞ y 0^∞", desde: 2704, hasta: 2707 },
  { clase: 5, tema: "f(x) = x / ln x entera", desde: 2708, hasta: 2715 },
  { clase: 6, tema: "integrales inmediatas y cambio de variable", desde: 2553, hasta: 2562 },
  { clase: 6, tema: "por partes, Barrow y áreas", desde: 2563, hasta: 2576 },
  { clase: 7, tema: "f(x) = 1/(x · ln x) entera", desde: 2837, hasta: 2851 },
  { clase: 7, tema: "la integral de eˣ/(1 + e²ˣ) y cambio de variable o por partes", desde: 2852, hasta: 2858 },
];
// Minutos reales por pregunta (medido el 25-nov con sus intentos: unos 82 s de media, más leer la explicación).
const PLAN_MIN_PREGUNTA = 1.5;
// Unidades (asignatura:unidad) que ya tuvieron repaso de lectura en el último plan: hoy no se repiten.
let PLAN_AYER_REP = new Set();
// ⚠️ VERSIÓN DEL PLAN: súbela (fecha + letra) CADA VEZ que cambies este archivo.
// Por la mañana Render está dormido y el navegador puede usar una copia vieja de este
// archivo: el plan del día salía hecho con reglas antiguas (pasó el 26-nov). Antes de
// generar el plan se compara con la versión más nueva que se ha visto (en Supabase,
// plan_config) y, si esta copia es vieja, se espera a que la web despierte y se recarga.
// 📅 Días de examen (9-dic, ella): hasta el examen de Cálculo, las tres asignaturas; el 12 (después de Cálculo),
// solo FFE e Interfaces; el 13 (después de FFE), solo Interfaces.
function planAsigPermitida(t, fecha) {
  const id = +t.asigId || (/c[áa]lculo/i.test(t.asig || "") ? 1 : /fundamentos|ffe/i.test(t.asig || "") ? 6 : /interfaces/i.test(t.asig || "") ? 24 : 0);
  if (fecha === "2026-12-12") return id !== 1 && id !== 0;
  if (fecha === "2026-12-13") return id === 24;
  return true;
}
const PLAN_VERSION = "2027-01-01h";
async function planCodigoAlDia(cont) {
  try {
    const { data, error } = await sb.rpc("plan_version_subir", { p_version: PLAN_VERSION });
    if (error || !data || data <= PLAN_VERSION) { sessionStorage.removeItem("plan_recargas"); return true; }
    const n = +(sessionStorage.getItem("plan_recargas") || 0);
    if (n >= 3) return true; // no se queda atascada: a la tercera, sigue con lo que hay
    sessionStorage.setItem("plan_recargas", String(n + 1));
    cont.innerHTML = `<div class="vacio"><div class="icono">⏳</div>La web se está despertando para prepararte el plan de hoy con las reglas nuevas.<br/>Espera unos segundos: se recarga sola.</div>`;
    fetch("js/plan.js", { cache: "reload" }).catch(() => {});
    await new Promise((r) => setTimeout(r, 15000));
    location.reload();
    return false;
  } catch (e) {
    return true;
  }
}
const PLAN_MIN = { clase: 40, video: 20, tema: 45, test: 15, repaso: 10, cae: 15, simulacro: 45 };
const PLAN_VIDEOS_MAX = 5; // vídeos de ejercicios al día, como mucho (20-nov: con 10 eran demasiados)
const PLAN_VIDEOS_MIN = { semana: 25, finde: 45 }; // minutos de vídeos de ejercicios al día
const PLAN_VIDEOS_TEMA_DIA = 2; // vídeos/lecturas «del tema» al día, como mucho (el resto, otros días)

function planFechaMadrid(d) {
  return (d || new Date()).toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });
}
function planSumarDias(f, n) {
  const d = new Date(f + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
// ⏸ Pausas del plan (fines de semana de trabajos, etc.). Se cargan de la tabla plan_pausa.
// Durante una pausa no sale ninguna tarea nueva; lo que tocaba sale el primer día sin pausa,
// y la curva del olvido se congela (los días en pausa no cuentan), así no se pierde ningún repaso.
let PLAN_PAUSAS = [];
function planEnPausa(f) { return PLAN_PAUSAS.find((p) => f >= p.desde && f <= p.hasta) || null; }
/** Suma n días SIN contar los días en pausa. */
function planSumarDiasActivos(f, n) {
  let d = f, k = 0, vueltas = 0;
  while (k < n && vueltas++ < 2000) { d = planSumarDias(d, 1); if (!planEnPausa(d)) k++; }
  return d;
}
/** Primer día sin pausa a partir de f (incluido). */
function planSiguienteActivo(f) { let d = f, v = 0; while (planEnPausa(d) && v++ < 400) d = planSumarDias(d, 1); return d; }
function planDiaSemana(f) { return new Date(f + "T12:00:00Z").getUTCDay(); } // 0 = domingo
function planDiaDelAnio(f) {
  const d = new Date(f + "T12:00:00Z");
  return Math.floor((d - new Date(Date.UTC(d.getUTCFullYear(), 0, 0))) / 86400000);
}
const planEsc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Lista ordenada de cosas nuevas de una asignatura (en el orden del curso).
async function planCatalogo(asigId) {
  const [cl, vi, te, as] = await Promise.all([
    sb.from("clases").select("numero, titulo, unidad_num, examen_practica_id").eq("asignatura_id", asigId),
    sb.from("recursos").select("id, titulo, url, unidad, minuto_inicio, orden, tipo, duracion_min, apartado, paginas, embed_url").eq("asignatura_id", asigId).in("origen", ["profe", "recomendado"]).eq("verificado", true),
    sb.from("tema_completo").select("unidad_num, unidad, titulo").eq("asignatura_id", asigId),
    sb.from("asignaturas").select("nombre").eq("id", asigId).single(),
  ]);
  // Partes (apartados «## ») de cada tema y cuándo leyó cada una: para repasar por partes.
  const [{ data: aps }, { data: leidos }] = await Promise.all([
    sb.from("tema_apartados").select("unidad_num, idx, titulo, chars").eq("asignatura_id", asigId),
    sb.from("lectura_apartado").select("unidad_num, idx, leido_en").eq("asignatura_id", asigId),
  ]);
  const { data: ofis } = await sb.from("examenes").select("id, nombre").eq("asignatura_id", asigId).eq("tipo", "oficial").order("id");
  // Prácticas hechas con los ejercicios de las actividades/entregables (p. ej. «los 6 ejercicios de la actividad»).
  const { data: acts } = await sb.from("examenes").select("id, nombre").eq("asignatura_id", asigId).eq("tipo", "practica").or("nombre.ilike.%actividad%,nombre.ilike.%copias%").order("id");
  // Tests de la universidad (no evaluables, evaluables y actividades del campus).
  const { data: tuni } = await sb.from("examenes").select("id, nombre").eq("asignatura_id", asigId).eq("tipo", "cuestionario").order("id");
  // Una unidad está «dada» cuando su temario está cargado (tema_completo).
  const temaMax = Math.max(0, ...((te.data || []).map((t) => t.unidad_num || 0)));
  const udDe = (q) => { const m = /^UD(\d+)/.exec(/^UD\d/.test(q.unidad || "") ? q.unidad : q.unidad_original || ""); return m ? parseInt(m[1], 10) : 999; };
  const idsExamenes = [...(acts || []), ...(tuni || [])].map((e) => e.id);
  const { data: pregs } = idsExamenes.length
    ? await sb.from("preguntas").select("id, examen_id, unidad, unidad_original, orden").in("examen_id", idsExamenes).order("orden")
    : { data: [] };
  const preguntasDe = (exId) => (pregs || []).filter((q) => q.examen_id === exId);
  // 🧮 Preguntas para practicar con la calculadora (solo Cálculo): extremos, recorrido, dominio, límites…
  let calcIds = [];
  if (asigId === 1) {
    const { data: cq } = await sb.from("preguntas").select("id, unidad, unidad_original, examenes!inner(tipo)")
      .eq("asignatura_id", 1).in("examenes.tipo", ["oficial", "cuestionario", "practica"])
      .in("tipo_tarea", ["Extremos y monotonía", "Recorrido de una función", "Rango de una función", "Dominio de una función", "Asíntotas", "Cálculo de límites", "Criterio de la segunda derivada", "Continuidad y discontinuidades", "Teorema de Bolzano", "Propiedades de funciones", "Interpretación de la derivada"])
      .order("id");
    calcIds = (cq || []).filter((q) => udDe(q) <= temaMax).map((q) => q.id);
  }
  const nombre = (as.data?.nombre || "").split(" ")[0];
  const unidades = new Set();
  (cl.data || []).forEach((c) => c.unidad_num && unidades.add(c.unidad_num));
  (te.data || []).forEach((t) => unidades.add(t.unidad_num));
  // Solo las unidades ya dadas (con clase o tema completo). Los vídeos de unidades
  // que aún no han llegado (p. ej. UD4 de Cálculo) no entran en el plan.
  const items = [];
  [...unidades].sort((a, b) => a - b).forEach((u) => {
    // Cálculo: las clases del profe ya no salen como clase para leer; salen en preguntas
    // (bloque «🎓 Clase N del profe, en preguntas», ver PLAN_CLASES_PREG en planGenerar).
    (cl.data || []).filter((c) => c.unidad_num === u && asigId !== 1).forEach((c) =>
      items.push({ clave: `clase:${asigId}:${c.numero}`, tipo: "nuevo", sub: "clase", asig: nombre, asigId, unidadNum: u, titulo: `Clase ${c.numero} del profe: ${c.titulo}`, min: PLAN_MIN.clase, url: `clase.html?asignatura=${asigId}&clase=${c.numero}&claveplan=${encodeURIComponent("clase:" + asigId + ":" + c.numero)}`, repasable: true,
        // Repaso de una clase: lo importante de la clase para ESCUCHAR (sin cuentas, vale para el metro).
        repasoUrl: `clase.html?asignatura=${asigId}&clase=${c.numero}&modo=repaso` }));
    // Cada vídeo es una tarea suelta, con sus minutos reales (duracion_min) si los tenemos.
    // Los vídeos del profe que solo están en el aula (Interfaces) ya van explicados dentro del
    // tema completo (apartado «Vídeo…»): no salen como tarea suelta que lleva al aula.
    const soloAula = (v) => v.tipo === "video" && /aula\.ui1\.es/.test(v.url || "") && !planDentro(v);
    const videosUD = (vi.data || []).filter((v) => v.unidad === "UD" + u && !soloAula(v)).sort((a, b) => a.orden - b.orden);
    const meteVideo = (v) =>
      items.push({ clave: `video:${v.id}`, tipo: "nuevo", sub: "video", asig: nombre, asigId, unidadNum: u, deTema: v.tipo !== "ejercicios",
        titulo: v.tipo !== "ejercicios" ? `${v.tipo === "apuntes" ? "Lectura" : "Vídeo"} del tema UD${u}${v.apartado ? ` (va con el apartado «${v.apartado}»)` : ""}: ${v.titulo}` : v.titulo, min: v.duracion_min ? Math.max(1, Math.ceil(v.duracion_min - (v.minuto_inicio || 0) / 60)) : PLAN_MIN.video, sinDuracion: !v.duracion_min,
        // Los de YouTube se ven dentro de la web (video.html); los demás se abren fuera.
        url: planDentro(v) ? `video.html?id=${v.id}&claveplan=${encodeURIComponent("video:" + v.id)}` : v.url, externo: !planDentro(v) });
    // Vídeos de explicación: justo después del tema (son los vídeos de ese tema).
    // Vídeos de ejercicios: después del test, en su carril.
    const t = (te.data || []).find((x) => x.unidad_num === u);
    if (t) {
      items.push({ clave: `tema:${asigId}:UD${u}`, tipo: "nuevo", sub: "tema", asig: nombre, asigId, unidadNum: u, unidadTexto: t.unidad, titulo: `Tema completo UD${u}: ${t.titulo}`, temaTitulo: t.titulo,
        apartados: (aps || []).filter((a) => a.unidad_num === u).sort((a, b) => a.idx - b.idx)
          .map((a) => ({ ...a, leido: ((leidos || []).find((l) => l.unidad_num === u && l.idx === a.idx) || {}).leido_en || null })), min: PLAN_MIN.tema, url: `tema.html?asignatura=${asigId}&tema=UD${u}&claveplan=${encodeURIComponent("tema:" + asigId + ":UD" + u)}`, repasable: true, repasoUrl: `tema.html?asignatura=${asigId}&tema=UD${u}&modo=repaso` });
      videosUD.filter((v) => v.tipo !== "ejercicios").forEach(meteVideo);
      items.push({ clave: `test:${asigId}:UD${u}`, tipo: "test", sub: "test", asig: nombre, asigId, unidadNum: u, unidadTexto: t.unidad, titulo: `Test de la UD${u}`, min: PLAN_MIN.test, url: `quiz.html?asignatura=${asigId}&modo=plan&ud=${u}&n=15&desde=plan&claveplan=${encodeURIComponent("test:" + asigId + ":UD" + u)}`, repasable: true, repasoUrl: `quiz.html?asignatura=${asigId}&modo=plan&ud=${u}&n=10&desde=plan` });
    }
    if (!t) videosUD.filter((v) => v.tipo !== "ejercicios").forEach(meteVideo);
    // Vídeos de ejercicios: carril aparte, unos pocos cada día (ver planGenerar).
    videosUD.filter((v) => v.tipo === "ejercicios").forEach((v) => {
      meteVideo(v);
      items[items.length - 1].carril = "video";
    });
  });
  items.oficiales = ofis || [];
  // Actividades y copias: sus preguntas de unidades ya dadas, en orden, para ir sacando 2 al día.
  items.actividades = acts || [];
  items.preguntasActividad = (acts || []).flatMap((e) => preguntasDe(e.id).filter((q) => udDe(q) <= temaMax).map((q) => ({ id: q.id, examen: e.nombre })));
  // Tests de la universidad que solo tienen unidades ya dadas.
  items.testsUni = (tuni || []).filter((e) => { const q = preguntasDe(e.id); return q.length && q.every((x) => udDe(x) <= temaMax); }).map((e) => ({ ...e, n: preguntasDe(e.id).length }));
  items.calcIds = calcIds;
  // 🎯 Ids de las preguntas de tests de la universidad y de exámenes oficiales, por unidad (sin gemelas).
  if (asigId === 1 || asigId === 6) {
    const { data: idsUd } = await sb.rpc("plan_ids_por_ud", { p_asignatura: asigId });
    items.idsUd = idsUd || [];
  }
  // 🆕 Preguntas de exámenes oficiales y tests de la universidad que NUNCA le han salido (5-dic).
  try { const { data: nunca } = await sb.rpc("plan_nunca_vistas", { p_asignatura: asigId }); items.nunca = nunca || []; } catch (e) { items.nunca = []; }
  // 🧮 Las 20 funciones del foro del profe (examen 114): 7 preguntas seguidas por función, en orden.
  if (asigId === 1) {
    const { data: f20 } = await sb.from("preguntas").select("id, orden, subtema").eq("examen_id", 114).order("orden");
    const grupos = [];
    (f20 || []).forEach((q) => {
      const g = grupos.find((x) => x.subtema === q.subtema);
      if (g) g.ids.push(q.id); else grupos.push({ subtema: q.subtema, fx: String(q.subtema || "").replace(/^Función \d+ del foro: f\(x\) = /, ""), num: Math.ceil(q.orden / 7), ids: [q.id] });
    });
    items.f20 = grupos;
  }
  items.clasesFuncion = asigId === 1 ? (cl.data || []).filter((c) => c.numero >= 2).sort((a, b) => a.numero - b.numero) : [];
  items.unidadActual = Math.max(0, ...[...unidades]);
  return items;
}

// El repaso lleva su propia clave, para que al terminarlo se marque solo como hecho.
function planUrlRepaso(base, clave) {
  const limpia = base.replace(/&claveplan=[^&]*/g, "").replace(/&desde=plan/g, "");
  return `${limpia}&desde=plan&claveplan=${encodeURIComponent(clave)}`;
}

// 🗓️ 2.º trimestre: plan sencillo por asignatura (tema → test de la UD), tope de 2 h.
function planGenerarT2(hoy, catalogos, hechos) {
  const NOMBRES = { 4: "💻 ETC I", 7: "⌨️ Laboratorio de Programación", 8: "➗ Mat. Discreta" };
  const tareas = [];
  const dia = planDiaDelAnio(hoy);
  PLAN_T2_ASIGS.forEach((a) => {
    const cat = catalogos[a] || [];
    const uds = [...new Set(cat.filter((i) => i.sub === "tema").map((i) => i.unidadNum))].sort((x, y) => x - y);
    const lista = uds.length ? uds : [1];
    lista.forEach((u) => {
      const tema = cat.find((i) => i.sub === "tema" && i.unidadNum === u);
      if (tema && !hechos.has(tema.clave)) {
        tareas.push({ ...tema, asig: NOMBRES[a], titulo: `${NOMBRES[a]} · ${tema.titulo}`, min: 35 });
      } else if (!tema) {
        const c = `t2:repaso:${a}:UD${u}`;
        if (!hechos.has(c)) tareas.push({ clave: c, tipo: "repaso", sub: "repaso", asig: NOMBRES[a], asigId: a, unidadNum: u, titulo: `${NOMBRES[a]} · 🌱 Repaso de la UD${u}`, min: 20, url: `repaso.html?asignatura=${a}&tema=UD${u}&claveplan=${encodeURIComponent(c)}` });
      } else if ((dia + a) % 3 === 0) {
        const c = `t2:reptema:${a}:UD${u}:${hoy}`;
        tareas.push({ clave: c, tipo: "repaso", sub: "repaso", asig: NOMBRES[a], asigId: a, unidadNum: u, titulo: `${NOMBRES[a]} · 🔁 Repaso del tema UD${u}`, min: 15, url: planUrlRepaso(tema.repasoUrl, c) });
      }
      // 🎬 Vídeos recomendados de la unidad (p. ej. profe Alex en Mat. Discreta): 2 al día como mucho, en orden.
      cat.filter((i) => i.sub === "video" && i.unidadNum === u && !hechos.has(i.clave)).slice(0, 2)
        .forEach((v) => tareas.push({ ...v, asig: NOMBRES[a], titulo: `${NOMBRES[a]} · 🎬 ${v.titulo}` }));
      // 📝 1-ene-2027 (ella): todos los días entran preguntas de examen. Si el tema aún no está leído, test corto (10).
      const n = tema && hechos.has(tema.clave) ? 20 : 10;
      const ct = `t2:test:${a}:UD${u}:${hoy}`;
      tareas.push({ clave: ct, tipo: "test", sub: "test", asig: NOMBRES[a], asigId: a, unidadNum: u, titulo: `${NOMBRES[a]} · ✍️ Test de la UD${u} (${n} preguntas: exámenes, tests de la universidad y prácticas)`, min: Math.round(n * PLAN_MIN_PREGUNTA), url: `quiz.html?asignatura=${a}&modo=plan&ud=${u}&n=${n}&desde=plan&claveplan=${encodeURIComponent(ct)}` });
    });
  });
  // 📝 Los tests (sobre todo preguntas de examen oficial) van SIEMPRE: se reservan primero.
  // Con el tiempo que queda: temas completos, luego vídeos y repasos. Tope: planT2Min (2 h hasta el 10-ene; luego 5/4/6 h).
  const peso = (t) => (t.sub === "tema" ? 0 : t.sub === "video" || t.sub === "repaso" ? 1 : 2);
  const pend = tareas.filter((t) => !hechos.has(t.clave));
  const tests = pend.filter((t) => t.sub === "test");
  let suma = tests.reduce((s, t) => s + (t.min || 0), 0);
  const resto = pend.filter((t) => t.sub !== "test").sort((x, y) => peso(x) - peso(y))
    .filter((t) => (suma + (t.min || 0) <= planT2Min(hoy) + 5 ? ((suma += t.min || 0), true) : false));
  return [...resto, ...tests];
}

function planGenerar(hoy, catalogos, hechos, arrastre = []) {
  if (planEsT2(hoy)) return planGenerarT2(hoy, catalogos, hechos);
  // 🎯 12-dic (ella, 14:34, tras el examen de Cálculo): solo Fundamentos (examen a las 19:30) y un poquito de Interfaces.
  if (hoy === "2026-12-12") {
    const q = (a, ids, tit, c) => `quiz.html?asignatura=${a}&modo=ids&ids=${ids.join(",")}&titulo=${encodeURIComponent(tit)}&desde=plan&claveplan=${encodeURIComponent(c)}`;
    const fijo = [
      { clave: "d12:ffe:fallos-ex", tipo: "test", sub: "test", asig: "Fundamentos Físicos", asigId: 6, min: 12,
        titulo: "⚡ Fundamentos: tus fallos de exámenes oficiales y tests de la universidad (8)",
        ids: [1677, 3170, 3360, 3361, 243, 338, 398, 405] },
      { clave: "d12:ffe:sim:12", tipo: "test", sub: "simulacro", asig: "Fundamentos Físicos", asigId: 6, min: 60,
        titulo: "⚡ Fundamentos: simulacro completo con reloj (oficial 2415630, el que hace más que no ves)",
        url: `quiz.html?asignatura=6&modo=examen&examen_id=12&desde=plan&claveplan=${encodeURIComponent("d12:ffe:sim:12")}` },
      { clave: "d12:ffe:fallos-prac3", tipo: "test", sub: "test", asig: "Fundamentos Físicos", asigId: 6, min: 25,
        titulo: "⚡ Fundamentos: tus fallos de las preguntas de práctica (18; sin circuitos largos, Laplace con cuentas ni Gauss)",
        ids: [1377, 1388, 1392, 1517, 1519, 1520, 1765, 1768, 1769, 1772, 1780, 1781, 1784, 1785, 2358, 2361, 2431, 3377] },
      { clave: "d12:iu:fallos", tipo: "test", sub: "test", asig: "Interfaces de Usuario", asigId: 24, min: 10,
        titulo: "🖥️ Interfaces (poquito): tus fallos (7)",
        ids: [2796, 3234, 3384, 3389, 537, 587, 3204] },
    ];
    return fijo.filter((t) => !hechos.has(t.clave)).map((t) => {
      const { ids, ...r } = t;
      return ids ? { ...r, url: q(t.asigId, ids, t.titulo, t.clave) } : r;
    });
  }
  const finde = planEsFinde(hoy);
  const tele = planEsTele(hoy) || PLAN_VACACIONES.includes(hoy);
  const presupuesto = planMetaMin(hoy);
  const tareas = [];
  let usado = 0;
  // ⏪ Lo que quedó sin hacer el último día va primero: se acumula, no se pierde.
  const baseDe = (c) => c.startsWith("rep:apg:") ? "apg:" + c.split(":").slice(2, 4).join(":") : c.replace(/^rep:/, "").replace(/:\d+$/, "");
  const enArrastre = new Set(arrastre.map((t) => t.clave));
  const basesArrastre = new Set(arrastre.map((t) => baseDe(t.clave)));
  // 🏢 En la oficina, de lo que viene de ayer no pasan la calculadora (cambia cada día) ni más de un
  // vídeo: los vídeos que no se hacen vuelven solos otro día porque siguen pendientes.
  if (!finde && !tele) {
    let vids = 0;
    arrastre = arrastre.filter((t) => !/^calc:/.test(t.clave) && !(t.sub === "video" && vids++ >= 1));
  }
  arrastre.forEach((t) => { tareas.push(t); usado += t.min || 0; });
  // 🚫 Nada repetido el mismo día: de cada unidad, como mucho UNA cosa para leer o escuchar
  // (el tema, una clase o el repaso de uno de ellos). Lo demás de esa unidad espera a otro día.
  // Los tests y las preguntas de examen sí pueden ir el mismo día.
  const udLectura = (t) => (["tema", "clase", "repaso"].includes(t.sub) && t.asigId && t.unidadNum ? `${t.asigId}:${t.unidadNum}` : "");
  const udHoy = new Set(tareas.map(udLectura).filter(Boolean));
  const faltan = planDiasHasta(hoy, PLAN_EXAMEN);
  // 🏢 Días de oficina (ni finde, ni teletrabajo, ni vacaciones): poco tiempo, así que casi todo
  // son preguntas. Esmeralda (25-nov): «prefiero más porcentaje de preguntas que de repasos,
  // pero sin dejarlos, sobre todo los días que voy a trabajar».
  const oficina = !finde && !tele;
  // Parte del día para repasos: 20 % en oficina, 25 % (30 % en las 3 últimas semanas) el resto.
  const parteRepaso = oficina ? 0.2 : faltan <= 21 ? 0.3 : 0.25;

  // 🆕 Lo primero: lo nuevo de la unidad que se acaba de dar (clase, tema y test de la UD
  // más reciente). Una cosa por asignatura cada día va SIEMPRE, antes que repasos y preguntas.
  const hayInterfaces0 = planDiaDelAnio(hoy) % 3 === 0;
  const garantizadas = new Set();
  let videosTemaHoy = tareas.filter((t) => t.sub === "video").length; // los que vienen arrastrados ya cuentan
  PLAN_ASIGNATURAS.filter((a) => a !== PLAN_INTERFACES || hayInterfaces0).forEach((a) => {
    const cat = catalogos[a] || [];
    const sig = cat.find((i) => i.unidadNum === cat.unidadActual && i.carril !== "video" && i.sub !== "video" && !hechos.has(i.clave) && !enArrastre.has(i.clave) && !(udLectura(i) && udHoy.has(udLectura(i))));
    if (!sig) return;
    if (udLectura(sig)) udHoy.add(udLectura(sig));
    garantizadas.add(sig.clave);
    tareas.push({ clave: sig.clave, tipo: sig.tipo, sub: sig.sub, asig: sig.asig, asigId: sig.asigId, unidadNum: sig.unidadNum, unidadTexto: sig.unidadTexto, titulo: `🆕 UD${sig.unidadNum} · ${sig.titulo}`, min: sig.min, url: sig.url, externo: !!sig.externo });
    usado += sig.min;
    // Con el tema van sus vídeos, como tareas sueltas justo debajo.
    if (sig.sub === "tema") {
      cat.filter((v) => v.deTema && v.unidadNum === sig.unidadNum && !hechos.has(v.clave) && !enArrastre.has(v.clave)).slice(0, Math.max(0, PLAN_VIDEOS_TEMA_DIA - videosTemaHoy)).forEach((v) => {
        videosTemaHoy++;
        garantizadas.add(v.clave);
        tareas.push({ clave: v.clave, tipo: v.tipo, sub: v.sub, asig: v.asig, asigId: v.asigId, unidadNum: v.unidadNum, titulo: `🆕 ${v.titulo}`, min: v.min, sinDuracion: v.sinDuracion, url: v.url, externo: !!v.externo });
        usado += v.min;
      });
    }
  });

  // 🎯 Cálculo, recta final: el tema del día (ver PLAN_FOCO_CALCULO). Va antes que todo lo demás.
  {
    const foco = PLAN_FOCO_CALCULO[hoy];
    const cat1 = catalogos[1] || [];
    const idsUd = cat1.idsUd || [];
    const pon = (clave, sub, titulo, min, url, unidadNum) => {
      if (hechos.has(clave) || enArrastre.has(clave)) return;
      tareas.push({ clave, tipo: sub === "repaso" ? "repaso" : "test", sub, asig: "Cálculo", asigId: 1, unidadNum, titulo, min, url });
      usado += min;
    };
    const quizIds = (ids, tit, clave) => `quiz.html?asignatura=1&modo=ids&ids=${ids.join(",")}&titulo=${encodeURIComponent(tit)}&desde=plan&claveplan=${encodeURIComponent(clave)}`;
    if (foco && foco.ud) {
      const u = foco.ud;
      const tema = cat1.find((i) => i.sub === "tema" && i.unidadNum === u);
      udHoy.add(`1:${u}`);
      const cR = `foco:rep:1:UD${u}`;
      pon(cR, "repaso", `🎯 UD${u} de Cálculo · 🎧 Escucha la teoría (resumen, sin cuentas)${tema ? ": " + tema.temaTitulo : ""}`, 35,
        `tema.html?asignatura=1&tema=UD${u}&modo=repaso&desde=plan&claveplan=${encodeURIComponent(cR)}`, u);
      [["cuestionario", "📘", "Todas las preguntas de los tests de la universidad (no evaluables y actividades)"], ["oficial", "✅", "Todas las preguntas de los exámenes oficiales"]].forEach(([tipo, ico, txt]) => {
        const fila = idsUd.find((r) => r.ud === u && r.tipo === tipo);
        if (!fila || !fila.ids.length) return;
        const c = `foco:${tipo}:1:UD${u}`;
        const tit = `${ico} UD${u} de Cálculo · ${txt} (${fila.ids.length})`;
        pon(c, "test", `🎯 ${tit}`, Math.round(fila.ids.length * PLAN_MIN_PREGUNTA), quizIds(fila.ids, tit, c), u);
      });
    }
    if (foco && foco.clase) {
      const c = `clase:1:${foco.clase}`;
      pon(c, "repaso", `🎓 Clase ${foco.clase} del profe de Cálculo (la última): qué puede caer en el examen, propagación de errores y el trapecio`, 30,
        `clase.html?asignatura=1&clase=${foco.clase}&claveplan=${encodeURIComponent(c)}`, 6);
    }
    if (foco && foco.ids) {
      const c = `foco:ids:1:${hoy}`;
      const tit = `🧪 ${foco.ids.tit} (${foco.ids.ids.length})`;
      pon(c, "test", `🎯 ${tit}`, Math.round(foco.ids.ids.length * PLAN_MIN_PREGUNTA), quizIds(foco.ids.ids, tit, c), 6);
    }
    if (foco && foco.sims) foco.sims.forEach((id) => {
      const ex = (cat1.oficiales || []).find((e) => e.id === id);
      if (!ex) return;
      const c = `foco:sim:1:${id}`;
      pon(c, "simulacro", `🎯 Simulacro de Cálculo completo con reloj (60 min): ${ex.nombre}`, 60,
        `quiz.html?asignatura=1&modo=examen&examen_id=${id}&desde=plan&claveplan=${encodeURIComponent(c)}`);
    });
    if (foco && foco.fallos) {
      const c = `foco:fallos:1:${hoy}`;
      pon(c, "test", "🎯 Cálculo: repaso de TODOS tus fallos (lo último antes del examen)", 60,
        `quiz.html?asignatura=1&modo=fallos&desde=plan&claveplan=${encodeURIComponent(c)}`);
    }
  }

  // 🎯 Fundamentos, recta final: el tema del día (ver PLAN_FOCO_FFE).
  {
    const foco = PLAN_FOCO_FFE[hoy];
    const cat6 = catalogos[6] || [];
    const nombre6 = cat6[0]?.asig || "Fundamentos Físicos";
    const pon = (clave, sub, titulo, min, url, unidadNum) => {
      if (hechos.has(clave) || enArrastre.has(clave)) return;
      tareas.push({ clave, tipo: sub === "clase" ? "nuevo" : "test", sub, asig: nombre6, asigId: 6, unidadNum, titulo, min, url });
      usado += min;
    };
    if (foco && foco.clase) {
      const c = `clase:6:${foco.clase}`;
      pon(c, "clase", `🎓 Clase ${foco.clase} del profe de Fundamentos (la última): resumen de todo y lo que hay que llevar aprendido`, 40,
        `clase.html?asignatura=6&clase=${foco.clase}&claveplan=${encodeURIComponent(c)}`);
    }
    if (foco && foco.practica) {
      const c = `foco:prac:6:${foco.practica}`;
      pon(c, "test", `🎯 Lo de la clase ${foco.clase} en preguntas: los ejercicios que pueden caer (20 preguntas)`, 30,
        `quiz.html?asignatura=6&modo=examen&examen_id=${foco.practica}&desde=plan&claveplan=${encodeURIComponent(c)}`);
    }
    if (foco && foco.ud) {
      const u = foco.ud;
      udHoy.add(`6:${u}`);
      [["cuestionario", "📘", "Todas las preguntas de los tests de la universidad"], ["oficial", "✅", "Todas las preguntas de los exámenes oficiales"]].forEach(([tipo, ico, txt]) => {
        const fila = (cat6.idsUd || []).find((r) => r.ud === u && r.tipo === tipo);
        if (!fila || !fila.ids.length) return;
        const c = `foco:${tipo}:6:UD${u}`;
        const tit = `${ico} UD${u} de Fundamentos · ${txt} (${fila.ids.length})`;
        pon(c, "test", `🎯 ${tit}`, Math.round(fila.ids.length * PLAN_MIN_PREGUNTA),
          `quiz.html?asignatura=6&modo=ids&ids=${fila.ids.join(",")}&titulo=${encodeURIComponent(tit)}&desde=plan&claveplan=${encodeURIComponent(c)}`, u);
      });
    }
  }

  // 🎯 Interfaces: tests de la universidad y oficiales enteros (ver PLAN_FOCO_IU).
  if (PLAN_FOCO_IU[hoy]) {
    const f = PLAN_FOCO_IU[hoy];
    const cat = catalogos[PLAN_INTERFACES] || [];
    const nombre = cat[0]?.asig || "Interfaces";
    const pon = (c, tit, min, url, sub) => {
      if (hechos.has(c) || enArrastre.has(c)) return;
      tareas.push({ clave: c, tipo: "test", sub, asig: nombre, asigId: PLAN_INTERFACES, titulo: tit, min, url });
      usado += min;
    };
    // Clase 9 (4-dic): cómo es el examen y 30 preguntas del profe (examen 132, va en f.tests).
    if (f.clase) {
      const c = `clase:${PLAN_INTERFACES}:${f.clase}`;
      if (!hechos.has(c) && !enArrastre.has(c)) {
        tareas.push({ clave: c, tipo: "nuevo", sub: "clase", asig: nombre, asigId: PLAN_INTERFACES, titulo: `🎓 Clase ${f.clase} del profe de Interfaces (la última): cómo es el examen, qué entra y qué no`, min: 15,
          url: `clase.html?asignatura=${PLAN_INTERFACES}&clase=${f.clase}&claveplan=${encodeURIComponent(c)}` });
        usado += 15;
      }
    }
    f.tests.forEach((id) => {
      const ex = (cat.testsUni || []).find((e) => e.id === id);
      const c = `focoiu:tuni:${id}`;
      pon(c, `🎯 📘 Interfaces · Test de la universidad entero: ${ex ? ex.nombre : "test"}`, Math.max(10, Math.round((ex ? ex.n : 10) * 1.5)),
        `quiz.html?asignatura=${PLAN_INTERFACES}&modo=examen&examen_id=${id}&desde=plan&claveplan=${encodeURIComponent(c)}`, "test");
    });
    f.sims.forEach((id) => {
      const ex = (cat.oficiales || []).find((e) => e.id === id);
      const c = `focoiu:sim:${id}`;
      pon(c, `🎯 ✅ Interfaces · Examen oficial entero con reloj (60 min): ${ex ? ex.nombre : "examen oficial"}`, 60,
        `quiz.html?asignatura=${PLAN_INTERFACES}&modo=examen&examen_id=${id}&desde=plan&claveplan=${encodeURIComponent(c)}`, "simulacro");
    });
  }

  // 🔁 Segunda vuelta de los tests de la universidad (ver PLAN_SEGUNDA).
  if (PLAN_SEGUNDA[hoy]) {
    const uds = PLAN_SEGUNDA[hoy];
    [[1, "Cálculo"], [6, "Fundamentos"]].forEach(([a, nom]) => {
      const ids = ((catalogos[a] || {}).idsUd || []).filter((r) => r.tipo === "cuestionario" && uds.includes(r.ud)).flatMap((r) => r.ids);
      if (!ids.length) return;
      const c = `vuelta2:${a}:${uds.join("-")}`;
      if (hechos.has(c) || enArrastre.has(c)) return;
      const tit = `🔁 Segunda vuelta de ${nom}: todas las preguntas de los tests de la universidad de la UD${uds[0]} y la UD${uds[1]} (${ids.length})`;
      const min = Math.round(ids.length * PLAN_MIN_PREGUNTA);
      tareas.push({ clave: c, tipo: "test", sub: "test", asig: (catalogos[a] || [])[0]?.asig || nom, asigId: a, titulo: tit, min,
        url: `quiz.html?asignatura=${a}&modo=ids&ids=${ids.join(",")}&titulo=${encodeURIComponent(tit)}&desde=plan&claveplan=${encodeURIComponent(c)}` });
      usado += min;
    });
  }

  // 🎄 Semana de vacaciones: simulacros completos, tests de la universidad enteros y funciones del profe.
  const vac = PLAN_VAC[hoy];
  if (vac) {
    const nombreAs = (a) => (catalogos[a] || [])[0]?.asig || ({ 1: "Cálculo", 6: "Fundamentos Físicos", 24: "Interfaces" })[a];
    const ponV = (clave, a, titulo, min, url, sub = "test") => {
      if (hechos.has(clave) || enArrastre.has(clave)) return;
      tareas.push({ clave, tipo: "test", sub, asig: nombreAs(a), asigId: a, titulo, min, url });
      usado += min;
    };
    Object.entries(vac.sims).forEach(([a, lista]) => lista.forEach((id) => {
      const ex = ((catalogos[a] || {}).oficiales || []).find((e) => e.id === id);
      const c = `vac:sim:${a}:${id}`;
      ponV(c, +a, `🏁 Simulacro completo con reloj (60 min): ${ex ? ex.nombre : "examen oficial"}`, 60,
        `quiz.html?asignatura=${a}&modo=examen&examen_id=${id}&desde=plan&claveplan=${encodeURIComponent(c)}`, "simulacro");
    }));
    Object.entries(vac.tests).forEach(([a, lista]) => lista.forEach((id) => {
      const ex = ((catalogos[a] || {}).testsUni || []).find((e) => e.id === id);
      const n = ex ? ex.n : 10;
      const c = `vac:tuni:${a}:${id}`;
      ponV(c, +a, `📘 Test de la universidad entero: ${ex ? ex.nombre : "test no evaluable"}`, Math.max(10, Math.round(n * 1.5)),
        `quiz.html?asignatura=${a}&modo=examen&examen_id=${id}&desde=plan&claveplan=${encodeURIComponent(c)}`);
    }));
    vac.f12.forEach((n) => {
      const ids = [0, 1, 2, 3, 4, 5].map((k) => 2577 + 6 * (n - 1) + k).join(",");
      const c = `vac:f12:${n}`;
      ponV(c, 1, `🧮 Función ${n} de las 12 del profe: f(x) = ${PLAN_FX12[n - 1]} (6 preguntas seguidas, como en el examen)`, 15,
        `quiz.html?asignatura=1&modo=ids&ids=${ids}&titulo=${encodeURIComponent("🧮 Función " + n + " del profe: f(x) = " + PLAN_FX12[n - 1])}&desde=plan&claveplan=${encodeURIComponent(c)}`, "calc");
    });
    const F20v = (catalogos[1] || {}).f20 || [];
    vac.f20.forEach((num) => {
      const g = F20v.find((x) => x.num === num);
      if (!g) return;
      const c = `vac:f20:${num}`;
      ponV(c, 1, `🧮 Función ${num} de las 20 del foro del profe: f(x) = ${g.fx} (${g.ids.length} preguntas seguidas)`, 20,
        `quiz.html?asignatura=1&modo=ids&ids=${g.ids.join(",")}&titulo=${encodeURIComponent("🧮 Función " + num + " del foro: f(x) = " + g.fx)}&desde=plan&claveplan=${encodeURIComponent(c)}`, "calc");
    });
  }

  // ⏮ Lo nuevo que se quedó ATRÁS (clase, tema o test de una unidad anterior que nunca se hizo):
  // una cosa por asignatura cada día, Interfaces incluida, antes que los repasos. Antes se
  // perdían: la clase 3 y el test de la UD2 de Interfaces no habían salido nunca (27-nov).
  PLAN_ASIGNATURAS.forEach((a) => {
    const cat = catalogos[a] || [];
    const sig = cat.find((i) => i.unidadNum < cat.unidadActual && ["clase", "tema", "test"].includes(i.sub) && !hechos.has(i.clave) && !enArrastre.has(i.clave) && !garantizadas.has(i.clave) && !(udLectura(i) && udHoy.has(udLectura(i))));
    if (!sig) return;
    if (udLectura(sig)) udHoy.add(udLectura(sig));
    garantizadas.add(sig.clave);
    tareas.push({ clave: sig.clave, tipo: sig.tipo, sub: sig.sub, asig: sig.asig, asigId: sig.asigId, unidadNum: sig.unidadNum, unidadTexto: sig.unidadTexto, titulo: `⏮ Se quedó atrás · UD${sig.unidadNum} · ${sig.titulo}`, min: sig.min, url: sig.url, externo: !!sig.externo });
    usado += sig.min;
  });

  // 🔁 Repasos que tocan (el primero sin hacer de cada cosa), como mucho el 40 % del tiempo.
  // 🔁 Curva del olvido (1, 3, 7, 14 y 30 días; luego cada 21).
  //  - Temas: se repasan POR PARTES. Cada apartado cuenta desde el día en que se leyó;
  //    hoy sale solo la parte que toca (o la unidad entera si toca entera).
  //  - Clases: el repaso de la clase.
  //  - Tests de la UD: «✍️ Test de la UDn».
  // De cada cosa sale solo el repaso vencido más reciente; los viejos atrasados se saltan.
  const vencidoDe = (dia, hecho) => {
    const ks = planDiasRepaso(dia);
    const ultimo = Math.max(0, ...ks.filter(hecho));
    const venc = ks.filter((n) => n > ultimo && planSumarDiasActivos(dia, n) <= hoy);
    return venc.length ? venc[venc.length - 1] : 0;
  };
  const repasos = [];
  Object.values(catalogos).flat().filter((i) => i.repasable).forEach((i) => {
    const h = hechos.get(i.clave);
    // Si su repaso viene arrastrado de otro día, no se le pone otro encima.
    if (basesArrastre.has(i.sub === "tema" ? `apg:${i.asigId}:UD${i.unidadNum}` : i.clave)) return;
    if (i.sub === "tema" && (i.apartados || []).length) {
      const toca = [];
      i.apartados.forEach((a) => {
        const base = a.leido || h;
        if (!base) return;
        const dia = planFechaMadrid(new Date(base));
        const k = vencidoDe(dia, (n) => hechos.has(`rep:ap:${i.asigId}:UD${i.unidadNum}:${a.idx}:${n}`) || (!a.leido && hechos.has(`rep:${i.clave}:${n}`)));
        if (k) toca.push({ a, k, vence: planSumarDiasActivos(dia, k) });
      });
      if (!toca.length) return;
      // Como mucho unos 25 minutos de lectura al día por unidad; lo demás sigue pendiente para mañana.
      const hoyAps = [];
      let car = 0;
      for (const x of toca) {
        if (hoyAps.length && car + x.a.chars > 25 * 900) break;
        hoyAps.push(x); car += x.a.chars;
      }
      const entera = hoyAps.length === i.apartados.length;
      const nombres = hoyAps.map((x) => `«${x.a.titulo}»`);
      const parte = entera ? " (entera)" : `: ${nombres.slice(0, 3).join(", ")}${nombres.length > 3 ? ` y ${nombres.length - 3} apartado${nombres.length - 3 > 1 ? "s" : ""} más` : ""}`;
      const clave = `rep:apg:${i.asigId}:UD${i.unidadNum}:${hoy}`;
      repasos.push({
        vence: hoyAps.map((x) => x.vence).sort()[0],
        tarea: { clave, tipo: "repaso", sub: "repaso", asig: i.asig, asigId: i.asigId, unidadNum: i.unidadNum,
          titulo: `Repaso UD${i.unidadNum} ${i.temaTitulo}${parte}`,
          min: Math.max(5, Math.round(car / 900)),
          url: `tema.html?asignatura=${i.asigId}&tema=UD${i.unidadNum}&modo=repaso&aps=${hoyAps.map((x) => x.a.idx + ":" + x.k).join(",")}&desde=plan&claveplan=${encodeURIComponent(clave)}` },
      });
      return;
    }
    if (!h) return;
    const dia = planFechaMadrid(new Date(h));
    const k = vencidoDe(dia, (n) => hechos.has(`rep:${i.clave}:${n}`));
    if (!k) return;
    const esTest = i.sub === "test";
    const clave = `rep:${i.clave}:${k}`;
    repasos.push({
      vence: planSumarDiasActivos(dia, k),
      tarea: { clave, tipo: "repaso", sub: esTest ? "test" : "repaso", asig: i.asig, asigId: i.asigId, unidadNum: i.unidadNum,
        titulo: esTest ? `Test de la UD${i.unidadNum}` : `Repaso UD${i.unidadNum} · ${i.titulo.replace(/^Clase (\d+) del profe: /, "Clase $1: ")}`,
        min: esTest ? 12 : 20, url: planUrlRepaso(i.repasoUrl || i.url, clave) },
    });
  });
  repasos.sort((a, b) => a.vence.localeCompare(b.vence));
  // Si hay repasos atrasados (vencidos hace más de 2 días), se cuela algo más para ponerse al día,
  // sin pasarse: 30 min más un día normal, 60 min en teletrabajo y fin de semana.
  const atrasados = repasos.filter((r) => planDiasHasta(r.vence, hoy) > 2).reduce((m, r) => m + r.tarea.min, 0);
  const extraAtraso = oficina ? 0 : Math.min(atrasados, 30);
  // Los repasos no se repiten en días seguidos (25-nov: «se me hace muy repetitivo»): lo que ya
  // se repasó ayer de una unidad (tema o clase) espera a mañana.
  // Repasos de leer al día (27-nov, ella): 3 en la oficina y 5 el resto, hasta los exámenes.
  const minRep = oficina ? 3 : 5;
  let forzadoRep = false;
  let minRepaso = tareas.filter((t) => t.tipo === "repaso").reduce((m, t) => m + (t.min || 0), 0);
  // Los repasos que son TEST de la unidad son preguntas, no lectura: no gastan la parte de
  // repasos (hasta 3 al día). Así no se atrasan (el 27-nov había tests con 5 días de retraso).
  let nTestRep = 0;
  // Atascados (más de 4 días vencidos): entran aunque no quepan, 2 al día en oficina y 3 el resto.
  const maxForzados = oficina ? 2 : 3;
  let nForzados = 0;
  for (const r of repasos) {
    const ud = udLectura(r.tarea);
    if (r.tarea.sub === "test") {
      if (nTestRep >= 3) continue;
      nTestRep++;
      tareas.push(r.tarea);
      usado += r.tarea.min;
      continue;
    }
    if (ud && udHoy.has(ud)) continue;
    if (ud && r.tarea.sub === "repaso" && PLAN_AYER_REP.has(ud)) continue;
    // Como mucho su parte del día (contando solo el tiempo de repasos); al menos 1 (oficina) o 2.
    const nRep = tareas.filter((t) => t.tipo === "repaso" && t.sub === "repaso").length;
    if (minRepaso + r.tarea.min > presupuesto * parteRepaso + extraAtraso && nRep >= minRep) {
      // Que no se quede nada atascado: si un repaso lleva más de 4 días esperando, entra igual
      // (uno al día como mucho, el más antiguo, porque van ordenados por fecha).
      if (planDiasHasta(r.vence, hoy) > 4 && nForzados < maxForzados) { nForzados++; forzadoRep = true; }
      else continue;
    }
    minRepaso += r.tarea.min;
    tareas.push(r.tarea);
    usado += r.tarea.min;
    if (ud) udHoy.add(ud);
  }

  // 📝 Preguntas de examen (oficiales y tests de la universidad): todos los días, de cada asignatura.
  // Repetición espaciada por pregunta: primero las que tocan repasar, luego las nunca vistas.
  const hayInterfaces = planDiaDelAnio(hoy) % 3 === 0;
  const activas = PLAN_ASIGNATURAS.filter((a) => a !== PLAN_INTERFACES || hayInterfaces);
  PLAN_ASIGNATURAS.forEach((a) => {
    const nombreA = (catalogos[a] || [])[0]?.asig || "";
    if (!nombreA) return;
    // En los 10 últimos días, más preguntas de examen (2-dic: «hay que meter caña»).
    // Si hoy esa asignatura tiene su tema del día (🎯), ya hace todas sus preguntas: aquí solo 10 de repaso.
    const n = vac || (a === 1 && PLAN_FOCO_CALCULO[hoy]) || (a === 6 && PLAN_FOCO_FFE[hoy]) || (a === PLAN_INTERFACES && PLAN_FOCO_IU[hoy]) ? 10 : a === PLAN_INTERFACES ? (faltan <= 10 ? 20 : 12) : (faltan <= 10 ? 30 : 20);
    const clave = `exa:${a}:${hoy}`;
    tareas.push({
      clave, tipo: "test", sub: "examen", asig: nombreA, asigId: a,
      titulo: `${n} preguntas de examen de ${nombreA}: primero las que te tocan repasar, luego las que nunca has visto`,
      min: Math.round(n * PLAN_MIN_PREGUNTA),
      url: `quiz.html?asignatura=${a}&modo=pexamen&n=${n}&desde=plan&claveplan=${encodeURIComponent(clave)}`,
    });
    usado += Math.round(n * PLAN_MIN_PREGUNTA);
    // 🧪 2 cuestiones nuevas de los ejercicios de las actividades y de las copias con otros números.
    // Son preguntas FIJAS: si un día no se hacen, pasan al siguiente tal cual, y además salen 2 nuevas.
    const pa = (catalogos[a] || {}).preguntasActividad || [];
    const yaArrastradas = new Set(arrastre.filter((t) => /^act:/.test(t.clave)).flatMap((t) => t.ids || []));
    const libres = pa.filter((q) => !yaArrastradas.has(q.id));
    if (libres.length) {
      const desde = (planDiaDelAnio(hoy) * 2) % libres.length;
      const dos = [libres[desde], libres[(desde + 1) % libres.length]].filter((q, i, l) => l.findIndex((x) => x.id === q.id) === i);
      const claveA = `act:${a}:${hoy}`;
      const tit = `2 cuestiones de práctica (${dos[0].examen.replace(/^Práctica de (la )?/, "").replace(/ \(preguntas creadas, no oficiales\)/, "")})`;
      tareas.push({
        clave: claveA, tipo: "test", sub: "practica", asig: nombreA, asigId: a, ids: dos.map((q) => q.id),
        titulo: tit, min: 6,
        url: `quiz.html?asignatura=${a}&modo=ids&ids=${dos.map((q) => q.id).join(",")}&titulo=${encodeURIComponent("🧪 " + tit)}&desde=plan&claveplan=${encodeURIComponent(claveA)}`,
      });
      usado += 6;
    }
  });

  // 🎓 Tests de la universidad enteros: son los que mejor enseñan cómo pregunta el examen.
  // Solo de unidades ya dadas. Primero los que nunca se han hecho desde el plan (los más nuevos
  // antes), hasta 2 al día y de cualquier asignatura; cuando no quede ninguno nuevo, uno al día
  // rotando asignatura y test. Después cada test vuelve con la curva del olvido de sus preguntas.
  {
    const yaHecho = (a, ex) => [...hechos.keys()].some((k) => k.startsWith(`tuni:${a}:${ex.id}:`));
    const enArr = (a, ex) => arrastre.some((t) => t.clave.startsWith(`tuni:${a}:${ex.id}:`));
    const arrastrados = arrastre.filter((t) => /^tuni:/.test(t.clave)).length;
    const nuevos = [];
    const enFocoIU = Object.values(PLAN_FOCO_IU).flatMap((f) => f.tests);
    PLAN_ASIGNATURAS.forEach((a) => (((catalogos[a] || {}).testsUni) || []).forEach((ex) => {
      if (a === PLAN_INTERFACES && enFocoIU.includes(ex.id)) return; // ya van en su día (🎯)
      if (!yaHecho(a, ex) && !enArr(a, ex)) nuevos.push({ a, ex });
    }));
    nuevos.sort((x, y) => y.ex.id - x.ex.id);
    const elegidos = vac ? [] : nuevos.slice(0, Math.max(0, 2 - arrastrados));
    const conTests = activas.filter((a) => ((catalogos[a] || {}).testsUni || []).length);
    if (!vac && !nuevos.length && conTests.length && !arrastrados) {
      const a = conTests[planDiaDelAnio(hoy) % conTests.length];
      const lista = catalogos[a].testsUni;
      elegidos.push({ a, ex: lista[Math.floor(planDiaDelAnio(hoy) / conTests.length) % lista.length] });
    }
    elegidos.forEach(({ a, ex }) => {
      const clave = `tuni:${a}:${ex.id}:${hoy}`;
      tareas.push({ clave, tipo: "test", sub: "test", asig: catalogos[a][0]?.asig || "", asigId: a,
        titulo: `${nuevos.length ? "🆕 " : ""}Test de la universidad entero: ${ex.nombre}`, min: Math.max(8, Math.round(ex.n * 1.2)),
        url: `quiz.html?asignatura=${a}&modo=examen&examen_id=${ex.id}&desde=plan&claveplan=${encodeURIComponent(clave)}` });
      usado += Math.max(8, Math.round(ex.n * 1.2));
    });
  }

  // 🧮 Calculadora: 3 preguntas de Cálculo para resolver con la calculadora (con la guía impresa).
  {
    const ids = (catalogos[1] || {}).calcIds || [];
    // En la oficina no hay calculadora a mano: solo los demás días.
    if (!vac && !oficina && ids.length && !arrastre.some((t) => /^calc:/.test(t.clave))) {
      const desde = (planDiaDelAnio(hoy) * 3) % ids.length;
      const tres = [0, 1, 2].map((k) => ids[(desde + k) % ids.length]).filter((x, i, l) => l.indexOf(x) === i);
      const clave = `calc:${hoy}`;
      const tit = "Con la calculadora: 3 preguntas de Cálculo (usa la guía impresa)";
      tareas.push({ clave, tipo: "test", sub: "calc", asig: catalogos[1][0]?.asig || "Cálculo", asigId: 1, ids: tres, titulo: tit, min: 15,
        url: `quiz.html?asignatura=1&modo=ids&ids=${tres.join(",")}&titulo=${encodeURIComponent("🧮 " + tit)}&desde=plan&claveplan=${encodeURIComponent(clave)}` });
      usado += 15;
    }
  }

  // 🎓 Cálculo: lo que hizo el profe en cada clase, en preguntas tipo test (examen 102 y, para la
  // clase 6, examen 99). Sustituye a «Clase N del profe» y al ejercicio a mano del finde (16-nov).
  // Un bloque al día, en orden; solo se pasa al siguiente cuando se ha hecho el anterior.
  // Acabados todos, vuelven a empezar (uno al día, rotando).
  if (!arrastre.some((t) => /^cpreg:/.test(t.clave))) {
    const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k).join(",");
    const B = PLAN_CLASES_PREG.map((b) => ({ ...b, ids: rango(b.desde, b.hasta), n: b.hasta - b.desde + 1 }));
    let n = B.findIndex((b, i) => !hechos.has(`cpreg:${i + 1}`)) + 1;
    let clave = `cpreg:${n}`;
    if (!n) { n = (planDiaDelAnio(hoy) % B.length) + 1; clave = `cpreg:${n}:${hoy}`; }
    const b = B[n - 1];
    const tit = `Clase ${b.clase} del profe, en preguntas: ${b.tema} (${b.n} preguntas seguidas)`;
    tareas.push({ clave, tipo: "test", sub: "practica", asig: "Cálculo", asigId: 1, ids: b.ids.split(",").map(Number),
      titulo: `🎓 ${tit}`, min: Math.max(10, Math.round(b.n * 2)),
      url: `quiz.html?asignatura=1&modo=ids&ids=${b.ids}&titulo=${encodeURIComponent("🎓 " + tit)}&desde=plan&claveplan=${encodeURIComponent(clave)}` });
    usado += Math.max(10, Math.round(b.n * 2));
  }
  // 📈 Fines de semana: una función del test «estudio completo de una función» (examen 91), 5 preguntas como en el examen.
  if (finde && !arrastre.some((t) => /^estf:/.test(t.clave))) {
    const f = PLAN_ESTUDIO_FUNCION[planDiaDelAnio(hoy) % PLAN_ESTUDIO_FUNCION.length];
    const clave = `estf:${hoy}`;
    tareas.push({ clave, tipo: "test", sub: "calc", asig: "Cálculo", asigId: 1,
      titulo: `Una función con 5 preguntas, como en el examen: ${f.fx}`,
      min: 20,
      url: `quiz.html?asignatura=1&modo=ids&ids=${f.ids}&titulo=${encodeURIComponent("📈 Estudio de " + f.fx)}&desde=plan&claveplan=${encodeURIComponent(clave)}` });
    usado += 20;
  }
  // 🧮 Las 12 funciones del profe (examen 100): una función al día, sus 6 preguntas seguidas
  // (dominio, par/impar, cortes, asíntotas, máximos y mínimos, recorrido). Van en orden y solo
  // se pasa a la siguiente cuando se ha hecho la anterior; acabadas las 12, vuelven a empezar.
  // 🧮 Las 20 funciones del foro (17-nov): en cuanto se acaban las 12, una al día, 7 preguntas seguidas
  // (dominio, cortes, asíntotas, crecimiento, máximos y mínimos, recorrido y primitiva). El profe dice
  // que es «lo que más o menos se pide en el examen». Ocupa el mismo hueco que las 12: no suma tiempo.
  const F20 = (catalogos[1] || {}).f20 || [];
  const doceHechas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].every((i) => hechos.has(`f12:${i}`));
  const f20Pend = F20.find((g) => !hechos.has(`f20:${g.num}`));
  if (vac) {
    // En vacaciones las funciones van en el bloque 🎄.
  } else if (doceHechas && f20Pend && !arrastre.some((t) => /^f(12|20):/.test(t.clave))) {
    const clave = `f20:${f20Pend.num}`;
    tareas.push({ clave, tipo: "test", sub: "calc", asig: "Cálculo", asigId: 1, unidadNum: 1,
      titulo: `Función ${f20Pend.num} de las 20 del foro del profe: f(x) = ${f20Pend.fx} (${f20Pend.ids.length} preguntas seguidas, como en el examen)`,
      min: 20,
      url: `quiz.html?asignatura=1&modo=ids&ids=${f20Pend.ids.join(",")}&titulo=${encodeURIComponent("🧮 Función " + f20Pend.num + " del foro: f(x) = " + f20Pend.fx)}&desde=plan&claveplan=${encodeURIComponent(clave)}` });
    usado += 20;
  } else if (!arrastre.some((t) => /^f(12|20):/.test(t.clave))) {
    const FX12 = ["x³/(x² − 4)", "(x² − 1)/(x² + 2x)", "√(x² − 4)/x", "(x² + 1)/(x² − 1)", "(x³ − 4x)/(x² − 4)", "x/√(x² − 9)",
      "ln((x + 1)/(x − 1))", "ln(x²/(x² − 4))", "e^(1/x)", "e^(−1/x²)", "e^(1/x)/x", "x·e^(1/x)"];
    let n = FX12.findIndex((f, i) => !hechos.has(`f12:${i + 1}`)) + 1;
    let clave = `f12:${n}`;
    if (!n) { n = (planDiaDelAnio(hoy) % 12) + 1; clave = `f12:${n}:${hoy}`; }
    const ids = [0, 1, 2, 3, 4, 5].map((k) => 2577 + 6 * (n - 1) + k).join(",");
    tareas.push({ clave, tipo: "test", sub: "calc", asig: "Cálculo", asigId: 1, unidadNum: 1,
      titulo: `Función ${n} de las 12 del profe: f(x) = ${FX12[n - 1]} (6 preguntas seguidas, como en el examen)`,
      min: 15,
      url: `quiz.html?asignatura=1&modo=ids&ids=${ids}&titulo=${encodeURIComponent("🧮 Función " + n + " del profe: f(x) = " + FX12[n - 1])}&desde=plan&claveplan=${encodeURIComponent(clave)}` });
    usado += 15;
  }
  // 🏁 Simulacro de examen oficial completo: los sábados; en las 3 últimas semanas, todos los días.
  // Los días de oficina no hay simulacro (no cabe en 3 horas).
  if (!oficina && faltan >= 0 && (planDiaSemana(hoy) === 6 || faltan <= 21)) {
    const asigSim = activas[(planDiaDelAnio(hoy) + 1) % activas.length];
    const ofis = (catalogos[asigSim] || {}).oficiales || [];
    const nombreSim = (catalogos[asigSim] || [])[0]?.asig || "";
    if (!vac && ofis.length && nombreSim && !(asigSim === 1 && (PLAN_FOCO_CALCULO[hoy] || {}).sims) && !(asigSim === PLAN_INTERFACES && PLAN_FOCO_IU[hoy])) {
      // Los exámenes del curso pasado (código 25…) cuentan doble: son más difíciles y traen ya 5
      // preguntas de cada unidad (también de la UD5). Lo vio Esmeralda el 19-nov.
      const pool = ofis.flatMap((e) => (/\b25\d{5}\b/.test(e.nombre || "") ? [e, e] : [e]));
      const ex = pool[Math.floor(planDiaDelAnio(hoy) / 7) % pool.length];
      const clave = `sim:${asigSim}:${hoy}`;
      tareas.push({
        clave, tipo: "test", sub: "simulacro", asig: nombreSim, asigId: asigSim,
        titulo: `Simulacro: ${ex.nombre}, solo con las unidades ya dadas`, min: PLAN_MIN.simulacro,
        url: `quiz.html?asignatura=${asigSim}&modo=examen&examen_id=${ex.id}&dadas=1&desde=plan&claveplan=${encodeURIComponent(clave)}`,
      });
      usado += PLAN_MIN.simulacro;
    }
  }

  // 🎬 Vídeos de ejercicios: unos pocos cada día (como mucho PLAN_VIDEOS_MAX y
  // PLAN_VIDEOS_MIN minutos), solo de unidades ya empezadas (tema o test hechos),
  // en orden y repartidos entre asignaturas.
  const unidadAbierta = (i) => hechos.has(`tema:${i.asigId}:UD${i.unidadNum}`) || hechos.has(`test:${i.asigId}:UD${i.unidadNum}`);
  const colasVideo = activas.map((a) => (catalogos[a] || []).filter((i) => i.carril === "video" && !hechos.has(i.clave) && unidadAbierta(i)));
  const topeVideo = oficina ? 10 : finde ? PLAN_VIDEOS_MIN.finde : PLAN_VIDEOS_MIN.semana;
  const maxVideo = oficina ? 1 : PLAN_VIDEOS_MAX;
  const tareasVideo = []; // se apartan ahora (reservan tiempo) y se ponen al final de la lista
  let minVideo = 0, nVideo = 0, sigueVideo = true, rondaVideo = 0;
  while (sigueVideo && nVideo < maxVideo) {
    sigueVideo = false;
    for (const cola of colasVideo) {
      const v = cola[0];
      // En la primera ronda cada asignatura con vídeos pendientes tiene SIEMPRE uno,
      // aunque otra (Cálculo) ya haya llenado los minutos: así no se queda ninguna
      // esperando a que se acaben los de otra (lo pidió Esmeralda el 18-nov).
      if (!v || nVideo >= maxVideo || (rondaVideo > 0 && minVideo + v.min > topeVideo)) continue;
      cola.shift();
      tareasVideo.push({ clave: v.clave, tipo: v.tipo, sub: v.sub, asig: v.asig, asigId: v.asigId, unidadNum: v.unidadNum, titulo: v.titulo, min: v.min, sinDuracion: v.sinDuracion, url: v.url, externo: !!v.externo });
      minVideo += v.min; nVideo++; usado += v.min; sigueVideo = true;
    }
    rondaVideo++;
  }

  // 📖✍️ Lo nuevo, mezclando asignaturas (Interfaces solo 1 de cada 3 días).
  // Lo de la unidad que se está dando ahora en clase va intercalado con lo atrasado,
  // para no quedarse atrás con lo nuevo mientras se recupera lo anterior.
  const intercalar = (lista, actual) => {
    const nuevo = lista.filter((i) => i.unidadNum === actual);
    const atras = lista.filter((i) => i.unidadNum !== actual);
    const res = [];
    while (nuevo.length || atras.length) {
      if (nuevo.length) res.push(nuevo.shift());
      if (atras.length) res.push(atras.shift());
    }
    return res;
  };
  const colas = activas.map((a) => ({
    id: a,
    pend: intercalar((catalogos[a] || []).filter((i) => !hechos.has(i.clave) && !garantizadas.has(i.clave) && !enArrastre.has(i.clave) && i.carril !== "video"), (catalogos[a] || {}).unidadActual),
    tope: a === PLAN_INTERFACES ? 60 : Infinity,
    gastado: 0,
  }));
  let avanzo = true;
  while (usado < presupuesto && avanzo) {
    avanzo = false;
    for (const c of colas) {
      if (usado >= presupuesto) break;
      // Lo que choca con algo de la misma unidad que ya sale hoy, se aparta para otro día.
      while (c.pend.length && udLectura(c.pend[0]) && udHoy.has(udLectura(c.pend[0]))) c.pend.shift();
      // Vídeos y lecturas del tema: como mucho PLAN_VIDEOS_TEMA_DIA al día; los demás esperan.
      while (c.pend.length && c.pend[0].sub === "video" && videosTemaHoy >= PLAN_VIDEOS_TEMA_DIA) c.pend.shift();
      const sig = c.pend[0];
      if (!sig || c.gastado + sig.min > c.tope) continue;
      c.pend.shift();
      if (udLectura(sig)) udHoy.add(udLectura(sig));
      tareas.push({ clave: sig.clave, tipo: sig.tipo, sub: sig.sub, asig: sig.asig, asigId: sig.asigId, unidadNum: sig.unidadNum, unidadTexto: sig.unidadTexto, titulo: sig.titulo, min: sig.min, sinDuracion: sig.sinDuracion, url: sig.url, externo: !!sig.externo });
      usado += sig.min; c.gastado += sig.min; avanzo = true;
      if (sig.sub === "video") videosTemaHoy++;
    }
  }
  const vistas = new Set();
  // 🆕 (5-dic, Esmeralda: «el examen es el 13, no me sirve que hasta el 11 no entren»): cada día, en las 3
  // asignaturas, un bloque con TODAS las preguntas de exámenes y tests de la universidad que nunca le han salido.
  // Se quitan las de los exámenes que ya van enteros hoy en otro bloque. Va justo después de sus «preguntas de examen».
  const exHoy = new Set(tareas.map((t) => (/examen_id=(\d+)/.exec(t.url || "") || [])[1]).filter(Boolean).map(Number));
  PLAN_ASIGNATURAS.forEach((a) => {
    const nombreA = (catalogos[a] || [])[0]?.asig || "";
    const ids = ((catalogos[a] || {}).nunca || []).filter((q) => !exHoy.has(q.examen_id)).map((q) => q.id).slice(0, 40);
    const clave = `nunca:${a}:${hoy}`;
    if (!nombreA || !ids.length || hechos.has(clave)) return;
    const min = Math.round(ids.length * PLAN_MIN_PREGUNTA);
    const t = { clave, tipo: "test", sub: "examen", asig: nombreA, asigId: a, ids,
      titulo: `🆕 ${ids.length} pregunta${ids.length === 1 ? "" : "s"} de examen o test de la universidad de ${nombreA} que nunca te ha${ids.length === 1 ? "" : "n"} salido`,
      min, url: `quiz.html?asignatura=${a}&modo=ids&ids=${ids.join(",")}&titulo=${encodeURIComponent("🆕 Nunca te han salido")}&desde=plan&claveplan=${encodeURIComponent(clave)}` };
    const pos = tareas.findIndex((x) => x.clave === `exa:${a}:${hoy}`);
    if (pos >= 0) tareas.splice(pos + 1, 0, t); else tareas.push(t);
    usado += min;
  });
  return tareas.concat(tareasVideo).filter((t) => planAsigPermitida(t, hoy) && !vistas.has(t.clave) && vistas.add(t.clave));
}


// ------------------------------------------------------------
// «Pregúntame»: contesta con lo que hay en la web, sin salir de la página.
// Entiende preguntas escritas y tiene botones con las más normales.
// ------------------------------------------------------------
function planResponder(texto, ctx) {
  const q = (texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const { tareas, hechos, fechas } = ctx;
  const pend = tareas.filter((t) => !hechos.has(t.clave));
  const hechas = tareas.filter((t) => hechos.has(t.clave));
  const min = (l) => l.reduce((s, t) => s + t.min, 0);
  const lista = (l) => l.map((t) => "- " + t.titulo + " (" + t.min + " min)").join("\n");
  const tiene = (...p) => p.some((x) => q.includes(x));

  // Por asignatura
  const asigs = [
    ["calculo", "Cálculo"],
    ["fundamentos", "Fundamentos"],
    ["fisica", "Fundamentos"],
    ["ffe", "Fundamentos"],
    ["interfaces", "Interfaces"],
  ];
  const pedida = asigs.find(([k]) => q.includes(k));
  if (pedida) {
    const n = pedida[1];
    const suyas = tareas.filter((t) => t.asig === n);
    if (!suyas.length) return "Hoy no toca " + n + ". Lo verás otro día.";
    const sp = suyas.filter((t) => !hechos.has(t.clave));
    if (!sp.length) return "De " + n + " ya lo tienes todo hecho hoy. Bien.";
    return "De " + n + " te queda esto hoy:\n" + lista(sp);
  }

  if (tiene("no entra", "quita", "sobra") || (tiene("entra") && tiene("no"))) {
    const n = (ctx.avisos || []).filter((a) => a.tipo === "no_entra");
    if (!n.length) return "De momento ningún profe ha dicho en clase que algo no entre. En cuanto lo diga, te lo marco aquí.";
    return "Esto dijeron los profes que NO entra:\n" + n.map((a) => "- " + a.texto).join("\n");
  }
  if (tiene("entra en el examen", "que entra", "mas cae", "cae mas", "importante")) {
    const n = (ctx.avisos || []).filter((a) => a.tipo === "entra");
    if (!n.length) return "Todavía no tengo avisos del profe sobre lo que entra.";
    return "Esto dijeron los profes que SÍ entra:\n" + n.map((a) => "- " + a.texto).join("\n");
  }
  if (tiene("entrega", "entregable", "plazo", "fecha limite")) {
    if (!fechas.length) return "No tienes ninguna entrega apuntada ahora mismo.";
    return (
      "Lo que tienes por entregar:\n" +
      fechas
        .map((f) => {
          const d = Math.ceil((new Date(f.fecha) - new Date()) / 86400000);
          return "- " + f.titulo + " — " + (d <= 0 ? "¡es hoy!" : "quedan " + d + " día" + (d === 1 ? "" : "s"));
        })
        .join("\n")
    );
  }
  if (tiene("repaso", "repasar")) {
    const r = pend.filter((t) => t.tipo === "repaso");
    if (!r.length) return "Hoy no te toca ningún repaso. Los repasos salen a los 1, 3, 7, 14 y 30 días de acabar algo, y luego cada 3 semanas hasta el examen.";
    return "Hoy te toca repasar esto:\n" + lista(r);
  }
  if (tiene("test", "pregunta")) {
    const r = pend.filter((t) => t.tipo === "test");
    if (!r.length) return "Hoy no te queda ningún test.";
    return "Test que te quedan hoy:\n" + lista(r);
  }
  if (tiene("video", "profe", "clase")) {
    const r = pend.filter((t) => /^(🎬|Clase)/.test(t.titulo));
    if (!r.length) return "Hoy no te queda ningún vídeo ni clase del profe.";
    return "Vídeos y clases del profe que te quedan hoy:\n" + lista(r);
  }
  if (tiene("cuanto", "cuantas", "minuto", "hora", "tiempo", "falta")) {
    if (!pend.length) return "Nada. Hoy ya está hecho.";
    return (
      "Te quedan " + pend.length + " tarea" + (pend.length === 1 ? "" : "s") +
      ", unos " + min(pend) + " minutos. Ya llevas hechos " + min(hechas) + " minutos."
    );
  }
  if (tiene("hecho", "llevo", "he hecho", "completad")) {
    if (!hechas.length) return "Hoy todavía no has marcado nada como hecho.";
    return "Hoy llevas hechas " + hechas.length + " de " + tareas.length + " tareas:\n" + lista(hechas);
  }
  if (tiene("primero", "empiezo", "empezar", "ahora")) {
    if (!pend.length) return "Nada. Hoy ya está hecho. Si quieres seguir, pulsa «Rehacer lo que falta de hoy».";
    return "Empieza por esto:\n- " + pend[0].titulo + " (" + pend[0].min + " min)";
  }

  // Por defecto: qué toca hoy
  if (!tareas.length) return "Hoy no hay tareas preparadas. Pulsa «Rehacer lo que falta de hoy».";
  if (!pend.length) return "Hoy ya está todo hecho. Has hecho " + tareas.length + " tareas y " + min(tareas) + " minutos.";
  return (
    "Hoy toca esto, unos " + min(pend) + " minutos:\n" + lista(pend) +
    "\n\nEmpieza por la primera: " + pend[0].titulo + "."
  );
}

// Cada tipo se reconoce por su emoji, no por el color.
const PLAN_GRUPOS = [
  ["video", "🎬", "vídeo", "vídeos"],
  ["clase", "🎓", "clase", "clases"],
  ["tema", "📖", "tema", "temas"],
  ["test", "✍️", "test", "test"],
  ["repaso", "🔁", "repaso", "repasos"],
  ["cae", "🎯", "lo que más cae", "lo que más cae"],
  ["examen", "📝", "preguntas de examen", "preguntas de examen"],
  ["practica", "🧪", "práctica", "prácticas"],
  ["calc", "🧮", "calculadora", "calculadora"],
  ["mano", "✏️", "ejercicio a mano", "ejercicios a mano"],
  ["simulacro", "🏁", "simulacro", "simulacros"],
  ["trabajo", "💼", "trabajo", "trabajos"],
];
const planGrupo = (sub) => PLAN_GRUPOS.find((g) => g[0] === sub) || ["otros", "📌", "tarea", "tareas"];

// Etiqueta: cuántas veces ha caído esa unidad en exámenes oficiales y test.
function planEtiquetaExamen(t, pesoMap) {
  if (!pesoMap || !t.unidadTexto) return "";
  const veces = pesoMap.get(t.asigId + "|" + t.unidadTexto) || 0;
  if (!veces) return `<div class="pl-marca pl-marca-nada">⚪ No ha caído en los exámenes que tienes cargados, pero está en el temario</div>`;
  if (veces >= 15) return `<div class="pl-marca pl-marca-mucho">🎯 Cae mucho · ${veces} preguntas en exámenes</div>`;
  return `<div class="pl-marca">📌 ${veces} pregunta${veces === 1 ? "" : "s"} en exámenes</div>`;
}

// Lo que dijeron los profes en clase sobre lo que entra y lo que no.
function planCajaProfe(tareas, avisos) {
  if (!avisos || !avisos.length) return "";
  const unidadesHoy = new Set(tareas.filter((t) => t.unidadNum).map((t) => t.asigId + "|" + t.unidadNum));
  const suyos = avisos.filter((a) => unidadesHoy.has(a.asignatura_id + "|" + a.unidad_num));
  if (!suyos.length) return "";
  const orden = { no_entra: 0, entra: 1, ojo: 2 };
  suyos.sort((a, b) => orden[a.tipo] - orden[b.tipo]);
  const ico = { no_entra: "⛔", entra: "🎯", ojo: "⚠️" };
  const cab = { no_entra: "No entra", entra: "Entra", ojo: "Ojo" };
  return `<details class="pl-profe" open>
    <summary><b>🎓 Lo que dijo el profe</b> · ${suyos.length} <button type="button" class="btn btn-secundario pl-profe-oir" style="margin-left:10px;padding:2px 10px;font-size:0.85rem">🔊 Escuchar</button></summary>
    <div class="pl-profe-texto parrafo-leible">
    ${suyos.map((a) => `<div class="pl-av"><span class="pl-av-t pl-av-${a.tipo}">${ico[a.tipo]} ${cab[a.tipo]}</span> ${planEsc(a.texto)}<span class="pl-mini"> · ${planEsc(a.fuente || "")}</span></div>`).join("")}
    </div>
  </details>`;
}

const PLAN_CHIPS = [
  ["¿Qué toca hoy?", "que toca hoy"],
  ["¿Cuánto me queda?", "cuanto me queda"],
  ["¿Qué repaso hoy?", "repaso"],
  ["¿Qué entrego pronto?", "entrega"],
  ["¿Por dónde empiezo?", "primero"],
];

/** 4500 s -> «1 h 15 min». */
function planTiempoTxt(seg) {
  const m = Math.floor((seg || 0) / 60);
  const h = Math.floor(m / 60);
  return h ? `${h} h ${m % 60} min` : `${m} min`;
}

(async function iniciar() {
  const sesion = await exigirSesion();
  if (!sesion) return;
  const usuario = await obtenerOCrearUsuario(sesion);
  if (!usuario) return;
  pintarNavbar("plan.html", usuario, null);
  const cont = document.getElementById("plan-cont");
  if ((usuario.email || sesion.user?.email) !== PLAN_EMAIL) {
    cont.innerHTML = `<div class="vacio"><div class="icono">🔒</div>Esta página es personal.</div>`;
    return;
  }
  const hoy = planFechaMadrid();

  // Al volver de una tarea que se abrió fuera (vídeo de YouTube), se suma el tiempo que
  // estuviste fuera, como mucho lo que dura esa tarea.
  async function sumarTiempoExterno() {
    let o = null;
    try { o = JSON.parse(localStorage.getItem("plan_externo") || "null"); localStorage.removeItem("plan_externo"); } catch (e) { o = null; }
    if (!o || !o.desde) return false;
    const seg = Math.min((Date.now() - o.desde) / 1000, o.max || 0);
    if (seg < 30) return false;
    cronoSumar(seg);
    await cronoEnviar();
    return true;
  }
  await sumarTiempoExterno();
  await cronoEnviar();
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "visible" && (await sumarTiempoExterno())) cargar(false);
  });

  async function cargar(regenerar) {
    const [{ data: hh }, { data: dia }] = await Promise.all([
      todosLosHechos("clave, hecho_en"),
      sb.from("plan_dia").select("fecha, tareas").order("fecha", { ascending: false }).limit(30),
    ]);
    // Recursos que ya se ven dentro (PDF en imágenes o página incrustada): también en los planes ya guardados.
    const { data: dentro } = await sb.from("recursos").select("id").or("paginas.not.is.null,embed_url.not.is.null");
    PLAN_RECURSOS_DENTRO = new Set((dentro || []).map((x) => x.id));
    // Planes guardados antes del 29-oct: sus vídeos de YouTube también se abren dentro de la web.
    (dia || []).forEach((d) => (d.tareas || []).forEach((t) => {
      const m = /^video:(\d+)$/.exec(t.clave || "");
      if (m && (planEsYoutube(t.url) || PLAN_RECURSOS_DENTRO.has(+m[1]))) { t.url = `video.html?id=${m[1]}&claveplan=${encodeURIComponent(t.clave)}`; t.externo = false; }
    }));
    const { data: pausas } = await sb.from("plan_pausa").select("desde, hasta, motivo");
    PLAN_PAUSAS = pausas || [];
    const hechos = new Map((hh || []).map((x) => [x.clave, x.hecho_en]));
    const [{ data: avisos }, { data: pesos }] = await Promise.all([
      sb.from("avisos_profe").select("asignatura_id, unidad_num, tipo, texto, fuente").in("asignatura_id", PLAN_ASIGNATURAS),
      sb.from("v_peso_unidad").select("asignatura_id, unidad, veces").in("asignatura_id", PLAN_ASIGNATURAS),
    ]);
    const pesoMap = new Map((pesos || []).map((x) => [x.asignatura_id + "|" + x.unidad, x.veces]));
    let delHoy = (dia || []).find((d) => d.fecha === hoy);
    // ⏸ Día en pausa: solo se ven los trabajos apuntados. No se genera nada nuevo; lo que
    // tocaba hoy (si ya estaba generado) se queda guardado y pasa al primer día sin pausa.
    const pausa = planEnPausa(hoy);
    if (pausa) {
      pintar((delHoy?.tareas || []).filter((t) => t.sub === "trabajo"), hechos, dia || [], null, avisos || [], pesoMap, pausa);
      return;
    }
    if ((!delHoy || regenerar) && !(await planCodigoAlDia(cont))) return;
    if (!delHoy || regenerar) {
      const catalogos = {};
      await Promise.all(PLAN_ASIGNATURAS.map(async (a) => (catalogos[a] = await planCatalogo(a))));
      // Lo de hoy que ya está hecho se conserva; se vuelve a generar solo lo pendiente.
      const previas = regenerar && delHoy ? delHoy.tareas.filter((t) => hechos.has(t.clave)) : [];
      const hechosSinHoy = new Map([...hechos].filter(([k]) => !previas.some((p) => p.clave === k)));
      // Lo que quedó sin hacer el último día con plan se suma a hoy (menos las preguntas de examen
      // del día, el simulacro y «lo que más cae», que ya vuelven solas con su propio repaso).
      // (Se salta los días en que solo se apuntaron trabajos durante una pausa.)
      const anterior = (dia || []).find((d) => d.fecha < hoy && d.tareas.some((t) => t.sub !== "trabajo"));
      const arrastre = anterior
        ? anterior.tareas.filter((t) => !hechos.has(t.clave) && !/^(exa|sim|cae|trab|func):/.test(t.clave) && !/^(rep:)?clase:1:/.test(t.clave)).filter((t) => planAsigPermitida(t, hoy)).map((t) => ({ ...t, arrastrada: true }))
        : [];
      PLAN_AYER_REP = new Set((anterior?.tareas || []).filter((t) => t.tipo === "repaso" && t.sub === "repaso" && t.asigId && t.unidadNum).map((t) => `${t.asigId}:${t.unidadNum}`));
      const nuevas = planGenerar(hoy, catalogos, hechosSinHoy, arrastre).filter((t) => !previas.some((p) => p.clave === t.clave));
      const tareas = [...previas, ...nuevas];
      await sb.from("plan_dia").upsert({ fecha: hoy, tareas }, { onConflict: "auth_user_id,fecha" });
      delHoy = { fecha: hoy, tareas };
      (dia || []).splice(0, 0);
    }
    pintar(delHoy.tareas, hechos, dia || [], null, avisos || [], pesoMap);
  }

  async function marcar(clave, hecha) {
    if (hecha) await sb.from("plan_hecho").upsert({ clave }, { onConflict: "auth_user_id,clave" });
    else await sb.from("plan_hecho").delete().eq("clave", clave);
    cargar(false);
  }

  async function pintar(tareas, hechos, dias, filtro, avisos, pesoMap, pausa = null) {
    const hechas = tareas.filter((t) => hechos.has(t.clave));
    const minTot = tareas.reduce((s, t) => s + t.min, 0);
    const minHechos = hechas.reduce((s, t) => s + t.min, 0);
    const pct = tareas.length ? Math.round((hechas.length / tareas.length) * 100) : 0;
    const quedan = tareas.length - hechas.length;
    const { data: tiempos } = await sb.from("plan_tiempo").select("fecha, segundos").order("fecha", { ascending: false }).limit(15);
    const tiempoDe = new Map((tiempos || []).map((x) => [x.fecha, x.segundos]));
    const segHoy = (tiempoDe.get(hoy) || 0) + cronoPendiente();
    const metaMin = planMetaMin(hoy);
    const pctTiempo = Math.min(100, Math.round((segHoy / 60 / metaMin) * 100));
    const faltaSeg = Math.max(0, metaMin * 60 - segHoy);
    const { data: fechas } = await sb.from("plan_fechas").select("titulo, fecha, asignatura_id, nota, listo").eq("hecho", false).gte("fecha", new Date().toISOString()).order("fecha").limit(8);
    const cuenta = (tipo) => tareas.filter((t) => t.tipo === tipo).length;
    const histo = dias.filter((d) => d.fecha < hoy).slice(0, 6).map((d) => {
      const h = d.tareas.filter((t) => hechos.has(t.clave)).length;
      const s = tiempoDe.get(d.fecha);
      const meta = planMetaMin(d.fecha) * 60;
      const extra = s && s > meta + 59 ? ` (+${planTiempoTxt(s - meta)})` : "";
      if (planEnPausa(d.fecha)) {
        const tr = d.tareas.filter((t) => t.sub === "trabajo" || hechos.has(t.clave));
        return `<div class="pl-fecha">${planEsc(d.fecha)} · ⏸ pausa por trabajos${tr.length ? ` · ${tr.length} hecho${tr.length === 1 ? "" : "s"}` : ""}${s ? ` · ⏱ ${planTiempoTxt(s)}` : ""}</div>`;
      }
      return `<div class="pl-fecha">${planEsc(d.fecha)} · ${h} de ${d.tareas.length} hechas${s ? ` · ⏱ ${planTiempoTxt(s)}${extra}` : ""}</div>`;
    }).join("");
    const pendientes = tareas.filter((t) => !hechos.has(t.clave));
    const ctx = { tareas, hechos, fechas: fechas || [], avisos: avisos || [] };
    const visibles = filtro ? tareas.filter((t) => t.sub === filtro) : tareas;

    const contadores = PLAN_GRUPOS.map(([k, ico, uno, varios]) => {
      const todas = tareas.filter((t) => t.sub === k);
      if (!todas.length) return "";
      const quedan = todas.filter((t) => !hechos.has(t.clave)).length;
      return `<button class="pl-cont ${quedan ? "" : "listo"} ${filtro === k ? "activo" : ""}" data-grupo="${k}">
        <span class="pl-ico">${ico}</span>
        <span class="pl-num">${quedan ? quedan : "✓"}</span>
        <span>${quedan === 1 ? uno : varios}</span></button>`;
    }).join("");

    cont.innerHTML = `
      <div class="pl-contadores">${contadores}</div>

      ${pausa ? (() => {
        const fTxt = (f) => new Date(f + "T12:00:00Z").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
        const vuelta = planSiguienteActivo(planSumarDias(pausa.hasta, 1));
        if (/^vacaciones/i.test(pausa.motivo || "")) return `<div class="pl-aviso" style="text-align:center;font-size:1.05rem"><b>🎄 ¡Vacaciones! Plan en pausa hasta el ${planEsc(fTxt(pausa.hasta))}</b>
          <br>Exámenes terminados. ¡A descansar! ⛄
          <br>Cuando se sepa cuándo empiezan las clases, se vuelve a poner el plan.</div>`;
        return `<div class="pl-aviso" style="text-align:center;font-size:1.05rem"><b>⏸ Plan en pausa hasta el ${planEsc(fTxt(pausa.hasta))}</b>
          <br>Los trabajos van primero.
          <br>Lo que tocaba estos días sale el <b>${planEsc(fTxt(vuelta))}</b>.
          <br>Los repasos se congelan: no se pierde ninguno.</div>`;
      })() : ""}

      ${(() => {
        // Lo que ya tiene hecho y solo falta enviar no se enseña hasta 2 días antes:
        // lo entrega a propósito justo antes de que cierre.
        const visiblesF = (fechas || []).filter((f) => {
          const d = Math.ceil((new Date(f.fecha) - new Date()) / 86400000);
          return !f.listo || d <= 2;
        });
        if (!visiblesF.length) return "";
        return `<div class="pl-aviso"><b>📌 Próximas entregas</b>${visiblesF.map((f) => {
          const d = Math.ceil((new Date(f.fecha) - new Date()) / 86400000);
          const txt = d <= 0 ? "hoy" : d === 1 ? "mañana" : "en " + d + " días";
          const marca = f.listo ? "📤 Toca enviarlo · " : "";
          return `<div class="pl-f"><span>${marca}${planEsc(f.titulo)}${f.nota ? `<br><span class="pl-mini">${planEsc(f.nota)}</span>` : ""}</span><span class="pl-dias ${d > 7 ? "lejos" : ""}">${txt}</span></div>`;
        }).join("")}</div>`;
      })()}


      <div class="pl-pregunta">
        <b>🗣️ Pregúntame</b>
        <div class="pl-chips">${PLAN_CHIPS.map((c, i) => `<button class="filtro-btn" data-chip="${i}">${planEsc(c[0])}</button>`).join("")}</div>
        <div class="pl-escribe">
          <input id="pl-q" type="text" placeholder="O escríbelo: ¿qué toca hoy de cálculo?" />
          <button class="btn btn-primario" id="pl-enviar">Preguntar</button>
        </div>
        <div class="pl-respuesta" id="pl-resp" hidden></div>
      </div>

      <div class="pl-aviso" style="text-align:center">${planEsT2(hoy)
          ? `<b>⏳ Quedan ${Math.max(0, planDiasHasta(hoy, PLAN_T2_EXAMEN))} días para los exámenes</b><br><span class="pl-mini">Serán entre el viernes 9 y el domingo 11 de abril. La hora y qué asignatura cae cada día aún no están publicadas.</span>`
          : `<b>📅 Faltan ${Math.max(0, planDiasHasta(hoy, PLAN_EXAMEN))} días para los exámenes</b>`}
        ${(planEsT2(hoy) ? [] : PLAN_EXAMENES).map((e) => {
          const fecha = new Date(e.fecha + "T12:00:00Z").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
          const d = planDiasHasta(hoy, e.fecha);
          return `<br><span class="pl-mini">${planEsc(e.nombre)}: ${fecha}, ${e.hora} (${d < 0 ? "ya pasó" : d === 0 ? "hoy" : d === 1 ? "mañana" : "en " + d + " días"})</span>`;
        }).join("")}
        ${(() => {
          if (planEsT2(hoy)) return "";
          const sig = PLAN_UNIDADES_FECHAS.find(([, f]) => f >= hoy);
          if (!sig) return `<br><span class="pl-mini">Ya están las 6 unidades: ahora toca repasar y hacer simulacros.</span>`;
          const d = planDiasHasta(hoy, sig[1]);
          const fecha = new Date(sig[1] + "T12:00:00Z").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
          const atras = tareas.filter((t) => !hechos.has(t.clave) && t.unidadNum && t.unidadNum < sig[0] - 1).length;
          return `<br><span class="pl-mini">Próxima unidad nueva: UD${sig[0]}, hacia el ${fecha} (${d === 0 ? "hoy" : d === 1 ? "mañana" : "en " + d + " días"}). Lo ideal es llegar con todo lo anterior hecho.${atras ? ` Hoy tienes ${atras} tarea${atras === 1 ? "" : "s"} de unidades anteriores.` : ""}</span>`;
        })()}
      </div>

      <div class="pl-resumen">
        <h2>${pausa ? (/^vacaciones/i.test(pausa.motivo || "") ? "Hoy, vacaciones 🎄" : "Hoy solo trabajos 💼") : !pendientes.length && tareas.length ? "Hoy está hecho" : `Hoy te quedan ${pendientes.length} tarea${pendientes.length === 1 ? "" : "s"}`}</h2>
        <p class="pl-mini">${minHechos} de ${minTot} minutos · ${hechas.length} de ${tareas.length} tareas</p>
        <div class="pl-barra"><span style="width:${pct}%"></span></div>
        ${pausa ? `<p style="margin:12px 0 4px;font-size:1.05rem">⏱ Hoy llevas <b>${planTiempoTxt(segHoy)}</b> con los trabajos.</p>` : `<p style="margin:12px 0 4px;font-size:1.05rem">⏱ Hoy llevas <b>${planTiempoTxt(segHoy)}</b> de ${metaMin / 60} h${faltaSeg ? ` · te falta${faltaSeg >= 7200 ? "n" : ""} ${planTiempoTxt(faltaSeg)}` : ` · ✅ ¡cumplido!${segHoy - metaMin * 60 >= 60 ? ` Te has pasado ${planTiempoTxt(segHoy - metaMin * 60)} 💪` : ""}`}</p>
        <div class="pl-barra"><span style="width:${pctTiempo}%;background:#16a34a"></span></div>`}
        <p class="pl-mini">El tiempo cuenta solo cuando abres una tarea desde aquí y estás con ella (si pasas 5 minutos sin tocar nada, se para).</p>
      </div>

      ${pendientes.length ? `<p><a class="btn btn-primario btn-bloque" href="${planEsc(pendientes[0].url)}" data-min="${pendientes[0].sinDuracion ? 120 : pendientes[0].min}" ${pendientes[0].externo ? 'data-ext="1" target="_blank" rel="noopener"' : ""}>▶ Empezar ahora · ${planGrupo(pendientes[0].sub)[1]} ${planEsc(pendientes[0].titulo)}</a></p>` : ""}

      ${filtro ? `<p><button class="btn btn-secundario" id="pl-todas">Ver todas las tareas de hoy</button></p>` : ""}

      <div id="pl-lista">
      ${visibles.map((t) => {
        const h = hechos.has(t.clave);
        const g = planGrupo(t.sub);
        const i = tareas.indexOf(t);
        return `<div class="pl-tarea ${h ? "hecha" : ""}">
          <button class="pl-chk" data-i="${i}" title="Marcar como hecha">${h ? "✓" : ""}</button>
          <div class="pl-cuerpo">
            <div class="pl-etq">${g[1]} ${g[2]} · ${planEsc(t.asig)} · ${t.sinDuracion ? "duración sin medir (cuenta el tiempo real)" : t.min + " min"}${t.arrastrada ? " · ⏪ pendiente de otro día" : ""}</div>
            <div class="pl-tit">${planEsc(t.titulo)}</div>
            ${planEtiquetaExamen(t, pesoMap)}
            <a class="btn btn-secundario" href="${planEsc(t.url)}" data-min="${t.sinDuracion ? 120 : t.min}" ${t.externo ? 'data-ext="1" target="_blank" rel="noopener"' : ""}>Abrir</a>
          </div></div>`;
      }).join("") || (pausa ? (/^vacaciones/i.test(pausa.motivo || "") ? '<div class="vacio">🎄 Vacaciones: hoy no hay tareas. ¡A descansar!</div>' : '<div class="vacio">Hoy no hay tareas del plan. Lo que hagas de los trabajos, díselo a Claude y lo apunta aquí.</div>') : '<div class="vacio">Hoy no hay tareas.</div>')}
      </div>

      <p class="pl-mini">Lo que no termines pasa solo a mañana. Los repasos siguen la curva del olvido: salen a los 1, 3, 7, 14 y 30 días de acabar algo, y después cada 3 semanas hasta el examen. Los sábados hay simulacro de examen, y en las 3 últimas semanas, todos los días menos los de oficina. Cada día salen 5 repasos de leer (3 los días de oficina); de una misma unidad, solo uno al día y nunca dos días seguidos.</p>
      <h3 class="pl-h3">Días anteriores</h3>${histo || '<p class="pl-mini">Aún no hay días anteriores.</p>'}
      <p><a class="btn btn-secundario" href="historial.html">📆 Ver historial completo</a></p>
      ${pausa ? "" : `<p><button class="btn btn-secundario" id="pl-rehacer">Rehacer lo que falta de hoy</button></p>`}`;

    cont.querySelectorAll("[data-grupo]").forEach((b) =>
      b.addEventListener("click", async () => {
        await pintar(tareas, hechos, dias, b.dataset.grupo === filtro ? null : b.dataset.grupo, avisos, pesoMap);
        document.getElementById("pl-lista")?.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
    document.getElementById("pl-todas")?.addEventListener("click", () => pintar(tareas, hechos, dias, null, avisos, pesoMap));

    cont.querySelectorAll(".pl-chk").forEach((b) => b.addEventListener("click", () => {
      const t = tareas[+b.dataset.i];
      marcar(t.clave, !hechos.has(t.clave));
    }));
    document.getElementById("pl-rehacer")?.addEventListener("click", () => cargar(true));

    // Abrir una tarea pone en marcha el cronómetro de hoy.
    cont.querySelectorAll("a[data-min]").forEach((a) =>
      a.addEventListener("click", () => {
        cronoActivar();
        if (a.dataset.ext === "1") {
          try { localStorage.setItem("plan_externo", JSON.stringify({ desde: Date.now(), max: (+a.dataset.min || 20) * 60 })); } catch (e) { /* sin almacenamiento */ }
        }
      })
    );

    const btnProfeOir = document.querySelector(".pl-profe-oir");
    if (btnProfeOir) {
      btnProfeOir.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        leerTexto("Lo que dijo el profe.", [document.querySelector(".pl-profe-texto")], ev.currentTarget);
      });
    }

    const resp = document.getElementById("pl-resp");
    const entrada = document.getElementById("pl-q");
    function contestar(texto) {
      const r = planResponder(texto, ctx);
      resp.hidden = false;
      resp.innerHTML =
        `<div class="pl-parrafos parrafo-leible">${r.split("\n").map((l) => `<div>${planEsc(l)}</div>`).join("")}</div>` +
        `<button class="btn btn-secundario" id="pl-oir">🔊 Escuchar la respuesta</button>`;
      document.getElementById("pl-oir").addEventListener("click", (ev) => {
        leerTexto("", [resp.querySelector(".pl-parrafos")], ev.currentTarget);
      });
      resp.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    cont.querySelectorAll("[data-chip]").forEach((b) =>
      b.addEventListener("click", () => {
        entrada.value = PLAN_CHIPS[+b.dataset.chip][0];
        contestar(PLAN_CHIPS[+b.dataset.chip][1]);
      })
    );
    document.getElementById("pl-enviar").addEventListener("click", () => contestar(entrada.value));
    entrada.addEventListener("keydown", (e) => {
      if (e.key === "Enter") contestar(entrada.value);
    });
  }

  cargar(false);
})();
