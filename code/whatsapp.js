/**
 * ============================================================================
 * BEBINUM RENTAL — WHATSAPP ORDER SYSTEM (whatsapp.js)
 * ============================================================================
 * Mengambil nomor Admin secara tunggal dari window.BEBINUM_CONFIG.admin.
 */

(function (window) {
  "use strict";

  function getConfig() {
    return window.BEBINUM_CONFIG || {};
  }

  function formatPrice(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      return "Hubungi Admin";
    }
    var cfg = getConfig();
    var locale = (cfg.website && cfg.website.locale) || "id-ID";
    var currency = (cfg.website && cfg.website.currency) || "IDR";
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: currency,
        maximumFractionDigits: 0
      }).format(amount);
    } catch (e) {
      return "Rp " + amount.toLocaleString("id-ID");
    }
  }

  function getSanitizedPhone() {
    var cfg = getConfig();
    var raw = (cfg.admin && cfg.admin.whatsappNumber) || "";
    return String(raw).replace(/[^\d]/g, "");
  }

  function buildOrderMessage(params) {
    var cfg = getConfig();
    var brandName = (cfg.website && cfg.website.name) || "BEBINUM RENTAL";
    var productName = params.productName || "-";
    var className = params.className || "Standar / Satuan";
    var priceText = params.priceFormatted || formatPrice(params.price);
    var duration = params.duration || "Sesuai Kesepakatan";

    return [
      "Halo Admin " + brandName + "!",
      "",
      "Saya ingin bertanya mengenai penyewaan produk berikut:",
      "",
      "Nama Produk: " + productName,
      "Kelas: " + className,
      "Harga: " + priceText,
      "Durasi: " + duration,
      "",
      "Mohon informasi lebih lanjut mengenai ketersediaan dan prosedur penyewaannya.",
      "",
      "Terima kasih."
    ].join("\n");
  }

  function buildShortlistMessage(items) {
    var cfg = getConfig();
    var brandName = (cfg.website && cfg.website.name) || "BEBINUM RENTAL";
    var lines = [
      "Halo Admin " + brandName + "!",
      "",
      "Saya ingin menanyakan ketersediaan beberapa produk berikut:"
    ];

    items.forEach(function (item, idx) {
      lines.push(
        idx + 1 + ". " + item.name + " (" + item.priceLabel + ")"
      );
    });

    lines.push("", "Mohon informasi ketersediaan dan total estimasi sewanya. Terima kasih.");
    return lines.join("\n");
  }

  function openWhatsApp(customMessage) {
    var cfg = getConfig();
    var phone = getSanitizedPhone();
    var msg = customMessage || (cfg.admin && cfg.admin.defaultGeneralMessage) || "Halo Admin!";
    if (!phone) {
      window.alert("Nomor WhatsApp Admin belum dikonfigurasi di code/asset.js.");
      return;
    }
    var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function orderProduct(params) {
    var msg = buildOrderMessage(params || {});
    openWhatsApp(msg);
  }

  window.BEBINUM_WA = {
    formatPrice: formatPrice,
    buildOrderMessage: buildOrderMessage,
    buildShortlistMessage: buildShortlistMessage,
    openWhatsApp: openWhatsApp,
    orderProduct: orderProduct
  };
})(window);
