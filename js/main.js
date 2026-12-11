/* =========================================================
   Adailton Campos Advocacia — comportamento do site
   ========================================================= */

/* EDITAR: número oficial do WhatsApp, só dígitos, com 55 + DDD.
   Exemplo: "5511912345678" */
const WHATSAPP_NUMERO = "5598984487307";

/* Mensagem que já aparece escrita ao abrir a conversa */
const WHATSAPP_MENSAGEM =
  "Olá! Gostaria de obter uma orientação jurídica sobre uma situação envolvendo leilão de imóvel.";

(function () {
  "use strict";

  /* ---------- Links do WhatsApp ---------- */
  const linkWhatsapp =
    "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(WHATSAPP_MENSAGEM);

  document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
    a.href = linkWhatsapp;
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Cabeçalho ao rolar ---------- */
  const topo = document.getElementById("topo");
  const flutuante = document.querySelector(".flutuante");
  const heroi = document.getElementById("inicio");

  function aoRolar() {
    const y = window.scrollY;
    topo.classList.toggle("rolado", y > 20);
    flutuante.classList.toggle("visivel", y > heroi.offsetHeight * 0.6);
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ---------- Menu no celular ---------- */
  const botao = document.querySelector(".menu-botao");
  const menu = document.getElementById("menu");

  function alternarMenu(abrir) {
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("aberto", abrir);
    document.body.classList.toggle("menu-aberto", abrir);
  }

  botao.addEventListener("click", function () {
    alternarMenu(botao.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { alternarMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("aberto")) {
      alternarMenu(false);
      botao.focus();
    }
  });
  window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) {
    if (m.matches) alternarMenu(false);
  });

  /* ---------- Destaque da seção atual no menu ---------- */
  const linksMenu = Array.from(menu.querySelectorAll("ul a"));
  const secoes = linksMenu
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observaSecao = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        linksMenu.forEach(function (a) {
          const ativo = a.getAttribute("href") === "#" + entrada.target.id;
          a.classList.toggle("ativo", ativo);
          if (ativo) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach(function (s) { observaSecao.observe(s); });

    /* ---------- Entrada dos elementos ao rolar ---------- */
    const observaEntrada = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          obs.unobserve(entrada.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    document.querySelectorAll(".revelar").forEach(function (el) { observaEntrada.observe(el); });
  } else {
    document.querySelectorAll(".revelar").forEach(function (el) { el.classList.add("visivel"); });
  }

  /* ---------- Perguntas frequentes: uma aberta por vez ---------- */
  const perguntas = document.querySelectorAll(".faq details");
  perguntas.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      perguntas.forEach(function (outra) { if (outra !== d) outra.open = false; });
    });
  });

  /* ---------- Ano no rodapé ---------- */
  document.getElementById("ano").textContent = new Date().getFullYear();
})();
