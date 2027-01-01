/**
 * ============================================================================
 * BEBINUM RENTAL — MAIN BOOTSTRAPPER & UI CONTROLLER (main.js)
 * ============================================================================
 */

(function (window) {
  "use strict";

  var introFallbackTimer = null;
  var heroTimer = null;
  var activeHeroIdx = 0;

  function getConfig() {
    return window.BEBINUM_CONFIG || {};
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el && text != null) el.textContent = text;
  }

  function getIconSvg(name) {
    var icons = {
      shield:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      weather:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
      layers:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      check:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      "check-circle":
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11.5 14.5 16 9.5"/></svg>',
      clock:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
      package:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
    };
    return icons[name] || icons.check;
  }

  /* ------------------------------------------------------------------------
   * A. APPLY WEBSITE THEME & METADATA FROM asset.js
   * ------------------------------------------------------------------------ */
  function applySiteConfig() {
    var cfg = getConfig();
    var site = cfg.website || {};

    if (site.name) {
      document.title = site.name + " — Camping Equipment & Tent Rental";
      setText("header-brand-name", site.name);
      setText("footer-brand-name", site.name);
      setText("intro-brand-name", site.name);
    }

    if (site.description) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", site.description);
    }

    if (site.favicon) {
      var fav = document.getElementById("site-favicon");
      if (fav) fav.setAttribute("href", site.favicon);
    }

    if (site.logo) {
      ["header-logo", "footer-logo", "intro-logo"].forEach(function (id) {
        var img = document.getElementById(id);
        if (img) img.setAttribute("src", site.logo);
      });
    }

    if (site.colors) {
      var root = document.documentElement;
      if (site.colors.primary) root.style.setProperty("--color-accent", site.colors.primary);
      if (site.colors.primaryHover) root.style.setProperty("--color-accent-hover", site.colors.primaryHover);
      if (site.colors.secondary) root.style.setProperty("--color-secondary", site.colors.secondary);
      if (site.colors.background) root.style.setProperty("--color-bg", site.colors.background);
      if (site.colors.surface) root.style.setProperty("--color-surface", site.colors.surface);
      if (site.colors.surfaceElevated) root.style.setProperty("--color-surface-elevated", site.colors.surfaceElevated);
      if (site.colors.border) root.style.setProperty("--color-border", site.colors.border);
      if (site.colors.textPrimary) root.style.setProperty("--color-text", site.colors.textPrimary);
      if (site.colors.textSecondary) root.style.setProperty("--color-text-muted", site.colors.textSecondary);
    }

    var year = new Date().getFullYear();
    setText("footer-copyright", "© " + year + " " + (site.name || "BEBINUM RENTAL") + ".");
  }

  /* ------------------------------------------------------------------------
   * B. INTRO VIDEO SYSTEM
   * ------------------------------------------------------------------------ */
  function initIntroSystem() {
    var cfg = getConfig();
    var intro = cfg.intro || {};
    var overlay = document.getElementById("intro-overlay");
    var video = document.getElementById("intro-video");
    var posterImg = document.getElementById("intro-poster-img");
    var skipBtn = document.getElementById("skip-intro-btn");
    var soundBtn = document.getElementById("intro-sound-btn");
    var progressBar = document.getElementById("intro-progress-bar");
    var statusText = document.getElementById("intro-status-text");

    if (!overlay) return;

    setText("intro-eyebrow", intro.eyebrow);
    setText("intro-headline", intro.headline);
    setText("intro-subheadline", intro.subheadline);
    setText("skip-intro-label", intro.skipButtonLabel || "Skip Intro");
    setText("replay-intro-btn", intro.replayButtonLabel || "Putar Intro");

    if (posterImg && intro.posterUrl) {
      posterImg.src = intro.posterUrl;
    }

    if (skipBtn) {
      skipBtn.classList.toggle("hidden", intro.allowSkip === false);
      skipBtn.addEventListener("click", exitIntro);
    }

    if (intro.enabled === false) {
      overlay.classList.add("hidden");
      document.body.classList.remove("intro-active");
      return;
    }

    function clearFallbackTimer() {
      if (introFallbackTimer) {
        window.clearInterval(introFallbackTimer);
        introFallbackTimer = null;
      }
    }

    function exitIntro() {
      clearFallbackTimer();
      if (video && !video.paused) {
        try { video.pause(); } catch (e) {}
      }
      overlay.classList.add("is-leaving");
      document.body.classList.remove("intro-active");
      window.setTimeout(function () {
        overlay.classList.add("hidden");
      }, 650);
    }

    function runPosterFallback() {
      if (overlay.classList.contains("use-fallback")) return;
      overlay.classList.add("use-fallback");
      if (soundBtn) soundBtn.classList.add("hidden");
      if (statusText) statusText.textContent = "Mempersiapkan katalog...";

      var duration = Number(intro.fallbackDurationMs) || 5500;
      var started = Date.now();
      clearFallbackTimer();

      introFallbackTimer = window.setInterval(function () {
        var elapsed = Date.now() - started;
        var pct = Math.min(100, (elapsed / duration) * 100);
        if (progressBar) progressBar.style.width = pct + "%";
        if (elapsed >= duration) {
          exitIntro();
        }
      }, 50);
    }

    function startIntro() {
      clearFallbackTimer();
      overlay.classList.remove("hidden", "is-leaving", "use-fallback");
      document.body.classList.add("intro-active");
      if (progressBar) progressBar.style.width = "0%";

      if (!video || !intro.videoUrl) {
        runPosterFallback();
        return;
      }

      if (intro.posterUrl) video.setAttribute("poster", intro.posterUrl);
      video.src = intro.videoUrl;
      video.muted = true;
      video.currentTime = 0;

      var videoLoaded = false;

      var onPlaying = function () {
        videoLoaded = true;
        overlay.classList.remove("use-fallback");
        if (soundBtn) soundBtn.classList.remove("hidden");
        if (statusText) statusText.textContent = "Memutar video intro...";
      };

      var onTimeUpdate = function () {
        if (video.duration && Number.isFinite(video.duration)) {
          var pct = Math.min(100, (video.currentTime / video.duration) * 100);
          if (progressBar) progressBar.style.width = pct + "%";
        }
      };

      var onEnded = function () {
        if (progressBar) progressBar.style.width = "100%";
        exitIntro();
      };

      var onError = function () {
        runPosterFallback();
      };

      video.onplaying = onPlaying;
      video.ontimeupdate = onTimeUpdate;
      video.onended = onEnded;
      video.onerror = onError;

      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {
          runPosterFallback();
        });
      }

      // If video fails to load within 1.2s (e.g., placeholder file not uploaded yet), smoothly engage poster sequence
      window.setTimeout(function () {
        if (!videoLoaded && !overlay.classList.contains("is-leaving") && video.readyState < 2) {
          runPosterFallback();
        }
      }, 1200);
    }

    if (soundBtn && video) {
      soundBtn.addEventListener("click", function () {
        video.muted = !video.muted;
        setText("intro-sound-label", video.muted ? "Suara: Mati" : "Suara: Aktif");
      });
    }

    var replayBtn = document.getElementById("replay-intro-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        startIntro();
      });
    }

    startIntro();
  }

  /* ------------------------------------------------------------------------
   * C. HERO SLIDER
   * ------------------------------------------------------------------------ */
  function initHeroSlider() {
    var cfg = getConfig();
    var slides = (cfg.assets && cfg.assets.heroSlides) || [];
    var bgWrap = document.getElementById("hero-slides-bg");
    var dotsWrap = document.getElementById("hero-dots");

    if (!slides.length || !bgWrap) return;

    bgWrap.innerHTML = slides
      .map(function (s, idx) {
        return '<img class="hero-slide-img ' + (idx === 0 ? "is-active" : "") + '" src="' + s.image + '" alt="' + (s.imageAlt || "BEBINUM RENTAL") + '" />';
      })
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(function (_, idx) {
          return '<button type="button" class="pager-dot ' + (idx === 0 ? "is-active" : "") + '" data-slide-idx="' + idx + '" aria-label="Slide ' + (idx + 1) + '"></button>';
        })
        .join("");

      dotsWrap.querySelectorAll(".pager-dot").forEach(function (dot) {
        dot.addEventListener("click", function () {
          setSlide(Number(dot.getAttribute("data-slide-idx")) || 0);
          resetHeroAutoplay();
        });
      });
    }

    setText("hero-total-idx", String(slides.length).padStart(2, "0"));

    function setSlide(idx) {
      activeHeroIdx = (idx + slides.length) % slides.length;
      var s = slides[activeHeroIdx];

      bgWrap.querySelectorAll(".hero-slide-img").forEach(function (img, i) {
        img.classList.toggle("is-active", i === activeHeroIdx);
      });

      if (dotsWrap) {
        dotsWrap.querySelectorAll(".pager-dot").forEach(function (d, i) {
          d.classList.toggle("is-active", i === activeHeroIdx);
        });
      }

      setText("hero-current-idx", String(activeHeroIdx + 1).padStart(2, "0"));
      setText("hero-eyebrow", s.eyebrow);
      setText("hero-title", s.title);
      setText("hero-lead", s.lead);
      setText("hero-description", s.description);
      setText("hero-cta-label", s.ctaLabel || "Lihat Katalog");

      var ctaBtn = document.getElementById("hero-cta-btn");
      if (ctaBtn && s.ctaTarget) {
        ctaBtn.setAttribute("href", s.ctaTarget);
      }
    }

    function resetHeroAutoplay() {
      if (heroTimer) window.clearInterval(heroTimer);
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      heroTimer = window.setInterval(function () {
        setSlide(activeHeroIdx + 1);
      }, 6500);
    }

    setSlide(0);
    resetHeroAutoplay();
  }

  /* ------------------------------------------------------------------------
   * D. ADVANTAGES, ABOUT, CONTACT & PROMO SECTIONS
   * ------------------------------------------------------------------------ */
  function renderStaticSectionsFromConfig() {
    var cfg = getConfig();

    // Advantages
    var adv = (cfg.assets && cfg.assets.advantagesSection) || {};
    var advImg = document.getElementById("advantages-banner-img");
    if (advImg && adv.bannerImage) advImg.src = adv.bannerImage;
    setText("advantages-eyebrow", adv.eyebrow);
    setText("advantages-title", adv.title);
    setText("advantages-desc", adv.description);
    setText("advantages-cta-label", adv.ctaLabel);

    var advantagesCta = document.getElementById("advantages-cta");
    if (advantagesCta && adv.ctaTarget) advantagesCta.setAttribute("href", adv.ctaTarget);

    // Terms / Ketentuan Sewa
    var terms = cfg.terms || {};
    setText("terms-eyebrow", terms.eyebrow);
    setText("terms-title", terms.title);
    setText("terms-subtitle", terms.subtitle);

    var termsGrid = document.getElementById("terms-rules-grid");
    if (termsGrid && Array.isArray(terms.rules)) {
      termsGrid.innerHTML = terms.rules
        .map(function (r) {
          var listItems = (r.details || [])
            .map(function (d) { return "<li>" + d + "</li>"; })
            .join("");
          return (
            '<article class="term-card">' +
            '  <span class="term-num">' + r.number + '</span>' +
            '  <h3 class="term-title">' + r.title + '</h3>' +
            '  <ul class="term-list">' + listItems + '</ul>' +
            '</article>'
          );
        })
        .join("");
    }

    var notesList = document.getElementById("terms-important-list");
    if (notesList && Array.isArray(terms.importantNotes)) {
      notesList.innerHTML = terms.importantNotes
        .map(function (n) { return "<li>" + n + "</li>"; })
        .join("");
    }
    var advList = document.getElementById("advantages-list");
    if (advList && Array.isArray(adv.items)) {
      advList.innerHTML = adv.items
        .map(function (item) {
          return (
            '<div class="advantage-row">' +
            '  <div class="advantage-icon" aria-hidden="true">' + getIconSvg(item.icon) + '</div>' +
            '  <div>' +
            '    <h3>' + item.title + '</h3>' +
            '    <p>' + item.description + '</p>' +
            '  </div>' +
            '</div>'
          );
        })
        .join("");
    }

    // About Us
    var about = cfg.about || {};
    setText("about-eyebrow", about.eyebrow);
    setText("about-title", about.title);
    setText("about-headline", about.profileHeadline);
    setText("about-description", about.profileDescription);
    setText("about-mission-title", about.missionTitle);

    var commitEl = document.getElementById("about-commitments");
    if (commitEl && Array.isArray(about.commitments)) {
      commitEl.innerHTML = about.commitments
        .map(function (c) { return "<li>" + c + "</li>"; })
        .join("");
    }

    var statsEl = document.getElementById("about-stats");
    if (statsEl && Array.isArray(about.stats)) {
      statsEl.innerHTML = about.stats
        .map(function (st) {
          return (
            '<div class="stat-box">' +
            '  <span class="stat-value">' + st.value + '</span>' +
            '  <span class="stat-label">' + st.label + '</span>' +
            '</div>'
          );
        })
        .join("");
    }

    // Contact & Admin Info
    var admin = cfg.admin || {};
    setText("contact-service-info", admin.serviceInfo);
    setText("contact-wa-display", admin.whatsappDisplay);
    setText("contact-hours", admin.operatingHours);
    setText("contact-address", admin.address);

    var igLink = document.getElementById("contact-ig-link");
    if (igLink) {
      igLink.textContent = admin.instagramHandle || "@bebinum.rental";
      igLink.href = admin.instagramUrl || "#";
    }

    var footerIg = document.getElementById("footer-ig-link");
    if (footerIg && admin.instagramUrl) {
      footerIg.href = admin.instagramUrl;
    }

    var mapsLink = document.getElementById("contact-maps-link");
    if (mapsLink && admin.mapsUrl) {
      mapsLink.href = admin.mapsUrl;
    }

    // Promo Banner
    var promo = (cfg.assets && cfg.assets.promoBanner) || {};
    var promoImg = document.getElementById("promo-banner-img");
    if (promoImg && promo.image) promoImg.src = promo.image;
    setText("promo-eyebrow", promo.eyebrow);
    setText("promo-title", promo.title);
    setText("promo-desc", promo.description);
    setText("promo-cta-label", promo.ctaLabel);

    var promoHl = document.getElementById("promo-highlights");
    if (promoHl && Array.isArray(promo.highlights)) {
      promoHl.innerHTML = promo.highlights
        .map(function (h) {
          return (
            '<div class="promo-highlight-item">' +
            '  <span class="promo-highlight-icon" aria-hidden="true">' + getIconSvg(h.icon) + '</span>' +
            '  <div>' +
            '    <h4>' + h.title + '</h4>' +
            '    <p>' + h.description + '</p>' +
            '  </div>' +
            '</div>'
          );
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
   * E. NAVIGATION, WHATSAPP SHORTCUTS & SCROLL REVEAL
   * ------------------------------------------------------------------------ */
  function bindNavigationAndActions() {
    // General WhatsApp Admin buttons
    [
      "header-wa-btn",
      "mobile-wa-btn",
      "hero-wa-btn",
      "contact-wa-btn",
      "promo-wa-btn",
      "footer-wa-btn",
      "floating-wa-btn"
    ].forEach(function (btnId) {
      var btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener("click", function () {
          window.BEBINUM_WA.openWhatsApp();
        });
      }
    });

    // Search button in header jumps cleanly to catalog search input
    var navSearchBtn = document.getElementById("nav-search-btn");
    if (navSearchBtn) {
      navSearchBtn.addEventListener("click", function () {
        var katalogEl = document.getElementById("katalog");
        var searchInput = document.getElementById("catalog-search-input");
        if (katalogEl) katalogEl.scrollIntoView({ behavior: "smooth" });
        window.setTimeout(function () {
          if (searchInput) searchInput.focus();
        }, 350);
      });
    }

    // "Perlengkapan" nav link sets equipment tab automatically
    document.querySelectorAll('[data-jump-tab="equipment"]').forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.BEBINUM_PRODUCTS) {
          window.BEBINUM_PRODUCTS.applyCatalogPreset("equipment", "all");
        }
      });
    });

    // Mobile drawer toggle
    var menuBtn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-nav-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        drawer.setAttribute("aria-hidden", open ? "false" : "true");
      });

      drawer.querySelectorAll("a, button").forEach(function (el) {
        el.addEventListener("click", function () {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
          drawer.setAttribute("aria-hidden", "true");
        });
      });
    }

    // Active nav highlight on scroll
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav .nav-link"));
    var sectionIds = ["beranda", "katalog", "kelas-sewa", "ketentuan", "tentang", "kontak"];

    window.addEventListener("scroll", function () {
      var scrollPos = window.scrollY + 130;
      var currentId = "beranda";
      sectionIds.forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec && sec.offsetTop <= scrollPos) {
          currentId = id;
        }
      });
      navLinks.forEach(function (link) {
        var href = link.getAttribute("href");
        link.classList.toggle("active", href === "#" + currentId);
      });
    }, { passive: true });

    // Scroll reveal observer
    var revealEls = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applySiteConfig();
    initIntroSystem();
    initHeroSlider();
    renderStaticSectionsFromConfig();
    if (window.BEBINUM_PRODUCTS) {
      window.BEBINUM_PRODUCTS.init();
    }
    bindNavigationAndActions();
  });
})(window);
