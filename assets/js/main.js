/* ==========================================================================
   main.js — Comportamiento del sitio ALGOLOCAL
   Sin dependencias. Cada función hace una sola cosa.
   ========================================================================== */

(function () {
  "use strict";

  // Marca que hay JS para activar efectos progresivos (ver .js .reveal en base.css).
  // main.js se carga con defer, antes de pintar el contenido de abajo.
  document.documentElement.classList.add("js");

  var SHAPES = ["circle", "square", "triangle", "diamond", "pentagon", "hexagon"];
  var SHAPES_START_MS = 1600;  // en cuanto caen los cuatro puntos (sin esperar al logotipo)
  var SHAPES_EVERY_MS = 1300;  // un cambio de figura cada tanto

  var INSTAGRAM_EMBED_SRC = "https://www.instagram.com/embed.js";

  /**
   * Portada: un punto a la vez cambia de figura. Cambian por rondas: en cada
   * ronda los 4 puntos cambian una vez, en un orden al azar, así ninguno se
   * repite hasta que hayan cambiado todos (y la ronda nueva no empieza con el
   * último de la anterior). La figura es al azar, pero se elige entre las que
   * no tiene ningún otro punto, para que las 4 se vean lo más variadas posible.
   * Se pausa si la portada no está en pantalla o la pestaña está oculta.
   */
  function heroShapes() {
    var dots = document.querySelectorAll(".dots--shapes .dots__dot");
    if (!dots.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var queue = [];
    var last = -1;
    var visible = true;

    function shapeOf(dot) {
      return dot.getAttribute("data-shape") || "circle";
    }

    // Figura nueva para el punto i: de preferencia una que no tenga ningún
    // otro punto (así las 4 quedan distintas); nunca la que ya tiene.
    function freshShape(i) {
      var used = [];
      for (var k = 0; k < dots.length; k++) used.push(shapeOf(dots[k]));
      var mine = used[i];
      var free = SHAPES.filter(function (sh) { return used.indexOf(sh) === -1; });
      var pool = free.length ? free : SHAPES.filter(function (sh) { return sh !== mine; });
      return pool[Math.floor(Math.random() * pool.length)];
    }

    // Orden al azar de los 4 puntos (Fisher–Yates)
    function newRound() {
      var order = [];
      for (var k = 0; k < dots.length; k++) order.push(k);
      for (var j = order.length - 1; j > 0; j--) {
        var r = Math.floor(Math.random() * (j + 1));
        var tmp = order[j]; order[j] = order[r]; order[r] = tmp;
      }
      if (order[0] === last) order.push(order.shift());
      return order;
    }

    function step() {
      if (!visible || document.hidden) return;
      if (!queue.length) queue = newRound();
      var i = queue.shift();
      dots[i].setAttribute("data-shape", freshShape(i));
      last = i;
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(dots[0].parentNode);
    }

    setTimeout(function () {
      step();
      setInterval(step, SHAPES_EVERY_MS);
    }, SHAPES_START_MS);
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

  /**
   * Si la persona pidió menos movimiento, los videos de fondo en loop
   * (autoplay) se detienen y se queda su póster.
   */
  function respectReducedMotion() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("video[autoplay]").forEach(function (v) {
      v.removeAttribute("autoplay");
      v.pause();
    });
  }

  /**
   * "DOCUMENTAL" gigante: por donde pasa el cursor, las letras se pintan de
   * rojo ALGOLOCAL. Solo con mouse.
   */
  function colorSpotlight() {
    var els = document.querySelectorAll("[data-spotlight]");
    if (!els.length || !window.matchMedia("(hover: hover)").matches) return;

    els.forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
        el.classList.add("is-lit");
      });
      el.addEventListener("pointerleave", function () {
        el.classList.remove("is-lit");
      });
    });
  }

  /**
   * Menú a pantalla completa (partials/menu.html): abrir/cerrar con el botón,
   * con Esc o al elegir una opción. Marca la página actual y devuelve el foco
   * al botón al cerrar.
   */
  function initMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.querySelector("[data-menu]");
    if (!toggle || !menu) return;

    var here = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    menu.querySelectorAll("a[href^='/']").forEach(function (a) {
      if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    });

    function open() {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("has-menu-open");
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
      var first = menu.querySelector("a");
      if (first) first.focus();
    }

    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.documentElement.classList.remove("has-menu-open");
      menu.hidden = true;
      toggle.focus();
    }

    // Al bajar, el botón se va; al subir (o arriba del todo), regresa
    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (menu.hidden && Math.abs(y - lastY) > 4) {
        toggle.classList.toggle("is-away", y > lastY && y > 40);
      }
      lastY = y;
    }, { passive: true });

    toggle.addEventListener("click", function () {
      if (menu.hidden) { open(); } else { close(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) close();
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });
  }

  /**
   * /contacto: encuesta breve. Sitio estático (sin servidor), así que al
   * enviar se arma un correo con las respuestas y se abre la app de correo.
   */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var error = form.querySelector("[data-form-error]");
    var TO = "contacto@algolocal.mx";
    preselectService(form);

    form.addEventListener("input", function () {
      syncRequireOne(form);
      if (error) error.hidden = true;
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      syncRequireOne(form);
      if (!form.checkValidity()) {
        if (error) error.hidden = false;
        var bad = form.querySelector(":invalid");
        if (bad) bad.focus();
        return;
      }
      var d = new FormData(form);
      var body = [
        "Nombre: " + d.get("nombre"),
        "Contacto: " + d.get("contacto"),
        "",
        "Descripción de la empresa:",
        d.get("descripcion"),
        "",
        "Servicios: " + d.getAll("servicios").join(", "),
        "Número de trabajadores: " + d.get("trabajadores"),
        "Facturación anual (MXN): " + d.get("facturacion")
      ].join("\n");
      var subject = "Proyecto con ALGOLOCAL · " + d.get("nombre");
      window.location.href = "mailto:" + TO +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /** /contacto?servicio=…: deja marcado ese servicio en la encuesta. */
  function preselectService(form) {
    var wanted = new URLSearchParams(window.location.search).get("servicio");
    if (!wanted) return;
    form.querySelectorAll('input[name="servicios"]').forEach(function (box) {
      if (box.value === wanted) box.checked = true;
    });
  }

  /** En grupos de casillas [data-require-one], exige marcar al menos una. */
  function syncRequireOne(form) {
    form.querySelectorAll("[data-require-one]").forEach(function (group) {
      var boxes = group.querySelectorAll("input[type=checkbox]");
      var any = Array.prototype.some.call(boxes, function (b) { return b.checked; });
      boxes[0].setCustomValidity(any ? "" : "Elige al menos una opción.");
    });
  }

  /** /servicios: los cuatro círculos flotan despacio por su espacio y rebotan
      en las orillas y entre ellos. Se detienen al pasarles el cursor. */
  function floatingCircles() {
    var box = document.querySelector("[data-svc-float]");
    if (!box) return;
    var items = Array.prototype.slice.call(box.querySelectorAll(".svc-map__item"));
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var W, H;
    var SPEED = 26; // px por segundo
    var starts = [[0.12, 0.04], [0.82, 0.18], [0.22, 0.92], [0.9, 0.78]];

    var bodies = items.map(function (el, i) {
      var a = Math.random() * Math.PI * 2;
      return { el: el, x: 0, y: 0, vx: Math.cos(a) * SPEED, vy: Math.sin(a) * SPEED,
        w: 0, h: 0, r: 0, held: false, start: starts[i % starts.length] };
    });

    function measure(first) {
      W = box.clientWidth;
      H = box.clientHeight;
      bodies.forEach(function (b) {
        b.w = b.el.offsetWidth;
        b.h = b.el.offsetHeight;
        b.r = b.el.querySelector(".svc-map__dot").offsetWidth / 2;
        if (first) {
          b.x = b.start[0] * Math.max(0, W - b.w);
          b.y = b.start[1] * Math.max(0, H - b.h);
        }
        b.x = Math.min(Math.max(0, b.x), Math.max(0, W - b.w));
        b.y = Math.min(Math.max(0, b.y), Math.max(0, H - b.h));
      });
    }

    function paint() {
      bodies.forEach(function (b) {
        b.el.style.transform = "translate(" + b.x.toFixed(1) + "px," + b.y.toFixed(1) + "px)";
      });
    }

    function collide(a, b) {
      // Centros de los círculos (no de la etiqueta)
      var ax = a.x + a.w / 2, ay = a.y + a.r, bx = b.x + b.w / 2, by = b.y + b.r;
      var dx = bx - ax, dy = by - ay, dist = Math.hypot(dx, dy), min = a.r + b.r + 48; // aire para que no se encimen las etiquetas
      if (!dist || dist >= min) return;
      var nx = dx / dist, ny = dy / dist, push = (min - dist) / 2;
      a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      var rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (rel > 0) {
        a.vx -= rel * nx; a.vy -= rel * ny; b.vx += rel * nx; b.vy += rel * ny;
      }
    }

    function step(dt) {
      bodies.forEach(function (b) {
        if (b.held) return;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx); }
        if (b.x > W - b.w) { b.x = W - b.w; b.vx = -Math.abs(b.vx); }
        if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy); }
        if (b.y > H - b.h) { b.y = H - b.h; b.vy = -Math.abs(b.vy); }
      });
      for (var i = 0; i < bodies.length; i++) {
        for (var j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j]);
      }
      // Velocidad constante: que floten, sin acelerarse con los choques
      bodies.forEach(function (b) {
        var v = Math.hypot(b.vx, b.vy) || 1;
        b.vx = b.vx / v * SPEED; b.vy = b.vy / v * SPEED;
      });
    }

    measure(true);
    paint();
    window.addEventListener("resize", function () { measure(false); paint(); });
    if (reduce) return;

    bodies.forEach(function (b) {
      b.el.addEventListener("pointerenter", function () { b.held = true; });
      b.el.addEventListener("pointerleave", function () { b.held = false; });
    });

    var visible = true, last = 0;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(box);
    }
    function loop(t) {
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      if (visible && !document.hidden) { step(dt); paint(); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /** /servicios: al tocar un círculo, su servicio se abre encima de la página,
      creciendo desde el círculo. Se cierra con "Cerrar", Esc o el botón de atrás. */
  function servicePanels() {
    var panels = document.querySelectorAll("[data-svc-panel]");
    if (!panels.length) return;
    var current = null;
    var root = document.documentElement;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    panels.forEach(function (panel) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "svc__close";
      btn.textContent = "Cerrar";
      btn.addEventListener("click", function () { close(true); });
      panel.prepend(btn);
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
    });

    function open(panel, ox, oy, push) {
      if (current) close(false);
      current = panel;
      panel.style.setProperty("--ox", ox + "px");
      panel.style.setProperty("--oy", oy + "px");
      panel.classList.add("is-open");
      panel.scrollTop = 0;
      root.classList.add("has-svc-open");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { panel.classList.add("is-revealed"); });
      });
      panel.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
      if (push) history.pushState({ svc: panel.id }, "", "#" + panel.id);
      panel.querySelector(".svc__close").focus({ preventScroll: true });
    }

    function close(fromUser) {
      var panel = current;
      if (!panel) return;
      current = null;
      panel.classList.remove("is-revealed");
      root.classList.remove("has-svc-open");
      setTimeout(function () {
        if (current !== panel) panel.classList.remove("is-open");
      }, reduce ? 0 : 700);
      if (fromUser) {
        if (history.state && history.state.svc) { history.back(); }
        else { history.replaceState(null, "", location.pathname); }
      }
    }

    document.querySelectorAll(".svc-map__item").forEach(function (link) {
      link.addEventListener("click", function (e) {
        var panel = document.getElementById(link.getAttribute("href").slice(1));
        if (!panel) return;
        e.preventDefault();
        var dot = link.querySelector(".svc-map__dot").getBoundingClientRect();
        open(panel, dot.left + dot.width / 2, dot.top + dot.height / 2, true);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && current) close(true);
    });

    window.addEventListener("popstate", function () {
      var id = location.hash.slice(1);
      var panel = id && document.getElementById(id);
      if (panel && panel.hasAttribute("data-svc-panel")) {
        open(panel, innerWidth / 2, innerHeight / 2, false);
      } else if (current) {
        close(false);
      }
    });

    // Link directo: /servicios#documental abre ese servicio
    var start = location.hash.slice(1);
    var first = start && document.getElementById(start);
    if (first && first.hasAttribute("data-svc-panel")) {
      open(first, innerWidth / 2, innerHeight / 2, false);
    }
  }

  /** Mantiene el año del pie de página actualizado. */
  function updateYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    heroShapes();
    respectReducedMotion();
    colorSpotlight();
    initContactForm();
    floatingCircles();
    servicePanels();
    revealOnScroll();
    lazyLoadInstagram();
    initVideoSound();
    playOnView();
    updateYear();
  });
})();
