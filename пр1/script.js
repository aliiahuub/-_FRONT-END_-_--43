document.addEventListener('DOMContentLoaded', function () {

  /* ============ BURGER MENU ============ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');

  burgerBtn.addEventListener('click', function () {
    burgerBtn.classList.toggle('open');
    mainNav.classList.toggle('nav-open');
  });

  document.addEventListener('click', function (e) {
    if (!burgerBtn.contains(e.target) && !mainNav.contains(e.target)) {
      burgerBtn.classList.remove('open');
      mainNav.classList.remove('nav-open');
    }
  });

  /* ============ TABS ============ */
  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('tab--active'); });
      tab.classList.add('tab--active');
    });
  });

  /* ============ SLIDERS ============ */
  function initSlider(sliderEl) {
    const track = sliderEl.querySelector('.slider__track');
    const slides = sliderEl.querySelectorAll('.slider__slide');
    const prevBtn = sliderEl.querySelector('.slider__btn--prev');
    const nextBtn = sliderEl.querySelector('.slider__btn--next');

    if (!track || !slides.length) return;

    let current = 0;

    function getSlidesPerView() {
      if (sliderEl.id === 'examplesSlider') {
        // always show both slides side by side
        return 2;
      }
      if (sliderEl.id === 'clientsSlider') {
        if (window.innerWidth <= 480) return 1;
        if (window.innerWidth <= 768) return 2;
        if (window.innerWidth <= 1024) return 3;
        return 4;
      }
      if (window.innerWidth <= 768) return 1;
      return 2;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getSlidesPerView());
    }

    function updateSlider() {
      const spv = getSlidesPerView();
      const gap = 12;
      const trackWidth = track.parentElement.offsetWidth;
      const slideWidth = (trackWidth - gap * (spv - 1)) / spv;

      slides.forEach(function (s) {
        s.style.flex = '0 0 ' + slideWidth + 'px';
      });

      const offset = current * (slideWidth + gap);
      track.style.transform = 'translateX(-' + offset + 'px)';

      prevBtn.style.opacity = current === 0 ? '0.4' : '1';
      nextBtn.style.opacity = current >= getMaxIndex() ? '0.4' : '1';
    }

    prevBtn.addEventListener('click', function () {
      if (current > 0) { current--; updateSlider(); }
    });

    nextBtn.addEventListener('click', function () {
      if (current < getMaxIndex()) { current++; updateSlider(); }
    });

    updateSlider();
    window.addEventListener('resize', function () {
      current = Math.min(current, getMaxIndex());
      updateSlider();
    });
  }

  document.querySelectorAll('.slider').forEach(initSlider);

  /* ============ FAQ ACCORDION ============ */
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq__item');
      const isOpen = item.classList.contains('faq__item--open');

      document.querySelectorAll('.faq__item--open').forEach(function (openItem) {
        openItem.classList.remove('faq__item--open');
        const q = openItem.querySelector('.faq__q');
        if (q) {
          q.classList.remove('faq__q--open');
          const icon = q.querySelector('.faq__icon');
          if (icon) icon.innerHTML = '+';
        }
      });

      if (!isOpen) {
        item.classList.add('faq__item--open');
        btn.classList.add('faq__q--open');
        const icon = btn.querySelector('.faq__icon');
        if (icon) icon.innerHTML = '&minus;';
      }
    });
  });

  /* ============ SMOOTH HEADER SHADOW ============ */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.12)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
    }
  });

});
