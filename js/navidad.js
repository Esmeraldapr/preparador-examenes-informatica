// 🎄 Navidad (11-dic-2026, Esmeralda): hasta el 6 de enero de 2027 (incluido) el logo de entrada
// es el muñeco de nieve (img/navidad-ui1.png), y la portada y la entrada tienen nieve suave. El 7 de enero vuelve todo solo.
(function () {
  const hoy = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(new Date());
  if (hoy > "2027-01-06") return;
  const pagina = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const conNieve = ["", "index.html", "login.html", "restablecer.html"].includes(pagina);

  function aplicar() {
    document.querySelectorAll("img.logo-img").forEach((img) => {
      img.src = "img/navidad-ui1.png";
      img.alt = "Muñeco de nieve navideño";
      img.style.width = "210px";
      img.style.height = "140px";
      img.style.borderRadius = "14px";
    });
    if (pagina === "" || pagina === "index.html") {
      const h1 = document.querySelector(".contenedor h1");
      if (h1 && !document.getElementById("nav-felicitacion")) {
        const d = document.createElement("div");
        d.id = "nav-felicitacion";
        d.style.cssText = "display:flex;align-items:center;gap:14px;margin:0 0 14px;padding:10px 14px;border-radius:16px;background:#fff5f5;border:1.5px solid #fecaca;";
        d.innerHTML = '<img src="img/navidad-ui1.png" alt="" width="105" height="70" style="flex:none;border-radius:10px">' +
          '<div><strong style="color:#b91c1c">¡Felices fiestas! 🎄</strong><br><span style="color:#7f1d1d;font-size:.92rem">' + (hoy >= "2027-01-01" ? "¡Feliz 2027! Empezamos el 2.º trimestre con buen pie." : hoy >= "2026-12-14" ? "¡Exámenes terminados! Disfruta de las vacaciones." : hoy === "2026-12-13" ? "¡Exámenes terminados! A disfrutar." : "Mucho ánimo con los exámenes.") + '</span></div>';
        h1.parentNode.insertBefore(d, h1);
      }
    }
    if (!conNieve || matchMedia("(prefers-reduced-motion: reduce)").matches || document.getElementById("nav-nieve")) return;
    const st = document.createElement("style");
    st.textContent = "#nav-nieve{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}" +
      "#nav-nieve span{position:absolute;top:-30px;color:#fff;text-shadow:0 0 4px rgba(120,160,220,.9);animation:navCae linear infinite;opacity:.85}" +
      "@keyframes navCae{to{transform:translateY(110vh) rotate(180deg)}}";
    document.head.appendChild(st);
    const capa = document.createElement("div");
    capa.id = "nav-nieve";
    capa.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("span");
      s.textContent = "❄";
      s.style.left = Math.random() * 100 + "vw";
      s.style.fontSize = 10 + Math.random() * 12 + "px";
      s.style.animationDuration = 9 + Math.random() * 10 + "s";
      s.style.animationDelay = -Math.random() * 18 + "s";
      capa.appendChild(s);
    }
    document.body.appendChild(capa);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", aplicar);
  else aplicar();
})();
