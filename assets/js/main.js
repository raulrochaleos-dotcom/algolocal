/* ==========================================================================
   main.js — Comportamiento del sitio ALGOLOCAL
   Sin dependencias. Cada función hace una sola cosa.
   ========================================================================== */

(function () {
  "use strict";

  // Marca que hay JS para activar efectos progresivos (ver .js .reveal en base.css).
  // main.js se carga con defer, antes de pintar el contenido de abajo.
  document.documentElement.classList.add("js");

  var LOADER_MIN_MS = 600;   // latido mínimo, para que no parpadee
  var LOADER_MAX_MS = 2500;  // latido máximo, aunque algo siga cargando

  var INSTAGRAM_EMBED_SRC = "https://www.instagram.com/embed.js";

  /**
   * Portada: los puntos laten mientras carga la página y las fuentes, con un
   * mínimo para que no parpadee y un máximo para no alargarlo. No oculta nada:
   * la portada se queda y se recorre con el scroll normal.
   */
  function initHeroLoading() {
    var hero = document.getElementById("hero");
    if (!hero) return;

    var start = Date.now();
    var done = false;

    // Se detiene al terminar el ciclo en curso del último punto, para que el
    // latido lento no se corte a la mitad.
    var lastDot = hero.querySelector(".dots__dot:nth-child(3)");

    function stop() {
      hero.classList.add("is-loaded");
    }

    function finish() {
      if (done) return;
      done = true;
      var wait = Math.max(0, LOADER_MIN_MS - (Date.now() - start));
      setTimeout(function () {
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!lastDot || reduce) return stop();
        lastDot.addEventListener("animationiteration", stop, { once: true });
      }, wait);
    }

    var pageLoaded = new Promise(function (resolve) {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });
    var fontsLoaded = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

    Promise.all([pageLoaded, fontsLoaded]).then(finish, finish);
    setTimeout(finish, LOADER_MAX_MS);
  }

  /**
   * Carga el script oficial de Instagram solo cuando los reels están por
   * entrar en pantalla. Así la portada carga ligera y rápida.
   */
  function lazyLoadInstagram() {
    var reels = document.querySelectorAll(".instagram-media");
    if (!reels.length) return;

    var loaded = false;
    function load() {
      if (loaded) return;
      loaded = true;
      var script = document.createElement("script");
      script.src = INSTAGRAM_EMBED_SRC;
      script.async = true;
      document.body.appendChild(script);
    }

    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            load();
            observer.disconnect();
          }
        });
      },
      { rootMargin: "600px 0px" }
    );

    reels.forEach(function (reel) {
      observer.observe(reel);
    });
  }

  /**
   * Aparición sutil de secciones al hacer scroll.
   * Si el usuario pidió menos movimiento, se muestra todo de inmediato.
   */
  function revealOnScroll() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /**
   * Documental a pantalla completa: al pulsar "Ver con sonido" se recarga el
   * video de YouTube con sonido y controles, completo (sin recorte).
   */
  function initVideoSound() {
    var boxes = document.querySelectorAll("[data-video-full]");
    boxes.forEach(function (box) {
      var button = box.querySelector("[data-video-sound]");
      var frame = box.querySelector("iframe");
      var id = box.getAttribute("data-youtube-id");
      if (!button || !frame || !id) return;

      button.addEventListener("click", function () {
        frame.src = "https://www.youtube-nocookie.com/embed/" + id +
          "?autoplay=1&controls=1&playsinline=1&rel=0";
        frame.removeAttribute("tabindex");
        box.classList.add("is-sound");
        frame.focus();
      });
    });
  }

  /**
   * Logos animados de clientes: se reproducen una vez cuando entran en
   * pantalla y se quedan en el último cuadro. Con movimiento reducido se
   * muestra solo el logo final (poster).
   */
  function playOnView() {
    var videos = document.querySelectorAll("video[data-play-on-view]");
    if (!videos.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var video = entry.target;
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
          observer.unobserve(video);
        });
      },
      { threshold: 0.6 }
    );

    videos.forEach(function (v) { observer.observe(v); });
  }

  /** Mantiene el año del pie de página actualizado. */
  function updateYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initHeroLoading();

  document.addEventListener("DOMContentLoaded", function () {
    revealOnScroll();
    lazyLoadInstagram();
    initVideoSound();
    playOnView();
    updateYear();
  });
})();
