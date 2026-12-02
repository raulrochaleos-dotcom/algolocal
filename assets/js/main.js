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
   * Galería de loops (muchos videos en una página): cada video corre solo
   * mientras se ve y se pausa al salir de pantalla. Con preload="none", el
   * archivo se descarga hasta la primera vez que aparece.
   */
  function playWhileVisible() {
    var videos = document.querySelectorAll("video[data-play-visible]");
    if (!videos.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var video = entry.target;
          if (entry.isIntersecting) {
            var p = video.play();
            if (p && p.catch) p.catch(function () {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    videos.forEach(function (v) { observer.observe(v); });
  }

  /**
   * Portadas con video a pantalla completa (data-autoplay-always): se reproducen
   * solas y sin sonido para todos, con un botón para pausar. Se pausan al salir
   * de pantalla. Si el navegador bloquea el autoplay (por ejemplo, el modo de
   * bajo consumo del iPhone), en Safari se cambia por un <img> con el mismo
   * MP4: Safari lo reproduce como imagen animada.
   */
  function heroAutoplay() {
    document.querySelectorAll("video[data-autoplay-always]").forEach(setupAutoplayVideo);
  }

  function isWebKitSafari() {
    var ua = navigator.userAgent;
    return /AppleWebKit/.test(ua) && (!/Chrome|Chromium|Android|Edg\//.test(ua) || /CriOS|FxiOS|EdgiOS/.test(ua));
  }

  function setupAutoplayVideo(video) {
    var wrap = video.parentNode;
    var toggle = wrap.querySelector("[data-video-toggle]");
    var userPaused = false;

    if (video.dataset.posterPortrait && window.matchMedia("(orientation: portrait)").matches) {
      video.poster = video.dataset.posterPortrait;
    }
    video.muted = true;

    function swapToImage() {
      if (!isWebKitSafari() || !video.parentNode) return;
      var img = document.createElement("img");
      img.className = video.className;
      img.src = video.currentSrc || video.querySelector("source:last-of-type").src;
      img.alt = video.getAttribute("aria-label") || "";
      if (video.getAttribute("aria-hidden") === "true") img.setAttribute("aria-hidden", "true");
      wrap.replaceChild(img, video);
      if (toggle) toggle.hidden = true;
    }

    function play() {
      var p = video.play();
      if (p && p.catch) {
        p.catch(function (err) {
          if (err && err.name === "NotAllowedError") swapToImage();
        });
      }
    }

    function setLabel() {
      if (!toggle) return;
      toggle.textContent = userPaused ? "Reproducir" : "Pausar";
      toggle.setAttribute("aria-pressed", userPaused ? "true" : "false");
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        userPaused = !userPaused;
        if (userPaused) video.pause(); else play();
        setLabel();
      });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (userPaused) return;
          if (entry.isIntersecting) play(); else video.pause();
        });
      }, { threshold: 0.2 }).observe(wrap);
    } else {
      play();
    }
  }

  /**
   * Si la persona pidió menos movimiento, los videos de fondo en loop
   * (autoplay) se detienen y se queda su póster.
   */
  function respectReducedMotion() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // La portada que pidió Raúl que se reproduzca sola (data-autoplay-always)
    // sigue corriendo; tiene su botón para pausar.
    document.querySelectorAll("video[autoplay]:not([data-autoplay-always])").forEach(function (v) {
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

    // Con teclado, el foco va al primer enlace (y se ve su contorno). Con mouse
    // o dedo, el foco va al menú completo, sin contorno: Safari pintaba un
    // recuadro azul en "Proyectos" al abrir el menú con un clic.
    function open(fromKeyboard) {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("has-menu-open");
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
      var first = menu.querySelector("a");
      if (fromKeyboard && first) first.focus();
      else menu.focus({ preventScroll: true });
    }

    function close(fromKeyboard) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.documentElement.classList.remove("has-menu-open");
      menu.hidden = true;
      if (fromKeyboard) toggle.focus();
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

    // Enter o Espacio sobre el botón disparan un clic con detail = 0
    toggle.addEventListener("click", function (e) {
      var fromKeyboard = e.detail === 0;
      if (menu.hidden) { open(fromKeyboard); } else { close(fromKeyboard); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) close(true);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) close(false);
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
        "Correo: " + d.get("correo"),
        "WhatsApp: " + (d.get("whatsapp") || "—"),
        "",
        "¿A qué se dedica la empresa?",
        d.get("descripcion"),
        "",
        "Objetivo: " + d.getAll("objetivos").join(", "),
        "Servicios: " + d.getAll("servicios").join(", "),
        "Número de trabajadores: " + d.get("trabajadores"),
        "Facturación anual (MXN): " + d.get("facturacion")
      ].join("\n");
      var subject = "Proyecto con ALGOLOCAL · " + d.get("nombre");
      window.location.href = "mailto:" + TO +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      showDone(form);
    });
  }

  /** Al enviar: se oculta la encuesta y aparece el mensaje de lista de espera. */
  function showDone(form) {
    var done = document.querySelector("[data-form-done]");
    if (!done) return;
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ behavior: "smooth", block: "center" });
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

  /** /servicios: física de los cuatro círculos.
      - Flotan sin gravedad, como en el espacio; cada uno tiene masa (según su área).
      - Rebotan en las paredes y entre ellos con choques elásticos: la dirección
        de salida depende del ángulo y la velocidad del golpe.
      - Se pueden agarrar y aventar (con el mouse o el dedo). Un toque sin
        arrastrar abre el servicio.
      - Después de un aventón frenan poco a poco hasta su velocidad de crucero. */
  function floatingCircles() {
    var box = document.querySelector("[data-svc-float]");
    if (!box) return;
    var items = Array.prototype.slice.call(box.querySelectorAll(".svc-map__item"));
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var CRUISE = 34;      // px/s: velocidad a la que flotan
    var MAX = 1400;       // px/s: tope al aventarlos
    var DRAG = 0.9;       // qué tan rápido regresan a la velocidad de crucero
    var RESTITUTION = 1;  // 1 = choque perfectamente elástico
    var W = 0, H = 0;
    var starts = [[0.2, 0.25], [0.78, 0.3], [0.3, 0.78], [0.72, 0.75]];

    var bodies = items.map(function (el, i) {
      var a = Math.random() * Math.PI * 2;
      return { el: el, x: 0, y: 0, r: 0, m: 1, vx: Math.cos(a) * CRUISE, vy: Math.sin(a) * CRUISE,
        grab: null, start: starts[i % starts.length] };
    });

    var placed = false;
    function measure() {
      W = box.clientWidth;
      H = box.clientHeight;
      var r = (items[0] && items[0].offsetWidth / 2) || 0;
      // Si el espacio todavía no tiene tamaño (CSS sin cargar), esperar
      if (!r || W < 2 * r || H < 2 * r) return false;
      bodies.forEach(function (b) {
        b.r = b.el.offsetWidth / 2;
        b.m = b.r * b.r;
        if (!placed) {
          b.x = b.r + b.start[0] * (W - 2 * b.r);
          b.y = b.r + b.start[1] * (H - 2 * b.r);
        }
        b.x = Math.min(Math.max(b.r, b.x), W - b.r);
        b.y = Math.min(Math.max(b.r, b.y), H - b.r);
      });
      placed = true;
      box.classList.add("is-ready");
      return true;
    }

    function paint() {
      bodies.forEach(function (b) {
        b.el.style.transform = "translate(" + (b.x - b.r).toFixed(1) + "px," + (b.y - b.r).toFixed(1) + "px)";
      });
    }

    function walls(b) {
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * RESTITUTION; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * RESTITUTION; }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * RESTITUTION; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * RESTITUTION; }
    }

    // Choque elástico entre dos círculos (conserva momento y energía)
    function collide(a, b) {
      var dx = b.x - a.x, dy = b.y - a.y;
      var dist = Math.hypot(dx, dy), min = a.r + b.r;
      if (!dist || dist >= min) return;
      var nx = dx / dist, ny = dy / dist;
      // Uno agarrado se comporta como masa infinita: empuja sin moverse
      var ima = a.grab ? 0 : 1 / a.m, imb = b.grab ? 0 : 1 / b.m;
      if (!ima && !imb) return;
      var overlap = min - dist;
      a.x -= nx * overlap * ima / (ima + imb);
      a.y -= ny * overlap * ima / (ima + imb);
      b.x += nx * overlap * imb / (ima + imb);
      b.y += ny * overlap * imb / (ima + imb);
      var rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (rel >= 0) return; // ya se están separando
      var j = -(1 + RESTITUTION) * rel / (ima + imb);
      a.vx -= j * ima * nx; a.vy -= j * ima * ny;
      b.vx += j * imb * nx; b.vy += j * imb * ny;
    }

    // Frena (o empuja) suave hacia la velocidad de crucero, sin cambiar la dirección
    function settle(b, dt) {
      var v = Math.hypot(b.vx, b.vy);
      if (!v) { var a = Math.random() * Math.PI * 2; b.vx = Math.cos(a); b.vy = Math.sin(a); v = 1; }
      var target = v + (CRUISE - v) * Math.min(1, DRAG * dt);
      target = Math.min(target, MAX);
      b.vx = b.vx / v * target;
      b.vy = b.vy / v * target;
    }

    function step(dt) {
      bodies.forEach(function (b) {
        if (b.grab) return;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        walls(b);
      });
      for (var k = 0; k < 2; k++) { // dos pasadas: más estable con choques múltiples
        for (var i = 0; i < bodies.length; i++) {
          for (var j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j]);
        }
        bodies.forEach(function (b) { if (!b.grab) walls(b); });
      }
      bodies.forEach(function (b) { if (!b.grab) settle(b, dt); });
    }

    var ready = measure();
    if (ready) paint();
    function remeasure() { ready = measure() || ready; if (ready) paint(); }
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);
    if ("ResizeObserver" in window) new ResizeObserver(remeasure).observe(box);
    if (reduce) return;

    // Agarrar y aventar
    bodies.forEach(function (b) {
      b.el.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        var rect = box.getBoundingClientRect();
        b.grab = { id: e.pointerId, ox: e.clientX - rect.left - b.x, oy: e.clientY - rect.top - b.y,
          sx: e.clientX, sy: e.clientY, moved: false, hist: [] };
        b.vx = 0; b.vy = 0;
        b.el.setPointerCapture(e.pointerId);
        b.el.classList.add("is-grabbed");
      });
      b.el.addEventListener("pointermove", function (e) {
        var g = b.grab;
        if (!g || g.id !== e.pointerId) return;
        var rect = box.getBoundingClientRect();
        if (Math.hypot(e.clientX - g.sx, e.clientY - g.sy) > 6) g.moved = true;
        b.x = Math.min(Math.max(b.r, e.clientX - rect.left - g.ox), W - b.r);
        b.y = Math.min(Math.max(b.r, e.clientY - rect.top - g.oy), H - b.r);
        g.hist.push({ x: b.x, y: b.y, t: performance.now() });
        if (g.hist.length > 6) g.hist.shift();
      });
      function release(e) {
        var g = b.grab;
        if (!g || g.id !== e.pointerId) return;
        b.grab = null;
        b.el.classList.remove("is-grabbed");
        b.el.dataset.dragged = g.moved ? "1" : "";
        var h = g.hist, n = h.length;
        if (g.moved && n > 1) {
          var dt = Math.max((h[n - 1].t - h[0].t) / 1000, 0.016);
          b.vx = (h[n - 1].x - h[0].x) / dt;
          b.vy = (h[n - 1].y - h[0].y) / dt;
        } else {
          var a = Math.random() * Math.PI * 2;
          b.vx = Math.cos(a) * CRUISE; b.vy = Math.sin(a) * CRUISE;
        }
      }
      b.el.addEventListener("pointerup", release);
      b.el.addEventListener("pointercancel", release);
      // Evita que el navegador arrastre el link como imagen
      b.el.addEventListener("dragstart", function (e) { e.preventDefault(); });
    });

    var visible = true, last = 0;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(box);
    }
    function loop(t) {
      var dt = last ? Math.min((t - last) / 1000, 1 / 30) : 0;
      last = t;
      if (ready && visible && !document.hidden) {
        // Sub-pasos: a alta velocidad no se atraviesan
        var sub = 4;
        for (var i = 0; i < sub; i++) step(dt / sub);
        paint();
      }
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
        if (link.dataset.dragged) { link.dataset.dragged = ""; return; } // fue un aventón, no un toque
        var dot = link.getBoundingClientRect();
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
    playWhileVisible();
    heroAutoplay();
    updateYear();
  });
})();
