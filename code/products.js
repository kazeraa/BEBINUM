/**
 * ============================================================================
 * BEBINUM RENTAL — CATALOG, DETAIL, CLASS COMPARISON & SHORTLIST (products.js)
 * ============================================================================
 */

(function (window) {
  "use strict";

  var STORAGE_KEY = "bebinum_saved_products_v1";

  var state = {
    tab: "all",
    search: "",
    category: "all",
    classFilter: "all",
    sort: "featured",
    savedIds: loadSavedIds(),
    activeModal: null
  };

  function loadSavedIds() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveSavedIds() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getConfig() {
    return window.BEBINUM_CONFIG || {};
  }

  function formatPrice(val) {
    return window.BEBINUM_WA ? window.BEBINUM_WA.formatPrice(val) : "Rp " + val;
  }

  function getNormalizedItems() {
    var cfg = getConfig();
    var tents = (cfg.products && cfg.products.tents) || [];
    var equipment = (cfg.products && cfg.products.equipment) || [];

    var normalizedTents = tents.map(function (t) {
      var classes = Array.isArray(t.classes) ? t.classes : [];
      var prices = classes.map(function (c) { return c.price; }).filter(function (p) { return typeof p === "number" && p > 0; });
      var minPrice = prices.length ? Math.min.apply(null, prices) : 0;
      var maxPrice = prices.length ? Math.max.apply(null, prices) : 0;
      var defaultClass = classes[0] || { name: "Basic Class", price: minPrice, duration: "24 Jam (1 Malam)" };

      return {
        kind: "tent",
        id: t.id,
        name: t.name,
        category: t.category,
        capacity: t.capacity || "-",
        capacityMax: Number(t.capacityMax) || 0,
        badge: t.badge || null,
        featured: Boolean(t.featured),
        image: t.image,
        gallery: Array.isArray(t.gallery) && t.gallery.length ? t.gallery : [{ src: t.image, caption: t.name }],
        shortDescription: t.shortDescription || "",
        fullDescription: t.fullDescription || t.shortDescription || "",
        specs: t.specs || {},
        classes: classes,
        classIds: classes.map(function (c) { return c.id; }),
        minPrice: minPrice,
        maxPrice: maxPrice,
        defaultClass: defaultClass,
        raw: t
      };
    });

    var normalizedEquipment = equipment.map(function (eq) {
      return {
        kind: "equipment",
        id: eq.id,
        name: eq.name,
        category: eq.category,
        capacity: eq.unit || "Satuan",
        capacityMax: 0,
        badge: eq.badge || null,
        featured: Boolean(eq.featured),
        image: eq.image,
        gallery: Array.isArray(eq.gallery) && eq.gallery.length ? eq.gallery : [{ src: eq.image, caption: eq.name }],
        shortDescription: eq.shortDescription || "",
        fullDescription: eq.fullDescription || eq.shortDescription || "",
        specs: Array.isArray(eq.specs) ? eq.specs : [],
        classes: [],
        classIds: [],
        minPrice: Number(eq.price) || 0,
        maxPrice: Number(eq.price) || 0,
        duration: eq.duration || "24 Jam (1 Malam)",
        unit: eq.unit || "per unit",
        raw: eq
      };
    });

    return normalizedTents.concat(normalizedEquipment);
  }

  function findItemById(id) {
    return getNormalizedItems().find(function (item) {
      return item.id === id;
    }) || null;
  }

  function isSaved(id) {
    return state.savedIds.indexOf(id) !== -1;
  }

  function toggleSave(id) {
    var idx = state.savedIds.indexOf(id);
    if (idx === -1) {
      state.savedIds.push(id);
    } else {
      state.savedIds.splice(idx, 1);
    }
    saveSavedIds();
    updateSavedBadge();
    renderFeaturedProducts();
    renderCatalog();
    renderSavedDrawer();
  }

  function updateSavedBadge() {
    var badge = document.getElementById("saved-count-badge");
    if (!badge) return;
    var count = state.savedIds.length;
    badge.textContent = String(count);
    badge.classList.toggle("hidden", count === 0);
  }

  function heartSvg(saved) {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="' +
      (saved ? "currentColor" : "none") +
      '" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
  }

  /* ------------------------------------------------------------------------
   * WORLD CATEGORIES GRID (5-Column "EXPLORE OUR WORLD" Style)
   * ------------------------------------------------------------------------ */
  function renderWorldCategories() {
    var container = document.getElementById("world-categories-grid");
    if (!container) return;
    var cfg = getConfig();
    var categories = (cfg.assets && cfg.assets.worldCategories) || [];

    container.innerHTML = categories
      .map(function (cat) {
        return (
          '<button type="button" class="world-cat-card" data-filter-group="' + esc(cat.filterGroup) + '" data-filter-cat="' + esc(cat.filterCategory) + '">' +
          '  <div class="world-cat-top">' +
          '    <span class="world-cat-num">' + esc(cat.number) + '</span>' +
          '    <div class="world-cat-title-row">' +
          '      <h3 class="world-cat-title">' + esc(cat.title) + '</h3>' +
          '      <span class="world-cat-arrow" aria-hidden="true">&rarr;</span>' +
          '    </div>' +
          '    <p class="world-cat-sub">' + esc(cat.subtitle) + '</p>' +
          '  </div>' +
          '  <div class="world-cat-thumb">' +
          '    <img src="' + esc(cat.image) + '" alt="' + esc(cat.title) + '" loading="lazy" />' +
          '  </div>' +
          '</button>'
        );
      })
      .join("");

    container.querySelectorAll(".world-cat-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.getAttribute("data-filter-group") || "all";
        var cat = btn.getAttribute("data-filter-cat") || "all";
        applyCatalogPreset(group, cat);
        var target = document.getElementById("katalog");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------------
   * FEATURED PRODUCTS CAROUSEL
   * ------------------------------------------------------------------------ */
  function renderFeaturedProducts() {
    var track = document.getElementById("featured-products-track");
    if (!track) return;

    var featured = getNormalizedItems().filter(function (item) {
      return item.featured;
    });

    track.innerHTML = featured
      .map(function (item) {
        var saved = isSaved(item.id);
        var priceText = item.minPrice > 0
          ? (item.kind === "tent" ? "Mulai " + formatPrice(item.minPrice) : formatPrice(item.minPrice))
          : "Termasuk di Paket VIP";

        return (
          '<article class="featured-mini-card">' +
          '  <div class="featured-thumb">' +
          '    <img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" />' +
          (item.badge ? '<span class="card-badge">' + esc(item.badge) + '</span>' : '') +
          '    <button type="button" class="card-fav-btn ' + (saved ? "is-saved" : "") + '" data-save-id="' + esc(item.id) + '" aria-label="Simpan ' + esc(item.name) + '">' +
                heartSvg(saved) +
          '    </button>' +
          '  </div>' +
          '  <div class="featured-mini-body">' +
          '    <span class="featured-mini-meta">' + esc(item.category) + ' &bull; ' + esc(item.capacity) + '</span>' +
          '    <h3 class="featured-mini-title">' + esc(item.name) + '</h3>' +
          '    <div class="featured-mini-price">' + esc(priceText) + '</div>' +
          '    <div class="featured-mini-actions">' +
          '      <button type="button" class="btn btn-sm btn-ghost-light" data-detail-id="' + esc(item.id) + '">Detail</button>' +
          '      <button type="button" class="btn btn-sm btn-accent" data-quick-order="' + esc(item.id) + '">Pesan</button>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
   * CATALOG FILTERING, SORTING & CARD GRID
   * ------------------------------------------------------------------------ */
  function populateCategoryOptions() {
    var select = document.getElementById("filter-category");
    if (!select) return;

    var items = getNormalizedItems().filter(function (item) {
      return state.tab === "all" || item.kind === state.tab;
    });

    var seen = {};
    var categories = [];
    items.forEach(function (item) {
      if (item.category && !seen[item.category]) {
        seen[item.category] = true;
        categories.push(item.category);
      }
    });

    var current = state.category;
    select.innerHTML = '<option value="all">Semua Kategori</option>' +
      categories.map(function (c) {
        return '<option value="' + esc(c) + '">' + esc(c) + '</option>';
      }).join("");

    if (categories.indexOf(current) !== -1) {
      select.value = current;
    } else {
      state.category = "all";
      select.value = "all";
    }
  }

  function getFilteredItems() {
    var q = state.search.trim().toLowerCase();

    var filtered = getNormalizedItems().filter(function (item) {
      if (state.tab !== "all" && item.kind !== state.tab) return false;
      if (state.category !== "all" && item.category !== state.category) return false;

      if (state.classFilter !== "all") {
        if (item.kind !== "tent") return false;
        if (item.classIds.indexOf(state.classFilter) === -1) return false;
      }

      if (q) {
        var haystack = [
          item.name,
          item.category,
          item.capacity,
          item.shortDescription,
          item.fullDescription,
          JSON.stringify(item.specs || {})
        ]
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }

      return true;
    });

    filtered.sort(function (a, b) {
      if (state.sort === "price-asc") return a.minPrice - b.minPrice;
      if (state.sort === "price-desc") return b.minPrice - a.minPrice;
      if (state.sort === "capacity-desc") return b.capacityMax - a.capacityMax;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });

    return filtered;
  }

  function renderCatalog() {
    var grid = document.getElementById("catalog-grid");
    var empty = document.getElementById("catalog-empty");
    var countEl = document.getElementById("catalog-count-label");
    var resetBtn = document.getElementById("reset-filters-btn");
    var classWrap = document.getElementById("filter-class-wrap");
    if (!grid) return;

    if (classWrap) {
      classWrap.classList.toggle("hidden", state.tab === "equipment");
    }

    var hasActiveFilter =
      state.tab !== "all" ||
      state.search.trim() !== "" ||
      state.category !== "all" ||
      state.classFilter !== "all" ||
      state.sort !== "featured";

    if (resetBtn) {
      resetBtn.classList.toggle("hidden", !hasActiveFilter);
    }

    var items = getFilteredItems();

    if (countEl) {
      countEl.textContent = "Menampilkan " + items.length + " produk tersedia";
    }

    if (items.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
      return;
    }

    if (empty) empty.classList.add("hidden");

    grid.innerHTML = items
      .map(function (item) {
        var saved = isSaved(item.id);
        var pricePrefix = item.kind === "tent" ? "Mulai dari" : "Harga Sewa";
        var durationLabel = item.kind === "tent"
          ? (item.defaultClass.duration || "24 Jam")
          : (item.duration || "24 Jam");

        var classPillsHtml = item.kind === "tent"
          ? '<div class="product-class-pills">' +
            item.classes.map(function (c) {
              var active = state.classFilter === c.id;
              return '<span class="class-pill ' + (active ? "is-highlighted" : "") + '">' + esc(c.name) + '</span>';
            }).join("") +
            '</div>'
          : '<div class="product-class-pills"><span class="class-pill">' + esc(item.unit) + '</span></div>';

        var priceDisplay = item.minPrice > 0 ? formatPrice(item.minPrice) : "Termasuk Paket VIP";
        var captionDisplay = item.minPrice > 0 ? (pricePrefix + " / " + durationLabel) : durationLabel;

        return (
          '<article class="product-card">' +
          '  <div class="product-card-media">' +
          '    <img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" />' +
          (item.badge ? '<span class="card-badge">' + esc(item.badge) + '</span>' : '') +
          '    <button type="button" class="card-fav-btn ' + (saved ? "is-saved" : "") + '" data-save-id="' + esc(item.id) + '" aria-label="Simpan ' + esc(item.name) + '">' +
                heartSvg(saved) +
          '    </button>' +
          '  </div>' +
          '  <div class="product-card-body">' +
          '    <div class="product-meta-top">' +
          '      <span class="product-type-tag">' + esc(item.category) + '</span>' +
          '      <span>' + esc(item.capacity) + '</span>' +
          '    </div>' +
          '    <h3 class="product-title">' + esc(item.name) + '</h3>' +
          '    <p class="product-desc">' + esc(item.shortDescription) + '</p>' +
               classPillsHtml +
          '    <div class="product-price-row">' +
          '      <div>' +
          '        <span class="price-caption">' + esc(captionDisplay) + '</span>' +
          '      </div>' +
          '      <span class="price-value">' + esc(priceDisplay) + '</span>' +
          '    </div>' +
          '    <div class="product-actions">' +
          '      <button type="button" class="btn btn-outline-pink" data-detail-id="' + esc(item.id) + '">Lihat Detail</button>' +
          '      <button type="button" class="btn btn-accent" data-quick-order="' + esc(item.id) + '">Pesan Sekarang</button>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  function applyCatalogPreset(tab, category) {
    state.tab = tab || "all";
    document.querySelectorAll(".catalog-tab").forEach(function (tBtn) {
      var active = tBtn.getAttribute("data-catalog-tab") === state.tab;
      tBtn.classList.toggle("active", active);
      tBtn.setAttribute("aria-selected", active ? "true" : "false");
    });

    populateCategoryOptions();
    state.category = category || "all";
    var catSelect = document.getElementById("filter-category");
    if (catSelect) catSelect.value = state.category;

    if (state.tab === "equipment") {
      state.classFilter = "all";
      var classSelect = document.getElementById("filter-class");
      if (classSelect) classSelect.value = "all";
    }

    renderCatalog();
  }

  function resetAllFilters() {
    state.tab = "all";
    state.search = "";
    state.category = "all";
    state.classFilter = "all";
    state.sort = "featured";

    var searchInput = document.getElementById("catalog-search-input");
    var classSelect = document.getElementById("filter-class");
    var sortSelect = document.getElementById("sort-products");
    if (searchInput) searchInput.value = "";
    if (classSelect) classSelect.value = "all";
    if (sortSelect) sortSelect.value = "featured";

    applyCatalogPreset("all", "all");
  }

  /* ------------------------------------------------------------------------
   * RENTAL CLASS COMPARISON SECTION
   * ------------------------------------------------------------------------ */
  function renderClassComparisonSection() {
    var select = document.getElementById("class-compare-select");
    var grid = document.getElementById("class-comparison-grid");
    var guideGrid = document.getElementById("class-guide-grid");
    var cfg = getConfig();
    var tents = (cfg.products && cfg.products.tents) || [];

    if (guideGrid) {
      var guide = cfg.rentalClassGuide || [];
      guideGrid.innerHTML = guide
        .map(function (g) {
          return (
            '<div class="guide-card">' +
            '  <h4>' + esc(g.name) + '</h4>' +
            '  <p class="guide-tagline">' + esc(g.tagline) + '</p>' +
            '  <p class="guide-desc">' + esc(g.description) + '</p>' +
            '</div>'
          );
        })
        .join("");
    }

    if (!select || !grid || !tents.length) return;

    if (!select.options.length) {
      select.innerHTML = tents
        .map(function (t) {
          return '<option value="' + esc(t.id) + '">' + esc(t.name) + ' (' + esc(t.capacity) + ')</option>';
        })
        .join("");
      select.addEventListener("change", renderSelectedTentClasses);
    }

    renderSelectedTentClasses();

    function renderSelectedTentClasses() {
      var selectedId = select.value || tents[0].id;
      var tent = tents.find(function (t) { return t.id === selectedId; }) || tents[0];
      var classes = tent.classes || [];

      grid.innerHTML = classes
        .map(function (cls, idx) {
          var featuredClass = cls.id === "vip1" || cls.id === "vip2" || cls.id === "piknik-large";
          var equipHtml = (cls.equipmentList || [])
            .map(function (eq) { return "<li>" + esc(eq) + "</li>"; })
            .join("");
          var facHtml = (cls.facilities || []).length
            ? '<div class="class-facilities"><strong>Fasilitas:</strong> ' + esc(cls.facilities.join(" • ")) + '</div>'
            : "";

          return (
            '<article class="class-card ' + (featuredClass ? "is-featured-class" : "") + '">' +
            '  <div class="class-card-img">' +
            '    <img src="' + esc(cls.image || tent.image) + '" alt="' + esc(tent.name + " - " + cls.name) + '" loading="lazy" />' +
            (cls.highlight ? '<span class="class-card-tag">' + esc(cls.highlight) + '</span>' : '') +
            '  </div>' +
            '  <div class="class-card-body">' +
            '    <h3 class="class-card-name">' + esc(cls.name) + '</h3>' +
            '    <div class="class-card-price-box">' +
            '      <span class="class-card-price">' + esc(formatPrice(cls.price)) + '</span>' +
            '      <span class="class-card-duration">' + esc(cls.duration) + '</span>' +
            '    </div>' +
            '    <p class="class-card-specs">' + esc(cls.specs || "") + '</p>' +
            '    <ul class="class-checklist">' + equipHtml + '</ul>' +
                 facHtml +
            '    <button type="button" class="btn btn-accent btn-full" data-order-tent="' + esc(tent.id) + '" data-order-class="' + esc(cls.id) + '">' +
            '      Pesan ' + esc(cls.name) +
            '    </button>' +
            '  </div>' +
            '</article>'
          );
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
   * PRODUCT DETAIL & SPECIFICATIONS MODAL
   * ------------------------------------------------------------------------ */
  function openProductModal(itemId, preferredClassId) {
    var item = findItemById(itemId);
    if (!item) return;

    var classIdx = 0;
    if (preferredClassId && item.classes.length) {
      var foundIdx = item.classes.findIndex(function (c) { return c.id === preferredClassId; });
      if (foundIdx !== -1) classIdx = foundIdx;
    }

    state.activeModal = {
      item: item,
      selectedClassIdx: classIdx,
      activeGalleryIdx: 0
    };

    renderModalContent();

    var backdrop = document.getElementById("product-modal");
    if (backdrop) {
      backdrop.classList.remove("hidden");
      document.body.classList.add("modal-open");
    }

    if (window.location.hash !== "#produk/" + item.id) {
      try {
        window.history.replaceState(null, "", "#produk/" + item.id);
      } catch (e) {
        // Ignore history restriction
      }
    }
  }

  function closeProductModal() {
    var backdrop = document.getElementById("product-modal");
    if (backdrop) backdrop.classList.add("hidden");
    document.body.classList.remove("modal-open");
    state.activeModal = null;

    if (window.location.hash && window.location.hash.indexOf("#produk/") === 0) {
      try {
        window.history.replaceState(null, "", "#katalog");
      } catch (e) {
        // Ignore
      }
    }
  }

  function renderModalContent() {
    var body = document.getElementById("modal-body");
    if (!body || !state.activeModal) return;

    var item = state.activeModal.item;
    var gallery = item.gallery || [];
    var currentImg = gallery[state.activeModal.activeGalleryIdx] || { src: item.image, caption: item.name };
    var saved = isSaved(item.id);

    var thumbsHtml = gallery.length > 1
      ? '<div class="detail-gallery-thumbs">' +
        gallery.map(function (g, idx) {
          var active = idx === state.activeModal.activeGalleryIdx;
          return (
            '<button type="button" class="gallery-thumb-btn ' + (active ? "is-active" : "") + '" data-gallery-idx="' + idx + '">' +
            '  <img src="' + esc(g.src) + '" alt="' + esc(g.caption || item.name) + '" />' +
            '</button>'
          );
        }).join("") +
        '</div>'
      : "";

    var classSectionHtml = "";
    var specsSectionHtml = "";

    if (item.kind === "tent") {
      var classes = item.classes || [];
      var activeClass = classes[state.activeModal.selectedClassIdx] || item.defaultClass;

      var classTabsHtml = classes
        .map(function (cls, idx) {
          var active = idx === state.activeModal.selectedClassIdx;
          return (
            '<button type="button" class="detail-class-tab ' + (active ? "is-active" : "") + '" data-modal-class-idx="' + idx + '">' +
            '  <strong>' + esc(cls.name) + '</strong>' +
            '  <span>' + esc(formatPrice(cls.price)) + '</span>' +
            '</button>'
          );
        })
        .join("");

      var equipListHtml = (activeClass.equipmentList || [])
        .map(function (e) { return "<li>" + esc(e) + "</li>"; })
        .join("");

      var facListHtml = (activeClass.facilities || [])
        .map(function (f) { return "<li>" + esc(f) + "</li>"; })
        .join("");

      classSectionHtml =
        '<div class="detail-class-box">' +
        '  <span class="section-eyebrow">Pilih Kelas Penyewaan</span>' +
        '  <div class="detail-class-tabs">' + classTabsHtml + '</div>' +
        '  <div class="selected-class-summary">' +
        '    <div>' +
        '      <strong>' + esc(activeClass.name) + '</strong>' +
        '      <div class="selected-class-duration">Durasi: ' + esc(activeClass.duration) + ' &bull; ' + esc(activeClass.specs || "") + '</div>' +
        '    </div>' +
        '    <div class="selected-class-price">' + esc(formatPrice(activeClass.price)) + '</div>' +
        '  </div>' +
        '  <div class="selected-class-lists">' +
        '    <div><h5>Daftar Perlengkapan Paket</h5><ul class="class-checklist">' + equipListHtml + '</ul></div>' +
        '    <div><h5>Fasilitas Tambahan</h5><ul class="class-checklist">' + (facListHtml || '<li>Pengecekan unit standar</li>') + '</ul></div>' +
        '  </div>' +
        '  <div class="detail-order-bar">' +
        '    <button type="button" id="modal-order-wa-btn" class="btn btn-accent">Pesan Sekarang via WhatsApp</button>' +
        '    <button type="button" class="btn btn-ghost-light" data-save-id="' + esc(item.id) + '">' + (saved ? "Tersimpan" : "Simpan Produk") + '</button>' +
        '  </div>' +
        '</div>';

      // Build tent specs dynamically from asset.js
      var s = item.specs || {};
      var specRows = [];
      if (s.dimensions) specRows.push({ label: "Dimensi Tenda", value: s.dimensions });
      if (s.material) specRows.push({ label: "Material", value: s.material });
      if (s.capacity) specRows.push({ label: "Kapasitas Orang", value: s.capacity });
      if (s.frame) specRows.push({ label: "Jenis Rangka", value: s.frame });
      if (s.waterproof) specRows.push({ label: "Waterproof Rating", value: s.waterproof });
      if (s.weight) specRows.push({ label: "Berat Packing", value: s.weight });
      if (Array.isArray(s.includedGear) && s.includedGear.length) {
        specRows.push({ label: "Kelengkapan Unit", value: s.includedGear.join(", ") });
      }
      if (Array.isArray(s.extraFacilities) && s.extraFacilities.length) {
        specRows.push({ label: "Fasilitas Tambahan", value: s.extraFacilities.join(", ") });
      }
      if (Array.isArray(s.customSpecs)) {
        s.customSpecs.forEach(function (cs) {
          if (cs && cs.label && cs.value) specRows.push(cs);
        });
      }

      var compareRowsHtml = classes
        .map(function (c) {
          return (
            '<tr>' +
            '  <td><strong>' + esc(c.name) + '</strong></td>' +
            '  <td>' + esc(formatPrice(c.price)) + '</td>' +
            '  <td>' + esc(c.duration) + '</td>' +
            '  <td>' + esc((c.equipmentList || []).join(", ")) + '</td>' +
            '</tr>'
          );
        })
        .join("");

      specsSectionHtml =
        '<div class="detail-specs-section">' +
        '  <h4>Spesifikasi Teknis Tenda</h4>' +
        '  <table class="specs-table">' +
            specRows.map(function (r) {
              return '<tr><th>' + esc(r.label) + '</th><td>' + esc(r.value) + '</td></tr>';
            }).join("") +
        '  </table>' +
        '  <div class="detail-compare-wrap">' +
        '    <h4>Perbandingan Paket Kelas Produk Ini</h4>' +
        '    <table class="compare-mini-table">' +
        '      <thead><tr><th>Kelas</th><th>Harga</th><th>Durasi</th><th>Perlengkapan Termasuk</th></tr></thead>' +
        '      <tbody>' + compareRowsHtml + '</tbody>' +
        '    </table>' +
        '  </div>' +
        '</div>';
    } else {
      // Equipment Detail
      var eqSpecs = Array.isArray(item.specs) ? item.specs : [];
      classSectionHtml =
        '<div class="detail-class-box">' +
        '  <div class="selected-class-summary">' +
        '    <div>' +
        '      <strong>Sewa Perlengkapan Satuan</strong>' +
        '      <div class="selected-class-duration">Durasi: ' + esc(item.duration) + ' &bull; ' + esc(item.unit) + '</div>' +
        '    </div>' +
        '    <div class="selected-class-price">' + esc(formatPrice(item.minPrice)) + '</div>' +
        '  </div>' +
        '  <div class="detail-order-bar">' +
        '    <button type="button" id="modal-order-wa-btn" class="btn btn-accent">Pesan Sekarang via WhatsApp</button>' +
        '    <button type="button" class="btn btn-ghost-light" data-save-id="' + esc(item.id) + '">' + (saved ? "Tersimpan" : "Simpan Produk") + '</button>' +
        '  </div>' +
        '</div>';

      specsSectionHtml =
        '<div class="detail-specs-section">' +
        '  <h4>Spesifikasi Perlengkapan</h4>' +
        '  <table class="specs-table">' +
            eqSpecs.map(function (r) {
              return '<tr><th>' + esc(r.label) + '</th><td>' + esc(r.value) + '</td></tr>';
            }).join("") +
        '  </table>' +
        '</div>';
    }

    body.innerHTML =
      '<div class="detail-layout">' +
      '  <div>' +
      '    <div class="detail-gallery-main">' +
      '      <img src="' + esc(currentImg.src) + '" alt="' + esc(currentImg.caption || item.name) + '" />' +
      '    </div>' +
      '    <p class="detail-caption">' + esc(currentImg.caption || "") + '</p>' +
           thumbsHtml +
      '  </div>' +
      '  <div>' +
      '    <div class="detail-header">' +
      '      <div class="detail-meta-pills">' +
      '        <span class="meta-pill meta-pill-accent">' + esc(item.category) + '</span>' +
      '        <span class="meta-pill">' + esc(item.capacity) + '</span>' +
      (item.badge ? '<span class="meta-pill meta-pill-accent">' + esc(item.badge) + '</span>' : '') +
      '      </div>' +
      '      <h2 id="modal-product-title" class="detail-title">' + esc(item.name) + '</h2>' +
      '      <p class="detail-desc">' + esc(item.fullDescription) + '</p>' +
      '    </div>' +
           classSectionHtml +
      '  </div>' +
      '</div>' +
      specsSectionHtml;

    // Bind modal-specific events
    body.querySelectorAll("[data-gallery-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeModal.activeGalleryIdx = Number(btn.getAttribute("data-gallery-idx")) || 0;
        renderModalContent();
      });
    });

    body.querySelectorAll("[data-modal-class-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeModal.selectedClassIdx = Number(btn.getAttribute("data-modal-class-idx")) || 0;
        var chosenClass = item.classes[state.activeModal.selectedClassIdx];
        if (chosenClass && chosenClass.image) {
          var matchIdx = gallery.findIndex(function (g) { return g.src === chosenClass.image; });
          if (matchIdx !== -1) state.activeModal.activeGalleryIdx = matchIdx;
        }
        renderModalContent();
      });
    });

    var orderBtn = document.getElementById("modal-order-wa-btn");
    if (orderBtn) {
      orderBtn.addEventListener("click", function () {
        if (item.kind === "tent") {
          var cls = item.classes[state.activeModal.selectedClassIdx] || item.defaultClass;
          window.BEBINUM_WA.orderProduct({
            productName: item.name,
            className: cls.name,
            price: cls.price,
            priceFormatted: formatPrice(cls.price),
            duration: cls.duration
          });
        } else {
          window.BEBINUM_WA.orderProduct({
            productName: item.name,
            className: "Perlengkapan Satuan (" + item.unit + ")",
            price: item.minPrice,
            priceFormatted: formatPrice(item.minPrice),
            duration: item.duration
          });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
   * SAVED SHORTLIST DRAWER
   * ------------------------------------------------------------------------ */
  function renderSavedDrawer() {
    var listEl = document.getElementById("saved-list");
    var askBtn = document.getElementById("saved-ask-all-btn");
    if (!listEl) return;

    var items = state.savedIds.map(findItemById).filter(Boolean);
    if (askBtn) askBtn.disabled = items.length === 0;

    if (!items.length) {
      listEl.innerHTML = '<p class="empty-desc">Belum ada produk yang disimpan. Tekan ikon hati pada katalog untuk menyimpan daftar sewa Anda.</p>';
      return;
    }

    listEl.innerHTML = items
      .map(function (item) {
        var priceLabel = item.kind === "tent" ? "Mulai " + formatPrice(item.minPrice) : formatPrice(item.minPrice);
        return (
          '<div class="saved-item-row">' +
          '  <img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" />' +
          '  <div>' +
          '    <h4>' + esc(item.name) + '</h4>' +
          '    <span>' + esc(priceLabel) + '</span>' +
          '  </div>' +
          '  <div style="display:flex;gap:6px">' +
          '    <button type="button" class="btn btn-sm btn-ghost-light" data-detail-id="' + esc(item.id) + '">Lihat</button>' +
          '    <button type="button" class="icon-btn" data-save-id="' + esc(item.id) + '" aria-label="Hapus">&times;</button>' +
          '  </div>' +
          '</div>'
        );
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
   * GLOBAL DELEGATED INTERACTIONS
   * ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var detailBtn = e.target.closest("[data-detail-id]");
      if (detailBtn) {
        var drawer = document.getElementById("saved-drawer");
        if (drawer) drawer.classList.add("hidden");
        openProductModal(detailBtn.getAttribute("data-detail-id"));
        return;
      }

      var saveBtn = e.target.closest("[data-save-id]");
      if (saveBtn) {
        toggleSave(saveBtn.getAttribute("data-save-id"));
        if (state.activeModal) renderModalContent();
        return;
      }

      var quickOrderBtn = e.target.closest("[data-quick-order]");
      if (quickOrderBtn) {
        var item = findItemById(quickOrderBtn.getAttribute("data-quick-order"));
        if (!item) return;
        if (item.kind === "tent") {
          window.BEBINUM_WA.orderProduct({
            productName: item.name,
            className: item.defaultClass.name,
            price: item.defaultClass.price,
            priceFormatted: formatPrice(item.defaultClass.price),
            duration: item.defaultClass.duration
          });
        } else {
          window.BEBINUM_WA.orderProduct({
            productName: item.name,
            className: "Perlengkapan Satuan (" + item.unit + ")",
            price: item.minPrice,
            priceFormatted: formatPrice(item.minPrice),
            duration: item.duration
          });
        }
        return;
      }

      var classOrderBtn = e.target.closest("[data-order-tent]");
      if (classOrderBtn) {
        var tentItem = findItemById(classOrderBtn.getAttribute("data-order-tent"));
        var classId = classOrderBtn.getAttribute("data-order-class");
        if (!tentItem) return;
        var cls = tentItem.classes.find(function (c) { return c.id === classId; }) || tentItem.defaultClass;
        window.BEBINUM_WA.orderProduct({
          productName: tentItem.name,
          className: cls.name,
          price: cls.price,
          priceFormatted: formatPrice(cls.price),
          duration: cls.duration
        });
      }
    });

    // Catalog tabs
    document.querySelectorAll(".catalog-tab").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        applyCatalogPreset(tabBtn.getAttribute("data-catalog-tab"), "all");
      });
    });

    var searchInput = document.getElementById("catalog-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.search = searchInput.value;
        renderCatalog();
      });
    }

    var catSelect = document.getElementById("filter-category");
    if (catSelect) {
      catSelect.addEventListener("change", function () {
        state.category = catSelect.value;
        renderCatalog();
      });
    }

    var classSelect = document.getElementById("filter-class");
    if (classSelect) {
      classSelect.addEventListener("change", function () {
        state.classFilter = classSelect.value;
        if (state.classFilter !== "all" && state.tab === "equipment") {
          state.tab = "tents";
        }
        renderCatalog();
      });
    }

    var sortSelect = document.getElementById("sort-products");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    var resetBtn = document.getElementById("reset-filters-btn");
    var emptyResetBtn = document.getElementById("empty-reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

    // Featured scroll arrows
    var prevBtn = document.getElementById("featured-prev-btn");
    var nextBtn = document.getElementById("featured-next-btn");
    var track = document.getElementById("featured-products-track");
    if (prevBtn && track) {
      prevBtn.addEventListener("click", function () {
        track.scrollBy({ left: -300, behavior: "smooth" });
      });
    }
    if (nextBtn && track) {
      nextBtn.addEventListener("click", function () {
        track.scrollBy({ left: 300, behavior: "smooth" });
      });
    }

    // Modal closing
    var modalCloseBtn = document.getElementById("modal-close-btn");
    var modalBackdrop = document.getElementById("product-modal");
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProductModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (e) {
        if (e.target === modalBackdrop) closeProductModal();
      });
    }

    // Saved Drawer
    var savedBtn = document.getElementById("saved-drawer-btn");
    var savedDrawer = document.getElementById("saved-drawer");
    var savedClose = document.getElementById("saved-close-btn");
    var savedAskAll = document.getElementById("saved-ask-all-btn");

    if (savedBtn && savedDrawer) {
      savedBtn.addEventListener("click", function () {
        renderSavedDrawer();
        savedDrawer.classList.remove("hidden");
      });
    }
    if (savedClose && savedDrawer) {
      savedClose.addEventListener("click", function () {
        savedDrawer.classList.add("hidden");
      });
    }
    if (savedDrawer) {
      savedDrawer.addEventListener("click", function (e) {
        if (e.target === savedDrawer) savedDrawer.classList.add("hidden");
      });
    }
    if (savedAskAll) {
      savedAskAll.addEventListener("click", function () {
        var items = state.savedIds.map(findItemById).filter(Boolean).map(function (it) {
          return {
            name: it.name,
            priceLabel: (it.kind === "tent" ? "Mulai " : "") + formatPrice(it.minPrice)
          };
        });
        if (!items.length) return;
        window.BEBINUM_WA.openWhatsApp(window.BEBINUM_WA.buildShortlistMessage(items));
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.activeModal) closeProductModal();
        if (savedDrawer && !savedDrawer.classList.contains("hidden")) {
          savedDrawer.classList.add("hidden");
        }
      }
    });
  }

  function init() {
    var cfg = getConfig();
    var pricingNoteEl = document.getElementById("catalog-pricing-note");
    if (pricingNoteEl && cfg.website && cfg.website.pricingNote) {
      pricingNoteEl.textContent = cfg.website.pricingNote;
    }

    updateSavedBadge();
    renderWorldCategories();
    renderFeaturedProducts();
    populateCategoryOptions();
    renderCatalog();
    renderClassComparisonSection();
    renderSavedDrawer();
    bindEvents();

    // Open direct product modal if URL hash contains #produk/<id>
    if (window.location.hash && window.location.hash.indexOf("#produk/") === 0) {
      var targetId = window.location.hash.replace("#produk/", "").trim();
      if (targetId && findItemById(targetId)) {
        openProductModal(targetId);
      }
    }
  }

  window.BEBINUM_PRODUCTS = {
    init: init,
    applyCatalogPreset: applyCatalogPreset,
    openProductModal: openProductModal,
    closeProductModal: closeProductModal
  };
})(window);
