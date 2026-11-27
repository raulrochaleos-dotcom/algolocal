/* ==========================================================================
   main.js — Comportamiento del sitio ALGOLOCAL
   Sin dependencias. Cada función hace una sola cosa.
   ========================================================================== */

(function () {
  "use strict";

  // Marca que hay JS para activar efectos progresivos (ver .js .reveal en base.css).
  // main.js se carga con defer, antes de pintar el contenido de abajo.
  document.documentElement.classList.add("js");

  var LOADER_MIN_MS = 600;   // evita parpadeo si todo carga al instante
  var LOADER_MAX_MS = 2500;  // nunca dura más que esto

  var INSTAGRAM_EMBED_SRC = "https://www.instagram.com/embed.js";

  /**
   * Loader: espera a que la página y las fuentes carguen, con un mínimo para
   * que no parpadee y un máximo para que nunca haga esperar de más.
   */
  function initLoader() {
    var loader = document.getElementById("loader");
    if (!loader) return;

    var root = document.documentElement;
    var start = Date.now();
    var closed = false;
    root.classList.add("is-loading");

    function close() {
      if (closed) return;
      closed = true;
      var wait = Math.max(0, LOADER_MIN_MS - (Date.now() - start));
      setTimeout(function () {
        loader.classList.add("is-done");
        loader.setAttribute("aria-hidden", "true");
        root.classList.remove("is-loading");
      }, wait);
    }

    var pageLoaded = new Promise(function (resolve) {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });
    var fontsLoaded = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

    Promise.all([pageLoaded, fontsLoaded]).then(close, close);
    setTimeout(close, LOADER_MAX_MS);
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

  /** Mantiene el año del pie de página actualizado. */
  function updateYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initLoader();

  document.addEventListener("DOMContentLoaded", function () {
    revealOnScroll();
    lazyLoadInstagram();
    updateYear();
  });
})();
