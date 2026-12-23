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
      var shift = Math.max(-12, Math.min(12, center * -18));
      media.style.transform = "translate3d(0," + shift.toFixed(2) + "px,0) scale(1.04)";
    }
  }

  function rafLoop(time) {
    if (lenis) lenis.raf(time);
    updateParallax();
    requestAnimationFrame(rafLoop);
  }

  if (!reduced) requestAnimationFrame(rafLoop);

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
        highlightColor: 0x334866,
        midtoneColor: 0x1e293b,
        lowlightColor: 0x131720,
        baseColor: 0x111214,
        blurFactor: 0.68,
        speed: 0.7,
        zoom: 0.95
      });
    } catch (e) {}
  }
})();
