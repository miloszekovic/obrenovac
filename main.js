(function () {
  'use strict';

  var monthsSr = [
    'januar', 'februar', 'mart', 'april', 'maj', 'jun',
    'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'
  ];

  function setSerbianDate() {
    var el = document.getElementById('current-date');
    if (!el) return;
    var d = new Date();
    var day = d.getDate();
    var month = monthsSr[d.getMonth()];
    var year = d.getFullYear();
    el.textContent = day + '. ' + month + ' ' + year + '.';
  }

  function initMobileNav() {
    var header = document.querySelector('.site-header');
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('main-nav');
    var overlay = document.getElementById('nav-overlay');
    if (!header || !toggle || !nav) return;

    function setMenuOpen(open) {
      header.classList.toggle('nav-open', open);
      document.body.classList.toggle('menu-open', open);
      if (overlay) overlay.setAttribute('aria-hidden', !open);
    }

    toggle.addEventListener('click', function () {
      setMenuOpen(!header.classList.contains('nav-open'));
    });

    if (overlay) {
      overlay.addEventListener('click', function () { setMenuOpen(false); });
    }

    var panelLogo = nav.querySelector('.logo--panel');
    if (panelLogo) {
      panelLogo.addEventListener('click', function (e) {
        e.preventDefault();
        setMenuOpen(false);
      });
    }

    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !nav.contains(e.target) && !toggle.contains(e.target) && e.target !== overlay) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        setMenuOpen(false);
      }
    });
  }

  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var scrollThreshold = 20;

    function checkScroll() {
      if (window.scrollY > scrollThreshold) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    window.addEventListener('scroll', function () {
      requestAnimationFrame(checkScroll);
    }, { passive: true });
    checkScroll();
  }

  function initDropdowns() {
    var items = document.querySelectorAll('.nav-item.has-dropdown');
    var isMobile = function () { return window.innerWidth <= 768; };

    items.forEach(function (item) {
      var link = item.querySelector(':scope > a');
      if (!link) return;

      link.addEventListener('click', function (e) {
        if (isMobile()) {
          e.preventDefault();
          item.classList.toggle('dropdown-open');
          items.forEach(function (other) {
            if (other !== item) other.classList.remove('dropdown-open');
          });
        }
      });
    });

    window.addEventListener('resize', function () {
      if (!isMobile()) {
        items.forEach(function (item) { item.classList.remove('dropdown-open'); });
      }
    });
  }

  var fakeArticles = [
    {
      img: 'https://images.unsplash.com/photo-1652873253342-185881c24b77?w=600&h=340&fit=crop&q=80',
      alt: 'Srbija — selo, planine',
      category: 'Lokalno',
      title: 'Obrenovac: Radovi na vodovodu u Ulici Partizana do petka',
      excerpt: 'Gradsko preduzeće najavilo privremeno prekid snabdevanja u jutarnjim časovima za potrebe zamene cevi.',
      time: 'pre 10h'
    },
    {
      img: 'https://images.unsplash.com/photo-1727105538592-3074729d8abc?w=600&h=340&fit=crop&q=80',
      alt: 'Beograd — grad',
      category: 'Politika',
      title: 'Opštinska skupština: Usvojene izmene statuta gradske biblioteke',
      excerpt: 'Odluka donesena na redovnoj sednici. Biblioteka će proširiti radno vreme tokom leta.',
      time: 'pre 11h'
    },
    {
      img: 'https://images.unsplash.com/photo-1686687997647-389dd6296cfb?w=600&h=340&fit=crop&q=80',
      alt: 'Beograd — ljudi',
      category: 'Društvo',
      title: 'Crveni krst Obrenovac organizuje akciju darivanja krvi u aprilu',
      excerpt: 'Svi dobrovoljci dobrodošli. Registracija na mestu ili putem telefona.',
      time: 'pre 12h'
    },
    {
      img: 'https://images.unsplash.com/photo-1590344018373-ebaf8d2210fb?w=600&h=340&fit=crop&q=80',
      alt: 'Srbija — priroda',
      category: 'Kolubarski okrug',
      title: 'Valjevo: Otvorena izložba „Kolubara kroz vekove” u Narodnom muzeju',
      excerpt: 'Izložba će biti otvorena do kraja maja. Posetite uz povoljniju grupnnu cenu za škole.',
      time: 'pre 13h'
    },
    {
      img: 'https://images.unsplash.com/photo-1564982547455-b9e810ae9223?w=600&h=340&fit=crop&q=80',
      alt: 'Novi Sad',
      category: 'Sport',
      title: 'Košarkaši Obrenovca poraženi u gostima od Šapca',
      excerpt: 'Rezultat 72:68 za domaćina. Sledeća utakmica u nedelju na domaćem terenu.',
      time: 'pre 14h'
    },
    {
      img: 'https://images.unsplash.com/photo-1598717560472-3b85b3d80a1e?w=600&h=340&fit=crop&q=80',
      alt: 'Srbija — selo',
      category: 'Srbija',
      title: 'Ministarstvo: Nova linija podrške za poljoprivrednike u kolubarskom regionu',
      excerpt: 'Prijave od 1. aprila. Sredstva namenjena za mehanizaciju i seme.',
      time: 'pre 15h'
    }
  ];

  function getCategoryTagClass(category) {
    var map = {
      'Politika': ' category-tag--politika',
      'Sport': ' category-tag--sport',
      'Kultura': ' category-tag--kultura',
      'Lokalno': ' category-tag--lokalno',
      'Srbija': ' category-tag--srbija'
    };
    return map[category] || '';
  }

  function renderArticleCard(data) {
    var tagModifier = getCategoryTagClass(data.category);
    var html =
      '<article class="article-card">' +
        '<a href="#">' +
          '<div class="article-card-img">' +
            '<img src="' + data.img + '" alt="' + (data.alt || '') + '" width="600" height="340" loading="lazy">' +
            '<span class="category-tag' + tagModifier + '">' + data.category + '</span>' +
          '</div>' +
          '<div class="article-card-body">' +
            '<h3>' + data.title + '</h3>' +
            '<p>' + data.excerpt + '</p>' +
            '<time>' + data.time + '</time>' +
          '</div>' +
        '</a>' +
      '</article>';
    return html;
  }

  function initLoadMore() {
    var btn = document.getElementById('load-more');
    var grid = document.getElementById('article-grid');
    if (!btn || !grid) return;

    var index = 0;
    btn.addEventListener('click', function () {
      var toAdd = 3;
      var fragment = document.createDocumentFragment();
      for (var i = 0; i < toAdd && index < fakeArticles.length; i++) {
        var article = fakeArticles[index];
        var div = document.createElement('div');
        div.innerHTML = renderArticleCard(article);
        fragment.appendChild(div.firstElementChild);
        index++;
      }
      grid.appendChild(fragment);
      if (index >= fakeArticles.length) {
        btn.style.display = 'none';
      }
    });
  }

  function initHeroSlider() {
    var slider = document.getElementById('hero-slider');
    var track = document.getElementById('hero-slider-track');
    var dotsEl = document.getElementById('hero-slider-dots');
    if (!slider || !track || !dotsEl) return;

    var slides = track.querySelectorAll('.hero-slide');
    var total = slides.length;
    if (total === 0) return;

    var current = 0;
    var autoplayMs = 6000;
    var autoplayTimer = null;

    function setTrackHeight() {
      var maxH = 0;
      var prevActive = current;
      slider.classList.add('hero-slider--measuring');
      slides.forEach(function (slide, i) {
        slides.forEach(function (s, j) {
          s.classList.toggle('is-active', j === i);
        });
        track.style.minHeight = '';
        track.offsetHeight;
        var h = track.offsetHeight;
        if (h > maxH) maxH = h;
      });
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === prevActive);
      });
      if (maxH > 0) track.style.minHeight = maxH + 'px';
      slider.classList.remove('hero-slider--measuring');
    }

    function goToSlide(index) {
      current = (index + total) % total;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
      });
      var activeSlide = slides[current];
      var accent = activeSlide ? activeSlide.getAttribute('data-accent') : 'sport';
      slider.setAttribute('data-accent', accent || 'sport');
      dotsEl.querySelectorAll('.hero-slider-dot').forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
      });
    }

    function next() {
      goToSlide(current + 1);
      resetAutoplay();
    }
    function resetAutoplay() {
      if (autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = setInterval(next, autoplayMs);
    }

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-slider-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Vest ' + (i + 1));
      dot.addEventListener('click', function () {
        goToSlide(i);
        resetAutoplay();
      });
      dotsEl.appendChild(dot);
    });

    var zonePrev = document.getElementById('hero-slider-zone-prev');
    var zoneNext = document.getElementById('hero-slider-zone-next');
    if (zonePrev) zonePrev.addEventListener('click', function (e) { e.preventDefault(); prev(); resetAutoplay(); });
    if (zoneNext) zoneNext.addEventListener('click', function (e) { e.preventDefault(); next(); resetAutoplay(); });

    slider.addEventListener('mouseenter', function () {
      if (autoplayTimer) clearInterval(autoplayTimer);
    });
    slider.addEventListener('mouseleave', function () {
      autoplayTimer = setInterval(next, autoplayMs);
    });

    setTrackHeight();
    window.addEventListener('resize', function () {
      setTimeout(setTrackHeight, 50);
    });
    setTimeout(setTrackHeight, 200);
    autoplayTimer = setInterval(next, autoplayMs);
  }

  function initScrollAnimations() {
    var sections = document.querySelectorAll('.section');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.05 }
    );

    sections.forEach(function (section) {
      section.classList.add('section-animate');
      observer.observe(section);
    });
  }

  function initNewsletter() {
    var form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('input[type="email"]');
      if (email && email.value) {
        alert('Hvala na prijavi! (Demo — forma nije aktivna.)');
        email.value = '';
      }
    });
  }

  function init() {
    setSerbianDate();
    initMobileNav();
    initHeaderScroll();
    initDropdowns();
    initLoadMore();
    initHeroSlider();
    initScrollAnimations();
    initNewsletter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
