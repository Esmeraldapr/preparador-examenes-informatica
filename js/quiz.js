// ============================================================
// Motor de test — quiz.html
// Requiere ?asignatura=ID en la URL, además de:
//   &modo=tema&unidad=UD1%20-%20Funciones
//   &modo=examen&examen_id=3
//   &modo=fallos
//   &modo=favoritos
//   &modo=aleatorio&n=20&tipo=todas|oficial|no_oficial
//   &modo=racha&barra=1|2|3   (tareas diarias de "Mi racha")
// ============================================================

let usuarioActual = null;
let ASIGNATURA_ID = null;
let MODO = "aleatorio";
let BARRA_RACHA = null;
let CLAVE_PLAN = null; // si vienes de Mi plan, la tarea que hay que marcar como hecha al terminar

/** Adónde vuelve el botón de salir: a Mi racha si vienes de ahí, si no al dashboard. */
function urlVolver() {
  if (MODO === "racha") return "racha.html";
  if (new URLSearchParams(location.search).get("desde") === "plan") return "plan.html";
  return enlaceAsignatura("asignatura.html", ASIGNATURA_ID);
}
let preguntasSet = [];
let favoritosSet = new Set();
// 🤝 «Con ayuda»: preguntas de ESTE test contestadas con ayuda (no cuentan como acierto en las estadísticas).
let ayudaSet = new Set();
// 🧠 «Me la sé de memoria»: se guarda en Supabase (pregunta_memoria) para hacer otras parecidas con otros números.
let memoriaSet = new Set();
let indice = 0; // primera pregunta aún sin responder (= nº de preguntas ya hechas)
let vista = 0; // pregunta que se está mostrando ahora (puede ser < indice si se pulsa "Anterior")
let respuestas = []; // por índice: { opcionIdx, correcta } o null si se dejó en blanco
let aciertos = 0;
let errores = 0;
let blancos = 0;
let respondida = false;
let examenOficialActual = false;
let tituloModoActual = "";
let terminadoAntes = null; // { hechas, total } si se pulsó "Terminar ahora"
let hechasSet = new Set(); // preguntas que ya has contestado alguna vez
let trucosPorTarea = {}; // "asignatura|tipo_tarea" -> lista de trucos para el botón 💡

/** ¿Esta pregunta ya tiene una opción elegida? (null / undefined = aún sin contestar) */
function contestada(i) {
  return !!(respuestas[i] && typeof respuestas[i] === "object");
}

/** Índices de las preguntas que se han pasado sin contestar (se pueden hacer luego). */
function pendientes() {
  const lista = [];
  for (let i = 0; i < preguntasSet.length; i++) if (!contestada(i)) lista.push(i);
  return lista;
}

/** Pone primero las preguntas que aún no has contestado (mantiene el orden dentro de cada grupo). */
function noHechasPrimero(arr) {
  if (!hechasSet.size) return arr;
  return [...arr.filter((p) => !hechasSet.has(p.id)), ...arr.filter((p) => hechasSet.has(p.id))];
}

let tiposExamen = new Map(); // examen_id -> tipo (oficial, cuestionario, practica...)

/** Carga de qué tipo es el examen de cada pregunta (y su nombre), para la etiqueta de arriba. */
let nombresExamen = new Map(); // examen_id -> nombre
async function cargarTiposExamen(lista) {
  const ids = [...new Set(lista.map((p) => p.examen_id).filter(Boolean))].filter((id) => !tiposExamen.has(id));
  if (!ids.length) return;
  const { data } = await sb.from("examenes").select("id, tipo, nombre").in("id", ids);
  (data || []).forEach((e) => { tiposExamen.set(e.id, e.tipo); nombresExamen.set(e.id, e.nombre || ""); });
}

/** Etiqueta con el origen de la pregunta, con su nombre: «Test no evaluable de la UD2»,
 *  «Actividades autoevaluables (UD6)», «Examen oficial 2512770»… (2-dic, ella lo pidió). */
function chipTipoExamen(p) {
  const t = tiposExamen.get(p.examen_id);
  const nombre = (nombresExamen.get(p.examen_id) || "").replace(/\s*\(preguntas creadas, no oficiales\)/i, "");
  let texto = "";
  if (t === "oficial") {
    const cod = (nombre.match(/código\s*(\d+)/i) || [])[1];
    texto = `📝 Examen oficial${cod ? " " + cod : ""}`;
  } else if (t === "cuestionario") {
    const n = nombre.replace(/ del Campus Virtual/i, "").replace(/Actividades de elección múltiple/i, "Actividades");
    texto = `📘 ${n || "Test no evaluable"}`;
  } else if (t === "practica") texto = "🧪 Práctica (no oficial)";
  else if (t === "no_oficial" || t === "daypo") texto = "🟡 No oficial";
  const color = { oficial: "#16a34a", cuestionario: "#3b82f6", practica: "#7c3aed", no_oficial: "#d97706", daypo: "#d97706" }[t];
  if (!texto) return "";
  return `<span class="chip" style="background:${color};color:#fff;border-color:${color}">${texto}</span>`;
}

/**
 * Cambia el orden en que se VEN las opciones (la pregunta guardada no se toca).
 * No se mezclan las que dependen del orden («todas las anteriores», «a y b»...).
 * `_orden` = índices originales en el orden en que se muestran.
 */
function barajarOpciones(p, ordenGuardado) {
  if (!Array.isArray(p.opciones) || p._opcionesOriginales) return;
  const orig = [...p.opciones];
  const fija = (Array.isArray(p.opciones_imagenes) && p.opciones_imagenes.length) ||
    orig.some((o) => /anteriores|ambas|todas ellas|\b[a-d]\)? y [a-d]\b/i.test(String(o)));
  let orden = orig.map((_, i) => i);
  if (Array.isArray(ordenGuardado) && ordenGuardado.length === orig.length) orden = ordenGuardado;
  else if (!fija) orden = mezclar(orden);
  p._opcionesOriginales = orig;
  p._orden = orden;
  p.opciones = orden.map((i) => orig[i]);
}

function mezclar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Clave única de localStorage para guardar el progreso de este test en curso. */
function claveProgreso() {
  const params = new URLSearchParams(window.location.search);
  let extra = MODO;
  if (MODO === "racha") {
    // Un día distinto (hora local del móvil, aproximada) es una tarea distinta.
    extra = `racha_b${params.get("barra") || ""}_${new Date().toISOString().slice(0, 10)}`;
  } else if (MODO === "examen") {
    extra = `examen_${params.get("examen_id") || ""}${params.get("n") ? "_n" + params.get("n") : ""}`;
  } else if (MODO === "plan") {
    extra = `plan_ud${params.get("ud") || ""}`;
  } else if (MODO === "ids") {
    extra = `ids_${params.get("ids") || ""}`;
  } else if (MODO === "pexamen") {
    extra = `pexamen_${new Date().toISOString().slice(0, 10)}`;
  } else if (MODO === "tema") {
    extra = params.get("grupo") ? `tema_g${params.get("grupo")}` : `tema_${params.get("unidad") || ""}`;
  }
  return `quizprogreso_${usuarioActual.id}_${ASIGNATURA_ID}_${extra}`;
}

/** Guarda el estado actual (preguntas, índice, aciertos...) para poder continuar si se pierde la conexión. */
function guardarProgreso() {
  try {
    const estado = {
      ids: preguntasSet.map((p) => p.id),
      ordenes: preguntasSet.map((p) => p._orden || null),
      indice,
      aciertos,
      errores,
      blancos,
      respuestas,
      tituloModo: tituloModoActual,
      examenOficialActual,
    };
    localStorage.setItem(claveProgreso(), JSON.stringify(estado));
  } catch (e) {
    // localStorage puede fallar (privado, lleno...); no es crítico, seguimos sin guardar.
  }
}

function borrarProgreso() {
  try {
    localStorage.removeItem(claveProgreso());
  } catch (e) {}
}

function leerProgresoGuardado() {
  try {
    const bruto = localStorage.getItem(claveProgreso());
    if (!bruto) return null;
    const estado = JSON.parse(bruto);
    if (!estado || !Array.isArray(estado.ids) || !estado.ids.length) return null;
    return estado;
  } catch (e) {
    return null;
  }
}

// La letra original solo se ve después de contestar (para seguir la explicación, que usa las letras del original).
(function () {
  const st = document.createElement("style");
  st.textContent = ".orig-letra{display:none;margin-left:auto;font-size:.8rem;color:var(--texto-suave,#888);white-space:nowrap}" +
    ".opcion.deshabilitada .orig-letra{display:inline}";
  document.head.appendChild(st);
})();

(async function iniciar() {
  const sesion = await exigirSesion();
  if (!sesion) return;
  ASIGNATURA_ID = exigirAsignaturaId();
  if (!ASIGNATURA_ID) return;
  usuarioActual = await obtenerOCrearUsuario(sesion);
  if (!usuarioActual) return;

  const { data: asignatura } = await sb.from("asignaturas").select("id, nombre").eq("id", ASIGNATURA_ID).single();
  pintarNavbar("", usuarioActual, asignatura || null);

  const params = new URLSearchParams(window.location.search);
  const modo = params.get("modo") || "aleatorio";
  MODO = modo;
  if (modo === "racha") BARRA_RACHA = parseInt(params.get("barra") || "0", 10);
  CLAVE_PLAN = params.get("claveplan") || null;

  const { data: favs } = await sb.from("favoritos").select("pregunta_id").eq("usuario_id", usuarioActual.id);
  favoritosSet = new Set((favs || []).map((f) => f.pregunta_id));
  const { data: mems } = await sb.from("pregunta_memoria").select("pregunta_id").eq("usuario_id", usuarioActual.id);
  memoriaSet = new Set((mems || []).map((f) => f.pregunta_id));

  await cargarTrucosPorTarea();

  // Si había un test de este mismo tipo a medias (por ejemplo, se cortó la conexión),
  // seguimos exactamente por donde se dejó, con las mismas preguntas y en el mismo orden.
  const progresoGuardado = leerProgresoGuardado();
  if (progresoGuardado) {
    const { data } = await sb.from("preguntas").select("*").in("id", progresoGuardado.ids);
    const porId = new Map((data || []).map((p) => [p.id, p]));
    const recuperadas = progresoGuardado.ids.map((id) => porId.get(id)).filter(Boolean);
    if (recuperadas.length === progresoGuardado.ids.length) {
      preguntasSet = recuperadas;
      // Mismo orden de opciones que se vio antes (los tests guardados antes de este cambio, sin mezclar).
      const ordenes = progresoGuardado.ordenes || [];
      preguntasSet.forEach((p, i) => barajarOpciones(p, ordenes[i] || p.opciones.map((_, k) => k)));
      await cargarTiposExamen(preguntasSet);
      indice = progresoGuardado.indice;
      aciertos = progresoGuardado.aciertos;
      errores = progresoGuardado.errores;
      blancos = progresoGuardado.blancos;
      respuestas = progresoGuardado.respuestas || [];
      tituloModoActual = progresoGuardado.tituloModo || "";
      examenOficialActual = !!progresoGuardado.examenOficialActual;
      vista = indice;
      document.getElementById("titulo-modo").textContent = tituloModoActual;
      if (indice >= preguntasSet.length) {
        llegarAlFinal();
      } else {
        pintarPregunta();
      }
      return;
    }
    // Si alguna pregunta ya no existe, descartamos el progreso guardado y empezamos de cero.
    borrarProgreso();
  }

  // Preguntas que ya has contestado alguna vez: en tema / examen / práctica rápida
  // salen primero las que aún no has hecho, para no repetir siempre las mismas.
  if (["tema", "examen", "aleatorio"].includes(modo)) {
    const { data: hechas } = await todosLosIntentos(usuarioActual.id, "pregunta_id, fecha");
    hechasSet = new Set((hechas || []).map((h) => h.pregunta_id));
  }

  let preguntas = [];
  let tituloModo = "";

  if (modo === "tema") {
    const grupo = params.get("grupo");
    if (grupo) {
      // Asignaturas con los temas agrupados (Interfaces): el tema reúne varias unidades.
      const { data: ag } = await sb
        .from("unidades_agrupadas")
        .select("unidad, tema_nombre")
        .eq("asignatura_id", ASIGNATURA_ID)
        .eq("tema_num", parseInt(grupo, 10));
      const unidades = (ag || []).map((a) => a.unidad);
      tituloModo = `📘 Tema: UD${grupo}. ${ag && ag.length ? ag[0].tema_nombre : ""}`;
      const { data } = unidades.length
        ? await sb.from("preguntas").select("*").eq("asignatura_id", ASIGNATURA_ID).in("unidad", unidades)
        : { data: [] };
      preguntas = noHechasPrimero(mezclar(data || []));
    } else {
      const unidad = params.get("unidad") || "";
      tituloModo = `📘 Tema: ${unidad}`;
      const { data } = await sb.from("preguntas").select("*").eq("asignatura_id", ASIGNATURA_ID).eq("unidad", unidad);
      preguntas = noHechasPrimero(mezclar(data || []));
    }
  } else if (modo === "examen") {
    const examenId = params.get("examen_id");
    const { data: examen } = await sb.from("examenes").select("nombre, tipo").eq("id", examenId).single();
    tituloModo = `📝 ${examen ? examen.nombre : "Cuestionario"}${params.get("dadas") === "1" ? " · solo unidades ya dadas" : ""}`;
    examenOficialActual = !!examen && (examen.tipo === "oficial" || examen.tipo === "cuestionario");
    let { data } = await sb.from("preguntas").select("*").eq("examen_id", examenId).order("orden", { ascending: true });
    // &dadas=1 (simulacros de Mi plan): solo preguntas de las unidades que ya se han dado.
    if (params.get("dadas") === "1" && data) {
      // Una unidad está «dada» cuando su temario (tema completo) está cargado.
      const { data: tc } = await sb.from("tema_completo").select("unidad_num").eq("asignatura_id", ASIGNATURA_ID);
      const tope = Math.max(0, ...(tc || []).map((x) => x.unidad_num || 0));
      const udDe = (p) => {
        const base = /^UD\d/.test(p.unidad || "") ? p.unidad : p.unidad_original || "";
        const m = /^UD(\d+)/.exec(base);
        return m ? parseInt(m[1], 10) : 999;
      };
      data = data.filter((p) => udDe(p) <= tope);
    }
    const cuantasEx = parseInt(params.get("n") || "0", 10);
    // Con &n=8 (repasos de Mi plan): solo unas pocas preguntas al azar del examen.
    preguntas = cuantasEx > 0 ? mezclar(data || []).slice(0, cuantasEx) : noHechasPrimero(data || []);
    if (cuantasEx > 0) tituloModo = `🔁 Repaso: ${examen ? examen.nombre : "Cuestionario"}`;
  } else if (modo === "ids") {
    // Mi plan: preguntas FIJAS elegidas al hacer el plan (si no se hacen, al día siguiente salen las mismas).
    const ids = (params.get("ids") || "").split(",").map((x) => parseInt(x, 10)).filter(Boolean);
    tituloModo = params.get("titulo") || "📝 Preguntas";
    const { data } = ids.length ? await sb.from("preguntas").select("*").in("id", ids) : { data: [] };
    preguntas = ids.map((id) => (data || []).find((p) => p.id === id)).filter(Boolean);
    examenOficialActual = false;
  } else if (modo === "fallos") {
    tituloModo = "🔁 Repaso de fallos";
    const { data: preguntasAsignatura } = await sb.from("preguntas").select("id").eq("asignatura_id", ASIGNATURA_ID);
    const idsAsignatura = new Set((preguntasAsignatura || []).map((p) => p.id));
    const { data: intentos } = await todosLosIntentos(usuarioActual.id);
    const ultimoPorPregunta = new Map();
    for (const i of intentos || []) {
      if (idsAsignatura.has(i.pregunta_id)) ultimoPorPregunta.set(i.pregunta_id, i.acierto);
    }
    const idsFallo = [...ultimoPorPregunta.entries()].filter(([, ok]) => !ok).map(([id]) => id);
    if (idsFallo.length) {
      const { data } = await sb.from("preguntas").select("*").in("id", idsFallo);
      preguntas = mezclar(data || []);
    }
  } else if (modo === "cae") {
    // Lo que más cae: la base de datos elige los conceptos más repetidos en
    // exámenes oficiales y test de la universidad, empezando por los fallados.
    tituloModo = "🎯 Lo que más cae";
    examenOficialActual = true; // mismo criterio que un examen: cada error resta 0,33
    const cuantas = parseInt(params.get("n") || "10", 10);
    const { data } = await sb.rpc("plan_lo_que_mas_cae", { p_asignatura: ASIGNATURA_ID, p_n: cuantas });
    preguntas = data || [];
  } else if (modo === "plan") {
    // Test de Mi plan: preguntas de UNA unidad del temario (oficiales, test no evaluables
    // y prácticas), sin gemelas, primero las falladas, luego las nunca vistas.
    const ud = parseInt(params.get("ud") || "0", 10);
    const cuantas = parseInt(params.get("n") || "15", 10);
    tituloModo = `✍️ Test de la UD${ud}`;
    examenOficialActual = true; // mismo criterio que un examen: cada error resta 0,33
    const { data } = await sb.rpc("plan_preguntas_unidad",{ p_asignatura: ASIGNATURA_ID, p_ud: ud, p_n: cuantas });
    preguntas = data || [];
  } else if (modo === "pexamen") {
    // Mi plan: preguntas de examen oficial y de test de la universidad con repetición
    // espaciada por pregunta (falladas al día siguiente; acertadas a los 3, 7, 14 y 30 días).
    const cuantas = parseInt(params.get("n") || "20", 10);
    tituloModo = "📝 Preguntas de examen";
    examenOficialActual = true;
    const { data } = await sb.rpc("plan_preguntas_examen", { p_asignatura: ASIGNATURA_ID, p_n: cuantas });
    preguntas = data || [];
  } else if (modo === "favoritos") {
    tituloModo = "⭐ Mis favoritas";
    const { data: preguntasAsignatura } = await sb.from("preguntas").select("id").eq("asignatura_id", ASIGNATURA_ID);
    const idsAsignatura = new Set((preguntasAsignatura || []).map((p) => p.id));
    const ids = [...favoritosSet].filter((id) => idsAsignatura.has(id));
    if (ids.length) {
      const { data } = await sb.from("preguntas").select("*").in("id", ids);
      preguntas = mezclar(data || []);
    }
  } else if (modo === "racha") {
    // Las preguntas las elige la base de datos (solo exámenes oficiales:
    // primero las falladas y las que hace más tiempo que no ves).
    tituloModo = ["🔥 Racha", "🔥 Racha · Repaso rápido", "🔥 Racha · Test de la asignatura", "🔥 Racha · Tema del día"][BARRA_RACHA] || "🔥 Racha";
    const { data } = await sb.rpc("racha_preguntas_web", { p_barra: BARRA_RACHA });
    preguntas = mezclar(data || []);
  } else {
    // aleatorio
    const n = parseInt(params.get("n") || "20", 10);
    const tipo = params.get("tipo") || "todas";
    tituloModo = "⚡ Práctica rápida";
    let idsExamenes = null;
    if (tipo !== "todas") {
      const { data: exs } = await sb.from("examenes").select("id").eq("asignatura_id", ASIGNATURA_ID).eq("tipo", tipo);
      idsExamenes = (exs || []).map((e) => e.id);
    }
    let consulta = sb.from("preguntas").select("*").eq("asignatura_id", ASIGNATURA_ID);
    if (idsExamenes) consulta = consulta.in("examen_id", idsExamenes);
    const { data } = await consulta;
    preguntas = noHechasPrimero(mezclar(data || [])).slice(0, n);
  }

  // Preguntas que ya no entran (p. ej. binario en Cálculo, 2-dic): no salen en ningún test.
  try {
    const { data: fuera } = await sb.from("preguntas_fuera").select("pregunta_id");
    if (fuera && fuera.length) {
      const quitar = new Set(fuera.map((x) => x.pregunta_id));
      preguntas = preguntas.filter((p) => !quitar.has(p.id));
    }
  } catch (e) { /* si falla, se sigue con todas */ }

  // Mi plan (3-dic, ella): una pregunta que ya has hecho HOY no vuelve a salir en otro bloque
  // del plan el mismo día (ni su gemela con el mismo enunciado). Mañana vuelve a salir si toca.
  let quitadasHoy = 0;
  // Los simulacros (exámenes oficiales enteros con reloj) salen SIEMPRE con sus 30 preguntas (6-dic, ella).
  const esSimulacro = /(^|:)sim:/.test(params.get("claveplan") || "");
  if (params.get("desde") === "plan" && modo !== "fallos" && !esSimulacro && preguntas.length) {
    try {
      const ahora = new Date();
      const madrid = new Date(ahora.toLocaleString("en-US", { timeZone: "Europe/Madrid" }));
      const inicio = new Date(ahora.getTime() - (madrid.getHours() * 3600 + madrid.getMinutes() * 60 + madrid.getSeconds()) * 1000 - madrid.getMilliseconds());
      const { data: hoyHechas } = await sb.from("intentos").select("pregunta_id").eq("usuario_id", usuarioActual.id).gte("fecha", inicio.toISOString());
      const idsHoy = [...new Set((hoyHechas || []).map((x) => x.pregunta_id))];
      if (idsHoy.length) {
        const norm = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
        const { data: eh } = await sb.from("preguntas").select("id, enunciado").in("id", idsHoy);
        const setIds = new Set(idsHoy);
        const setTxt = new Set((eh || []).map((x) => norm(x.enunciado)).filter((t) => t.length > 25));
        const antes = preguntas.length;
        preguntas = preguntas.filter((q) => !setIds.has(q.id) && !setTxt.has(norm(q.enunciado)));
        quitadasHoy = antes - preguntas.length;
      }
    } catch (e) { /* si falla, se sigue con todas */ }
    if (!preguntas.length && quitadasHoy && CLAVE_PLAN) {
      await sb.from("plan_hecho").upsert({ clave: CLAVE_PLAN }, { onConflict: "auth_user_id,clave" });
      document.getElementById("zona-quiz").innerHTML = `
        <div class="vacio">
          <div class="icono">✅</div>
          Estas preguntas ya las has hecho hoy en otro bloque de Mi plan, así que no se repiten.<br/>
          Este bloque queda marcado como hecho. Volverán otro día, cuando toque repasarlas.
          <br/><br/><a class="btn btn-primario" href="plan.html">📅 Volver a Mi plan</a>
        </div>`;
      return;
    }
  }

  document.getElementById("titulo-modo").textContent = tituloModo;
  tituloModoActual = tituloModo;
  preguntas.forEach((p) => barajarOpciones(p));
  await cargarTiposExamen(preguntas);
  preguntasSet = preguntas;

  if (!preguntasSet.length) {
    document.getElementById("zona-quiz").innerHTML = `
      <div class="vacio">
        <div class="icono">🎉</div>
        ${modo === "fallos" ? "No tienes ninguna pregunta fallada ahora mismo. ¡Vas genial!" : ""}
        ${modo === "favoritos" ? "Aún no has marcado ninguna pregunta como favorita. Pulsa la ⭐ durante un test para guardarla aquí." : ""}
        ${modo === "cae" ? "Todavía no hay preguntas etiquetadas por concepto en esta asignatura." : ""}
        ${modo !== "fallos" && modo !== "favoritos" && modo !== "cae" ? "No hay preguntas disponibles para esta selección." : ""}
        <br/><br/><a class="btn btn-primario" href="${urlVolver()}">${MODO === "racha" ? "Volver a mi racha" : "Volver al dashboard"}</a>
      </div>`;
    return;
  }

  guardarProgreso();
  pintarPregunta();
})();

/** Carga (una vez) qué trucos del chuletario corresponden a cada tipo de ejercicio. Si falla, el botón simplemente no sale. */
async function cargarTrucosPorTarea() {
  trucosPorTarea = {};
  try {
    const { data } = await sb
      .from("tipo_tarea_truco")
      .select("asignatura_id, tipo_tarea, orden, trucos(id, nombre, explicacion, imagen_url)")
      .order("orden", { ascending: true });
    (data || []).forEach((r) => {
      if (!r.trucos) return;
      const clave = `${r.asignatura_id}|${r.tipo_tarea}`;
      (trucosPorTarea[clave] = trucosPorTarea[clave] || []).push(r.trucos);
    });
  } catch (e) {
    trucosPorTarea = {};
  }
}

/** Texto de un truco: párrafos, tablas y saltos de línea, igual que en la página de trucos. */
function htmlCuerpoTruco(t) {
  return String(t.explicacion || "")
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => (/^<table[\s>]/i.test(x) ? `<div class="tabla-envoltorio">${x}</div>` : `<p class="parrafo-leible" title="Pulsa para escuchar desde aquí">${x.replace(/\n/g, "<br/>")}</p>`))
    .join("");
}

/**
 * Botón "💡 Ver trucos" de cada pregunta: se puede abrir antes de contestar (por si no te acuerdas)
 * y después de fallar (para ver cómo se hacía). Muestra los trucos del chuletario de ese tipo de ejercicio.
 */
function htmlTrucos(p) {
  const lista = trucosPorTarea[`${p.asignatura_id}|${p.tipo_tarea}`];
  if (!lista || !lista.length) return "";
  const unico = lista.length === 1;
  const items = lista
    .map(
      (t) => `
      <details class="qz-truco" ${unico ? "open" : ""}>
        <summary>💡 ${t.nombre}</summary>
        <div class="qz-truco-cuerpo">
          <button type="button" class="btn-altavoz qz-truco-voz" style="position:static; width:auto; height:auto; padding:6px 14px; border-radius:999px; background:#ede9fe; font-size:.85rem; font-weight:600; gap:6px" title="Escuchar este truco desde el principio" aria-label="Escuchar este truco desde el principio">🔊 Escuchar este truco</button>
          ${t.imagen_url ? `<img class="ampliable" src="${t.imagen_url}" alt="${t.nombre}" title="Pulsa para ver en grande" />` : ""}
          ${htmlCuerpoTruco(t)}
        </div>
      </details>`
    )
    .join("");
  return `
    <details class="qz-trucos">
      <summary>💡 Ver trucos de «${p.tipo_tarea}» (${lista.length})</summary>
      <p class="qz-trucos-ayuda">Mira cómo se hace e inténtalo tú. ${unico ? "" : "Pulsa el que se parezca a tu ejercicio."}</p>
      ${items}
    </details>`;
}

// 🔊 de cada truco (dentro de «Ver trucos»): lee el nombre y el texto, resaltando las palabras.
document.addEventListener("click", (e) => {
  const boton = e.target.closest(".qz-truco-voz");
  if (!boton) return;
  const truco = boton.closest(".qz-truco");
  const nombre = truco.querySelector("summary").textContent.replace("💡", "").trim();
  leerTexto(nombre, Array.from(truco.querySelectorAll(".parrafo-leible")), boton);
});

function pintarPregunta() {
  detenerLectura();
  const p = preguntasSet[vista];
  const pct = Math.round((vista / preguntasSet.length) * 100);
  const esFav = favoritosSet.has(p.id);
  const letras = ["A", "B", "C", "D", "E", "F"];
  const esUltima = vista + 1 >= preguntasSet.length;
  const yaRespondida = contestada(vista);
  // Ya contestada = no se puede volver a puntuar. Si se pasó sin contestar,
  // sigue abierta: se puede volver a ella y contestarla cuando quieras.
  respondida = yaRespondida;
  const quedan = pendientes().length;

  document.getElementById("zona-quiz").innerHTML = `
    <div class="quiz-barra"><div style="width:${pct}%"></div></div>
    <div class="pregunta-caja">
      <div class="info-superior">
        <span class="chip oficial">${vista + 1} / ${preguntasSet.length}</span>
        ${chipTipoExamen(p)}
        ${p.unidad ? `<span class="chip no-oficial">${p.unidad}</span>` : ""}
        <button class="estrella ${esFav ? "activa" : ""}" id="btn-favorito" title="Marcar como favorita">⭐</button>
        <button type="button" class="estrella ${ayudaSet.has(p.id) ? "activa" : ""}" id="btn-ayuda" title="La he contestado con ayuda (de la IA, de los apuntes…): no cuenta como acierto" aria-label="Contestada con ayuda">🤝</button>
        <button type="button" class="estrella ${memoriaSet.has(p.id) ? "activa" : ""}" id="btn-memoria" title="Me la sé de memoria: la acierto porque recuerdo la respuesta, no porque la resuelva" aria-label="Me la sé de memoria">🧠</button>
        <button type="button" class="btn-altavoz" id="btn-altavoz-pregunta" style="position:static; margin-left:auto" title="Escuchar la pregunta y las opciones" aria-label="Escuchar la pregunta y las opciones">🔊</button>
      </div>
      ${p.imagen_url ? `<img class="ampliable" src="${p.imagen_url}" alt="Imagen de la pregunta" title="Pulsa para ver en grande" style="border-radius:12px;margin-bottom:16px;border:1px solid var(--borde)" />` : ""}
      <div class="enunciado parrafo-leible" title="Pulsa para escuchar desde aquí">${fraccionesApiladas(p.enunciado, p.asignatura_id)}</div>
      <div class="opciones" id="opciones">
        ${p.opciones
          .map(
            (op, i) => `
          <div class="opcion" data-opcion="${i}">
            <span class="letra">${letras[i]}</span>
            <span>${fraccionesApiladas(op, p.asignatura_id)}</span>
            ${p._orden && p._orden[i] !== i ? `<span class="orig-letra" data-no-leer="1" title="Las letras de la explicación son las del original">(en el original: ${letras[p._orden[i]]})</span>` : ""}
          </div>`
          )
          .join("")}
      </div>
      <div id="zona-explicacion"></div>
      ${htmlTrucos(p)}
      <details class="qz-comentario" id="qz-comentario">
        <summary>💬 ¿Tienes una duda o ves algún error en esta pregunta?</summary>
        <label for="qz-com-texto" class="qz-com-ayuda">Escríbela con tus palabras: se guarda junto a esta pregunta para revisarla. Si hay respuesta, la verás aquí debajo. Solo tú ves tus dudas.</label>
        ${esAdmin() ? `<div class="qz-com-tipo" style="display:flex;gap:14px;flex-wrap:wrap;margin:6px 0">
          <label><input type="radio" name="qz-com-tipo" value="duda" checked> ❓ Duda: no lo entiendo, explícamelo</label>
          <label><input type="radio" name="qz-com-tipo" value="mejora"> 🛠️ Mejora: algo que corregir o añadir</label>
        </div>` : ""}
        <textarea id="qz-com-texto" rows="3" maxlength="2000" placeholder="Por ejemplo: creo que la respuesta correcta es otra, la imagen no se ve, no entiendo la explicación..."></textarea>
        ${esAdmin() ? `<label style="display:block;margin:6px 0">📷 Añadir una imagen (opcional): <input type="file" id="qz-com-img" accept="image/*"></label>` : ""}
        <div class="qz-com-fila">
          <button type="button" id="qz-com-enviar" class="btn btn-secundario">Enviar duda</button>
          <span id="qz-com-estado" class="qz-com-estado" role="status" aria-live="polite"></span>
        </div>
        <div id="qz-com-lista" class="qz-com-lista"></div>
      </details>
    </div>
    <div class="acciones-quiz qz-nav">
      ${vista > 0 ? `<button id="btn-anterior" class="btn btn-secundario">← Anterior</button>` : `<span></span>`}
      <button id="btn-siguiente" class="btn btn-primario">${esUltima ? (quedan > (yaRespondida ? 0 : 1) ? "Terminar →" : "Ver resultado →") : (yaRespondida ? "Siguiente →" : "Saltar por ahora →")}</button>
    </div>
    <div class="qz-salir">
      <a href="${urlVolver()}" class="btn btn-secundario">← Salir</a>
      ${MODO !== "racha" && preguntasSet.length > 1 ? `<button type="button" id="btn-terminar" class="btn btn-secundario" title="Termina ahora y calcula la nota con lo que llevas hecho">🏁 Terminar ahora</button>` : ""}
    </div>
  `;
  document.getElementById("qz-com-enviar").addEventListener("click", () => enviarComentario(p.id));
  document.getElementById("qz-comentario").addEventListener("toggle", (ev) => { if (ev.target.open) cargarMisComentarios(p.id); });
  cargarMisComentarios(p.id);

  const btnTerminar = document.getElementById("btn-terminar");
  if (btnTerminar) btnTerminar.addEventListener("click", terminarAhora);
  document.getElementById("btn-favorito").addEventListener("click", () => alternarFavorito(p.id));
  document.getElementById("btn-ayuda").addEventListener("click", () => alternarAyuda(p.id));
  document.getElementById("btn-memoria").addEventListener("click", () => alternarMemoria(p.id));
  const btnAnterior = document.getElementById("btn-anterior");
  if (btnAnterior) btnAnterior.addEventListener("click", irAnterior);
  document.getElementById("btn-siguiente").addEventListener("click", vista < indice ? avanzarVista : siguientePregunta);
  // Aviso: esta pregunta la saltaste antes y aún la puedes contestar.
  if (!yaRespondida && vista < indice) {
    document.getElementById("zona-explicacion").innerHTML = `<p class="subtitulo" style="margin-top:10px">⏳ Esta la saltaste. Puedes contestarla ahora.</p>`;
  }

  document.getElementById("btn-altavoz-pregunta").addEventListener("click", (e) => {
    const enunciadoEl = document.querySelector("#zona-quiz .enunciado");
    const opcionesEls = Array.from(document.querySelectorAll("#opciones .opcion"));
    leerTexto("", [enunciadoEl, ...opcionesEls], e.currentTarget);
  });

  // Si esta pregunta ya se respondió antes (venimos de "Anterior", o se recuperó
  // un test a medias), la mostramos ya resuelta: solo para consultarla, sin poder cambiar la respuesta.
  if (yaRespondida) {
    pintarComoRespondida(p, respuestas[vista]);
  } else {
    document.querySelectorAll(".opcion").forEach((el) => el.addEventListener("click", () => elegirOpcion(el, p)));
  }
}

/**
 * Construye el HTML de la caja de explicación: el párrafo general, el dibujo
 * explicativo si lo hay (explicacion_svg) y, si la explicación usa alguna
 * fórmula, una caja aparte con qué significa cada símbolo (explicacion_formulas).
 * Estos campos son opcionales: si la pregunta no los tiene todavía, se ve
 * exactamente igual que antes.
 */
function htmlExplicacion(pregunta, correcta) {
  let dibujo = "";
  if (pregunta.explicacion_svg) {
    dibujo = `<div class="expl-dibujo">${pregunta.explicacion_svg}</div>`;
  }

  let desglose = "";
  if (Array.isArray(pregunta.explicacion_formulas) && pregunta.explicacion_formulas.length) {
    desglose = pregunta.explicacion_formulas
      .map(
        (f) => `
      <div class="expl-formula">
        <p class="expl-formula-exp parrafo-leible" title="Pulsa para escuchar desde aquí">${fraccionesApiladas(f.formula || "", pregunta.asignatura_id)}</p>
        <ul>
          ${(f.parametros || [])
            .map(
              (p) => `<li class="parrafo-leible" title="Pulsa para escuchar desde aquí"><b>${fraccionesApiladas(p.simbolo || "", pregunta.asignatura_id)}</b> = ${fraccionesApiladas(p.significado || "", pregunta.asignatura_id)}</li>`
            )
            .join("")}
        </ul>
      </div>`
      )
      .join("");
  }

  return `
    <div class="explicacion-caja ${correcta ? "bien" : "mal"}" style="position:relative">
      <button type="button" class="btn-altavoz" id="btn-altavoz-explicacion" style="position:absolute; top:10px; right:10px; width:30px; height:30px; font-size:.9rem" title="Escuchar la explicación" aria-label="Escuchar la explicación">🔊</button>
      <strong>${correcta ? "✅ ¡Correcto!" : "❌ Incorrecto"}</strong><br/>
      <span class="parrafo-leible" title="Pulsa para escuchar desde aquí">${fraccionesApiladas(pregunta.explicacion, pregunta.asignatura_id)}</span>
      ${dibujo}
      ${desglose}
    </div>`;
}

function activarAltavozExplicacion(correcta) {
  document.getElementById("btn-altavoz-explicacion").addEventListener("click", (e) => {
    const explicacionEl = Array.from(document.querySelectorAll("#zona-explicacion .parrafo-leible"));
    leerTexto(correcta ? "Correcto." : "Incorrecto.", explicacionEl, e.currentTarget);
  });
}

/** Pinta las opciones ya marcadas (correcta/incorrecta) y la explicación, sin permitir tocar nada. */
function pintarComoRespondida(pregunta, respuesta) {
  document.querySelectorAll(".opcion").forEach((o) => {
    o.classList.add("deshabilitada");
    const idx = parseInt(o.dataset.opcion, 10);
    const texto = pregunta.opciones[idx];
    if (texto === pregunta.opcion_correcta) o.classList.add("correcta");
    else if (respuesta && idx === respuesta.opcionIdx) o.classList.add("incorrecta");
  });

  if (respuesta) {
    document.getElementById("zona-explicacion").innerHTML = htmlExplicacion(pregunta, respuesta.correcta);
    activarAltavozExplicacion(respuesta.correcta);
  } else {
    document.getElementById("zona-explicacion").innerHTML = `<p class="subtitulo" style="margin-top:10px">Se dejó en blanco.</p>`;
  }
}

function irAnterior() {
  if (vista > 0) {
    vista--;
    pintarPregunta();
  }
}

/** Avanza la vista (sin re-puntuar) cuando se está repasando una pregunta ya respondida. */
function avanzarVista() {
  // Si ya se ha llegado al final, "Siguiente" lleva a la siguiente que falta por hacer.
  if (indice >= preguntasSet.length) {
    const sig = pendientes().find((i) => i > vista);
    if (sig === undefined) { llegarAlFinal(); return; }
    vista = sig;
    pintarPregunta();
    return;
  }
  if (vista + 1 >= preguntasSet.length) {
    llegarAlFinal();
    return;
  }
  if (vista < indice) {
    vista++;
    pintarPregunta();
  }
}

async function elegirOpcion(el, pregunta) {
  if (respondida || contestada(vista)) return;
  respondida = true;

  const opcionIdx = parseInt(el.dataset.opcion, 10);
  const opcionElegida = pregunta.opciones[opcionIdx];
  const esCorrecta = opcionElegida === pregunta.opcion_correcta;
  if (esCorrecta) aciertos++;
  else errores++;
  respuestas[vista] = { opcionIdx, correcta: esCorrecta };
  guardarProgreso();

  document.querySelectorAll(".opcion").forEach((o) => {
    o.classList.add("deshabilitada");
    const texto = pregunta.opciones[parseInt(o.dataset.opcion, 10)];
    if (texto === pregunta.opcion_correcta) o.classList.add("correcta");
    else if (o === el) o.classList.add("incorrecta");
  });

  document.getElementById("zona-explicacion").innerHTML = htmlExplicacion(pregunta, esCorrecta);
  activarAltavozExplicacion(esCorrecta);

  // Con ayuda: se guarda como NO acertada (para medir lo que sabes de verdad), pero se apunta el resultado real.
  const conAyuda = ayudaSet.has(pregunta.id);
  await sb.from("intentos").insert({
    usuario_id: usuarioActual.id,
    pregunta_id: pregunta.id,
    acierto: conAyuda ? false : esCorrecta,
    con_ayuda: conAyuda,
    acierto_real: esCorrecta,
  });
}

/** Guarda en Supabase un comentario sobre la pregunta (error, duda...). */
/** La administradora (Esmeralda) puede marcar «mejora» y subir imágenes. */
function esAdmin() {
  return (usuarioActual?.email || "") === "esmeraldaparaiso7@gmail.com";
}

async function enviarComentario(preguntaId) {
  const caja = document.getElementById("qz-com-texto");
  const estado = document.getElementById("qz-com-estado");
  const boton = document.getElementById("qz-com-enviar");
  const texto = (caja.value || "").trim();
  if (!texto) {
    estado.textContent = "Escribe algo antes de enviarlo.";
    caja.focus();
    return;
  }
  boton.disabled = true;
  estado.textContent = "Enviando…";
  const fila = { pregunta_id: preguntaId, texto };
  if (esAdmin()) {
    fila.tipo = document.querySelector('input[name="qz-com-tipo"]:checked')?.value || "duda";
    const archivo = document.getElementById("qz-com-img")?.files?.[0];
    if (archivo) {
      estado.textContent = "Subiendo la imagen…";
      const ext = ((archivo.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "")) || "png";
      const ruta = `comentarios/p${preguntaId}-${Date.now()}.${ext}`;
      const { error: errImg } = await sb.storage.from("graficas").upload(ruta, archivo, { contentType: archivo.type || "image/png" });
      if (errImg) {
        boton.disabled = false;
        estado.textContent = "⚠️ No se pudo subir la imagen. Inténtalo otra vez.";
        return;
      }
      fila.imagen_url = sb.storage.from("graficas").getPublicUrl(ruta).data.publicUrl;
    }
  }
  const { error } = await sb.from("comentarios_pregunta").insert(fila);
  boton.disabled = false;
  if (error) {
    estado.textContent = "⚠️ No se pudo enviar. Inténtalo otra vez.";
    return;
  }
  caja.value = "";
  const inputImg = document.getElementById("qz-com-img");
  if (inputImg) inputImg.value = "";
  estado.textContent = "✅ Guardada. Si hay respuesta, aparecerá aquí debajo.";
  cargarMisComentarios(preguntaId);
}

/** Muestra debajo del formulario las dudas que ya hiciste sobre esta pregunta y mi respuesta (solo las tuyas). */
async function cargarMisComentarios(preguntaId) {
  const cont = document.getElementById("qz-com-lista");
  if (!cont) return;
  const { data, error } = await sb
    .from("comentarios_pregunta")
    .select("texto, respuesta, created_at, tipo, imagen_url, cambio_hecho")
    .eq("pregunta_id", preguntaId)
    .order("created_at", { ascending: true });
  if (error || !data || !data.length) { cont.innerHTML = ""; return; }
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  cont.innerHTML = data.map((c) => `
    <div class="qz-com-item">
      <div class="qz-com-tuya"><strong>${c.tipo === "mejora" ? "🛠️ Tu mejora:" : "❓ Tu duda:"}</strong> ${esc(c.texto)}</div>
      ${c.imagen_url ? `<img class="ampliable" src="${esc(c.imagen_url)}" alt="Imagen que enviaste" style="max-width:220px;border-radius:8px;margin:6px 0">` : ""}
      ${c.respuesta
        ? `<div class="qz-com-resp parrafo-leible" style="white-space:pre-line"><strong>Respuesta:</strong> ${esc(c.respuesta)}</div>`
        : `<div class="qz-com-pend">⏳ Guardada, pendiente de revisar</div>`}
      ${c.cambio_hecho ? `<div class="qz-com-resp" style="border-left:4px solid #16a34a"><strong>🛠️ Cambio hecho en la pregunta:</strong> ${esc(c.cambio_hecho)}</div>` : ""}
    </div>`).join("");
}

/** 🤝 Con ayuda: se puede pulsar antes o después de contestar. Si ya está contestada, corrige el intento guardado. */
async function alternarAyuda(preguntaId) {
  const btn = document.getElementById("btn-ayuda");
  const on = !ayudaSet.has(preguntaId);
  if (on) ayudaSet.add(preguntaId); else ayudaSet.delete(preguntaId);
  btn.classList.toggle("activa", on);
  avisoMarca(on ? "🤝 Apuntado: esta la has hecho con ayuda. No cuenta como acierto en tus estadísticas y te volverá a salir." : "🤝 Quitado: cuenta normal.");
  if (contestada(vista)) await sb.rpc("intento_con_ayuda", { p_pregunta: preguntaId, p_on: on });
}

/** 🧠 Me la sé de memoria: queda guardado para hacer otras parecidas con otros números. */
async function alternarMemoria(preguntaId) {
  const btn = document.getElementById("btn-memoria");
  if (memoriaSet.has(preguntaId)) {
    await sb.from("pregunta_memoria").delete().eq("usuario_id", usuarioActual.id).eq("pregunta_id", preguntaId);
    memoriaSet.delete(preguntaId);
    btn.classList.remove("activa");
    avisoMarca("🧠 Quitado de «me la sé de memoria».");
  } else {
    await sb.from("pregunta_memoria").insert({ usuario_id: usuarioActual.id, pregunta_id: preguntaId });
    memoriaSet.add(preguntaId);
    btn.classList.add("activa");
    avisoMarca("🧠 Apuntado: te haré otras parecidas con números distintos.");
  }
}

/** Mensajito corto debajo de los botones de arriba. */
function avisoMarca(texto) {
  let el = document.getElementById("qz-aviso-marca");
  if (!el) {
    el = document.createElement("div");
    el.id = "qz-aviso-marca";
    el.setAttribute("role", "status");
    el.style.cssText = "font-size:.9rem;margin:-4px 0 10px;color:#0f766e";
    const sup = document.querySelector("#zona-quiz .info-superior");
    if (sup) sup.after(el);
  }
  el.textContent = texto;
}

async function alternarFavorito(preguntaId) {
  const btn = document.getElementById("btn-favorito");
  if (favoritosSet.has(preguntaId)) {
    await sb.from("favoritos").delete().eq("usuario_id", usuarioActual.id).eq("pregunta_id", preguntaId);
    favoritosSet.delete(preguntaId);
    btn.classList.remove("activa");
  } else {
    await sb.from("favoritos").insert({ usuario_id: usuarioActual.id, pregunta_id: preguntaId });
    favoritosSet.add(preguntaId);
    btn.classList.add("activa");
  }
}

/**
 * Termina el test antes de tiempo: la nota se calcula solo con las preguntas
 * que ya has hecho. Las que no has llegado a ver no cuentan y, la próxima vez,
 * saldrán primero las que aún no habías contestado.
 */
function terminarAhora() {
  // La pregunta que se está viendo cuenta si ya la has contestado (aunque no hayas pulsado "Siguiente").
  if (vista === indice && contestada(indice)) indice++;
  if (indice === 0) {
    const b = document.getElementById("btn-terminar");
    if (b) b.textContent = "Contesta al menos una pregunta antes de terminar";
    return;
  }
  terminadoAntes = { hechas: indice, total: preguntasSet.length };
  preguntasSet = preguntasSet.slice(0, indice);
  vista = indice;
  cerrarBlancos();
  guardarProgreso();
  pintarResultado();
}

function siguientePregunta() {
  // Si se pulsa sin haber elegido ninguna opción, la pregunta se SALTA:
  // no se marca nada y se puede volver a ella con "Anterior" o desde el final.
  if (!contestada(indice)) respuestas[indice] = null;

  indice++;
  vista = indice;
  guardarProgreso();
  if (indice >= preguntasSet.length) {
    llegarAlFinal();
  } else {
    pintarPregunta();
  }
}

/** Solo al terminar del todo, las que siguen sin contestar cuentan como "en blanco". */
function cerrarBlancos() {
  blancos = pendientes().length;
}

/**
 * Al llegar al final: si quedan preguntas saltadas, NO se corrige nada todavía.
 * Se enseña la lista para ir a hacerlas, o terminar dejándolas en blanco.
 */
function llegarAlFinal() {
  detenerLectura();
  indice = preguntasSet.length;
  const faltan = pendientes();
  if (!faltan.length) {
    cerrarBlancos();
    pintarResultado();
    return;
  }
  const botones = faltan
    .map((i) => `<button type="button" class="btn btn-secundario qz-ir" data-i="${i}">Pregunta ${i + 1}</button>`)
    .join("");
  document.getElementById("zona-quiz").innerHTML = `
    <div class="quiz-barra"><div style="width:100%"></div></div>
    <div class="pregunta-caja">
      <p style="font-size:1.1rem;font-weight:800;margin:0 0 6px">⏳ Te ${faltan.length === 1 ? "falta 1 pregunta" : `faltan ${faltan.length} preguntas`} sin contestar</p>
      <p class="subtitulo" style="margin-bottom:12px">Las saltaste. No se ha corregido nada todavía. Pulsa una para hacerla ahora:</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px">${botones}</div>
      <p class="subtitulo" style="margin-bottom:8px">Si prefieres terminar ya, esas ${faltan.length === 1 ? "cuenta" : "cuentan"} como en blanco${MODO === "racha" ? " y la tarea de la racha no contará" : ""}.</p>
      <button type="button" id="btn-fin-igual" class="btn btn-primario">Ver resultado igualmente</button>
    </div>
    <div class="qz-salir">
      <a href="${urlVolver()}" class="btn btn-secundario">← Salir (se guarda por dónde vas)</a>
    </div>
  `;
  document.querySelectorAll(".qz-ir").forEach((b) =>
    b.addEventListener("click", () => {
      vista = parseInt(b.dataset.i, 10);
      pintarPregunta();
    })
  );
  document.getElementById("btn-fin-igual").addEventListener("click", () => {
    cerrarBlancos();
    pintarResultado();
  });
}

async function pintarResultado() {
  borrarProgreso();
  const total = preguntasSet.length;
  const pct = Math.round((aciertos / total) * 100);

  // Si este test venía de "Mi plan", se marca solo esa tarea como hecha al terminar
  // (no hace falta volver y pulsar el check a mano).
  let bloquePlan = "";
  if (CLAVE_PLAN) {
    const { error } = await sb.from("plan_hecho").upsert({ clave: CLAVE_PLAN }, { onConflict: "auth_user_id,clave" });
    bloquePlan = error
      ? `<p class="subtitulo" style="color:var(--rojo)">⚠️ No se pudo marcar como hecho en Mi plan. Márcalo tú a mano cuando vuelvas.</p>`
      : `<p style="font-size:1.1rem;font-weight:800;color:var(--verde);margin:6px 0">✅ Marcado como hecho en Mi plan</p>`;
  }

  // Modo racha: la tarea solo se da por hecha si has contestado todas (sin dejar en blanco).
  let bloqueRacha = "";
  let botonesFinales = CLAVE_PLAN
    ? `<a href="plan.html" class="btn btn-primario">📅 Volver a Mi plan</a>`
    : `
        <a href="${enlaceAsignatura("asignatura.html", ASIGNATURA_ID)}" class="btn btn-secundario">Volver al dashboard</a>
        <a href="${enlaceAsignatura("practica.html", ASIGNATURA_ID)}" class="btn btn-primario">Otra práctica</a>`;
  if (MODO === "racha") {
    let celebrar = false;
    if (blancos === 0) {
      const { data, error } = await sb.rpc("racha_completar_barra_web", { p_barra: BARRA_RACHA });
      const fila = data && data[0];
      if (error || !fila) {
        bloqueRacha = `<p class="subtitulo" style="color:var(--rojo)">⚠️ No se pudo guardar la tarea. Vuelve a Mi racha e inténtalo otra vez.</p>`;
      } else {
        celebrar = !!fila.completado_hoy;
        bloqueRacha = `<p style="font-size:1.1rem;font-weight:800;color:var(--verde);margin:6px 0">✅ ¡Tarea de la racha completada!</p>`;
      }
    } else {
      bloqueRacha = `<p class="subtitulo" style="color:var(--naranja)">Dejaste ${blancos} en blanco, así que esta tarea aún no cuenta. Vuelve a Mi racha y repítela.</p>`;
    }
    botonesFinales = `<a href="racha.html${celebrar ? "?celebrar=1" : ""}" class="btn btn-primario">🔥 Volver a mi racha</a>`;
    if (CLAVE_PLAN) {
      botonesFinales += `<a href="plan.html" class="btn btn-secundario">📅 Volver a Mi plan</a>`;
    }
  }

  // Nota SIEMPRE sobre 10 y con los fallos restando (como en el examen): cada fallo quita 1/3
  // de acierto y los blancos ni suman ni restan. Para aprobar el examen hacen falta 12 netas de 30 = un 4.
  const netas = aciertos - errores / 3;
  const notaSobre10 = Math.max(0, total ? (netas / total) * 10 : 0);
  const llega = notaSobre10 >= 4;
  const bloqueNota = `
      <div class="nota-final" style="font-size:2.2rem;font-weight:800;color:${llega ? "var(--verde)" : "var(--rojo)"}">
        ${notaSobre10.toFixed(1).replace(".", ",")} / 10
      </div>
      <p style="font-weight:700;margin:4px 0 10px">${llega ? "✅ Llegas al 4 que necesitas (12 netas de 30)" : "❌ Aún no llegas al 4 que necesitas (12 netas de 30)"}</p>
      <div class="resumen-nota">
        <div class="stat-mini aciertos"><span class="num">${aciertos}</span>Aciertos</div>
        <div class="stat-mini blancos"><span class="num">${blancos}</span>En blanco</div>
        <div class="stat-mini errores"><span class="num">${errores}</span>Fallos</div>
      </div>
      <p class="subtitulo" style="margin-bottom:6px">Netas: ${aciertos} − ${errores}/3 = ${netas.toFixed(2).replace(".", ",")} de ${total}. Cada fallo resta 1/3; los blancos ni suman ni restan.</p>
    `;

  document.getElementById("zona-quiz").innerHTML = `
    <div class="quiz-barra"><div style="width:100%"></div></div>
    <div class="pregunta-caja resultado-final">
      <p style="font-size:1.1rem;font-weight:700;margin:8px 0 4px">${aciertos} de ${total} correctas (${pct}%)</p>
      ${terminadoAntes && terminadoAntes.hechas < terminadoAntes.total ? `<p class="subtitulo" style="margin-bottom:6px">Terminaste antes: la nota cuenta solo las ${terminadoAntes.hechas} preguntas que hiciste (de ${terminadoAntes.total}). La próxima vez empezarás por las que aún no has hecho.</p>` : ""}
      ${bloqueNota}
      ${bloqueRacha}
      ${bloquePlan}
      <p class="subtitulo">${
        pct >= 80 ? "¡Excelente trabajo! 🎉" : pct >= 50 ? "Vas por buen camino, sigue practicando 💪" : "Repasa este tema con calma, tú puedes 🙂"
      }</p>
      <div style="display:flex; gap:12px; justify-content:center; margin-top:20px; flex-wrap:wrap">
        ${botonesFinales}
      </div>
    </div>
  `;
}
