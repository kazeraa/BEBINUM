/**
 * ============================================================================
 * BEBINUM RENTAL — PUSAT KONFIGURASI WEBSITE (asset.js)
 * ============================================================================
 * Data resmi disinkronkan dari Katalog Bebinum Rental (Google Drive):
 * - Harga & Paket Resmi: Paket Basic, Paket VIP 1, Paket VIP 2, Piknik & Party
 * - Logo, Foto Produk Asli, Ketentuan Sewa, dan Nomor WhatsApp Admin
 *
 * Seluruh informasi dapat diedit langsung melalui file ini.
 */

window.BEBINUM_CONFIG = {
  /* ------------------------------------------------------------------------
   * A. WEBSITE CONFIGURATION
   * ------------------------------------------------------------------------ */
  website: {
    name: "BEBINUM RENTAL",
    shortName: "BEBINUM",
    tagline: "NYAMAN • ESTETIK • PRAKTIS",
    subtitle:
      "Katalog resmi penyewaan tenda glamping, tenda piknik, dan paket party estetik — pasang di mana saja bebas, khusus Camp Gerbang Raung Paket VIP Free Bongkar Pasang.",
    description:
      "BEBINUM RENTAL — Rental tenda glamping, tenda piknik, shelter party, dan layanan dokumentasi di Camp Gerbang Raung & area Banyuwangi sekitarnya.",
    logo: "assets/logos/bebinum-emblem.png",
    mascotLogo: "assets/logos/bebinum-mascot.png",
    favicon: "assets/logos/favicon.svg",
    currency: "IDR",
    locale: "id-ID",
    pricingNote:
      "* Harga sewa belum termasuk tiket masuk camping. Paket VIP & Piknik Party khusus Camp Gerbang Raung sudah Free Bongkar Pasang.",
    colors: {
      primary: "#d6336c",
      primaryHover: "#b82559",
      secondary: "#fce7ef",
      background: "#fff9fb",
      surface: "#ffffff",
      surfaceElevated: "#fff0f5",
      border: "rgba(214, 51, 108, 0.14)",
      textPrimary: "#23191e",
      textSecondary: "#6d5962"
    }
  },

  /* ------------------------------------------------------------------------
   * B. INTRO VIDEO CONFIGURATION
   * ------------------------------------------------------------------------ */
  intro: {
    enabled: true,
    allowSkip: true,
    skipButtonLabel: "Skip Intro",
    replayButtonLabel: "Putar Intro",
    // Ganti path atau URL video MP4/WebM Anda di sini:
    videoUrl: "assets/videos/intro.mp4",
    videoType: "video/mp4",
    // Poster & fallback visual saat video belum diunggah atau browser menunda autoplay:
    posterUrl: "assets/images/hero-bebinum.jpg",
    fallbackDurationMs: 5000,
    eyebrow: "QUALITY TIME TOGETHER • CAMP GERBANG RAUNG",
    headline: "BEBINUM RENTAL",
    subheadline: "Happy Glamping bersama kami — Nyaman, Estetik, dan Praktis untuk keluarga & orang tersayang."
  },

  /* ------------------------------------------------------------------------
   * C. ADMIN & CONTACT CONFIGURATION (Sumber Tunggal Nomor WhatsApp)
   * ------------------------------------------------------------------------ */
  admin: {
    name: "Admin BEBINUM RENTAL",
    whatsappNumber: "6283114639757",
    whatsappDisplay: "0831-1463-9757",
    instagramHandle: "TikTok: Bebinum Rental",
    instagramUrl: "https://www.tiktok.com/search?q=Bebinum%20Rental",
    email: "",
    address: "Camp Gerbang Raung & Area Banyuwangi & Sekitarnya, Jawa Timur (Rental tenda pasang di mana saja bebas)",
    mapsUrl: "https://maps.google.com/?q=Camp+Gerbang+Raung+Banyuwangi",
    operatingHours:
      "Glamping Bermalam: Check-in 14.00 – Check-out 12.00 | Tenda Piknik: 08.00 – 16.00 | Piknik Party: 09.00 – 16.00",
    serviceInfo:
      "Booking tempat sesuai keinginan Anda, Admin akan membantu koordinasi ketersediaan tempat dengan pihak Gerbang Raung. Khusus Camp Gerbang Raung Paket VIP & Piknik Party sudah termasuk FREE bongkar pasang.",
    defaultGeneralMessage:
      "Halo Admin BEBINUM RENTAL!\n\nSaya ingin menanyakan ketersediaan tenda glamping / paket piknik serta jadwal booking tempat.\n\nMohon informasinya. Terima kasih."
  },

  /* ------------------------------------------------------------------------
   * D. KETENTUAN & ATURAN PENYEWAAN RESMI (Dari Halaman 2–9 Katalog)
   * ------------------------------------------------------------------------ */
  terms: {
    eyebrow: "SYARAT & KETENTUAN",
    title: "KETENTUAN BEBINUM RENTAL GLAMPING",
    subtitle: "Liburan alam menyenangkan bersama keluarga dan orang tercinta.",
    rules: [
      {
        number: "01",
        title: "Waktu Check-in & Check-out",
        details: [
          "Tenda Glamping Bermalam: Check-in jam 14.00, Check-out jam 12.00",
          "Tenda Piknik (tidak bermalam): Check-in jam 08.00, Check-out jam 16.00",
          "Piknik Korean Small Party / Bali Party: Check-in jam 09.00, Check-out jam 16.00"
        ]
      },
      {
        number: "02",
        title: "Biaya Sewa & Bongkar Pasang",
        details: [
          "Khusus Camp Gerbang Raung: Paket VIP & Piknik Party sudah FREE biaya bongkar pasang — tamu tinggal membawa makanan untuk dimasak bersama-sama.",
          "Paket Basic belum termasuk biaya pasang tenda (rental tenda pasang di mana saja bebas)."
        ]
      },
      {
        number: "03",
        title: "Tiket Camping",
        details: [
          "Harga sewa tenda BELUM TERMASUK tiket masuk area camping."
        ]
      },
      {
        number: "04",
        title: "Booking Tempat",
        details: [
          "Booking tempat sesuai yang Anda inginkan, kami akan koordinasi dengan pihak Gerbang Raung untuk ketersediaan tempat."
        ]
      }
    ],
    importantNotes: [
      "Segala kerusakan & kehilangan perlengkapan ditanggung penyewa.",
      "Wajib menjaga kebersihan area tenda dan lingkungan camp.",
      "No Smoking Area Tenda (dilarang merokok di dalam / area tenda)."
    ]
  },

  /* ------------------------------------------------------------------------
   * E. ADDITIONAL ASSETS & HOMEPAGE SECTIONS
   * ------------------------------------------------------------------------ */
  assets: {
    heroSlides: [
      {
        id: "slide-1",
        eyebrow: "KATALOG TENDA GLAMPING • GERBANG RAUNG",
        title: "BEBINUM\nRENTAL",
        lead: "NYAMAN • ESTETIK • PRAKTIS",
        description:
          "Tenda Family & Glamping estetik muat 2 hingga 12 orang. Tersedia Paket Basic, VIP 1, hingga VIP 2 — khusus Camp Gerbang Raung Paket VIP Free Bongkar Pasang.",
        ctaLabel: "Lihat Katalog",
        ctaTarget: "#katalog",
        image: "assets/images/hero-bebinum.jpg",
        imageAlt: "Suasana Glamping BEBINUM RENTAL"
      },
      {
        id: "slide-2",
        eyebrow: "SPESIAL MOMENT • PIKNIK & PARTY",
        title: "PIKNIK &\nSHELTER PARTY",
        lead: "TEMPAT PIKNIK RASA LIBURAN",
        description:
          "Pilihan Tenda Piknik (08.00–16.00), Korean Small Party, Bali Party Set Payung, hingga Shelter Party lengkap dekorasi dan peralatan makan.",
        ctaLabel: "Lihat Paket Party",
        ctaTarget: "#katalog",
        image: "assets/images/hero-glamping-sunset.jpg",
        imageAlt: "Suasana Glamping Sunset BEBINUM RENTAL"
      },
      {
        id: "slide-3",
        eyebrow: "QUALITY TIME TOGETHER",
        title: "FULL SET\nSIAP HUNI",
        lead: "TINGGAL BAWA BAHAN MASAKAN",
        description:
          "Paket VIP dilengkapi kasur, bantal, selimut, peralatan masak lengkap, cooler box, magicom, kipas angin, serta free mie instan, air mineral, kopi, dan teh.",
        ctaLabel: "Bandingkan Paket",
        ctaTarget: "#kelas-sewa",
        image: "assets/images/piknik-party-seruni.jpg",
        imageAlt: "Paket Piknik Party Seruni BEBINUM RENTAL"
      }
    ],

    worldCategories: [
      {
        number: "01",
        title: "GLAMPING SMALL",
        subtitle: "Sakura & Seruni (2–4 Orang)",
        filterGroup: "tents",
        filterCategory: "Glamping Small (2–4 Orang)",
        image: "assets/images/tenda-seruni.jpg"
      },
      {
        number: "02",
        title: "GLAMPING FAMILY",
        subtitle: "Tulip, Kenanga, Cempaka, Peony",
        filterGroup: "tents",
        filterCategory: "Glamping Family (4–8 Orang)",
        image: "assets/images/tenda-cempaka.jpg"
      },
      {
        number: "03",
        title: "BIG FAMILY (8–12P)",
        subtitle: "Tenda Glamping Big Rose",
        filterGroup: "tents",
        filterCategory: "Glamping Big Family (8–12 Orang)",
        image: "assets/images/tenda-big-rose.jpg"
      },
      {
        number: "04",
        title: "TENDA PIKNIK",
        subtitle: "Day Trip (Tidak Bermalam)",
        filterGroup: "tents",
        filterCategory: "Tenda Piknik",
        image: "assets/images/piknik-party-seruni.jpg"
      },
      {
        number: "05",
        title: "PARTY & DOKUMENTASI",
        subtitle: "Korean, Bali, Shelter & Foto",
        filterGroup: "equipment",
        filterCategory: "all",
        image: "assets/images/piknik-korean.jpg"
      }
    ],

    advantagesSection: {
      eyebrow: "KENAPA BEBINUM RENTAL",
      title: "NYAMAN, ESTETIK,\nDAN PRAKTIS",
      description:
        "Rental tenda pasang di mana saja bebas. Khusus area Camp Gerbang Raung, Paket VIP & Piknik Party sudah termasuk free bongkar pasang dan koordinasi lahan camp.",
      ctaLabel: "Lihat Ketentuan",
      ctaTarget: "#ketentuan",
      bannerImage: "assets/images/hero-glamping-sunset.jpg",
      items: [
        {
          icon: "shield",
          title: "WATERPROOF PU 3000MM & DOUBLE LAYER",
          description: "Seluruh unit tenda family dilengkapi perlindungan double layer dan ketahanan air PU 3000mm."
        },
        {
          icon: "package",
          title: "FREE BONGKAR PASANG (PAKET VIP)",
          description: "Khusus Camp Gerbang Raung, Paket VIP & Piknik Party sudah langsung dipasangkan oleh tim."
        },
        {
          icon: "layers",
          title: "PERLENGKAPAN SUPER LENGKAP",
          description: "Kasur, bantal, selimut, cooler box, water container, kompor + grill, hingga magicom & kipas di VIP 2."
        },
        {
          icon: "check",
          title: "FREE MIE, AIR MINERAL, COFFEE & TEA",
          description: "Setiap penyewaan Paket VIP & Tenda Piknik mendapatkan paket konsumsi hangat gratis."
        }
      ]
    },

    promoBanner: {
      image: "assets/images/hero-bebinum.jpg",
      eyebrow: "BOOKING TENDA GLAMPING / PARTY",
      title: "SIAP QUALITY TIME DI ALAM?",
      description:
        "Hubungi Admin Bebinum Rental melalui WhatsApp untuk cek ketersediaan tanggal, koordinasi spot Camp Gerbang Raung, atau request dekorasi acara spesial.",
      ctaLabel: "Chat Admin 0831-1463-9757",
      highlights: [
        {
          icon: "check-circle",
          title: "TENDA ESTETIK & BERSIH",
          description: "Spot foto menarik & nyaman untuk semua acara"
        },
        {
          icon: "clock",
          title: "CHECK-IN FLEKSIBEL",
          description: "Bermalam 14.00–12.00 | Piknik 08.00/09.00–16.00"
        },
        {
          icon: "package",
          title: "AMAN & TERPERCAYA",
          description: "Koordinasi langsung dengan Camp Gerbang Raung"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
   * F. ABOUT US CONFIGURATION
   * ------------------------------------------------------------------------ */
  about: {
    eyebrow: "TENTANG KAMI",
    title: "BEBINUM RENTAL",
    profileHeadline: "Solusi Glamping, Tenda Piknik & Outdoor Party Estetik di Banyuwangi.",
    profileDescription:
      "BEBINUM RENTAL menyediakan berbagai pilihan tenda glamping tipe family berkapasitas 2 hingga 12 orang, tenda piknik siang hari, dekorasi Korean & Bali Picnic Party, Shelter Party, hingga jasa dokumentasi foto & video dokumenter.",
    missionTitle: "Komitmen Pelayanan Kami",
    commitments: [
      "Menghadirkan pengalaman liburan alam yang nyaman, estetik, dan praktis bagi keluarga, pasangan, maupun rombongan.",
      "Menyediakan paket lengkap mulai dari Paket Basic hingga Paket VIP 2 sehingga tamu cukup membawa bahan makanan untuk dimasak bersama.",
      "Membantu koordinasi booking tempat di Camp Gerbang Raung serta layanan pemasangan bebas repot untuk Paket VIP."
    ],
    stats: [
      { value: "7 Tipe", label: "Unit Tenda Glamping" },
      { value: "PU 3000mm", label: "Waterproof Double Layer" },
      { value: "Free Pasang", label: "Paket VIP di Gerbang Raung" }
    ]
  },

  /* ------------------------------------------------------------------------
   * G. RINGKASAN PERBANDINGAN KELAS / PAKET PENYEWAAN
   * ------------------------------------------------------------------------ */
  rentalClassGuide: [
    {
      id: "basic",
      name: "Paket Basic",
      tagline: "Tenda + Lampu + Karpet Dalam",
      description:
        "Pilihan hemat berisi unit tenda sesuai kapasitas, karpet dalam, dan lampu (plus 2 kursi lipat khusus Big Rose). Belum termasuk biaya pasang tenda.",
      typicalInclusions: ["Unit Tenda Family", "Karpet Dalam", "Lampu Tenda", "Pasang di mana saja bebas"],
      serviceLevel: "Belum termasuk biaya pasang tenda"
    },
    {
      id: "vip1",
      name: "Paket VIP 1",
      tagline: "Full Set Tidur & Dapur + Bonus",
      description:
        "Paket lengkap siap bermalam: kasur (120 atau 160 cm) + bantal + selimut, 2 kursi lipat, 1 meja, cooler box, water container, kompor + alat masak/makan lengkap, dan free mie instan + air mineral + kopi + teh.",
      typicalInclusions: ["Kasur + Bantal + Selimut", "Set Meja & 2 Kursi Lipat", "Dapur, Grill, Cooler & Water Container", "Free Mie, Air Mineral, Coffee & Tea"],
      serviceLevel: "FREE Bongkar Pasang (Camp Gerbang Raung)"
    },
    {
      id: "vip2",
      name: "Paket VIP 2",
      tagline: "Extra Bed + Meja Masak + Magicom & Kipas",
      description:
        "Paket paling mewah dengan upgrade kasur lebih luas (kasur 160 cm atau 2 kasur 160 & 120 cm pada tipe Family), meja masak khusus, Magic Com, dan Kipas Angin.",
      typicalInclusions: ["Semua item Paket VIP 1", "Upgrade / 2 Kasur (160 & 120 cm)", "Meja Masak + Magic Com", "Kipas Angin + Free Bonus"],
      serviceLevel: "FREE Bongkar Pasang (Camp Gerbang Raung)"
    },
    {
      id: "piknik",
      name: "Paket Piknik & Party",
      tagline: "Day Trip (08.00/09.00 – 16.00) & Event",
      description:
        "Untuk acara santai tidak bermalam di Gerbang Raung maupun Banyuwangi: Tenda Piknik Medium/Large, Korean Small Party, Bali Party, atau Shelter Party.",
      typicalInclusions: ["Dekorasi / Alas & Bantal", "Peralatan Masak / Alat Makan", "Opsi Payung / Shelter Party", "Free Bonus sesuai paket"],
      serviceLevel: "Praktis & Estetik untuk Acara Spesial"
    }
  ],

  /* ------------------------------------------------------------------------
   * H. PRODUCT CONFIGURATION — DATA RESMI KATALOG BEBINUM RENTAL
   * ------------------------------------------------------------------------ */
  products: {
    tents: [
      {
        id: "tenda-sakura-small",
        name: "Tenda Glamping Sakura Small",
        category: "Glamping Small (2–4 Orang)",
        capacity: "2 – 4 Orang",
        capacityMax: 4,
        badge: "Tipe Family",
        featured: true,
        image: "assets/images/tenda-sakura.jpg",
        gallery: [
          { src: "assets/images/tenda-sakura.jpg", caption: "Tenda Glamping Sakura Small lengkap kanopi depan" },
          { src: "assets/images/hero-bebinum.jpg", caption: "Suasana setup glamping Bebinum Rental" }
        ],
        shortDescription:
          "Tenda Glamping tipe Family ukuran Small untuk 2–4 orang. Tersedia Paket Basic (Rp 200rb) dan Paket VIP 1 lengkap peralatan tidur & masak (Rp 275rb).",
        fullDescription:
          "Tenda Glamping Sakura Small cocok untuk pasangan atau keluarga kecil (2–4 orang). Check-in pukul 14.00 dan Check-out pukul 12.00. Rental tenda dapat dipasang di mana saja bebas, dan khusus Camp Gerbang Raung Paket VIP mendapatkan Free Bongkar Pasang.",
        specs: {
          dimensions: "Ukuran Small (Tipe Family 2–4 Orang)",
          material: "Waterproof PU 3000mm",
          capacity: "2 – 4 Orang (Paket VIP 1: 3–4 Orang)",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: [
            "Tenda Double Layer + Flysheet Kanopi",
            "Karpet Dalam & Lampu (Basic & VIP)"
          ],
          extraFacilities: [
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)",
            "Harga belum termasuk tiket masuk camping"
          ],
          customSpecs: [
            { label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" },
            { label: "Area Pasang", value: "Bebas di mana saja (VIP Free Pasang di Gerbang Raung)" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "Belum termasuk pasang",
            image: "assets/images/tenda-sakura.jpg",
            price: 200000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda sedang muat 2–4 orang (Belum termasuk biaya pasang tenda)",
            equipmentList: [
              "Tenda sedang muat 2–4 orang",
              "Lampu tenda",
              "Karpet dalam"
            ],
            facilities: [
              "Belum termasuk biaya pasang tenda",
              "Pasang di mana saja bebas"
            ]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Free Bongkar Pasang*",
            image: "assets/images/tenda-sakura.jpg",
            price: 275000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Full Set Tidur + Meja Kursi + Dapur Lengkap + Bonus",
            equipmentList: [
              "Tenda sedang muat 3–4 orang + Karpet dalam",
              "Kasur ukuran 120 + bantal + selimut",
              "Lampu dalam dan luar",
              "2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok",
              "Sendok + garpu + sumpit + Spatula + capit",
              "Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-seruni-small",
        name: "Tenda Glamping Seruni Small",
        category: "Glamping Small (2–4 Orang)",
        capacity: "2 – 4 Orang",
        capacityMax: 4,
        badge: "Populer",
        featured: true,
        image: "assets/images/tenda-seruni.jpg",
        gallery: [
          { src: "assets/images/tenda-seruni.jpg", caption: "Tenda Glamping Seruni Small dengan teras luas" },
          { src: "assets/images/piknik-party-seruni.jpg", caption: "Inspirasi setup Piknik Party dengan unit Seruni" }
        ],
        shortDescription:
          "Tenda Glamping Seruni ukuran Small (2–4 orang) bernuansa estetik hangat. Tersedia pilihan Paket Basic, VIP 1, hingga VIP 2 dengan Magic Com & Kipas Angin.",
        fullDescription:
          "Salah satu unit favorit Bebinum Rental untuk 2–4 orang. Dilengkapi kanopi teras estetik untuk bersantai, memasak, dan menikmati suasana pinus Gerbang Raung. Tersedia hingga Paket VIP 2 dengan kasur ukuran 160 cm, meja masak, Magic Com, dan kipas angin.",
        specs: {
          dimensions: "Ukuran Small (Tipe Family 2–4 Orang)",
          material: "Waterproof PU 3000mm",
          capacity: "2 – 4 Orang (Paket VIP: 3–4 Orang)",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: [
            "Unit Tenda Glamping Seruni + Kanopi Teras",
            "Karpet Dalam & Pencahayaan"
          ],
          extraFacilities: [
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP 1 & VIP 2)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)",
            "Tersedia juga versi Tenda Piknik (siang) & Piknik Party Seruni"
          ],
          customSpecs: [
            { label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "Belum termasuk pasang",
            image: "assets/images/tenda-seruni.jpg",
            price: 200000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda sedang muat 2–4 orang (Belum termasuk biaya pasang tenda)",
            equipmentList: [
              "Tenda sedang muat 2–4 orang",
              "Lampu tenda",
              "Karpet dalam"
            ],
            facilities: ["Belum termasuk biaya pasang tenda"]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Lengkap + Bonus",
            image: "assets/images/tenda-seruni.jpg",
            price: 375000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Kasur 120 + Bantal Selimut + Full Dapur & Meja Kursi",
            equipmentList: [
              "Tenda sedang muat 3–4 orang + Karpet dalam",
              "Kasur ukuran 120 + bantal + selimut",
              "Lampu dalam dan luar + 2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok + Sendok, garpu, sumpit",
              "Spatula + capit + Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          },
          {
            id: "vip2",
            name: "Paket VIP 2",
            highlight: "Kasur 160 + Magicom + Kipas",
            image: "assets/images/piknik-party-seruni.jpg",
            price: 475000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Upgrade Kasur 160 + Meja Masak + Magic Com + Kipas Angin",
            equipmentList: [
              "Seluruh kelengkapan Paket VIP 1",
              "Upgrade Kasur ukuran 160 + bantal + selimut",
              "Meja masak khusus",
              "Magic Com (penanak nasi)",
              "Kipas angin"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-tulip-mp2",
        name: "Tenda Glamping Tulip MP2",
        category: "Glamping Family (4–8 Orang)",
        capacity: "4 – 6 Orang (maks. 6–8)",
        capacityMax: 8,
        badge: "Unggulan",
        featured: true,
        image: "assets/images/tenda-tulip.jpg",
        gallery: [
          { src: "assets/images/tenda-tulip.jpg", caption: "Tenda Glamping Tulip MP2 kapasitas family" },
          { src: "assets/images/hero-glamping-sunset.jpg", caption: "Suasana camp keluarga" }
        ],
        shortDescription:
          "Tenda Glamping Family kapasitas 4–6 orang (hingga 6–8 orang) dengan ruang lega, tersedia Paket Basic, VIP 1, dan VIP 2 (2 Kasur).",
        fullDescription:
          "Tenda Glamping Tulip MP2 hadir untuk rombongan kecil atau keluarga dengan ruang tidur lebih lega dan teras luas. Pada Paket VIP 2 tersedia 2 buah kasur (ukuran 160 dan 120 cm) lengkap dengan meja masak, Magic Com, dan kipas angin.",
        specs: {
          dimensions: "Tipe Family MP2 (4–6 Orang / Kapasitas 6–8 Person)",
          material: "Waterproof PU 3000mm",
          capacity: "4 – 6 Orang (maks. 6–8 Orang)",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: [
            "Unit Tenda Family Tulip MP2 + Kanopi Depan",
            "Karpet Dalam & Lampu"
          ],
          extraFacilities: [
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP 1 & VIP 2)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)"
          ],
          customSpecs: [
            { label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "Belum termasuk pasang",
            image: "assets/images/tenda-tulip.jpg",
            price: 300000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda Family muat 4–6 orang (Belum termasuk biaya pasang)",
            equipmentList: [
              "Tenda Family muat 4–6 orang",
              "Lampu tenda",
              "Karpet dalam"
            ],
            facilities: ["Belum termasuk biaya pasang tenda"]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Kasur 160 + Full Set",
            image: "assets/images/tenda-tulip.jpg",
            price: 450000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Kasur 160 + Bantal Selimut + Full Dapur & Meja Kursi",
            equipmentList: [
              "Tenda Family muat 4–6 orang + Karpet dalam",
              "Kasur ukuran 160 + bantal + selimut",
              "Lampu dalam dan luar + 2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok + Sendok, garpu, sumpit",
              "Spatula + capit + Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          },
          {
            id: "vip2",
            name: "Paket VIP 2",
            highlight: "2 Kasur (160 & 120)",
            image: "assets/images/tenda-tulip.jpg",
            price: 550000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "2 Kasur (160 & 120) + Meja Masak + Magic Com + Kipas Angin",
            equipmentList: [
              "Seluruh kelengkapan Paket VIP 1",
              "Upgrade 2 Kasur ukuran 160 dan 120 + bantal + selimut",
              "Meja masak khusus",
              "Magic Com + Kipas angin"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-kenanga-mp1",
        name: "Tenda Glamping Kenanga MP1",
        category: "Glamping Family (4–8 Orang)",
        capacity: "6 – 8 Orang",
        capacityMax: 8,
        badge: "Rekomendasi",
        featured: true,
        image: "assets/images/tenda-kenanga.jpg",
        gallery: [
          { src: "assets/images/tenda-kenanga.jpg", caption: "Tenda Glamping Kenanga MP1 kapasitas 6–8 orang" }
        ],
        shortDescription:
          "Tenda Family berkapasitas 6–8 orang dengan kanopi super lebar di bagian depan. Pilihan Paket Basic (Rp 300rb), VIP 1 (Rp 500rb), dan VIP 2 (Rp 600rb).",
        fullDescription:
          "Tenda Glamping Kenanga MP1 ideal untuk keluarga besar maupun gathering sahabat 6–8 orang. Kanopi lebar memberikan area bersantai dan makan bersama yang teduh di depan tenda.",
        specs: {
          dimensions: "Tipe Family MP1 (6–8 Orang)",
          material: "Waterproof PU 3000mm",
          capacity: "6 – 8 Orang",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: ["Unit Tenda Family Kenanga MP1", "Karpet Dalam & Lampu"],
          extraFacilities: [
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)"
          ],
          customSpecs: [{ label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" }]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "Belum termasuk pasang",
            image: "assets/images/tenda-kenanga.jpg",
            price: 300000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda Family muat 6–8 orang (Belum termasuk biaya pasang)",
            equipmentList: ["Tenda Family muat 6–8 orang", "Lampu", "Karpet dalam"],
            facilities: ["Belum termasuk biaya pasang tenda"]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Kasur 160 + Full Set",
            image: "assets/images/tenda-kenanga.jpg",
            price: 500000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Kasur 160 + Bantal Selimut + Peralatan Dapur & Makan Lengkap",
            equipmentList: [
              "Tenda Family muat 6–8 orang + Karpet dalam",
              "Kasur ukuran 160 + bantal + selimut",
              "Lampu dalam dan luar + 2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok + Sendok, garpu, sumpit",
              "Spatula + capit + Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          },
          {
            id: "vip2",
            name: "Paket VIP 2",
            highlight: "2 Kasur + Magicom + Kipas",
            image: "assets/images/tenda-kenanga.jpg",
            price: 600000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "2 Kasur (160 & 120) + Meja Masak + Magic Com + Kipas Angin",
            equipmentList: [
              "Seluruh kelengkapan Paket VIP 1",
              "Upgrade 2 Kasur ukuran 160 dan 120 + bantal + selimut",
              "Meja masak + Magic Com + Kipas angin"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-cempaka",
        name: "Tenda Glamping Cempaka",
        category: "Glamping Family (4–8 Orang)",
        capacity: "6 – 8 Orang",
        capacityMax: 8,
        badge: "Unggulan",
        featured: true,
        image: "assets/images/tenda-cempaka.jpg",
        gallery: [
          { src: "assets/images/tenda-cempaka.jpg", caption: "Tenda Glamping Cempaka warna krem natural" }
        ],
        shortDescription:
          "Tenda Glamping Cempaka warna krem natural berjendela besar untuk 6–8 orang. Tersedia Paket Basic (Rp 300rb), VIP 1 (Rp 500rb), dan VIP 2 (Rp 600rb).",
        fullDescription:
          "Tenda Glamping Cempaka menawarkan jendela sirkulasi udara ekstra lebar dan area teras teduh yang estetik. Cocok untuk glamping keluarga 6–8 orang maupun sesi foto estetik bersama orang tercinta.",
        specs: {
          dimensions: "Tipe Family Cempaka (6–8 Orang)",
          material: "Waterproof PU 3000mm",
          capacity: "6 – 8 Orang",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: ["Unit Tenda Family Cempaka", "Karpet Dalam & Lampu"],
          extraFacilities: [
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)"
          ],
          customSpecs: [{ label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" }]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "Belum termasuk pasang",
            image: "assets/images/tenda-cempaka.jpg",
            price: 300000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda Family muat 6–8 orang (Belum termasuk biaya pasang)",
            equipmentList: ["Tenda Family muat 6–8 orang", "Lampu", "Karpet dalam"],
            facilities: ["Belum termasuk biaya pasang tenda"]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Kasur 160 + Full Set",
            image: "assets/images/tenda-cempaka.jpg",
            price: 500000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Kasur 160 + Bantal Selimut + Full Dapur & Meja Kursi",
            equipmentList: [
              "Tenda Family muat 6–8 orang + Karpet dalam",
              "Kasur ukuran 160 + bantal + selimut",
              "Lampu dalam dan luar + 2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok + Sendok, garpu, sumpit",
              "Spatula + capit + Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          },
          {
            id: "vip2",
            name: "Paket VIP 2",
            highlight: "2 Kasur + Magicom + Kipas",
            image: "assets/images/tenda-cempaka.jpg",
            price: 600000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "2 Kasur (160 & 120) + Meja Masak + Magic Com + Kipas Angin",
            equipmentList: [
              "Seluruh kelengkapan Paket VIP 1",
              "Upgrade 2 Kasur ukuran 160 dan 120 + bantal + selimut",
              "Meja masak + Magic Com + Kipas angin"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-peony",
        name: "Tenda Glamping Peony",
        category: "Glamping Family (4–8 Orang)",
        capacity: "6 – 8 Orang",
        capacityMax: 8,
        badge: "Populer",
        featured: true,
        image: "assets/images/tenda-peony.jpg",
        gallery: [
          { src: "assets/images/tenda-peony.jpg", caption: "Tenda Glamping Peony dengan desain bright aesthetic" }
        ],
        shortDescription:
          "Tenda Glamping Peony bernuansa cerah estetik untuk 6–8 orang. Tersedia Paket Basic (Rp 300rb), VIP 1 (Rp 500rb), dan VIP 2 (Rp 600rb).",
        fullDescription:
          "Tenda Glamping Peony tampil elegan dengan warna sand-cream lembut dan ruang kabin tinggi untuk kenyamanan maksimal 6–8 orang.",
        specs: {
          dimensions: "Tipe Family Peony (6–8 Orang)",
          material: "Waterproof PU 3000mm",
          capacity: "6 – 8 Orang",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: ["Unit Tenda Family Peony", "Karpet Dalam & Lampu"],
          extraFacilities: [
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)"
          ],
          customSpecs: [{ label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" }]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "Belum termasuk pasang",
            image: "assets/images/tenda-peony.jpg",
            price: 300000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda Family muat 6–8 orang (Belum termasuk biaya pasang)",
            equipmentList: ["Tenda Family muat 6–8 orang", "Lampu", "Karpet dalam"],
            facilities: ["Belum termasuk biaya pasang tenda"]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Kasur 160 + Full Set",
            image: "assets/images/tenda-peony.jpg",
            price: 500000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Kasur 160 + Bantal Selimut + Full Dapur & Meja Kursi",
            equipmentList: [
              "Tenda Family muat 6–8 orang + Karpet dalam",
              "Kasur ukuran 160 + bantal + selimut",
              "Lampu dalam dan luar + 2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok + Sendok, garpu, sumpit",
              "Spatula + capit + Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          },
          {
            id: "vip2",
            name: "Paket VIP 2",
            highlight: "2 Kasur + Magicom + Kipas",
            image: "assets/images/tenda-peony.jpg",
            price: 600000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "2 Kasur (160 & 120) + Meja Masak + Magic Com + Kipas Angin",
            equipmentList: [
              "Seluruh kelengkapan Paket VIP 1",
              "Upgrade 2 Kasur ukuran 160 dan 120 + bantal + selimut",
              "Meja masak + Magic Com + Kipas angin"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-big-rose",
        name: "Tenda Glamping Big Rose",
        category: "Glamping Big Family (8–12 Orang)",
        capacity: "8 – 12 Orang",
        capacityMax: 12,
        badge: "Kapasitas Terbesar",
        featured: true,
        image: "assets/images/tenda-big-rose.jpg",
        gallery: [
          { src: "assets/images/tenda-big-rose.jpg", caption: "Tenda Glamping Big Rose kapasitas 8–12 orang" }
        ],
        shortDescription:
          "Tenda Family berkapasitas besar untuk 8–12 orang! Paket Basic sudah termasuk 2 kursi lipat (Rp 250rb), VIP 1 (Rp 600rb), dan VIP 2 (Rp 700rb).",
        fullDescription:
          "Pilihan terbaik untuk keluarga besar, reuni, atau rombongan hingga 12 orang. Uniknya, bahkan Paket Basic pada Big Rose sudah termasuk karpet dalam, lampu, serta 2 kursi lipat.",
        specs: {
          dimensions: "Tipe Big Family (8–12 Orang)",
          material: "Waterproof PU 3000mm",
          capacity: "8 – 12 Orang",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: ["Unit Tenda Big Rose 8–12 Orang", "Karpet Dalam & Lampu"],
          extraFacilities: [
            "Paket Basic sudah bonus 2 kursi lipat",
            "Free Bongkar Pasang khusus Camp Gerbang Raung (Paket VIP)",
            "Free Mie Instan + Air Mineral + Coffee + Tea (Paket VIP)"
          ],
          customSpecs: [{ label: "Check-in / Check-out", value: "14.00 WIB / 12.00 WIB" }]
        },
        classes: [
          {
            id: "basic",
            name: "Paket Basic",
            highlight: "+ 2 Kursi Lipat",
            image: "assets/images/tenda-big-rose.jpg",
            price: 250000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Tenda Family muat 8–12 orang + Karpet + Lampu + 2 Kursi Lipat",
            equipmentList: [
              "Tenda Family muat 8–12 orang",
              "Karpet dalam",
              "Lampu tenda",
              "2 kursi lipat"
            ],
            facilities: ["Belum termasuk biaya pasang tenda"]
          },
          {
            id: "vip1",
            name: "Paket VIP 1",
            highlight: "Kasur 160 + Full Set",
            image: "assets/images/tenda-big-rose.jpg",
            price: 600000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "Kasur 160 + Bantal Selimut + Full Dapur & Meja Kursi",
            equipmentList: [
              "Tenda Family muat 8–12 orang + Karpet dalam",
              "Kasur ukuran 160 + bantal + selimut",
              "Lampu dalam dan luar + 2 kursi lipat + 1 meja",
              "Cooler box + Water Container",
              "Kompor + gas + wajan grill + Teflon + panci air",
              "2 piring + 2 gelas + 1 mangkok + Sendok, garpu, sumpit",
              "Spatula + capit + Tempat sampah + Sabun cuci piring"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          },
          {
            id: "vip2",
            name: "Paket VIP 2",
            highlight: "2 Kasur + Magicom + Kipas",
            image: "assets/images/tenda-big-rose.jpg",
            price: 700000,
            duration: "Check-in 14.00 – Check-out 12.00",
            specs: "2 Kasur (160 & 120) + 1 Meja Masak + Magic Com + Kipas Angin",
            equipmentList: [
              "Seluruh kelengkapan Paket VIP 1",
              "Upgrade 2 Kasur ukuran 160 dan 120 + bantal + selimut",
              "1 meja masak khusus",
              "Magic Com + Kipas angin"
            ],
            facilities: [
              "FREE Mie Instan + Air Mineral + Coffee + Tea",
              "FREE Bongkar Pasang (Khusus Camp Gerbang Raung)"
            ]
          }
        ]
      },
      {
        id: "tenda-piknik-glamping",
        name: "Tenda Piknik Glamping (Tidak Bermalam)",
        category: "Tenda Piknik",
        capacity: "2–4 Orang (Medium) / 6–8 Orang (Large)",
        capacityMax: 8,
        badge: "Day Trip",
        featured: true,
        image: "assets/images/piknik-party-seruni.jpg",
        gallery: [
          { src: "assets/images/tenda-seruni.jpg", caption: "Medium Piknik (Tipe Seruni) kapasitas 2–4 orang" },
          { src: "assets/images/tenda-cempaka.jpg", caption: "Large Piknik (Peony, Kenanga, Tulip, Cempaka) 6–8 orang" }
        ],
        shortDescription:
          "Tempat piknik rasa liburan di Gerbang Raung tanpa bermalam (08.00–16.00). Tersedia Medium (Tipe Seruni Rp 200rb) dan Large (Peony/Kenanga/Tulip/Cempaka Rp 250rb).",
        fullDescription:
          "Khusus tidak bermalam di lokasi Gerbang Raung (Check-in 08.00, Check-out 16.00). Sudah lengkap fasilitas Full Set berupa Kasur + Bantal, Peralatan Masak, serta Free Mie Instan, Coffee, Tea, dan 1 pcs Gas Portable.",
        specs: {
          dimensions: "Medium (Seruni) & Large (Peony / Kenanga / Tulip / Cempaka)",
          material: "Waterproof PU 3000mm",
          capacity: "2–4 Orang (Medium) / 6–8 Orang (Large)",
          frame: "Double Layer Construction",
          waterproof: "PU 3000mm",
          weight: null,
          includedGear: ["Kasur + Bantal", "Peralatan Masak"],
          extraFacilities: [
            "FREE Mie Instan, Coffee, Tea, dan Gas Portable 1 pcs",
            "Lokasi: Gerbang Raung (Check-in 08.00 – Check-out 16.00)"
          ],
          customSpecs: [
            { label: "Check-in / Check-out", value: "08.00 WIB / 16.00 WIB (Tidak Bermalam)" },
            { label: "Pilihan Tipe Large", value: "Peony, Kenanga, Tulip, atau Cempaka" }
          ]
        },
        classes: [
          {
            id: "piknik-medium",
            name: "Medium Piknik (Seruni)",
            highlight: "2–4 Orang",
            image: "assets/images/tenda-seruni.jpg",
            price: 200000,
            duration: "Check-in 08.00 – Check-out 16.00",
            specs: "Tenda Tipe Seruni (2–4 Orang) + Full Set Piknik",
            equipmentList: [
              "Tenda Glamping Tipe Seruni (2–4 orang)",
              "Kasur + Bantal",
              "Peralatan Masak"
            ],
            facilities: [
              "FREE Mie Instan, Coffee, Tea, & Gas Portable 1 pcs",
              "Lokasi: Gerbang Raung (tidak bermalam)"
            ]
          },
          {
            id: "piknik-large",
            name: "Large Piknik (6–8 Orang)",
            highlight: "Peony/Kenanga/Tulip/Cempaka",
            image: "assets/images/tenda-cempaka.jpg",
            price: 250000,
            duration: "Check-in 08.00 – Check-out 16.00",
            specs: "Tipe Peony / Kenanga / Tulip / Cempaka (6–8 Orang) + Full Set",
            equipmentList: [
              "Pilihan Tenda Tipe Peony, Kenanga, Tulip, atau Cempaka",
              "Kasur + Bantal",
              "Peralatan Masak"
            ],
            facilities: [
              "FREE Mie Instan, Coffee, Tea, & Gas Portable 1 pcs",
              "Lokasi: Gerbang Raung (tidak bermalam)"
            ]
          }
        ]
      }
    ],

    /* ----------------------------------------------------------------------
     * PAKET PARTY, PIKNIK PARTY & DOKUMENTASI (Dari Halaman 11, 13–16)
     * ---------------------------------------------------------------------- */
    equipment: [
      {
        id: "paket-piknik-party-seruni",
        name: "Paket Piknik Party Seruni (Bermalam)",
        category: "Tenda Party & Piknik",
        badge: "Terlaris",
        featured: true,
        image: "assets/images/piknik-party-seruni.jpg",
        gallery: [{ src: "assets/images/piknik-party-seruni.jpg", caption: "Set tenda lengkap + dekorasi piknik party di depan tenda" }],
        price: 475000,
        duration: "per malam",
        unit: "Kapasitas 4 Orang",
        shortDescription:
          "Set tenda lengkap kapasitas 4 orang + perlengkapan tidur + peralatan dapur + dekorasi piknik party estetik di depan tenda.",
        fullDescription:
          "Suasana estetik & nyaman untuk merayakan momen spesial bersama orang tersayang. Sudah termasuk Free Air Mineral dan Free Bongkar Pasang khusus Paket Piknik Party.",
        specs: [
          { label: "Tenda", value: "Kapasitas 4 Orang" },
          { label: "Perlengkapan Tidur", value: "Kasur + Bantal + Selimut" },
          { label: "Peralatan Dapur", value: "Kompor + Peralatan Masak & Makan" },
          { label: "Dekorasi Piknik", value: "Alas Piknik + Bantal Hiasan + Lampu" },
          { label: "Bonus & Layanan", value: "FREE Air Mineral + FREE Bongkar Pasang" }
        ]
      },
      {
        id: "piknik-korean-small-party",
        name: "Piknik Korean Small Party",
        category: "Tenda Party & Piknik",
        badge: "Estetik",
        featured: true,
        image: "assets/images/piknik-korean.jpg",
        gallery: [{ src: "assets/images/piknik-korean.jpg", caption: "Konsep piknik ala Korea lengkap balon & dekorasi" }],
        price: 150000,
        duration: "per hari (09.00 – 16.00)",
        unit: "Area Banyuwangi & Sekitarnya",
        shortDescription:
          "Konsep piknik ala Korea yang imut, estetik, dan berkesan untuk ulang tahun, date romantis, arisan, atau gathering.",
        fullDescription:
          "Lengkap set alat makan + properti foto aesthetic, dekorasi balon & backdrop, bantal & alas duduk nyaman, hingga music bluetooth dan hadiah kejutan. Free bongkar pasang untuk paket ini.",
        specs: [
          { label: "Waktu", value: "Check-in 09.00 Siang – Check-out 16.00 Sore" },
          { label: "Fasilitas Utama", value: "Payung Picnic, Tikar Picnic, Set Alat Makan Lengkap" },
          { label: "Dekorasi & Properti", value: "Dekorasi Estetik (Balon & Backdrop), Keranjang Picnic, Properti Foto" },
          { label: "Tambahan", value: "Bantal & Alas Duduk, Hadiah Kejutan, Music Bluetooth" },
          { label: "Area & Layanan", value: "Area Banyuwangi & Sekitarnya • FREE Bongkar Pasang" }
        ]
      },
      {
        id: "piknik-bali-party",
        name: "Piknik Bali Party (Set Payung)",
        category: "Tenda Party & Piknik",
        badge: "Romantis",
        featured: true,
        image: "assets/images/piknik-bali.jpg",
        gallery: [{ src: "assets/images/piknik-bali.jpg", caption: "Set Payung Bali & Meja Kayu Low Table" }],
        price: 175000,
        duration: "per hari (09.00 – 16.00)",
        unit: "Area Banyuwangi & Sekitarnya",
        shortDescription:
          "Piknik estetik ala Bali lengkap Payung Bali, meja kayu low table, dekorasi bunga & lilin, serta set alat makan lengkap.",
        fullDescription:
          "Cocok untuk piknik keluarga, date romantis, birthday party, arisan, maupun gathering teman di area Banyuwangi dan sekitarnya.",
        specs: [
          { label: "Waktu", value: "Check-in 09.00 Pagi – Check-out 16.00 Sore" },
          { label: "Furnitur Utama", value: "Payung Bali, Meja Kayu Low Table, Bantal Duduk & Alas" },
          { label: "Dekorasi & Makan", value: "Set Alat Makan Lengkap, Dekorasi Bunga & Lilin" },
          { label: "Properti", value: "Keranjang Piknik & Properti Foto Estetik" },
          { label: "Area Layanan", value: "Area Banyuwangi & Sekitarnya" }
        ]
      },
      {
        id: "shelter-party",
        name: "Shelter Party",
        category: "Tenda Party & Piknik",
        badge: "Acara Grup",
        featured: true,
        image: "assets/images/shelter-party.jpg",
        gallery: [{ src: "assets/images/shelter-party.jpg", caption: "Shelter Party estetik lengkap meja kursi & dekorasi" }],
        price: 300000,
        duration: "per hari (+ Sound & Mic 2 pcs: +Rp 100.000/hari)",
        unit: "Paket Shelter",
        shortDescription:
          "Hadirkan momen spesial bersama orang tersayang dengan Shelter Party yang estetik, nyaman, dan lega. Tersedia add-on Sound & Mic 2 pcs.",
        fullDescription:
          "Ideal untuk perayaan ulang tahun, gathering komunitas, maupun jamuan outdoor bersama. Harga dasar Rp 300.000/hari; dapat ditambah Sound & Mic 2 pcs (+Rp 100.000/hari).",
        specs: [
          { label: "Tarif Dasar Shelter", value: "Rp 300.000 / hari" },
          { label: "Add-on Sound & Mic (2 pcs)", value: "+ Rp 100.000 / hari (Total Rp 400.000 / hari)" },
          { label: "Nuansa", value: "Estetik & Nyaman untuk acara spesial / birthday / gathering" }
        ]
      },
      {
        id: "paket-dokumentasi-foto-video",
        name: "Paket Dokumentasi Foto & Film Dokumenter",
        category: "Dokumentasi & Lainnya",
        badge: "Add-On Favorit",
        featured: false,
        image: "assets/images/paket-dokumentasi.jpg",
        gallery: [{ src: "assets/images/paket-dokumentasi.jpg", caption: "Hasil dokumentasi foto estetik dan video dokumenter 1 menit" }],
        price: 165000,
        duration: "per paket acara",
        unit: "10 Foto + Video 1 Menit",
        shortDescription:
          "Abadikan momen seru ulang tahun, anniversary, dan acara spesial lainnya dengan 10 foto estetik & video film dokumenter 1 menit.",
        fullDescription:
          "Cocok dipadukan dengan paket Glamping maupun Piknik Party. Hasil foto natural dan estetik ditambah video edit 1 menit yang juga di-upload di konten TikTok Bebinum Rental.",
        specs: [
          { label: "Output Foto", value: "10 file foto estetik dan natural" },
          { label: "Output Video", value: "Video film dokumenter durasi 1 menit (sudah edit)" },
          { label: "Publikasi", value: "Upload di konten TikTok Bebinum Rental" },
          { label: "Cocok Untuk", value: "Ulang tahun, anniversary, dan acara spesial lainnya" }
        ]
      },
      {
        id: "kelengkapan-paket-vip-bebinum",
        name: "Kelengkapan Fasilitas Dapur & Tidur (Termasuk di Paket VIP)",
        category: "Dokumentasi & Lainnya",
        badge: "Termasuk di VIP",
        featured: false,
        image: "assets/images/gear-living.jpg",
        gallery: [
          { src: "assets/images/gear-living.jpg", caption: "Meja & 2 kursi lipat camp living" },
          { src: "assets/images/gear-sleep.jpg", caption: "Kasur, bantal, dan selimut bersih" }
        ],
        price: null,
        duration: "Bundling Paket VIP 1 & VIP 2",
        unit: "Termasuk Paket VIP",
        shortDescription:
          "Seluruh perlengkapan tidur, meja kursi, cooler box, water container, alat masak grill/teflon, hingga magicom & kipas angin tersedia di Paket VIP.",
        fullDescription:
          "Bebinum Rental menyediakan paket siap huni agar Anda tidak perlu repot membawa alat dari rumah. Hubungi Admin bila membutuhkan tambahan perlengkapan di luar paket standar.",
        specs: [
          { label: "Perlengkapan Tidur", value: "Kasur (120 / 160 cm) + Bantal + Selimut + Karpet Dalam" },
          { label: "Furnitur & Listrik", value: "2 Kursi Lipat, 1 Meja, Lampu Dalam/Luar (VIP 2: Meja Masak, Magicom, Kipas)" },
          { label: "Dapur & Makan", value: "Cooler Box, Water Container, Kompor + Gas, Wajan Grill + Teflon + Panci Air" },
          { label: "Alat Makan & Kebersihan", value: "2 Piring, 2 Gelas, 1 Mangkok, Sendok, Garpu, Sumpit, Spatula, Capit, Tempat Sampah, Sabun Cuci Piring" }
        ]
      }
    ]
  }
};
