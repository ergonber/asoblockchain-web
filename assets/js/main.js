(function () {
  var formLoadedAt = Date.now();
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll("#heroDots button"));
  var current = 0;
  var timer = null;

  function showSlide(index) {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === current); });
    dots.forEach(function (d, i) { d.classList.toggle("is-active", i === current); });
  }

  function startSlider() {
    if (slides.length < 2) return;
    stopSlider();
    timer = setInterval(function () { showSlide(current + 1); }, 6500);
  }

  function stopSlider() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      showSlide(i);
      startSlider();
    });
  });

  var hero = document.querySelector(".hero");
  if (hero && slides.length > 1) {
    hero.addEventListener("mouseenter", stopSlider);
    hero.addEventListener("mouseleave", startSlider);
    startSlider();
  }

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var counters = document.querySelectorAll("[data-count]");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { cio.observe(c); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var langMenu = document.getElementById("langMenu");
  var langToggle = document.getElementById("langToggle");
  var langLabel = document.getElementById("langLabel");
  var langButtons = document.querySelectorAll("#langList button");

  if (langMenu && langToggle) {
    langToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = langMenu.classList.toggle("is-open");
      langToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function () {
      langMenu.classList.remove("is-open");
      langToggle.setAttribute("aria-expanded", "false");
    });
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      langButtons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      if (langLabel) langLabel.textContent = btn.getAttribute("data-lang").toUpperCase();
      if (langMenu) {
        langMenu.classList.remove("is-open");
        if (langToggle) langToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  var themeToggle = document.getElementById("themeToggle");
  function applyTheme(theme) {
    if (theme === "night") {
      document.documentElement.setAttribute("data-theme", "night");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", theme === "night" ? "Cambiar a modo día" : "Cambiar a modo noche");
    }
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isNight = document.documentElement.getAttribute("data-theme") === "night";
      var next = isNight ? "day" : "night";
      applyTheme(next);
      try { localStorage.setItem("aso-theme", next); } catch (e) {}
    });
  }
  var initialTheme = document.documentElement.getAttribute("data-theme");
  if (themeToggle && initialTheme === "night") {
    themeToggle.setAttribute("aria-label", "Cambiar a modo día");
  }

  document.querySelectorAll("[data-plan]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var tipoEl = document.getElementById("tipo");
      if (tipoEl) tipoEl.value = btn.getAttribute("data-plan");
    });
  });

  var form = document.getElementById("memberForm");
  var success = document.getElementById("formSuccess");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var honeyEl = document.getElementById("hp_website");
      var elapsed = Date.now() - formLoadedAt;
      if ((honeyEl && honeyEl.value.trim() !== "") || elapsed < 2500) {
        if (success) success.classList.remove("is-visible");
        form.reset();
        return;
      }
      var nombreEl = document.getElementById("nombre");
      var emailEl = document.getElementById("email");
      var ciudadEl = document.getElementById("ciudad");
      var tipoEl = document.getElementById("tipo");
      var mensajeEl = document.getElementById("mensaje");
      var codigoEl = document.getElementById("aceptaCodigo");
      var privEl = document.getElementById("aceptaPrivacidad");
      var nombre = nombreEl ? nombreEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var ciudad = ciudadEl ? ciudadEl.value : "";
      var tipo = tipoEl ? tipoEl.value : "";
      var mensaje = mensajeEl ? mensajeEl.value.trim() : "";
      var aceptaCodigo = codigoEl && codigoEl.checked ? "Sí" : "No";
      var aceptaPrivacidad = privEl && privEl.checked ? "Sí" : "No";
      var subject = "Solicitud de membresía" + (tipo ? " - " + tipo : "") + " - " + nombre;
      var body = "Nombre o razón social: " + nombre + "\nCorreo: " + email + "\nCiudad: " + ciudad +
        "\nPlan: " + tipo + "\nMensaje: " + mensaje +
        "\nAcepta código de conducta: " + aceptaCodigo +
        "\nAcepta política de privacidad: " + aceptaPrivacidad;
      window.location.href = "mailto:contacto@asoblockchain.bo" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      if (success) success.classList.add("is-visible");
      form.reset();
    });
  }
})();
