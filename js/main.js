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

  /* libera os efeitos de entrada do CSS */
  document.documentElement.classList.add("pronto");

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

  /* ---------- Vídeo da abertura ---------- */
  const video = document.querySelector("video.heroi__fundo");
  if (video) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.removeAttribute("autoplay");
      video.pause();
    } else {
      const INICIO = 3.2; /* antes disso a estátua está fora de foco */
      video.loop = false;
      video.playbackRate = video.defaultPlaybackRate = 0.75;
      video.addEventListener("timeupdate", function () {
        video.classList.toggle("recomecando", video.duration - video.currentTime < 0.6);
      });
      video.addEventListener("ended", function () {
        video.currentTime = INICIO;
        video.play().catch(function () {});
      });
    }
  }

  /* ---------- Títulos: palavras surgem uma a uma ---------- */
  function separarPalavras(titulo) {
    const palavras = [];
    const textos = [];
    const leitor = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
    while (leitor.nextNode()) textos.push(leitor.currentNode);

    textos.forEach(function (no) {
      const partes = document.createDocumentFragment();
      no.textContent.split(/(\s+)/).forEach(function (parte) {
        if (!parte) return;
        if (!parte.trim()) { partes.append(parte); return; }
        const span = document.createElement("span");
        span.className = "palavra";
        span.textContent = parte;
        palavras.push(span);
        partes.append(span);
      });
      no.replaceWith(partes);
    });
    return palavras;
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    /* Abertura: começa sozinha ao carregar a página */
    const tituloHeroi = document.getElementById("titulo-heroi");
    separarPalavras(tituloHeroi).forEach(function (palavra, i) {
      palavra.style.animationDelay = i * 0.09 + "s";
    });
    tituloHeroi.classList.add("em-palavras");

    /* Seções: acompanham a rolagem, para baixo e para cima */
    const titulos = Array.from(document.querySelectorAll(".revelar > h2")).map(function (h2) {
      h2.classList.add("em-palavras");
      h2.parentElement.classList.add("revelar--titulo");
      return { h2: h2, palavras: separarPalavras(h2) };
    });

    const SOBREPOSICAO = 2; /* quantas palavras surgem ao mesmo tempo */
    let agendado = false;

    function pintarTitulos() {
      agendado = false;
      const altura = window.innerHeight;
      const restante = document.documentElement.scrollHeight - altura - window.scrollY;
      const topos = titulos.map(function (t) { return t.h2.getBoundingClientRect().top; });

      titulos.forEach(function (t, n) {
        const inicio = altura * 0.95;
        /* perto do fim da página o título pode não subir até o ponto ideal */
        const fim = Math.min(inicio - 1, Math.max(altura * 0.55, topos[n] - restante));
        const progresso = (inicio - topos[n]) / (inicio - fim);
        const passos = t.palavras.length - 1 + SOBREPOSICAO;
        t.palavras.forEach(function (palavra, i) {
          const v = Math.min(1, Math.max(0, (progresso * passos - i) / SOBREPOSICAO));
          palavra.style.opacity = v.toFixed(3);
          palavra.style.transform = v === 1 ? "none" : "translateY(" + ((1 - v) * 0.35).toFixed(3) + "em)";
        });
      });
    }
    function agendarTitulos() {
      if (agendado) return;
      agendado = true;
      window.requestAnimationFrame(pintarTitulos);
    }
    window.addEventListener("scroll", agendarTitulos, { passive: true });
    window.addEventListener("resize", agendarTitulos);
    window.addEventListener("load", agendarTitulos);
    pintarTitulos();
  }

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
