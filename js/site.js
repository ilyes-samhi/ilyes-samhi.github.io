(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Lenis smooth scroll (MIT) */
  var lenis = null;
  if (!reduced && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.0,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (!id || id === "#") return;
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -28 });
        }
      });
    });
  }

  /* Subtle media parallax */
  var parallaxItems = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));

  function updateParallax() {
    if (reduced || !parallaxItems.length || window.innerWidth <= 640) return;
    var vh = window.innerHeight;
    for (var i = 0; i < parallaxItems.length; i++) {
      var wrap = parallaxItems[i];
      var media = wrap.querySelector("img, video");
      if (!media) continue;
      var rect = wrap.getBoundingClientRect();
      if (rect.bottom < -60 || rect.top > vh + 60) continue;
      var center = (rect.top + rect.height * 0.5) / vh - 0.5;
      var shift = Math.max(-14, Math.min(14, center * -20));
      media.style.transform = "translate3d(0," + shift.toFixed(2) + "px,0) scale(1.05)";
    }
  }

  function rafLoop(time) {
    if (lenis) lenis.raf(time);
    updateParallax();
    requestAnimationFrame(rafLoop);
  }

  if (!reduced) requestAnimationFrame(rafLoop);

  /* Scrollspy (handles short last sections at bottom of page) */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".rail-nav a[href^='#']"));
  var sections = navLinks.map(function (a) {
    return { link: a, el: document.querySelector(a.getAttribute("href")) };
  }).filter(function (s) { return s.el; });

  function updateScrollspy() {
    if (!sections.length) return;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight;
    var docH = document.documentElement.scrollHeight;
    var active = sections[0];

    if (scrollY + vh >= docH - 24) {
      active = sections[sections.length - 1];
    } else {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].el.getBoundingClientRect().top <= vh * 0.35) {
          active = sections[i];
        }
      }
    }

    for (var j = 0; j < sections.length; j++) {
      sections[j].link.classList.toggle("is-active", sections[j] === active);
    }
  }

  if (sections.length) {
    window.addEventListener("scroll", updateScrollspy, { passive: true });
    window.addEventListener("resize", updateScrollspy, { passive: true });
    updateScrollspy();
  }

  /* GLightbox (MIT) */
  if (typeof window.GLightbox === "function") {
    window.GLightbox({
      selector: ".glightbox",
      touchNavigation: true,
      loop: false,
      zoomable: true
    });
  }

  /* Vanta.js Fog background (MIT) */
  var vantaEl = document.getElementById("vanta-bg");
  if (!reduced && vantaEl && window.VANTA && window.VANTA.FOG) {
    try {
      window.VANTA.FOG({
        el: vantaEl,
        mouseControls: true,
        touchControls: false,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        highlightColor: 0x1e293b,
        midtoneColor: 0x161b22,
        lowlightColor: 0x111214,
        baseColor: 0x111214,
        blurFactor: 0.72,
        speed: 0.45,
        zoom: 0.85
      });
    } catch (e) {}
  }
})();
