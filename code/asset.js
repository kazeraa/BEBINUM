/**
 * ============================================================================
 * BEBINUM RENTAL — PUSAT KONFIGURASI WEBSITE (asset.js)
 * ============================================================================
 * Seluruh konten, warna, video intro, kontak Admin WhatsApp, informasi usaha,
 * katalog tenda, kelas penyewaan, harga, spesifikasi, dan perlengkapan camping
 * dikelola terpusat di file ini.
 *
 * PETUNJUK EDIT UNTUK ADMIN / PEMILIK:
 * 1. Ubah nomor WhatsApp pada `admin.whatsappNumber` (format kode negara, misal 628xxx tanpa +).
 * 2. Ubah video intro pada `intro.videoUrl` (misal "assets/videos/intro.mp4").
 * 3. Sesuaikan harga, durasi, foto, dan spesifikasi setiap produk di bagian `products`.
 * 4. Jangan menghapus struktur kunci utama agar seluruh fitur tetap berjalan normal.
 */

window.BEBINUM_CONFIG = {
  /* ------------------------------------------------------------------------
   * A. WEBSITE CONFIGURATION
   * ------------------------------------------------------------------------ */
  website: {
    name: "BEBINUM RENTAL",
    shortName: "BEBINUM",
    tagline: "BUILT FOR THE WILD.",
    subtitle: "Katalog resmi penyewaan tenda camping & perlengkapan outdoor berkualitas untuk pendakian, family camp, hingga glamping.",
    description: "BEBINUM RENTAL menyediakan penyewaan tenda camping dan perlengkapan perkemahan terawat dengan pilihan kelas fleksibel dan pemesanan mudah via WhatsApp.",
    logo: "assets/logos/bebinum-logo.svg",
    favicon: "assets/logos/favicon.svg",
    currency: "IDR",
    locale: "id-ID",
    pricingNote: "* Harga sewa tertera merupakan tarif dasar per durasi paket sesuai konfigurasi Admin dan dapat dikonfirmasi kembali saat pemesanan.",
    colors: {
      primary: "#d6336c",          // Rose Pink Utama
      primaryHover: "#b82559",     // Deep Rose Hover
      secondary: "#fce7ef",        // Soft Blush Pink
      background: "#fff9fb",       // White-Blush Canvas
      surface: "#ffffff",          // Crisp Pure White Card/Panel
      surfaceElevated: "#fff0f5",  // Soft Pink Hover Surface
      border: "rgba(214, 51, 108, 0.14)",
      textPrimary: "#23191e",      // Deep Plum Charcoal Text
      textSecondary: "#6d5962"     // Muted Rose-Slate Text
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
    posterUrl: "assets/images/hero-camp.jpg",
    // Durasi fallback otomatis (ms) jika file video belum tersedia di folder assets/videos/
    fallbackDurationMs: 5500,
    eyebrow: "CAMPING EQUIPMENT & TENT RENTAL",
    headline: "BEBINUM RENTAL",
    subheadline: "Siapkan perjalanan alam terbaik Anda dengan tenda dan perlengkapan terkurasi."
  },

  /* ------------------------------------------------------------------------
   * C. ADMIN & CONTACT CONFIGURATION (Sumber Tunggal Nomor WhatsApp)
   * ------------------------------------------------------------------------ */
  admin: {
    name: "Admin BEBINUM RENTAL",
    // Format internasional tanpa tanda '+' atau spasi:
    whatsappNumber: "6281234567890",
    whatsappDisplay: "+62 812-3456-7890",
    instagramHandle: "@bebinum.rental",
    instagramUrl: "https://instagram.com/bebinum.rental",
    email: "admin@bebinumrental.id",
    address: "Basecamp BEBINUM RENTAL, Jl. Raya Gunung Raung No. 28, Banyuwangi, Jawa Timur",
    mapsUrl: "https://maps.google.com/?q=Gunung+Raung+Banyuwangi",
    operatingHours: "Senin – Minggu, 07.00 – 21.00 WIB",
    serviceInfo: "Melayani konsultasi rute, rekomendasi kapasitas tenda, pengecekan alat sebelum serah terima, dan penjadwalan ambil/antar perlengkapan.",
    defaultGeneralMessage:
      "Halo Admin BEBINUM RENTAL!\n\nSaya ingin berkonsultasi mengenai ketersediaan tenda dan perlengkapan camping untuk jadwal keberangkatan saya.\n\nMohon informasinya. Terima kasih."
  },

  /* ------------------------------------------------------------------------
   * D. ADDITIONAL ASSETS & HOMEPAGE SECTIONS
   * ------------------------------------------------------------------------ */
  assets: {
    heroSlides: [
      {
        id: "slide-1",
        eyebrow: "EXPEDITION & GLAMPING SERIES",
        title: "BEBINUM\nRENTAL",
        lead: "BUILT FOR THE WILD.",
        description: "Sewa tenda dan perlengkapan camping siap pakai — bersih, teruji cuaca ekstrem, dengan pilihan paket kelas sesuai kebutuhan perjalanan Anda.",
        ctaLabel: "Lihat Katalog",
        ctaTarget: "#katalog",
        image: "assets/images/hero-camp.jpg",
        imageAlt: "Suasana camping senja dengan tenda geodesic BEBINUM RENTAL"
      },
      {
        id: "slide-2",
        eyebrow: "KOMFORT DI ALAM TERBUKA",
        title: "GLAMPING\nCOLLECTION",
        lead: "RUANG NYAMAN DI BAWAH BINTANG.",
        description: "Pilihan tenda kanvas luas dan set perlengkapan camp living lengkap untuk keluarga maupun komunitas.",
        ctaLabel: "Bandingkan Kelas",
        ctaTarget: "#kelas-sewa",
        image: "assets/images/tent-glamping.jpg",
        imageAlt: "Tenda glamping kanvas hangat di malam hari"
      },
      {
        id: "slide-3",
        eyebrow: "ULTRALIGHT & ALPINE READY",
        title: "ALPINE\nEXPEDITION",
        lead: "RINGAN, TANGGUH, TAHAN BADAI.",
        description: "Perlengkapan pendakian teknis dengan material waterproof tinggi dan bobot ringkas untuk jalur gunung.",
        ctaLabel: "Eksplorasi Tenda",
        ctaTarget: "#katalog",
        image: "assets/images/tent-alpine.jpg",
        imageAlt: "Tenda alpine ultralight di punggungan gunung berbatu"
      }
    ],

    // 5 Kartu Kategori Utama di Homepage ("EKSPLORASI PERLENGKAPAN")
    worldCategories: [
      {
        number: "01",
        title: "TENDA CAMPING",
        subtitle: "Geodesic, Glamping, Alpine",
        filterGroup: "tents",
        filterCategory: "all",
        image: "assets/images/tent-glamping.jpg"
      },
      {
        number: "02",
        title: "SLEEP & MATRAS",
        subtitle: "Sleeping Bag, Cot, Matras",
        filterGroup: "equipment",
        filterCategory: "Sleeping & Matras",
        image: "assets/images/gear-sleep.jpg"
      },
      {
        number: "03",
        title: "CAMP LIVING",
        subtitle: "Meja & Kursi Lipat",
        filterGroup: "equipment",
        filterCategory: "Camp Living",
        image: "assets/images/gear-living.jpg"
      },
      {
        number: "04",
        title: "PENCAHAYAAN",
        subtitle: "Lampu Tenda & Lentera LED",
        filterGroup: "equipment",
        filterCategory: "Pencahayaan",
        image: "assets/images/gear-lantern.jpg"
      },
      {
        number: "05",
        title: "MEMASAK & GEAR",
        subtitle: "Kompor Portable & Cooking Set",
        filterGroup: "equipment",
        filterCategory: "Memasak & Dapur",
        image: "assets/images/tent-alpine.jpg"
      }
    ],

    // Bagian Keunggulan Layanan (Split Banner seperti "ENGINEERED TO PERFORM")
    advantagesSection: {
      eyebrow: "STANDAR LAYANAN KAMI",
      title: "DIRANCANG UNTUK\nPERJALANAN NYAMAN",
      description: "Setiap unit tenda dan perlengkapan BEBINUM RENTAL melalui proses inspeksi, pencucian higienis, dan pelapisan ulang ketahanan air sebelum disewakan kembali.",
      ctaLabel: "Tentang BEBINUM",
      ctaTarget: "#tentang",
      bannerImage: "assets/images/banner-mountain.jpg",
      items: [
        {
          icon: "shield",
          title: "MATERIAL TERKURASI",
          description: "Menggunakan tenda dengan rangka kokoh, kain ripstop berkualitas, dan jahitan tersegel rapat."
        },
        {
          icon: "weather",
          title: "SIAP SEGALA CUACA",
          description: "Perlindungan angin, embun tebal, dan hujan pegunungan dengan inspeksi ketahanan air rutin."
        },
        {
          icon: "layers",
          title: "PILIHAN KELAS MODULAR",
          description: "Dari Basic hingga Exclusive Class, seluruh perlengkapan dapat disesuaikan dengan kebutuhan tim."
        },
        {
          icon: "check",
          title: "HIGIENIS & SIAP PAKAI",
          description: "Seluruh sleeping bag, matras, dan inner tenda selalu dibersihkan serta dikeringkan menyeluruh."
        }
      ]
    },

    // Banner Promo / Konsultasi Bawah
    promoBanner: {
      image: "assets/images/hero-camp.jpg",
      eyebrow: "KONSULTASI PERALATAN GRATIS",
      title: "SIAP BERANGKAT KE ALAM?",
      description: "Belum yakin memilih kapasitas tenda atau paket kelas yang tepat? Hubungi Admin untuk rekomendasi perlengkapan sesuai destinasi dan jumlah peserta.",
      ctaLabel: "Chat Admin Sekarang",
      highlights: [
        {
          icon: "check-circle",
          title: "CEK ALAT SEBELUM SEWA",
          description: "Transparansi kondisi fisik setiap unit"
        },
        {
          icon: "clock",
          title: "RESPON ADMIN CEPAT",
          description: "Konfirmasi jadwal langsung via WhatsApp"
        },
        {
          icon: "package",
          title: "PAKET LENGKAP HEMAT",
          description: "Bisa sewa satuan atau paket kelas"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
   * E. ABOUT US CONFIGURATION
   * ------------------------------------------------------------------------ */
  about: {
    eyebrow: "TENTANG KAMI",
    title: "BEBINUM RENTAL",
    profileHeadline: "Partner Penyewaan Perlengkapan Camping Terpercaya.",
    profileDescription:
      "BEBINUM RENTAL hadir untuk memudahkan para pecinta alam, pendaki, keluarga, dan penyelenggara kegiatan outdoor mendapatkan perlengkapan kemah berstandar tinggi tanpa harus membeli dan merawat peralatan mahal sendiri.",
    missionTitle: "Tujuan & Komitmen Pelayanan",
    commitments: [
      "Menyediakan unit tenda dan perlengkapan camping yang bersih, kering, tidak berbau, dan lengkap komponennya.",
      "Memberikan transparansi spesifikasi serta pilihan kelas sewa yang jelas agar penyewa dapat menyesuaikan anggaran.",
      "Mendukung persiapan perjalanan pelanggan melalui konsultasi ramah dan panduan pemasangan alat oleh Admin."
    ],
    stats: [
      { value: "4 Kelas", label: "Paket Sewa Modular" },
      { value: "100%", label: "Pengecekan Sebelum Serah Terima" },
      { value: "7 Hari", label: "Operasional Basecamp Setiap Minggu" }
    ]
  },

  /* ------------------------------------------------------------------------
   * F. RINGKASAN PERBANDINGAN KELAS PENYEWAAN (Global Reference)
   * ------------------------------------------------------------------------ */
  rentalClassGuide: [
    {
      id: "basic",
      name: "Basic Class",
      tagline: "Esensial & Praktis",
      description: "Unit tenda utama lengkap dengan pasak, guyline, dan footprint dasar. Cocok bagi penyewa yang sudah membawa perlengkapan pribadi.",
      typicalInclusions: ["Unit Tenda Utama + Flysheet", "Frame & Pasak Lengkap", "Footprint / Alas Tenda", "Tas Packing Ringkas"],
      serviceLevel: "Cek alat standar di basecamp"
    },
    {
      id: "standard",
      name: "Standard Class",
      tagline: "Siap Bermalam Nyaman",
      description: "Paket populer berisi tenda beserta alas tidur matras dan pencahayaan dasar untuk pengalaman berkemah yang praktis.",
      typicalInclusions: ["Semua item Basic Class", "Matras Spons / Foil sesuai kapasitas", "1x Lampu Tenda LED", "Tali Tambahan & Carabiner"],
      serviceLevel: "Pengecekan & panduan pasang cepat"
    },
    {
      id: "premium",
      name: "Premium Class",
      tagline: "Kenyamanan Maksimal",
      description: "Kombinasi tenda unggulan dengan sleeping bag hangat, pencahayaan ambient, serta set meja kursi lipat.",
      typicalInclusions: ["Semua item Standard Class", "Sleeping Bag sesuai kapasitas", "Lentera Ambient + Lampu Gantung", "Set Meja & Kursi Lipat"],
      serviceLevel: "Prioritas pengecekan + ekstra flysheet"
    },
    {
      id: "exclusive",
      name: "Exclusive Class",
      tagline: "Full Experience Camp",
      description: "Paket terlengkap siap huni dengan camp cot / matras tebal, set memasak portable, dan fasilitas kenyamanan ekstra.",
      typicalInclusions: ["Semua item Premium Class", "Matras Tebal / Camp Cot", "Kompor Portable & Cooking Set", "Peralatan Tambahan Sesuai Unit"],
      serviceLevel: "Layanan prioritas & opsi bantuan setup"
    }
  ],

  /* ------------------------------------------------------------------------
   * G. PRODUCT CONFIGURATION — TENDA & PERLENGKAPAN CAMPING
   * Catatan: Seluruh harga, durasi, spesifikasi, dan kelas per produk dapat
   * diubah secara terpisah sesuai daftar harga resmi BEBINUM RENTAL.
   * ------------------------------------------------------------------------ */
  products: {
    tents: [
      {
        id: "bebinum-geodesic-dome-6p",
        name: "Bebinum Geodesic Expedition 6P",
        category: "Tenda Geodesic",
        capacity: "4 – 6 Orang",
        capacityMax: 6,
        badge: "Unggulan",
        featured: true,
        image: "assets/images/hero-camp.jpg",
        gallery: [
          { src: "assets/images/hero-camp.jpg", caption: "Tampak eksterior senja dengan pencahayaan hangat" },
          { src: "assets/images/tent-glamping.jpg", caption: "Ilustrasi ruang interior luas & hangat" },
          { src: "assets/images/gear-living.jpg", caption: "Kompatibel dengan paket Camp Living" }
        ],
        shortDescription: "Tenda kubah geodesic berkapasitas besar dengan struktur silang kokoh untuk basecamp tim, keluarga, atau grup ekspedisi.",
        fullDescription:
          "Dirancang untuk kestabilan tinggi di area terbuka dan dataran tinggi. Bentuk kubah geodesic mendistribusikan tekanan angin secara merata, dilengkapi ruang vestibul luas untuk menyimpan tas carrier maupun area bersantai.",
        specs: {
          dimensions: "380 x 380 x 210 cm",
          material: "210T Ripstop Polyester PU Coated + Breathable Mesh Inner",
          capacity: "4 – 6 Orang Dewasa",
          frame: "Aluminium Alloy 7001 Cross-Pole System",
          waterproof: "PU 3000mm (Outer) / PU 5000mm (Alas)",
          weight: "± 8.6 kg (Packing Set)",
          includedGear: [
            "Outer & Inner Tent",
            "Set Frame Aluminium Alloy",
            "Pasak Besi Heavy-Duty & Guyline Reflektif",
            "Footprint Pelindung Bawah"
          ],
          extraFacilities: [
            "2 Pintu Akses Lebar dengan Sirkulasi Ganda",
            "Gantungan Lampu Pusat & Kantong Penyimpanan Dinding",
            "Ruang Vestibul Luas untuk Perlengkapan"
          ],
          customSpecs: [
            { label: "Musim", value: "3–4 Season Basecamp" },
            { label: "Tinggi Berdiri", value: "210 cm (Nyaman Berdiri di Tengah)" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Basic Class",
            highlight: "Unit Tenda Saja",
            image: "assets/images/hero-camp.jpg",
            price: 175000,
            duration: "24 Jam (1 Malam)",
            specs: "Unit tenda lengkap + footprint dasar",
            equipmentList: [
              "1x Unit Tenda Geodesic 6P",
              "Frame Alloy & Pasak Heavy-Duty",
              "1x Footprint Alas Bawah"
            ],
            facilities: ["Pengecekan kelengkapan di basecamp", "Tas packing beroda / duffle"]
          },
          {
            id: "standard",
            name: "Standard Class",
            highlight: "Paling Diminati",
            image: "assets/images/tent-glamping.jpg",
            price: 250000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda + 4 Matras + 2 Lampu Tenda",
            equipmentList: [
              "Seluruh kelengkapan Basic Class",
              "4x Matras Camping Foil",
              "2x Lampu LED Gantung Tenda",
              "1x Flysheet Tambahan 3x3m"
            ],
            facilities: ["Panduan pemasangan cepat", "Cadangan pasak & tali"]
          },
          {
            id: "premium",
            name: "Premium Class",
            highlight: "Lengkap Nyaman",
            image: "assets/images/gear-living.jpg",
            price: 360000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda + 4 Sleeping Bag + Meja & 2 Kursi Lipat",
            equipmentList: [
              "Seluruh kelengkapan Standard Class",
              "4x Sleeping Bag Hangat",
              "1x Meja Lipat Aluminium",
              "2x Kursi Camping Lipat",
              "1x Lentera Ambient Warm LED"
            ],
            facilities: ["Pembersihan & sanitasi ekstra", "Prioritas jadwal pengambilan"]
          },
          {
            id: "exclusive",
            name: "Exclusive Class",
            highlight: "Full Glamping Setup",
            image: "assets/images/gear-sleep.jpg",
            price: 490000,
            duration: "2 Hari 1 Malam",
            specs: "Full Set 6 Orang + Kompor + Cooking Set + Self-Inflating Pad",
            equipmentList: [
              "Seluruh kelengkapan Premium Class (upgrade 6 orang)",
              "2x Self-Inflating Mattress Tebal",
              "1x Kompor Portable + 2 Tabung Gas",
              "1x Cooking Set Nesting Lengkap",
              "2x Lentera Ambient + Power Lamp"
            ],
            facilities: ["Konsultasi layout camp", "Garansi tukar unit sebelum berangkat"]
          }
        ]
      },
      {
        id: "bebinum-bell-glamping-5p",
        name: "Bebinum Canvas Bell Glamping 5P",
        category: "Tenda Glamping",
        capacity: "3 – 5 Orang",
        capacityMax: 5,
        badge: "Populer",
        featured: true,
        image: "assets/images/tent-glamping.jpg",
        gallery: [
          { src: "assets/images/tent-glamping.jpg", caption: "Siluet ikonik tenda Bell Kanvas hangat" },
          { src: "assets/images/hero-camp.jpg", caption: "Suasana camp malam hari" },
          { src: "assets/images/gear-sleep.jpg", caption: "Opsi perlengkapan tidur kelas premium" }
        ],
        shortDescription: "Tenda bell kanvas bernuansa alami dengan plafon tinggi, sirkulasi udara sejuk, dan atmosfer glamping estetik.",
        fullDescription:
          "Pilihan favorit untuk family camp, acara komunitas, dan glamping santai. Material cotton-canvas breathable mengurangi kondensasi malam hari sekaligus menjaga interior tetap hangat dan estetik.",
        specs: {
          dimensions: "400 x 400 x 250 cm",
          material: "285gsm Water-Repellent Cotton Canvas + Heavy PVC Groundsheet",
          capacity: "3 – 5 Orang",
          frame: "Galvanized Steel Center Pole & A-Frame Door Pole",
          waterproof: "Water-Repellent Canvas + Zip-in Waterproof Tub Floor",
          weight: "± 19.5 kg",
          includedGear: [
            "Tenda Bell Kanvas 4m",
            "Tiang Utama Tengah & Tiang Pintu",
            "Set Pasak Tanah & Tali Angin"
          ],
          extraFacilities: [
            "4 Jendela Jaring Anti-Nyamuk",
            "Zip-in Groundsheet Bisa Dibuka Penuh",
            "Ventilasi Puncak Kerucut"
          ],
          customSpecs: [
            { label: "Estetika", value: "Cocok untuk Event & Glamping" },
            { label: "Akses Kendaraan", value: "Direkomendasikan dekat area parkir" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Basic Class",
            highlight: "Tenda Kanvas Utama",
            image: "assets/images/tent-glamping.jpg",
            price: 225000,
            duration: "24 Jam (1 Malam)",
            specs: "Unit Tenda Bell 4m + Groundsheet + Pasak",
            equipmentList: [
              "1x Tenda Bell Kanvas 4 Meter",
              "Tiang Tengah, Tiang Pintu & Set Pasak",
              "1x Alas Terpal Pelindung Dasar"
            ],
            facilities: ["Panduan mendirikan tenda Bell"]
          },
          {
            id: "standard",
            name: "Standard Class",
            highlight: "Rekomendasi Keluarga",
            image: "assets/images/gear-lantern.jpg",
            price: 310000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda Bell + 4 Matras + 2 Lentera Ambient",
            equipmentList: [
              "Seluruh kelengkapan Basic Class",
              "4x Matras Nyaman + Karpet Alas Tengah",
              "2x Lentera Warm Ambient LED"
            ],
            facilities: ["Karpet alas area dalam", "Pengecekan kondisi kanvas"]
          },
          {
            id: "premium",
            name: "Premium Class",
            highlight: "Estetik Lengkap",
            image: "assets/images/gear-living.jpg",
            price: 430000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda Bell + Sleeping Bag + Set Meja Kursi Luar",
            equipmentList: [
              "Seluruh kelengkapan Standard Class",
              "4x Sleeping Bag Tebal",
              "1x Meja Lipat Kayu/Hitam + 2 Kursi",
              "1x Lampu String Warm Estetik"
            ],
            facilities: ["Set dekorasi pencahayaan hangat"]
          },
          {
            id: "exclusive",
            name: "Exclusive Class",
            highlight: "Luxury Glamping",
            image: "assets/images/gear-sleep.jpg",
            price: 580000,
            duration: "2 Hari 1 Malam",
            specs: "Full Kasur Angin / Cot + Set Masak + Meja 4 Kursi",
            equipmentList: [
              "Seluruh kelengkapan Premium Class",
              "4x Matras Self-Inflating Tebal / Camp Cot",
              "4x Kursi Camping & Meja Besar",
              "1x Kompor Portable & Ketel + Set Alat Masak"
            ],
            facilities: ["Prioritas unit terbaik", "Opsi bantuan setup area sekitar*"]
          }
        ]
      },
      {
        id: "bebinum-alpine-pro-2p",
        name: "Bebinum Alpine Storm 2P",
        category: "Tenda Ultralight",
        capacity: "2 Orang",
        capacityMax: 2,
        badge: "Rekomendasi",
        featured: true,
        image: "assets/images/tent-alpine.jpg",
        gallery: [
          { src: "assets/images/tent-alpine.jpg", caption: "Tenda alpine 2P di medan berbatu gunung" },
          { src: "assets/images/banner-mountain.jpg", caption: "Teruji untuk jalur pegunungan berangin" }
        ],
        shortDescription: "Tenda trekking 2 orang berbobot ringan dengan profil aerodinamis rendah untuk pendakian gunung dan summit camp.",
        fullDescription:
          "Dirancang bagi pendaki yang mengutamakan rasio bobot dan ketahanan angin. Material siliconized nylon dengan frame aluminium fleksibel membuat pemasangan cepat bahkan di lahan perkemahan sempit.",
        specs: {
          dimensions: "215 x 135 x 105 cm",
          material: "20D Siliconized Ripstop Nylon",
          capacity: "2 Orang Dewasa + Vestibul Carrier",
          frame: "Aluminium Alloy 7001 Ø 8.5mm",
          waterproof: "PU 4000mm (Full Seam-Sealed)",
          weight: "± 1.95 kg",
          includedGear: [
            "Inner & Outer Ultralight",
            "Frame Aluminium + Repair Sleeve",
            "10x Pasak Aluminium Y-Peg",
            "Footprint Ultralight"
          ],
          extraFacilities: [
            "2 Vestibul Samping untuk Sepatu & Carrier",
            "Ventilasi Anti-Kondensasi Atas",
            "Reflective Guyline Malam Hari"
          ],
          customSpecs: [
            { label: "Packing Size", value: "42 x 14 cm (Masuk Carrier 45L+)" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Basic Class",
            highlight: "Ultralight Ringkas",
            image: "assets/images/tent-alpine.jpg",
            price: 65000,
            duration: "24 Jam (1 Malam)",
            specs: "Unit Tenda Alpine 2P + Footprint + Y-Peg",
            equipmentList: [
              "1x Tenda Alpine Storm 2P",
              "Footprint Ultralight",
              "Pasak Aluminium Y-Peg"
            ],
            facilities: ["Bobot ringkas siap masuk carrier"]
          },
          {
            id: "standard",
            name: "Standard Class",
            highlight: "Paket Pendaki",
            image: "assets/images/gear-sleep.jpg",
            price: 105000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda 2P + 2 Matras + 1 Lampu Tenda",
            equipmentList: [
              "Seluruh kelengkapan Basic Class",
              "2x Matras Spons / Foil Lipat",
              "1x Lampu Tenda LED Compact"
            ],
            facilities: ["Drybag pembungkus tambahan"]
          },
          {
            id: "premium",
            name: "Premium Class",
            highlight: "Siap Summit",
            image: "assets/images/gear-sleep.jpg",
            price: 155000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda 2P + 2 Sleeping Bag Bulu/Polar + Kompor Ultralight",
            equipmentList: [
              "Seluruh kelengkapan Standard Class",
              "2x Sleeping Bag Mummy Ringan",
              "1x Kompor Mini Lipat + Nesting 2 Orang"
            ],
            facilities: ["Pengecekan sleting & seam seal"]
          }
        ]
      },
      {
        id: "bebinum-ridge-dome-4p",
        name: "Bebinum Ridge Pro 4P",
        category: "Tenda Keluarga",
        capacity: "3 – 4 Orang",
        capacityMax: 4,
        badge: "Populer",
        featured: true,
        image: "assets/images/tent-alpine.jpg",
        gallery: [
          { src: "assets/images/tent-alpine.jpg", caption: "Tampak samping desain aerodinamis" },
          { src: "assets/images/hero-camp.jpg", caption: "Suasana camp kelompok 4 orang" }
        ],
        shortDescription: "Tenda serbaguna 4 orang berkonstruksi double-layer dengan teras depan luas untuk camp ceria maupun pendakian santai.",
        fullDescription:
          "Keseimbangan ideal antara ruang gerak lega, bobot yang masih nyaman dibawa, dan perlindungan hujan lebat. Cocok untuk kelompok 3–4 orang di bumi perkemahan maupun pos pendakian.",
        specs: {
          dimensions: "240 x 210 x 140 cm + Teras 80 cm",
          material: "190T Polyester PU Coated + B3 No-See-Um Mesh",
          capacity: "3 – 4 Orang",
          frame: "Aluminium Alloy / Fiberglass Reinforced (sesuai stok unit)",
          waterproof: "PU 3000mm",
          weight: "± 4.2 kg",
          includedGear: [
            "Outer Flysheet + Inner Room",
            "Set Frame Utama & Frame Teras",
            "Pasak & Tali Pengencang",
            "Alas Terpal Dasar"
          ],
          extraFacilities: [
            "Teras Depan untuk Memasak Saat Hujan",
            "Saku Organizer 4 Sisi"
          ],
          customSpecs: [
            { label: "Pintu", value: "2 Pintu Depan & Belakang" }
          ]
        },
        classes: [
          {
            id: "basic",
            name: "Basic Class",
            highlight: "Hemat",
            image: "assets/images/tent-alpine.jpg",
            price: 90000,
            duration: "24 Jam (1 Malam)",
            specs: "Unit Tenda 4P + Alas Dasar",
            equipmentList: ["1x Tenda Ridge Pro 4P", "Set Frame, Pasak & Alas Dasar"],
            facilities: ["Siap pakai & bersih"]
          },
          {
            id: "standard",
            name: "Standard Class",
            highlight: "Favorit Grup",
            image: "assets/images/gear-lantern.jpg",
            price: 145000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda 4P + 4 Matras + Lampu Tenda",
            equipmentList: [
              "Seluruh kelengkapan Basic Class",
              "4x Matras Camping",
              "1x Lampu LED Tenda"
            ],
            facilities: ["Bonus tali jemuran camp"]
          },
          {
            id: "premium",
            name: "Premium Class",
            highlight: "Lengkap 4 Orang",
            image: "assets/images/gear-living.jpg",
            price: 225000,
            duration: "24 Jam (1 Malam)",
            specs: "Tenda 4P + 4 Sleeping Bag + Meja & 2 Kursi + Kompor",
            equipmentList: [
              "Seluruh kelengkapan Standard Class",
              "4x Sleeping Bag",
              "1x Meja Lipat + 2 Kursi Lipat",
              "1x Kompor Portable"
            ],
            facilities: ["Peralatan masak ringkas"]
          },
          {
            id: "exclusive",
            name: "Exclusive Class",
            highlight: "All-In 2 Hari 1 Malam",
            image: "assets/images/gear-sleep.jpg",
            price: 320000,
            duration: "2 Hari 1 Malam",
            specs: "Full Paket 4 Orang + 4 Kursi + Cooking Set + Lentera",
            equipmentList: [
              "Seluruh kelengkapan Premium Class",
              "Upgrade 4x Kursi Camping",
              "1x Full Cooking Set & Ketel",
              "2x Lentera Ambient LED"
            ],
            facilities: ["Durasi sewa lebih panjang", "Layanan prioritas admin"]
          }
        ]
      }
    ],

    /* ----------------------------------------------------------------------
     * PERLENGKAPAN CAMPING TERPISAH (Dapat disewa satuan atau via paket)
     * ---------------------------------------------------------------------- */
    equipment: [
      {
        id: "gear-sleeping-bag-mummy",
        name: "Sleeping Bag Thermal & Matras Set",
        category: "Sleeping & Matras",
        badge: "Populer",
        featured: true,
        image: "assets/images/gear-sleep.jpg",
        gallery: [{ src: "assets/images/gear-sleep.jpg", caption: "Sleeping bag insulasi hangat & matras tebal" }],
        price: 25000,
        duration: "24 Jam (1 Malam)",
        unit: "per paket tidur",
        shortDescription: "Sleeping bag hangat berbahan insulasi lembut dipadukan dengan matras penahan dingin dari tanah.",
        fullDescription: "Selalu dicuci dengan deterjen higienis setiap selesai sewa. Nyaman digunakan di suhu pegunungan 5°C–15°C serta mudah dikompresi ke dalam carrier.",
        specs: [
          { label: "Suhu Nyaman", value: "5°C – 15°C" },
          { label: "Bahan Luar", value: "Water-Repellent Nylon" },
          { label: "Isian", value: "Hollow Fiber / Polar Fleece" },
          { label: "Termasuk Dalam", value: "Premium Class & Exclusive Class" }
        ]
      },
      {
        id: "gear-camp-cot-pad",
        name: "Bebinum Folding Camp Cot & Air Pad",
        category: "Sleeping & Matras",
        badge: "Rekomendasi",
        featured: true,
        image: "assets/images/gear-sleep.jpg",
        gallery: [{ src: "assets/images/gear-sleep.jpg", caption: "Velbed lipat aluminium & matras self-inflating" }],
        price: 55000,
        duration: "24 Jam (1 Malam)",
        unit: "per unit",
        shortDescription: "Ranjang lipat outdoor kokoh dengan alas matras tebal agar tidur bebas lembap dan bebatuan.",
        fullDescription: "Mengangkat posisi tidur dari permukaan tanah sehingga bebas dingin dan genangan. Rangka aluminium alloy mampu menahan beban hingga 130 kg.",
        specs: [
          { label: "Dimensi", value: "190 x 68 x 38 cm" },
          { label: "Beban Maksimal", value: "130 kg" },
          { label: "Rangka", value: "Aluminium Alloy 7075" },
          { label: "Termasuk Dalam", value: "Exclusive Class" }
        ]
      },
      {
        id: "gear-camp-living-set",
        name: "Set Meja & Kursi Lipat Camp Living",
        category: "Camp Living",
        badge: "Unggulan",
        featured: true,
        image: "assets/images/gear-living.jpg",
        gallery: [{ src: "assets/images/gear-living.jpg", caption: "1 Meja aluminium hitam & 2 kursi lipat olive" }],
        price: 45000,
        duration: "24 Jam (1 Malam)",
        unit: "per set (1 meja + 2 kursi)",
        shortDescription: "Set meja roll-top aluminium matte-black dan dua kursi lipat ergonomis untuk bersantai di luar tenda.",
        fullDescription: "Mudah dilipat dalam hitungan detik dan dilengkapi tas jinjing. Cocok untuk aktivitas makan bersama, seduh kopi, atau berkumpul di depan tenda.",
        specs: [
          { label: "Isi Paket", value: "1x Meja Lipat + 2x Kursi Lipat" },
          { label: "Material Meja", value: "Anodized Aluminium Alloy" },
          { label: "Kain Kursi", value: "600D Oxford Ripstop" },
          { label: "Termasuk Dalam", value: "Premium Class & Exclusive Class" }
        ]
      },
      {
        id: "gear-lantern-led",
        name: "Bebinum Warm Filament LED Lantern",
        category: "Pencahayaan",
        badge: "Populer",
        featured: true,
        image: "assets/images/gear-lantern.jpg",
        gallery: [{ src: "assets/images/gear-lantern.jpg", caption: "Lentera LED amber dengan dimmer stepless" }],
        price: 20000,
        duration: "24 Jam (1 Malam)",
        unit: "per unit",
        shortDescription: "Lampu lentera outdoor bergaya klasik dengan cahaya amber hangat dan pengaturan terang stepless.",
        fullDescription: "Menggunakan baterai isi ulang berkapasitas besar yang tahan hingga 24 jam mode redup. Tahan percikan air (IPX4) untuk penggunaan di teras maupun dalam tenda.",
        specs: [
          { label: "Kecerahan", value: "20 – 350 Lumens (Dimmable)" },
          { label: "Ketahanan Baterai", value: "8 – 24 Jam" },
          { label: "Tahan Air", value: "IPX4 Splashproof" },
          { label: "Termasuk Dalam", value: "Standard, Premium & Exclusive Class" }
        ]
      },
      {
        id: "gear-cooking-stove-set",
        name: "Kompor Portable & Cooking Set Nesting",
        category: "Memasak & Dapur",
        badge: null,
        featured: false,
        image: "assets/images/gear-living.jpg",
        gallery: [{ src: "assets/images/gear-living.jpg", caption: "Paket dapur lapangan ringkas siap pakai" }],
        price: 35000,
        duration: "24 Jam (1 Malam)",
        unit: "per set",
        shortDescription: "Kompor portable tahan angin lengkap dengan panci nesting, penggorengan, dan ketel air untuk 2–4 orang.",
        fullDescription: "Praktis untuk memasak makanan hangat maupun menyeduh kopi di alam bebas. Dibersihkan menyeluruh sebelum dan sesudah penyewaan.",
        specs: [
          { label: "Isi Set", value: "Kompor Windproof + 2 Panci + 1 Pan + Ketel" },
          { label: "Bahan Bakar", value: "Gas Kaleng Butane Portable" },
          { label: "Kapasitas Masak", value: "2 – 4 Orang" },
          { label: "Termasuk Dalam", value: "Exclusive Class" }
        ]
      },
      {
        id: "gear-flysheet-3x4",
        name: "Flysheet Waterproof 3x4m + Tiang Tarpaulin",
        category: "Memasak & Dapur",
        badge: "Rekomendasi",
        featured: false,
        image: "assets/images/tent-alpine.jpg",
        gallery: [{ src: "assets/images/tent-alpine.jpg", caption: "Perlindungan tambahan area teras & dapur camp" }],
        price: 30000,
        duration: "24 Jam (1 Malam)",
        unit: "per set",
        shortDescription: "Pelindung hujan dan panas matahari tambahan untuk ruang berkumpul atau area dapur luar tenda.",
        fullDescription: "Dilengkapi 2 tiang lipat besi/alloy, pasak, serta tali pengencang sehingga dapat langsung didirikan sebagai kanopi di depan tenda.",
        specs: [
          { label: "Ukuran", value: "300 x 400 cm" },
          { label: "Waterproof", value: "PU 3000mm Ripstop" },
          { label: "Kelengkapan", value: "Flysheet + 2 Tiang 2m + 6 Pasak + Tali" },
          { label: "Termasuk Dalam", value: "Opsional / Standard & Premium Tertentu" }
        ]
      }
    ]
  }
};
