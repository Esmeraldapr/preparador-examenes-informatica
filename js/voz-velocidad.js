/* Velocidad de la voz para simuladores y animaciones.
   Usa la misma velocidad guardada que el botón 🔊 del resto de la web
   (localStorage "velocidadLecturaWeb") y pone un selector flotante abajo a la derecha.
   Cualquier speechSynthesis.speak() de la página pasa a usar esa velocidad. */
(function () {
  if (!window.speechSynthesis) return;
  var CLAVE = "velocidadLecturaWeb";
  function leer() {
    try { return parseFloat(localStorage.getItem(CLAVE)) || 1; } catch (e) { return 1; }
  }
  var vel = leer();
  var hablarOriginal = speechSynthesis.speak.bind(speechSynthesis);
  try {
    speechSynthesis.speak = function (u) {
      try { u.rate = vel; } catch (e) {}
      return hablarOriginal(u);
    };
  } catch (e) {}

  function crear() {
    if (document.getElementById("vv-control")) return;
    var st = document.createElement("style");
    st.textContent =
      "#vv-control{position:fixed;bottom:14px;right:14px;z-index:9999;display:flex;align-items:center;gap:6px;" +
      "background:rgba(43,36,80,.92);color:#fff;padding:6px 10px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.25);" +
      "font:600 .85rem system-ui,sans-serif}" +
      "#vv-control select{border:none;background:rgba(255,255,255,.18);color:#fff;font-size:.85rem;border-radius:999px;padding:4px 8px;cursor:pointer}" +
      "#vv-control select option{color:#2b2450}";
    document.head.appendChild(st);
    var c = document.createElement("div");
    c.id = "vv-control";
    c.title = "Velocidad de la voz";
    c.innerHTML = '<span aria-hidden="true">🔊</span><select aria-label="Velocidad de la voz">' +
      '<option value="0.75">0.75×</option><option value="1">1× (normal)</option>' +
      '<option value="1.25">1.25×</option><option value="1.5">1.5×</option>' +
      '<option value="1.75">1.75×</option><option value="2">2×</option></select>';
    document.body.appendChild(c);
    var s = c.querySelector("select");
    s.value = String(vel);
    if (s.value === "") { s.value = "1"; }
    s.addEventListener("change", function () {
      vel = parseFloat(s.value) || 1;
      try { localStorage.setItem(CLAVE, String(vel)); } catch (e) {}
      // Si estaba hablando, no se corta: la nueva velocidad vale desde la siguiente frase.
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", crear);
  else crear();
})();
