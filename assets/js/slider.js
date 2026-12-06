/* Swiper sliders: hero, news and teachers */
(function () {
  "use strict";
  if (typeof Swiper === "undefined") return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function make(selector, options) {
    var el = document.querySelector(selector);
    if (!el) return null;
    return new Swiper(el, Object.assign({
      navigation: { prevEl: el.querySelector(".sw-prev"), nextEl: el.querySelector(".sw-next") },
      pagination: { el: el.querySelector(".swiper-pagination"), clickable: true },
      a11y: { enabled: true }
    }, options));
  }
  var delay = { delay: 5500, disableOnInteraction: false };
  var hero = make(".hero-swiper", {
    loop: true, effect: "fade", fadeEffect: { crossFade: true }, speed: 900,
    autoplay: reduced ? false : delay
  });
  var pause = document.querySelector(".sw-pause");
  if (hero && pause) {
    var playing = !reduced;
    var paint = function () {
      pause.innerHTML = '<i class="fa-solid fa-' + (playing ? "pause" : "play") + '" aria-hidden="true"></i>';
      pause.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
    };
    paint();
    pause.addEventListener("click", function () {
      playing = !playing;
      if (playing) { hero.params.autoplay = Object.assign({}, hero.params.autoplay, delay, { enabled: true }); hero.autoplay.start(); }
      else hero.autoplay.stop();
      paint();
    });
  }
  make(".news-swiper", { spaceBetween: 24, rewind: true, autoplay: reduced ? false : { delay: 6000, pauseOnMouseEnter: true }, breakpoints: { 640: { slidesPerView: 2 } } });
  make(".teacher-swiper", { spaceBetween: 24, rewind: true, autoplay: reduced ? false : { delay: 4500, pauseOnMouseEnter: true }, breakpoints: { 480: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1200: { slidesPerView: 4 } } });
})();
