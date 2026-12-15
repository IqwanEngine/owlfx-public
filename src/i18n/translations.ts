export interface Translation {
  nav: {
    about: string;
    groupSupport: string;
    owlAlgo: string;
    roadtour: string;
    ibDevelopment: string;
    education: string;
    community: string;
    badge: string;
    sub: string;
    ctaVip: string;
    adminCms: string;
  };
  hero: {
    statusLive: string;
    ecosystem: string;
    headline1: string;
    headline2: string;
    headline3: string;
    description: string;
    btnMalaysia: string;
    btnIndonesia: string;
    btnRegisterAlgo: string;
    btnAlgoPreview: string;
    badgeLiquidity: string;
    badgeExecution: string;
    badgeLicensed: string;
    cardAlgoLabel: string;
    cardAlgoTitle: string;
    cardAlgoSub: string;
    cardRoadValue: string;
    cardRoadLabel: string;
    cardRoadSub: string;
    cardRegionValue: string;
    cardRegionLabel: string;
    cardRegionSub: string;
    cardCommunityLabel: string;
    cardCommunityTitle: string;
    cardCommunitySub: string;
  };
  ticker: {
    session: string;
  };
  pillars: {
    negeri: string;
    ecosystem: string;
    engine: string;
    community: string;
    ib: string;
  };
  home: {
    showcaseEyebrow: string;
    showcaseDescription: string;
    statNegeri: string;
    statNegara: string;
    statBahagian: string;
    cards: Record<
      "algo" | "about" | "education" | "ib" | "group" | "roadtour",
      { eyebrow: string; description: string; cta: string }
    >;
    contactTitle: string;
    contactDesc: string;
    contactCta: string;
    algoVisualLabel: string;
  };
  about: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    pillarsBadge: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
    metric1Label: string;
    metric1Desc: string;
    metric2Label: string;
    metric2Desc: string;
    metric3Label: string;
    metric3Desc: string;
  };
  vip: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    card1Badge: string;
    card1Title: string;
    card1Desc: string;
    card2Badge: string;
    card2Title: string;
    card2Desc: string;
    card3Badge: string;
    card3Title: string;
    card3Desc: string;
    card4Badge: string;
    card4Title: string;
    card4Desc: string;
    calcBadge: string;
    calcTitle: string;
    calcDesc: string;
    lotLabel: string;
    daysLabel: string;
    rateLabel: string;
    estMonthUsd: string;
    estMonthLocal: string;
    estYear: string;
    disclaimer: string;
    proofsBadge: string;
    proofsTitle: string;
    proofsDesc: string;
  };
  algo: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    tvTitle: string;
    tvSub: string;
    metricWinrate: string;
    metricProfitFactor: string;
    metricAvgRR: string;
    metricDrawdown: string;
    accessBadge: string;
    accessTitle: string;
    accessDesc: string;
    feature1: string;
    feature2: string;
    feature3: string;
    btnTradingView: string;
    btnScript: string;
    ctaBadge: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaFeature1: string;
    ctaFeature2: string;
    ctaFeature3: string;
    ctaButton: string;
    testimonialsBadge: string;
    testimonialsTitle: string;
  };
  roadtour: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    zoneAll: string;
    zoneEast: string;
    zoneSouth: string;
    zoneNorth: string;
    zoneCentral: string;
    zoneBorneo: string;
    selectStateLabel: string;
    statusCompleted: string;
    statusUpcoming: string;
    statusSoon: string;
    attendeesLabel: string;
    venueLabel: string;
    viewAlbumBtn: string;
    badgeGallery: string;
  };
  ib: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    tabMY: string;
    tabID: string;
    btnRegisterMY: string;
    btnRegisterID: string;
    partnerSupport1: string;
    partnerSupport2: string;
    partnerSupport3: string;
    officialUrlLabel: string;
    supportNote: string;
  };
  education: {
    badge: string;
    title1: string;
    title2: string;
    description: string;
    step1Badge: string;
    step1Duration: string;
    step1Title: string;
    step1Desc: string;
    step1Perk: string;
    step1Action: string;
    step2Badge: string;
    step2Duration: string;
    step2Title: string;
    step2Desc: string;
    step2Perk: string;
    step3Badge: string;
    step3Duration: string;
    step3Title: string;
    step3Desc: string;
    step3Perk: string;
    playlistTitle: string;
    btnMasterclass: string;
    masterclassSub: string;
  };
  footer: {
    badge: string;
    headline1: string;
    headline2: string;
    desc: string;
    btnVipCommunity: string;
    btnWhatsAppAdmin: string;
    socialHeading: string;
    socialSub: string;
    securedBy: string;
    ecosystemTag: string;
    disclaimer: string;
  };
}

export const translations: Record<"MY" | "EN", Translation> = {
  MY: {
    nav: {
      about: "About Us",
      groupSupport: "VIP Signal & Support",
      owlAlgo: "OWL ALGO INDICATOR",
      roadtour: "MASTERCLASS ROADTOUR",
      ibDevelopment: "IB DEV PROGRAM",
      education: "BASIC TRADING",
      community: "Find Us",
      badge: "Official",
      sub: "ONE WORLD LEGACY",
      ctaVip: "MAKLUM BALAS",
      adminCms: "CMS Portal",
    },
    hero: {
      statusLive: "OWLFX OFFICIAL LIVE",
      ecosystem: "EKOSISTEM TRADER",
      headline1: "Pemecutan Prestasi",
      headline2: "Infrastruktur Dagangan",
      headline3: "Bertaraf Institusi",
      description:
        "Kombinasi ketepatan algoritma kuantitatif dan pelaksanaan elit. Kami mengintegrasikan sistem pengagihan rebat automatik dan infrastruktur berprestasi tinggi untuk komuniti trader di Malaysia & Indonesia.",
      btnMalaysia: "Sertai Komuniti Malaysia",
      btnIndonesia: "Pendaftaran Indonesia",
      btnRegisterAlgo: "Register Owl-Algo",
      btnAlgoPreview: "Pratonton OWL ALGO",
      badgeLiquidity: "Likuiditi Pelbagai Aset",
      badgeExecution: "Presisi Pelaksanaan Tinggi",
      badgeLicensed: "Pelesenan Master IB",
      cardAlgoLabel: "OWL ALGO",
      cardAlgoTitle: "XAUUSD : OWL ALGO",
      cardAlgoSub: "Penunjuk zon kecairan & jejak wang pintar — tanpa emosi.",
      cardRoadValue: "14",
      cardRoadLabel: "Negeri Jelajah",
      cardRoadSub: "Ekspedisi Jelajah Kebangsaan Malaysia",
      cardRegionValue: "MY · ID",
      cardRegionLabel: "Ekosistem",
      cardRegionSub: "Satu rangkaian merentas dua negara",
      cardCommunityLabel: "Komuniti & Akademi",
      cardCommunityTitle: "Belajar, berkongsi, berkembang bersama",
      cardCommunitySub:
        "Kurikulum berstruktur, isyarat VIP dan komuniti trader yang sama-sama membina disiplin.",
    },
    ticker: { session: "SESI" },
    pillars: {
      negeri: "14 Negeri Jelajah Malaysia",
      ecosystem: "Ekosistem MY & ID",
      engine: "XAUUSD : OWL ALGO",
      community: "Komuniti & Akademi",
      ib: "Program Rakan Kongsi IB",
    },
    home: {
      showcaseEyebrow: "Ekosistem OWLFX",
      showcaseDescription:
        "Dari pendidikan hingga teknologi dagangan, setiap bahagian OWLFX dibina untuk menyokong perjalanan anda sebagai trader. Pilih titik mula anda.",
      statNegeri: "Negeri dijelajah",
      statNegara: "Negara — MY & ID",
      statBahagian: "Bahagian, satu ekosistem",
      cards: {
        algo: {
          eyebrow: "Teknologi Dagangan",
          description:
            "Alat dagangan algoritma yang dibina untuk ketepatan dan konsistensi — strategi dilaksanakan mengikut peraturan, bukan emosi.",
          cta: "Terokai OwlAlgo",
        },
        about: {
          eyebrow: "Siapa Kami",
          description:
            "Falsafah dan komitmen kami terhadap kecemerlangan dalam dunia kewangan.",
          cta: "Ketahui lanjut",
        },
        education: {
          eyebrow: "Akademi",
          description:
            "Kurikulum berstruktur dari asas hingga lanjutan untuk menguasai pasaran.",
          cta: "Mula belajar",
        },
        ib: {
          eyebrow: "Rakan Kongsi",
          description:
            "Sertai rangkaian rakan kongsi kami di Malaysia dan Indonesia untuk pertumbuhan yang mampan.",
          cta: "Sertai program IB",
        },
        group: {
          eyebrow: "Komuniti VIP",
          description:
            "Isyarat VIP eksklusif dan komuniti khusus untuk trader yang serius.",
          cta: "Sertai komuniti",
        },
        roadtour: {
          eyebrow: "Jelajah",
          description:
            "Imbas kembali perjalanan kami ke 14 negeri — berkongsi ilmu dan peluang.",
          cta: "Lihat galeri",
        },
      },
      contactTitle: "Ada soalan? Bercakap terus dengan pasukan kami.",
      contactDesc:
        "Untuk sokongan, pertanyaan atau kerjasama — kami sedia membantu.",
      contactCta: "Hubungi Kami",
      algoVisualLabel: "Pratonton visual OWL ALGO",
    },
    about: {
      badge: "MENGENAI OWLFX",
      title1: "Merevolusikan Seni Bina Dagangan Runcit",
      title2: "Menerusi Piawaian Institusi",
      description:
        "OWLFX ditubuhkan dengan satu misi yang teguh: Memperkasa komuniti pedagang Asia Tenggara dengan instrumen dagangan tahap Wall Street, sistem analitik kuantitatif, dan sokongan likuiditi elit — dikuasakan oleh ekosistem MIB yang terbukti ampuh.",
      pillarsBadge: "3 TONGGAK UTAMA",
      pillar1Title: "Kecerdasan Algoritma",
      pillar1Desc:
        "Sistem petunjuk proprietari OWL ALGO yang menyingkirkan bias emosi melalui pengesanan jejak wang pintar (Smart Money) dan kolam likuiditi pasaran.",
      pillar2Title: "Kuasa Institusi MIB",
      pillar2Desc:
        "Kerjasama Master IB elit yang menjana pulangan rebat tunai (self-rebate) tertinggi, tahap leveraj dinamik, dan rangka kerja pengurusan risiko yang sistematik.",
      pillar3Title: "Literasi Kewangan & Jelajah",
      pillar3Desc:
        "Ekspedisi fizikal ke 14 negeri di seluruh Malaysia dan bandar-bandar utama Indonesia untuk menyalurkan latihan secara bersemuka kepada komuniti secara langsung.",
      metric1Label: "SESI ROADTOUR",
      metric1Desc: "Siri Jelajah 14 Negeri",
      metric2Label: "PENANDA ARAS KETEPATAN",
      metric2Desc: "Model Kuantitatif v4.2",
      metric3Label: "INFRASTRUKTUR SOKONGAN",
      metric3Desc: "Meja Bantuan 24/7",
    },
    vip: {
      badge: "MEJA DAGANGAN VIP",
      title1: "Isyarat Berketepatan Tinggi &",
      title2: "Sokongan Komuniti",
      description:
        "Alami ketepatan paras kemasukan (setup) harian, bimbingan langsung, dan integrasi akaun lancar dengan pulangan rebat automatik tanpa sebarang caj tersembunyi.",
      card1Badge: "HAPUSKAN TEKAAN",
      card1Title: "Setup Harian Berpresisi Tinggi",
      card1Desc:
        "Setiap setup dilengkapi zon kemasukan yang disahkan, nisbah Risiko-Ganjaran minimum 1:3, Hentian Rugi (SL) berdisiplin, dan sasaran Ambil Untung (TP) berperingkat.",
      card2Badge: "LIPUTAN MULTI-PASARAN",
      card2Title: "Analisis Pelbagai Aset",
      card2Desc:
        "Pengkhususan utama pada instrumen XAUUSD (Emas), FX Majors (EURUSD, GBPUSD, USDJPY), serta indeks penanda aras global (US30, NAS100).",
      card3Badge: "DATA MASA NYATA",
      card3Title: "Makroekonomi & Fundamental",
      card3Desc:
        "Analisis mendalam mengenai peristiwa makroekonomi berimpak tinggi termasuk NFP, bacaan inflasi CPI, dan peralihan dasar FOMC sebelum pasaran bertindak balas.",
      card4Badge: "EKOSISTEM AKTIF",
      card4Title: "Meja Bantuan Langsung 24/7",
      card4Desc:
        "Ruang dagangan eksklusif di Telegram bersama penganalisis kuantitatif kanan yang bersedia meleraikan kemusykilan teknikal dan pergerakan pasaran anda.",
      calcBadge: "SIMULATOR REBAT TUNAI TRADER",
      calcTitle: "Kalkulator Rebat Tunai Akaun Dagangan",
      calcDesc:
        "Kira potensi pulangan tunai harian dan bulanan yang dikreditkan terus ke akaun dagangan anda, berdasarkan volum pelaksanaan lot sebenar.",
      lotLabel: "Purata Volum Lot Harian:",
      daysLabel: "Jumlah Hari Berdagang (Sebulan):",
      rateLabel: "Kadar Rebat Terjamin:",
      estMonthUsd: "Anggaran Rebat Bulanan (USD)",
      estMonthLocal: "Anggaran Nilai Tempatan",
      estYear: "Unjuran Pulangan Tahunan",
      disclaimer:
        "Rebat tunai akan dikreditkan secara automatik ke dalam dompet trader anda dan sedia untuk pengeluaran serta-merta pada bila-bila masa.",
      proofsBadge: "REKOD PRESTASI TERKINI",
      proofsTitle: "Bukti Setup & Rekod Pasaran",
      proofsDesc:
        "Rekod sejarah dagangan komuniti yang telus, diaudit dan disahkan melalui pengiraan algoritma kuantitatif OWL ALGO.",
    },
    algo: {
      badge: "PETUNJUK KUANTITATIF PROPRIETARI",
      title1: "Sistem Petunjuk",
      title2: "OWL ALGO",
      description:
        "Kejuruteraan khusus untuk platform TradingView. Mengintegrasikan Analisis Volum & Spread (VSA), mitigasi blok pesanan (Order Block) institusi, dan tapisan penembusan palsu (False Breakout) dalam satu paparan yang bersih.",
      tvTitle: "PRATONTON CARTA TRADINGVIEW LANGSUNG",
      tvSub: "Simulasi Enjin Analisis Pelbagai Jangka Masa",
      metricWinrate: "KADAR KEMENANGAN",
      metricProfitFactor: "FAKTOR KEUNTUNGAN",
      metricAvgRR: "PURATA R:R",
      metricDrawdown: "DRAWDOWN MAKSIMUM",
      accessBadge: "AKSES PENUH TRADINGVIEW",
      accessTitle: "Buka Akaun OWLFX Untuk Pendaftaran",
      accessDesc:
        "Petunjuk OWL ALGO diberikan secara 100% PERCUMA kepada semua trader yang mendaftar dan mengesahkan akaun di bawah struktur MIB rasmi OWLFX.",
      feature1: "Pengaktifan automatik sepantas 15 minit",
      feature2: "Akses eksklusif Isyarat Tertutup Telegram VIP",
      feature3: "Kelayakan rebat tunai harian (Self-Rebate)",
      btnTradingView: "Buka Skrip Rasmi OWL ALGO",
      btnScript: "Akses Skrip TradingView",
      ctaBadge: "AKSES PENUH TRADINGVIEW",
      ctaTitle: "Buka Akaun OWLFX Untuk Pendaftaran",
      ctaDesc:
        "Petunjuk OWL ALGO diberikan secara 100% PERCUMA kepada semua trader yang mendaftar dan mengesahkan akaun di bawah struktur MIB rasmi OWLFX.",
      ctaFeature1: "Pengaktifan automatik sepantas 15 minit",
      ctaFeature2: "Akses eksklusif Isyarat Tertutup Telegram VIP",
      ctaFeature3: "Kelayakan rebat tunai harian (Self-Rebate)",
      ctaButton: "Daftar Akaun Dagangan",
      testimonialsBadge: "SUARA KOMUNITI TRADER",
      testimonialsTitle: "Maklum Balas & Prestasi Trader Sebenar",
    },
    roadtour: {
      badge: "EKSPEDISI FIZIKAL BERSIRI",
      title1: "Jelajah Komuniti",
      title2: "OWLFX Seluruh Negara",
      description:
        "Meliputi 14 buah negeri di seluruh Malaysia. Membawakan literasi pasaran bertaraf institusi, analisis teknikal carta secara langsung, dan insentif komuniti — terus ke dewan seminar di negeri anda.",
      zoneAll: "Semua Zon",
      zoneEast: "Pantai Timur",
      zoneSouth: "Selatan",
      zoneNorth: "Utara",
      zoneCentral: "Tengah",
      zoneBorneo: "Borneo",
      selectStateLabel: "PILIH NEGERI UNTUK MELIHAT ALBUM EKSKLUSIF:",
      statusCompleted: "SELESAI",
      statusUpcoming: "AKAN DATANG",
      statusSoon: "AKAN DIUMUMKAN",
      attendeesLabel: "Kehadiran:",
      venueLabel: "Lokasi:",
      viewAlbumBtn: "Lihat Album Penuh",
      badgeGallery: "GALERI FOTO EKSKLUSIF",
    },
    ib: {
      badge: "PERKONGSIAN STRATEGIK & PEMECUTAN",
      title1: "Program Pembangunan Agensi",
      title2: "& Introducing Broker (IB)",
      description:
        "Infrastruktur agensi kewangan terulung di Asia Tenggara. Bina empayar dagangan anda dengan dokongan teknologi OWLFX, sistem komisen pelbagai peringkat, serta geran penajaan lokasi seminar fizikal.",
      tabMY: "Wilayah Malaysia",
      tabID: "Wilayah Indonesia",
      btnRegisterMY: "Pendaftaran IB Malaysia",
      btnRegisterID: "Pendaftaran IB Indonesia",
      partnerSupport1: "Papan Pemuka Analitik Kuantitatif OWLFX",
      partnerSupport2: "Tajaan Bahan Pemasaran & Barangan Rasmi",
      partnerSupport3: "Geran Lokasi Seminar & Produksi Media",
      officialUrlLabel: "PAUTAN RASMI:",
      supportNote:
        "Penyertaan pantas disokong penuh oleh pasukan bantuan rakan kongsi 24/7.",
    },
    education: {
      badge: "AKADEMI & LITERASI KEWANGAN",
      title1: "Silabus Pendidikan Berstruktur",
      title2: "Dari Asas Ke Penguasaan Kuantitatif",
      description:
        "Kerangka pembelajaran berstruktur untuk melatih trader berfikir secara institusi, mengurus varians risiko secara matematik, dan melaksanakan algoritma dengan keyakinan penuh.",
      step1Badge: "LANGKAH 01",
      step1Duration: "Durasi: ~5 Minit",
      step1Title: "Pendaftaran Akaun",
      step1Desc:
        "Mulakan dagangan anda menggunakan pautan rasmi OWLFX. Nikmati kefleksibelan jenis akaun, spread serendah 0.0 pip, dan faedah eksklusif yang disediakan oleh pasukan OWLFX.",
      step1Perk: "✓ Kelayakan Percuma",
      step1Action: "Buka Akaun",
      step2Badge: "LANGKAH 02",
      step2Duration: "Durasi: ~10 Minit",
      step2Title: "Setup OWL ALGO di TradingView",
      step2Desc:
        "Gunakan kelebihan analisis berpresisi OWL ALGO terus di platform TradingView. Sambungkan akaun anda hari ini untuk mengenal pasti zon kemasukan berpotensi tinggi dengan objektif dan tepat.",
      step2Perk: "✓ E-Buku Rasmi",
      step3Badge: "LANGKAH 03",
      step3Duration: "Durasi: Berterusan",
      step3Title: "Risiko Modal & Saiz Lot (Lot Sizing)",
      step3Desc:
        "Guna pakai formula penetapan saiz lot institusi, hadkan risiko pada 1-2% setiap kemasukan, dan jana pulangan rebat tunai automatik harian secara konsisten.",
      step3Perk: "✓ Pulangan Tunai Harian",
      playlistTitle: "EPISOD MASTERCLASS",
      btnMasterclass: "Daftar Masterclass Percuma",
      masterclassSub: "Ikuti Panduan Langkah-Demi-Langkah",
    },
    footer: {
      badge: "KOMUNITI TRADER ELIT",
      headline1: "Sertai Rangkaian Dagangan",
      headline2: "OWLFX Hari Ini",
      desc: "Dapatkan akses terus kepada setup pasaran berpresisi tinggi, sokongan infrastruktur agensi, dan rebat tunai harian yang dikreditkan secara automatik.",
      btnVipCommunity: "Sertai Komuniti VIP",
      btnWhatsAppAdmin: "Hubungi Pentadbir (WhatsApp)",
      socialHeading: "MEDIA SOSIAL & TALIAN CARELINE RASMI",
      socialSub:
        "Ikuti perkembangan harian, jadual siri jelajah, dan video tutorial kami menerusi rangkaian rasmi yang disahkan.",
      securedBy: "Dikuasakan Oleh Enjin OWLFX",
      ecosystemTag: "EKOSISTEM OWLFX",
      disclaimer:
        "AMARAN RISIKO: Dagangan berleveraj seperti Pertukaran Mata Wang Asing (Forex) dan CFD membawa tahap risiko yang tinggi ke atas modal anda. Prestasi masa lalu tidak menjamin keputusan masa hadapan. Sila pastikan anda benar-benar memahami risiko yang terlibat sebelum melaksanakan sebarang dagangan sebenar.",
    },
  },
  EN: {
    nav: {
      about: "About Us",
      groupSupport: "VIP Signal & Support",
      owlAlgo: "OWL ALGO INDICATOR",
      roadtour: "MASTERCLASS ROADTOUR",
      ibDevelopment: "IB DEV PROGRAM",
      education: "BASIC TRADING",
      community: "Find Us",
      badge: "Official",
      sub: "ONE WORLD LEGACY",
      ctaVip: "MAKLUM BALAS",
      adminCms: "CMS Portal",
    },
    hero: {
      statusLive: "OWLFX OFFICIAL LIVE",
      ecosystem: "TRADER ECOSYSTEM",
      headline1: "Performance Acceleration",
      headline2: "Institutional Trading",
      headline3: "Infrastructure",
      description:
        "Where quantitative precision meets elite execution. Automated rebate distribution and high-performance algorithms built for traders across Malaysia & Indonesia.",
      btnMalaysia: "Join Malaysia Community",
      btnIndonesia: "Indonesia Registration",
      btnRegisterAlgo: "Register Owl-Algo",
      btnAlgoPreview: "OWL ALGO Preview",
      badgeLiquidity: "Multi-Asset Liquidity",
      badgeExecution: "High Precision Execution",
      badgeLicensed: "Master IB Licensed",
      cardAlgoLabel: "OWL ALGO",
      cardAlgoTitle: "XAUUSD : OWL ALGO",
      cardAlgoSub:
        "Liquidity-zone and smart-money footprint indicator — emotion-free.",
      cardRoadValue: "14",
      cardRoadLabel: "States Toured",
      cardRoadSub: "Malaysia National Roadtour Expedition",
      cardRegionValue: "MY · ID",
      cardRegionLabel: "Ecosystem",
      cardRegionSub: "One network across two countries",
      cardCommunityLabel: "Community & Academy",
      cardCommunityTitle: "Learn, share, grow together",
      cardCommunitySub:
        "A structured curriculum, VIP signals and a trader community building discipline side by side.",
    },
    ticker: { session: "SESSION" },
    pillars: {
      negeri: "14 Malaysian States Toured",
      ecosystem: "MY & ID Ecosystem",
      engine: "XAUUSD : OWL ALGO",
      community: "Community & Academy",
      ib: "IB Partner Programme",
    },
    home: {
      showcaseEyebrow: "OWLFX Ecosystem",
      showcaseDescription:
        "From education to trading technology, every part of OWLFX is built to support your journey as a trader. Pick your starting point.",
      statNegeri: "States toured",
      statNegara: "Countries — MY & ID",
      statBahagian: "Divisions, one ecosystem",
      cards: {
        algo: {
          eyebrow: "Trading Technology",
          description:
            "Algorithmic trading tools built for precision and consistency — strategies executed by rules, not emotion.",
          cta: "Explore OwlAlgo",
        },
        about: {
          eyebrow: "Who We Are",
          description:
            "Our philosophy and commitment to excellence in the world of finance.",
          cta: "Learn more",
        },
        education: {
          eyebrow: "Academy",
          description:
            "A structured curriculum from fundamentals to advanced, to help you master the markets.",
          cta: "Start learning",
        },
        ib: {
          eyebrow: "Partners",
          description:
            "Join our partner network across Malaysia and Indonesia for sustainable growth.",
          cta: "Join the IB programme",
        },
        group: {
          eyebrow: "VIP Community",
          description:
            "Exclusive VIP signals and a dedicated community for serious traders.",
          cta: "Join the community",
        },
        roadtour: {
          eyebrow: "Roadtour",
          description:
            "Look back at our journey across 14 states — sharing knowledge and opportunity.",
          cta: "View gallery",
        },
      },
      contactTitle: "Have questions? Talk directly to our team.",
      contactDesc:
        "For support, enquiries or collaboration — we are here to help.",
      contactCta: "Contact Us",
      algoVisualLabel: "OWL ALGO visual preview",
    },
    about: {
      badge: "ABOUT OWLFX",
      title1: "Revolutionizing Retail Trading Architecture",
      title2: "With Institutional Standards",
      description:
        "OWLFX was established with one steadfast mission: Empower Southeast Asian trading communities with Wall Street-grade trading instruments, quantitative analytics systems, and premier liquidity support — underpinned by a battle-tested MIB ecosystem.",
      pillarsBadge: "3 CORE PILLARS",
      pillar1Title: "Algorithmic Intelligence",
      pillar1Desc:
        "Proprietary OWL ALGO indicator system eliminating emotional bias through smart money footprint tracking and liquidity pool detection.",
      pillar2Title: "MIB Institutional Power",
      pillar2Desc:
        "Elite Master IB partnerships delivering maximum daily self-rebates, agile leverage tiers, and systematic risk management frameworks.",
      pillar3Title: "Financial Literacy & Roadtour",
      pillar3Desc:
        "Physical nationwide roadtour across all 14 Malaysian states and key Indonesian metropolises providing direct hands-on training to our community.",
      metric1Label: "ROADTOUR SESSIONS",
      metric1Desc: "14 States Tour Series",
      metric2Label: "ACCURACY BENCHMARK",
      metric2Desc: "Quant Model v4.2",
      metric3Label: "SUPPORT INFRASTRUCTURE",
      metric3Desc: "24/7 Desk Support",
    },
    vip: {
      badge: "VIP TRADING DESK",
      title1: "High-Precision Signals &",
      title2: "Community Support",
      description:
        "Experience pinpoint daily setup accuracy, live mentor guidance, and seamless account integration with automated self-rebate returns without hidden costs.",
      card1Badge: "ELIMINATE GUESSWORK",
      card1Title: "High-Precision Daily Setups",
      card1Desc:
        "Every setup features defined entry zones, minimum 1:3 Risk-to-Reward ratio, disciplined Stop Loss levels, and multi-tier Take Profit targets.",
      card2Badge: "MULTI-MARKET COVERAGE",
      card2Title: "Multi-Asset Analysis",
      card2Desc:
        "Core specialization on XAUUSD (Gold), FX Majors (EURUSD, GBPUSD, USDJPY), and benchmark global indices (US30, NAS100).",
      card3Badge: "REAL-TIME INTEL",
      card3Title: "Fundamental & Macro News",
      card3Desc:
        "In-depth analysis of high-impact macroeconomic events including NFP, CPI inflation prints, and FOMC policy shifts before market volatility spikes.",
      card4Badge: "ACTIVE ECOSYSTEM",
      card4Title: "24/7 Live Support Desk",
      card4Desc:
        "Exclusive Telegram trading desk with senior quantitative analysts ready to field technical and market execution questions.",
      calcBadge: "TRADER CASH REBATE SIMULATOR",
      calcTitle: "Trading Account Cash Rebate Calculator",
      calcDesc:
        "Calculate potential daily and monthly cash returns credited directly to your trading account based on real execution volume.",
      lotLabel: "Average Daily Lots Traded:",
      daysLabel: "Trading Days Per Month:",
      rateLabel: "Guaranteed Rebate Rate:",
      estMonthUsd: "Estimated Monthly Rebate (USD)",
      estMonthLocal: "Estimated Local Value",
      estYear: "Annual Projected Return",
      disclaimer:
        "Cash rebates are credited automatically into your trader wallet and are available for immediate withdrawal anytime.",
      proofsBadge: "RECENT PERFORMANCE TRACK RECORD",
      proofsTitle: "Verified Setups & Market Records",
      proofsDesc:
        "Transparent community trade history audited with quantitative OWL ALGO algorithmic confirmations.",
    },
    algo: {
      badge: "PROPRIETARY QUANTITATIVE INDICATOR",
      title1: "Indicator System",
      title2: "OWL ALGO",
      description:
        "Engineered specifically for TradingView. Integrates Volume Spread Analysis (VSA), institutional order block mitigation, and false breakout filtering into a single clutter-free display.",
      tvTitle: "LIVE TRADINGVIEW CHART PREVIEW",
      tvSub: "Multi-Timeframe Analysis Engine Simulation",
      metricWinrate: "WIN RATE",
      metricProfitFactor: "PROFIT FACTOR",
      metricAvgRR: "AVERAGE R:R",
      metricDrawdown: "MAX DRAWDOWN",
      accessBadge: "FULL TRADINGVIEW ACCESS",
      accessTitle: "Open an Account with OWLFX to Register",
      accessDesc:
        "The OWL ALGO indicator is provided 100% FREE to all traders who register and verify their accounts under the official OWLFX MIB structure.",
      feature1: "Automated activation within 15 minutes",
      feature2: "Includes VIP Telegram Private Alerts",
      feature3: "Eligible for daily cash self-rebates",
      btnTradingView: "Open Official OWL ALGO Script",
      btnScript: "Open TradingView Script",
      ctaBadge: "FULL TRADINGVIEW ACCESS",
      ctaTitle: "Open an Account with OWLFX to Register",
      ctaDesc:
        "The OWL ALGO indicator is provided 100% FREE to all traders who register and verify their accounts under the official OWLFX MIB structure.",
      ctaFeature1: "Automated activation within 15 minutes",
      ctaFeature2: "Includes VIP Telegram Private Alerts",
      ctaFeature3: "Eligible for daily cash self-rebates",
      ctaButton: "Register Trading Account",
      testimonialsBadge: "COMMUNITY VOICES",
      testimonialsTitle: "Real Trader Feedback & Performance",
    },
    roadtour: {
      badge: "NATIONWIDE PHYSICAL EXPEDITION",
      title1: "OWLFX Community",
      title2: "Nationwide Roadtour",
      description:
        "Covering 14 states across Malaysia. Bringing institutional-grade market education, live chart breakdowns, and community benefits directly to your local state seminar halls.",
      zoneAll: "All",
      zoneEast: "East Coast",
      zoneSouth: "Southern",
      zoneNorth: "Northern",
      zoneCentral: "Central",
      zoneBorneo: "Borneo",
      selectStateLabel: "SELECT STATE TO VIEW EXCLUSIVE ALBUM:",
      statusCompleted: "COMPLETED",
      statusUpcoming: "UPCOMING",
      statusSoon: "COMING SOON",
      attendeesLabel: "Attendees:",
      venueLabel: "Venue:",
      viewAlbumBtn: "View Full Album",
      badgeGallery: "EXCLUSIVE PHOTO GALLERY",
    },
    ib: {
      badge: "STRATEGIC PARTNERSHIP & ACCELERATOR",
      title1: "Agency & Introducing Broker (IB)",
      title2: "Development Program",
      description:
        "The premier financial agency infrastructure in Southeast Asia. Build your trading enterprise with OWLFX technology backing, multi-tier rebate commissions, and sponsored physical seminar venues.",
      tabMY: "Malaysia Region",
      tabID: "Indonesia Region",
      btnRegisterMY: "Register IB Malaysia",
      btnRegisterID: "Register IB Indonesia",
      partnerSupport1: "OWLFX Quantitative Analytics Dashboard",
      partnerSupport2: "Official Marketing & Swag Sponsorship",
      partnerSupport3: "Seminar Venue Grant & Media Production",
      officialUrlLabel: "OFFICIAL URL:",
      supportNote:
        "Express onboarding backed by 24/7 dedicated partner assistance.",
    },
    education: {
      badge: "ACADEMY & FINANCIAL LITERACY",
      title1: "Structured Educational Syllabus",
      title2: "From Fundamentals to Quantitative Mastery",
      description:
        "Step-by-step masterclass framework training traders to think like institutional operators, manage downside variance mathematically, and execute algorithms with conviction.",
      step1Badge: "STEP 01",
      step1Duration: "Duration: ~5 Mins",
      step1Title: "Account Registration",
      step1Desc:
        "Start trading with the official OWLFX link. Enjoy flexible account types to match your style, raw spreads from 0.0 pips, and special perks courtesy of the OWLFX team.",
      step1Perk: "✓ Free Eligibility",
      step1Action: "Open Account",
      step2Badge: "STEP 02",
      step2Duration: "Duration: ~10 Mins",
      step2Title: "Setup OWL ALGO on TradingView",
      step2Desc:
        "Leverage the power of OWL ALGO’s precision zones directly on TradingView. Connect your account today to identify high-probability entries with complete confidence.",
      step2Perk: "✓ Official E-Book",
      step3Badge: "STEP 03",
      step3Duration: "Duration: Ongoing",
      step3Title: "Capital Risk & Lot Sizing",
      step3Desc:
        "Adopt institutional sizing equations, cap risk at 1-2% per position, and enjoy consistent, automated daily cash rebate distributions.",
      step3Perk: "✓ Daily Cash Return",
      playlistTitle: "MASTERCLASS EPISODES",
      btnMasterclass: "Register Free Masterclass",
      masterclassSub: "Follow Step by Step To Understand More",
    },
    footer: {
      badge: "ELITE TRADER COMMUNITY",
      headline1: "Join the OWLFX Trading",
      headline2: "Network Today",
      desc: "Gain access to institutional-precision market setups, agency support infrastructure, and daily cash rebates credited automatically.",
      btnVipCommunity: "Join VIP Community",
      btnWhatsAppAdmin: "WhatsApp Admin",
      socialHeading: "SOCIAL MEDIA & OFFICIAL CARELINE",
      socialSub:
        "Stay updated with daily insights, roadtour schedules, and video tutorials across our verified platforms.",
      securedBy: "Secured By OWLFX Engine",
      ecosystemTag: "OWLFX ECOSYSTEM",
      disclaimer:
        "RISK WARNING: Trading leveraged Foreign Exchange (Forex) and CFDs carries a high level of risk to your capital. Past performance is no guarantee of future results. Please ensure you fully understand the risks involved before executing live transactions.",
    },
  },
};

/* ==========================================================================
   PAGE COPY — OwlAlgoSection & VipSignalSection (Step 3)
   MY is the source of truth; EN is type-checked against it, so a missing key
   in either language fails `tsc`.
   ========================================================================== */

const MY_COPY = {
  algo: {
    chartView: "PAPARAN CARTA",
    timeframeAria: "Pilih jangka masa carta",
    chartAlt: "Carta Owl Algo",
    setupExample: "Contoh setup",
    proprietary: "Algoritma proprietari TradingView",
    btnBuy: "LIHAT SETUP BUY",
    btnSell: "LIHAT SETUP SELL",
    resultBadge: "Hasil Setup & Result Group VIP",
    feedbackBadge: "Maklum Balas & Testimoni Trader",
    resultTitle: "Hasil Setup & Result Group VIP #",
    resultCaption:
      "Pengesahan hasil posisi dan perkongsian setup ahli komuniti OWLFX.",
    resultAlt: "Hasil Setup Group VIP",
    feedbackTitle: "Maklum Balas & Testimoni #",
    feedbackCaption:
      "Perbualan WhatsApp dan maklum balas jujur komuniti trader OWLFX.",
    feedbackAlt: "Maklum Balas Trader",
    guideBadge: "PANDUAN OWLALGO",
    guideTitle: "Video Panduan Pendaftaran & Pengenalan Platform",
    guideDesc:
      "Ketahui langkah demi langkah bermula dari proses pendaftaran sehingga anda mahir mengendalikan platform. Tonton video tutorial di bawah untuk bermula.",
    closeVideo: "Tutup Video",
    playVideo: "Main video",
    masterclass: "OWLFX MASTERCLASS",
    playlistTitle: "MODUL TUTORIAL OWLALGO",
    videoCount: "Video",
    nowPlaying: "Sedang Dimainkan",
    readyToWatch: "Sedia Ditonton",
    episodes: [
      {
        title: "TUTORIAL | Cara Daftar TradingView & Semak Username",
        description:
          "✅ Cara daftar / buka akaun TradingView ✅ Cara semak TradingView Username.",
      },
      {
        title:
          "TUTORIAL | Cara Akses Dashboard OWL Algo & Lengkapkan Borang Maklumat",
        description:
          "✅ Cara masuk ke Dashboard OWL Algo Indicator ✅ Cara lengkapkan borang maklumat yang diperlukan.",
      },
      {
        title: "TUTORIAL | Setup TradingView & OWL Algo Indicator — PHONE",
        description:
          "✅ Dalam video ini anda akan belajar cara setup TradingView menggunakan Phone.",
      },
      {
        title: "TUTORIAL | Cara Guna CHOCH BUY & SELL + Tandakan Zone",
        description:
          "✅ Cara kenal pasti CHOCH BUY ✅ Cara kenal pasti CHOCH SELL.",
      },
      {
        title: "TUTORIAL | Cara Guna BOS BUY & SELL + Tandakan Zone",
        description:
          "✅ Cara kenal pasti BOS BUY ✅ Cara kenal pasti BOS SELL.",
      },
      {
        title: "TUTORIAL #07 | Cara Guna Support & Resistance + Tandakan Zone",
        description:
          "✅ Cara kenal pasti Support ✅ Cara kenal pasti Resistance.",
      },
    ],
    ebookBadge: "MATERIAL VIP OWLFX",
    ebookDesc:
      "Tingkatkan kemahiran analisis anda melalui e-book panduan rasmi OwlAlgo. Pelajari langkah demi langkah dari pemahaman asas sehingga cara mengenal pasti signal dan setup berkualiti tinggi.",
    ebookIntro: "E-BOOK: PENGENALAN",
    ebookEdu: "E-BOOK: PENDIDIKAN",
    ebookHint:
      "Seret butang muat turun ke kanan (→) untuk memuat turun e-book.",
    downloading: "MEMUAT TURUN...",
    voiceBadge: "SUARA KOMUNITI TRADER",
    voiceTitle: "Hasil & Maklum Balas Trader Sebenar",
    verified: "TERSAH",
    profitLabel: "HASIL DIJANA",
    ratingLabel: "Penilaian bintang",
    closeModalAria: "Tutup modal",
    zoomHint: "Klik untuk besarkan paparan penuh",
    zoomBadge: "Zoom Paparan HD",
    escPre: "Tekan",
    escPost: "atau klik di luar untuk tutup",
    close: "Tutup",
    seeSell: "Lihat Setup Sell →",
    seeBuy: "← Lihat Setup Buy",
    closeZoom: "Tutup [ESC]",
    closeZoomAria: "Tutup paparan zum",
    setup: {
      buy: {
        category: "SETUP DAGANGAN",
        title: "Setup Buy",
        description:
          "Daripada pengesahan indicator kepada pelaksanaan sebenar di MT5.",
        signalBadge: "OWL ALGO • SIGNAL",
        signalCaption:
          "Setup dan pengesahan yang dikenal pasti melalui Owl Algo.",
        entryBadge: "MT5 ENTRY • PELAKSANAAN SEBENAR",
        entryCaption: "Entry sebenar selepas pengesahan setup diperoleh.",
      },
      sell: {
        category: "SETUP DAGANGAN",
        title: "Setup Sell",
        description:
          "Contoh bagaimana indicator membantu melihat setup dengan lebih tersusun dan objektif.",
        signalBadge: "OWL ALGO • SIGNAL",
        signalCaption:
          "Setup dan pengesahan yang dikenal pasti melalui Owl Algo.",
        entryBadge: "MT5 ENTRY • PELAKSANAAN SEBENAR",
        entryCaption: "Entry sebenar selepas pengesahan setup diperoleh.",
      },
    },
  },
  vip: {
    badge: "VIP SIGNAL, SUPPORT & CASH REBATE",
    title1: "Sistem Isyarat Kuantitatif &",
    title2: "Self-Rebate",
    desc: "Platform komprehensif yang dibina untuk memaksimumkan pulangan dagangan anda melalui setup kebarangkalian tinggi dan pemulangan tunai bagi setiap transaksi.",
    btnUnlock: "Buka Akses Percuma VT Market",
    module: "MODUL",
    tabsAria: "Modul VIP",
    tabs: {
      provide: "Apa Kami Provide",
      rebate: "Self-Rebate System",
      track: "Track Record & Data",
      proof: "Galeri Bukti Setup",
    },
    provide: [
      {
        title: "Daily Institutional Setups",
        desc: "Setiap pagi sebelum pembukaan sesi London dan New York, pasukan kuantitatif OWLFX memuat naik analisis terperinci zon pesanan institusi (Gold, Currencies, Index).",
        bullets: [
          "Entry Precise Limit / Market Order",
          "Stop Loss Maksimum 25 Pips (Gold)",
          "Pelan Skala TP1, TP2, & TP3 Dinamik",
        ],
      },
      {
        title: "Risk Management Blueprint",
        desc: "Kunci kelangsungan akaun dagangan ialah nisbah risiko yang terkawal. Kami membekalkan kalkulator saiz lot automatik dan panduan modal untuk mengelakkan margin call.",
        bullets: [
          "Risiko terhad 1% - 2% setiap posisi",
          "Prosedur Breakeven selepas TP1",
          "Perlindungan drawdown pasaran",
        ],
      },
      {
        title: "High-Probability Zone",
        desc: "Pengesanan zon Order Block dan Liquidity Sweep yang hanya diambil apabila algoritma OWL ALGO menunjukkan persetujuan multi-timeframe.",
        bullets: [
          "Penapisan zon palsu (Fakeout filter)",
          "Konfluens penunjuk volum kuantitatif",
          "Peringatan terus ke Telegram VIP",
        ],
      },
    ],
    rebatePill: "100% PULANGAN REBAT TUNAI TELUS",
    rebateTitle: "Setiap Lot Yang Anda Dagangkan Membawa Pulangan Tunai",
    rebateDesc:
      "Berbeza dengan model IB konvensional di mana komisen disimpan oleh pengantara, sistem Trading MIB di bawah naungan OWLFX membolehkan anda menikmati rebat pulangan tunai terus ke dompet akaun anda. Menang atau kalah dagangan anda, rebat tetap dikira dan boleh dikeluarkan bila-bila masa!",
    rebateRows: [
      ["Model Pembayaran:", "Harian / Serta-merta (Instant Payout)"],
      ["Kadar Rebat Standard:", "Hingga $10 - $15 / Lot Pusingan"],
      ["Integrasi Akaun:", "Akaun Trading"],
    ],
    calcTitle: "Kalkulator Anggaran Rebat Tunai Anda",
    simulator: "SIMULATOR",
    volumeLabel: "Anggaran Volum Dagangan Sebulan:",
    lots: "Lots",
    lotsMore: "250+ Lots",
    tierLabel: "Peringkat Rebat Lot:",
    perLot: "/lot",
    usdLabel: "ANGGARAN REBAT (USD)",
    usdSub: "Dikreditkan bulanan",
    myrLabel: "NILAI RINGGIT (MYR)",
    idrPrefix: "≈ Rp",
    idrSuffix: "Juta",
    stats: [
      ["Purata Winrate YTD", "82.4%", "Daripada 1,420+ Posisi"],
      ["Risk : Reward Ratio", "1 : 3.4", "Disiplin Stop Loss Ketat"],
      ["Max Drawdown", "4.2%", "Pengurusan Modal Teguh"],
      ["Jumlah Pips Dijana", "+14,850", "Bagi Q1 2026"],
    ],
    monthlyTitle: "Laporan Prestasi Bulanan 2026 (Audit Terbuka)",
    monthlyBadge: "100% DISAHKAN",
    months: [
      ["Januari 2026 — Winrate 84.1%", "+3,940 Pips (+$48,200)"],
      ["Februari 2026 — Winrate 81.8%", "+4,210 Pips (+$56,400)"],
      ["Mac 2026 (Semasa) — Winrate 83.0%", "+6,700 Pips (+$74,900)"],
    ],
    proofHint:
      "Klik mana-mana tangkap layar setup untuk paparan pembesar skrin penuh (Lightbox HD).",
    proofCount: "4 Setup Terkini",
    proofTitleSuffix: "Setup Proof",
    communityBadge: "ROAD TOUR 1.0 FEEDBACK",
    communityTitle1: "Suara Komuniti",
    communityTitle2: "OWL FX",
    communityDesc:
      "Ulasan tulen daripada 23 peserta Road Tour Siri 1.0 di seluruh pelusuk Malaysia membuktikan impak silibus institusi dan ketelusan rebat kami.",
    pauseHint: "Arahkan kursor atau tekan untuk jeda",
    communityAria: "Ulasan komuniti OWLFX",
    summary:
      "Sertai 10,000+ pedagang dalam rangkaian komuniti Telegram & WhatsApp rasmi OWLFX.",
    btnTelegram: "Telegram Komuniti",
    btnRegister: "Daftar VIP",
  },
};

type SectionCopyA = typeof MY_COPY;

const EN_COPY: SectionCopyA = {
  algo: {
    chartView: "CHART VIEW",
    timeframeAria: "Select chart timeframe",
    chartAlt: "Owl Algo chart",
    setupExample: "Setup example",
    proprietary: "TradingView proprietary algorithm",
    btnBuy: "VIEW BUY SETUP",
    btnSell: "VIEW SELL SETUP",
    resultBadge: "Setup Results & VIP Group Results",
    feedbackBadge: "Trader Feedback & Testimonials",
    resultTitle: "Setup Results & VIP Group Results #",
    resultCaption:
      "Position results and setups shared by OWLFX community members.",
    resultAlt: "VIP Group setup result",
    feedbackTitle: "Feedback & Testimonial #",
    feedbackCaption:
      "WhatsApp conversations and honest feedback from the OWLFX trader community.",
    feedbackAlt: "Trader feedback",
    guideBadge: "OWLALGO GUIDE",
    guideTitle: "Registration & Platform Introduction Videos",
    guideDesc:
      "Learn step by step, from registration until you are comfortable using the platform. Watch the tutorial videos below to get started.",
    closeVideo: "Close Video",
    playVideo: "Play video",
    masterclass: "OWLFX MASTERCLASS",
    playlistTitle: "OWLALGO TUTORIAL MODULES",
    videoCount: "Videos",
    nowPlaying: "Now Playing",
    readyToWatch: "Ready to Watch",
    episodes: [
      {
        title:
          "TUTORIAL | How to Register on TradingView & Check Your Username",
        description:
          "✅ How to register / open a TradingView account ✅ How to check your TradingView username.",
      },
      {
        title:
          "TUTORIAL | How to Access the OWL Algo Dashboard & Complete the Info Form",
        description:
          "✅ How to enter the OWL Algo Indicator dashboard ✅ How to complete the required information form.",
      },
      {
        title: "TUTORIAL | TradingView & OWL Algo Indicator Setup — PHONE",
        description:
          "✅ In this video you will learn how to set up TradingView on your phone.",
      },
      {
        title: "TUTORIAL | How to Use CHOCH BUY & SELL + Mark Zones",
        description:
          "✅ How to identify CHOCH BUY ✅ How to identify CHOCH SELL.",
      },
      {
        title: "TUTORIAL | How to Use BOS BUY & SELL + Mark Zones",
        description: "✅ How to identify BOS BUY ✅ How to identify BOS SELL.",
      },
      {
        title: "TUTORIAL #07 | How to Use Support & Resistance + Mark Zones",
        description:
          "✅ How to identify Support ✅ How to identify Resistance.",
      },
    ],
    ebookBadge: "OWLFX VIP MATERIAL",
    ebookDesc:
      "Sharpen your analysis with the official OwlAlgo guide e-books. Learn step by step, from the fundamentals to spotting high-quality signals and setups.",
    ebookIntro: "E-BOOK: INTRODUCTION",
    ebookEdu: "E-BOOK: EDUCATION",
    ebookHint:
      "Slide the download button to the right (→) to download the e-book.",
    downloading: "DOWNLOADING...",
    voiceBadge: "TRADER COMMUNITY VOICES",
    voiceTitle: "Real Trader Results & Feedback",
    verified: "VERIFIED",
    profitLabel: "RESULT",
    ratingLabel: "Star rating",
    closeModalAria: "Close modal",
    zoomHint: "Click to view full size",
    zoomBadge: "HD Zoom",
    escPre: "Press",
    escPost: "or click outside to close",
    close: "Close",
    seeSell: "View Sell Setup →",
    seeBuy: "← View Buy Setup",
    closeZoom: "Close [ESC]",
    closeZoomAria: "Close zoom view",
    setup: {
      buy: {
        category: "TRADING SETUP",
        title: "Buy Setup",
        description: "From indicator confirmation to real execution on MT5.",
        signalBadge: "OWL ALGO • SIGNAL",
        signalCaption: "Setup and confirmation identified through Owl Algo.",
        entryBadge: "MT5 ENTRY • REAL EXECUTION",
        entryCaption:
          "Real entry execution once the setup confirmation is obtained.",
      },
      sell: {
        category: "TRADING SETUP",
        title: "Sell Setup",
        description:
          "An example of how the indicator helps you see setups in a more structured, objective way.",
        signalBadge: "OWL ALGO • SIGNAL",
        signalCaption: "Setup and confirmation identified through Owl Algo.",
        entryBadge: "MT5 ENTRY • REAL EXECUTION",
        entryCaption:
          "Real entry execution once the setup confirmation is obtained.",
      },
    },
  },
  vip: {
    badge: "VIP SIGNAL, SUPPORT & CASH REBATE",
    title1: "Quantitative Signal System &",
    title2: "Self-Rebate",
    desc: "A comprehensive platform built to maximise your trading returns through high-probability setups and cash back on every transaction.",
    btnUnlock: "Unlock Free VT Market Access",
    module: "MODULE",
    tabsAria: "VIP modules",
    tabs: {
      provide: "What We Provide",
      rebate: "Self-Rebate System",
      track: "Track Record & Data",
      proof: "Setup Proof Gallery",
    },
    provide: [
      {
        title: "Daily Institutional Setups",
        desc: "Every morning before the London and New York sessions open, the OWLFX quant team uploads a detailed analysis of institutional order zones (Gold, Currencies, Indices).",
        bullets: [
          "Precise Limit / Market Order entries",
          "Maximum 25-pip Stop Loss (Gold)",
          "Dynamic TP1, TP2 & TP3 scaling plan",
        ],
      },
      {
        title: "Risk Management Blueprint",
        desc: "The key to account longevity is a controlled risk ratio. We provide an automatic lot-size calculator and capital guide to help you avoid margin calls.",
        bullets: [
          "Risk capped at 1% - 2% per position",
          "Breakeven procedure after TP1",
          "Market drawdown protection",
        ],
      },
      {
        title: "High-Probability Zone",
        desc: "Order Block and Liquidity Sweep zones are only taken when the OWL ALGO algorithm shows multi-timeframe agreement.",
        bullets: [
          "False-zone (fakeout) filtering",
          "Quantitative volume indicator confluence",
          "Instant alerts to VIP Telegram",
        ],
      },
    ],
    rebatePill: "100% TRANSPARENT CASH REBATE",
    rebateTitle: "Every Lot You Trade Earns Cash Back",
    rebateDesc:
      "Unlike conventional IB models where the commission is kept by the intermediary, the Trading MIB system under OWLFX lets you receive cash rebates straight into your account wallet. Win or lose, your rebate is still counted and can be withdrawn at any time!",
    rebateRows: [
      ["Payout Model:", "Daily / Instant Payout"],
      ["Standard Rebate Rate:", "Up to $10 - $15 / Round-Turn Lot"],
      ["Account Integration:", "Trading Account"],
    ],
    calcTitle: "Your Cash Rebate Estimate Calculator",
    simulator: "SIMULATOR",
    volumeLabel: "Estimated Monthly Trading Volume:",
    lots: "Lots",
    lotsMore: "250+ Lots",
    tierLabel: "Rebate Tier per Lot:",
    perLot: "/lot",
    usdLabel: "ESTIMATED REBATE (USD)",
    usdSub: "Credited monthly",
    myrLabel: "RINGGIT VALUE (MYR)",
    idrPrefix: "≈ Rp",
    idrSuffix: "Million",
    stats: [
      ["Average Winrate YTD", "82.4%", "From 1,420+ Positions"],
      ["Risk : Reward Ratio", "1 : 3.4", "Strict Stop Loss Discipline"],
      ["Max Drawdown", "4.2%", "Solid Capital Management"],
      ["Total Pips Generated", "+14,850", "For Q1 2026"],
    ],
    monthlyTitle: "2026 Monthly Performance Report (Open Audit)",
    monthlyBadge: "100% VERIFIED",
    months: [
      ["January 2026 — Winrate 84.1%", "+3,940 Pips (+$48,200)"],
      ["February 2026 — Winrate 81.8%", "+4,210 Pips (+$56,400)"],
      ["March 2026 (Current) — Winrate 83.0%", "+6,700 Pips (+$74,900)"],
    ],
    proofHint:
      "Click any setup screenshot to open it full screen (HD Lightbox).",
    proofCount: "4 Latest Setups",
    proofTitleSuffix: "Setup Proof",
    communityBadge: "ROAD TOUR 1.0 FEEDBACK",
    communityTitle1: "Voices of the",
    communityTitle2: "OWL FX Community",
    communityDesc:
      "Genuine reviews from 23 Road Tour Series 1.0 participants across Malaysia show the impact of our institutional curriculum and rebate transparency.",
    pauseHint: "Hover or press to pause",
    communityAria: "OWLFX community reviews",
    summary:
      "Join 10,000+ traders across OWLFX's official Telegram & WhatsApp communities.",
    btnTelegram: "Community Telegram",
    btnRegister: "Register VIP",
  },
};

/* ==========================================================================
   PAGE COPY — Step 4: About, IB, Education, Roadtour, Find Us, Footer
   ========================================================================== */

const MY_COPY2 = {
  about: {
    profileBadge: "PROFIL PENGASAS & MENTOR",
    title1: "SIAPA",
    title2: "WAN?",
    bio: "Seorang trader, mentor dan founder yang percaya trading bukan sekadar mencari signal tetapi membina sistem, disiplin dan komuniti yang boleh berkembang bersama.",
    stats: [
      ["10+ Tahun", "Dalam Industri"],
      ["10,000+", "Komuniti Trader"],
      ["Ratusan", "Kelas & Webinar"],
      ["14 Negeri", "Road Tour Malaysia + Indonesia"],
    ],
    imgAlt: "Wan - Founder OWL FX",
    quote:
      "Pencapaian terbesar Wan adalah bila korang boleh trade sendiri dengan lebih jelas, berdisiplin dan konsisten dengan sistem yang betul.",
    quoteBy: "— Wan, Founder, OWL FX",
    quoteTag: "OFFICIAL QUOTE",
    philoBadge: "FILOSOFI & STANDARD KETELUSAN",
    h2a: "Merapatkan Jurang Antara",
    h2b: "Trader Runcit",
    h2c: "& Pasaran Institusi",
    philoDesc:
      "OWLFX diasaskan dengan satu objektif jelas: memperkasa pedagang runcit di Asia Tenggara melalui alatan kuantitatif pintar, disiplin pengurusan risiko, serta pulangan rebat tunai telus bertaraf Wall Street — semuanya didokong oleh ekosistem broker berlesen.",
    pillars: [
      {
        title: "Integriti & Eksekusi Tulen",
        subtitle: "Tier-1 Liquidity Access Tanpa Konflik Kepentingan",
        tag: "TIADA DEALING DESK",
        description:
          "OWLFX dibina atas prinsip ketelusan mutlak. Kami beroperasi secara langsung melalui penyedia kecairan institusi antarabangsa menerusi akaun MIB. Tiada manipulation, tiada lonjakan spread buatan, dan setiap pesanan dihantar terus ke pasaran antara bank (Interbank ECN).",
        points: [
          "Akaun ECN Raw Spread bermula 0.0 pip pada pasangan mata wang utama dan Gold.",
          "Pelaksanaan pantas dengan latensi pelayan kurang daripada 15 milisaat (Equinix NY4/LD4).",
          "Pemisahan dana trading (Segregated Client Funds) di bank berkanun gred institusi.",
        ],
      },
      {
        title: "Indicator & Kod Algoritma",
        subtitle: "Code Struktur Pasaran Berasaskan Kepintaran Buatan",
        tag: "ORDER FLOW & ALGO",
        description:
          "Zaman dagangan berasaskan emosi dan firasat rawak telah berakhir. OWLFX menggabungkan pemprosesan data kuantitatif, model kebarangkalian statistik, dan pengesanan zon Institutional Order Flow untuk membina indikator petunjuk yang memberi kelebihan (statistical edge) kepada trader.",
        points: [
          "Pengesanan zon Liquidity Sweep dan Fair Value Gap (FVG) secara automatik.",
          "Penapis volum pasaran masa nyata untuk menolak isyarat palsu semasa pasaran mendatar.",
          "Pengurusan nisbah risiko ganjaran minimum 1:3 untuk mengekalkan jangkaan positif.",
        ],
      },
      {
        title: "Ketelusan Komuniti & Self-Rebate",
        subtitle: "Ekosistem Win-Win untuk Trader dan IB",
        tag: "EKOSISTEM TELUS",
        description:
          "Bagi kami, kejayaan jangka panjang trader adalah teras perjuangan. Kami menstruktur semula sistem Introducing Broker konvensional dengan memulangkan sebahagian besar rebat komisen terus ke akaun trader itu sendiri (Self-Rebate), disokong oleh jelajah kelas fizikal berkala di 14 negeri.",
        points: [
          "Pemulangan tunai rebat harian/mingguan yang boleh ditarik keluar serta-merta.",
          "Bimbingan fizikal bersemuka tanpa yuran tersembunyi melalui Roadtour Kebangsaan.",
          "Sokongan meja dagangan pantas melalui WhatsApp dan Telegram komuniti.",
        ],
      },
    ],
    complianceTitle: "Komitmen Standard Institusi Global",
    complianceDesc:
      "Setiap peserta komuniti OWLFX dilindungi di bawah garis panduan pengurusan risiko profesional dan pembahagian akaun berasingan.",
    auditLabel: "SISTEM AUDIT",
    auditStatus: "Risk Compliance Aktif",
    btnVip: "Lihat VIP SIGNAL & SUPPORT",
  },
  ib: {
    statActiveMY: "IB & MITRA AKTIF",
    statActiveID: "MITRA AKTIF",
    statVolume: "VOLUM BULANAN",
    statRebate: "REBAT DISEDIAKAN",
    statTier: "TIER KOMISEN",
    fallbackStats: {
      MY: ["100+ IB", "$18.4M+ Lot Sebulan", "RM 1,250,000+", "Hingga $15 / Lot"],
      ID: ["280+ Mitra IB Nusantara", "$12.8M+ Volume Bulanan", "Rp 3.8 Miliar+", "Hingga $16 / Lot"],
    },
    defaultBadge: {
      MY: "🇲🇾 Rasmi Malaysia Ecosystem",
      ID: "🇮🇩 Resmi Indonesia Ecosystem",
    },
    regionName: { MY: "Malaysia", ID: "Indonesia" },
    albumTitle: {
      MY: "Liputan Rasmi & Aktiviti IB Malaysia",
      ID: "Liputan Rasmi & Aktiviti IB Indonesia",
    },
    albumDesc:
      "Bengkel kepimpinan, malam pengiktirafan, dan kit barangan rasmi (Official Merchandise).",
    zoomHint: "Klik gambar untuk zum (Lightbox HD)",
    defaultActivity: "Aktiviti IB",
    defaultCategory: "Program",
    defaultLocation: "Wilayah",
    imgBadge: { MY: "IB MALAYSIA", ID: "IB INDONESIA" },
    emptyTitle: {
      MY: "Aktiviti Wilayah Malaysia Akan Dikemaskini",
      ID: "Aktiviti Wilayah Indonesia Akan Dikemaskini",
    },
    emptyDesc:
      "Dokumentasi acara dan galeri foto sedang disunting oleh pihak pengurusan OWLFX. Pendaftaran mitra IB kekal dibuka seperti biasa.",
    regionDefault: {
      MY: {
        title: "Program Pembangunan IB Wilayah Malaysia",
        badge: "🇲🇾 Rasmi Malaysia Ecosystem",
        description:
          "Infrastruktur sokongan Introducing Broker (IB) paling komprehensif di Malaysia. Akses kepada sistem agihan komisen berbilang lapisan, rebat tunai automatik, sistem CRM trader, dan bantuan latihan fizikal di 14 negeri.",
        button: "Daftar IB Malaysia",
      },
      ID: {
        title: "Program Pengembangan IB Wilayah Indonesia",
        badge: "🇮🇩 Resmi Indonesia Ecosystem",
        description:
          "Inisiatif strategis ekspansi pasar Nusantara untuk para Introducing Broker dan pengelola komunitas trading di Indonesia. Didukung oleh integrasi deposit lokal kilat, komisi tertinggi, dan program edukasi terstruktur.",
        button: "Daftar IB Indonesia",
      },
    },
    protocol: "PAUTAN PROTOKOL:",
    supportLine:
      "Penyertaan pantas disokong oleh meja pengurusan institusi 24/7.",
  },
  edu: {
    badge: "AKADEMI ASAS TRADING",
    title1: "Pusat Pembelajaran",
    title2: "Basic Trading",
    desc: "Kuasai asas analisa pasaran kewangan bermula dari struktur carta pasaran, pemahaman kawalan risiko, sehingga ke sesi bimbingan rakaman Webinar komuniti.",
    liveBadge: "SESI KELAS AKTIF • WEBINAR MINGGUAN",
    bannerTitle: "Jadual Bimbingan Kelas Online & Coaching Komuniti",
    bannerDescPre:
      "Setiap minggu kami menganjurkan sesi kelas live secara interaktif melalui",
    bannerDescPost:
      "Pelajari pemetaan pasaran langsung, sesi soal jawab, dan pembetulan kesilapan trading secara terus bersama coach.",
    chipDay: "Jadual: Setiap Hari Isnin",
    chipTime: "Masa: 9:00 PM (MYT)",
    chipPlatform: "Platform: Webinar",
    linkTitle: "Pautan Webinar Kelas",
    linkSub: "Disediakan khusus untuk ahli komuniti OWLFX",
    btnTelegram: "Sertai Channel Telegram",
    linkNote: "Link sesi akan di-update di channel rasmi",
    syllabusTitle: "Silabus Modul Asas Analisa",
    prereq: "Pra-syarat",
    moduleWord: "Modul",
    syllabus: [
      {
        title: "Pengenalan Pasaran & Struktur Market",
        desc: "Memahami cara pasaran kewangan & XAUUSD bergerak, kitaran Market Structure, Swing High/Low, dan Liquidity Pool.",
        tag: "Asas 01",
        level: "Beginner",
      },
      {
        title: "Candlestick Anatomy & Price Action",
        desc: "Membaca bahasa lilin Jepun, rejection wick, momentum body, impulse wave, dan zon manipulasi pasaran.",
        tag: "Asas 02",
        level: "Beginner",
      },
      {
        title: "Support & Resistance + Supply & Demand (SND)",
        desc: "Mengenal pasti Fresh Zone, Order Block tersembunyi, Breaker Block, dan teknik pemetaan aras kritikal.",
        tag: "Asas 03",
        level: "Intermediate",
      },
      {
        title: "Risk Management & Formula Lot Size",
        desc: "Pengurusan modal ketat (1-2% risk per trade), pengiraan Risk-to-Reward (RR min 1:3), dan kawalan emosi psikologi.",
        tag: "Asas 04",
        level: "Essential",
      },
    ],
    recordsTitle: "Rakaman Video Kelas & Arkib Webinar",
    recordsSub:
      "Ulang kaji semula intipati bimbingan mengajar pada bila-bila masa",
    watch: "Tonton Rakaman",
    sessions: [
      {
        title: "Sesi Webinar: Bedah Market XAUUSD & Asas Entry Berdisiplin",
        instructor: "Master Coach OWLFX",
        date: "Rakaman Arkib Webinar",
        type: "Recorded Meet",
        description:
          "Ulasan menyeluruh sesi live trading room bersama komuniti: Mengenal pasti bias harian, zon zon kritikal London & New York session.",
      },
      {
        title: "Bengkel Asas: Psikologi Disiplin & Pengurusan Risiko 1:3 RR",
        instructor: "Team Analis OWLFX",
        date: "Rakaman Webinar",
        type: "Recorded Meet",
        description:
          "Fahami mengapa 90% trader gagal bukan kerana teknik tetapi kawalan lot, FOMO dan tiada trading plan bertulis.",
      },
      {
        title: "Sesi Q&A & Praktikal: Mengenal Candlestick Rejection & Fakeout",
        instructor: "Master Coach OWLFX",
        date: "Rakaman Webinar",
        type: "Workshop",
        description:
          "Latihan praktikal carta kosong mengenal pasti false breakout, liquidity grab dan zon pantulan sebenar.",
      },
    ],
    processing:
      "Rakaman sesi bimbingan Webinar sedang diproses & diarkibkan ke dalam direktori video OWLFX.",
    close: "Tutup",
    resTitle: "Sumber & Pendaftaran",
    resDesc:
      "Daftar akaun, sertai masterclass, atau muat turun e-book rasmi OwlAlgo secara percuma.",
    btnRegister: "Daftar OWLFX",
    btnMasterclass: "Daftar Masterclass",
    ebookIntro: "E-Book: Pengenalan",
    ebookEdu: "E-Book: Pendidikan",
  },
  road: {
    badge: "NATIONWIDE PHYSICAL EXPEDITION",
    title1: "Roadtour",
    title2: "Komuniti OWLFX",
    v1: "SIRI 1.0 (ARKIB SELESAI)",
    v2: "SIRI 2.0 (TERKINI)",
    desc1:
      "Memori kejayaan siri pertama meliputi seluruh Malaysia. Membawa pendidikan dagangan bertaraf institusi dan bedah carta secara langsung terus ke dewan seminar di negeri anda.",
    desc2:
      "Fasa baharu bermula! Komuniti OWLFX 2.0 membawakan pendedahan berskala lebih mega dan berimpak tinggi. Titik mula penjelajahan eksklusif di ibu kota Kuala Lumpur.",
    showcaseLabel: "Pratonton visual Roadtour OWLFX",
    showcaseTag: "14 Negeri • Malaysia",
    showcaseTitle: "Jelajah Kebangsaan OWLFX",
    archiveLabel: "ARKIB JELAJAH 1.0 (PILIH NEGERI):",
    currentLabel: "DESTINASI JELAJAH 2.0 TERKINI:",
    statesAvailable: "Negeri Tersedia",
    zoneLabels: {
      Semua: "Semua",
      "Pantai Timur": "Pantai Timur",
      Selatan: "Selatan",
      Utara: "Utara",
      Tengah: "Tengah",
      Borneo: "Borneo",
    } as Record<string, string>,
    tourWord: "JELAJAH",
    archiveWord: "ARKIB",
    currentWord: "TERKINI",
    statusDone: "✓ SELESAI DILAKSANAKAN",
    statusUpcoming: "⏳ AKAN BERLANGSUNG (PENDAFTARAN DIBUKA)",
    statusSoon: "AKAN DATANG",
    dateLabel: "Tarikh Acara",
    attendLabel: "Kehadiran",
    venueLabel: "Lokasi Dewan",
    officialDoc: "DOKUMENTASI RASMI",
    albumTitle: "Album Liputan & Foto Acara",
    photos: "Foto",
    zoomHint: "Klik gambar untuk zum skrin penuh (Lightbox HD)",
    emptyTitle: "Album Liputan Sedang Disiapkan:",
    emptyDescPre: "Siri jelajah bagi negeri",
    emptyDescMid: "dijadualkan pada",
    emptyDescPost:
      "Pendaftaran kerusi VIP sedang dibuka sekarang sebelum kuota dewan penuh.",
    reserve: "Tempah Kerusi VIP Negeri Ini",
  },
  find: {
    badge: "OFFICIAL INSTITUTIONAL DESK",
    title1: "Hubungi",
    title2: "Admin",
    title3: "OWLFX",
    desc: "Sertai saluran rasmi komuniti pedagang atau hubungi meja pengurusan kami untuk sebarang pertanyaan berkaitan pendaftaran, sistem rebat tunai, dan program bimbingan Roadtour.",
    wa: {
      tag: "MEJA PANTAS (24/7)",
      title: "Sokongan WhatsApp Careline",
      desc: "Pasukan operasi kami sedia membantu anda dengan pengesahan akaun MIB VT Market, bantuan alatan TradingView, atau pendaftaran program IB Development.",
      btn: "WhatsApp Careline",
      sub: "Respon Pantas Pegawai Khidmat",
    },
    tg: {
      tag: "SIARAN LANGSUNG",
      title: "Saluran Komuniti Telegram",
      desc: "Sertai saluran awam rasmi untuk menerima analisis struktur pasaran harian, zon kecairan harga Gold (XAUUSD), dan hebahan aktiviti jelajah seminar kebangsaan.",
      btn: "Sertai Saluran Telegram",
      sub: "Kemaskini Harian & Analisis Percuma",
    },
    regTitle1: "Borang",
    regTitle2: "Pendaftaran",
    regDesc:
      "Pilih program atau modul yang bersesuaian. Sistem pendaftaran pantas kami sedia memproses permohonan anda.",
    cards: [
      { badge: "MALAYSIA", title: "OWLALGO MY", desc: "Pendaftaran rasmi sistem algotrading untuk pelanggan Malaysia.", cta: "Daftar Sekarang" },
      { badge: "INDONESIA", title: "OWLALGO ID", desc: "Registrasi resmi sistem algotrading untuk klien Indonesia.", cta: "Daftar Sekarang" },
      { badge: "MALAYSIA", title: "IB Development MY", desc: "Sertai program kerjaya Introducing Broker untuk pasaran Malaysia.", cta: "Mohon Sekarang" },
      { badge: "INDONESIA", title: "IB Development ID", desc: "Bergabung dengan program karir Introducing Broker pasar Indonesia.", cta: "Mohon Sekarang" },
      { badge: "AKADEMI", title: "Masterclass Keyprice", desc: "Daftar kelas eksklusif penguasaan Zon Keyprice dan struktur pasaran.", cta: "Sertai Kelas" },
      { badge: "UMUM", title: "Borang Maklum Balas", desc: "Ada persoalan lain atau berminat dengan servis kami? Tinggalkan maklumat anda.", cta: "Hantar Maklum Balas" },
    ],
    faqBadge: "SOALAN LAZIM & KETELUSAN",
    faqTitle1: "FAQ &",
    faqTitle2: "TRANSPARENSI",
    faqDesc:
      "Jawapan telus kepada persoalan paling kerap ditanya mengenai modul, operasi dana, dan sistem rebat OWL FX.",
    faq: [
      {
        q: "Apa itu OWL FX dan bagaimana ekosistem ini berfungsi?",
        a: "OWL FX adalah ekosistem trading kuantitatif dan bimbingan bersepadu yang diasaskan oleh Wan bagi merapatkan jurang antara pedagang runcit dan institusi. Ekosistem ini merangkumi alatan algoritma pintar, latihan jelajah fizikal, sistem pemulangan tunai Self-Rebate, serta komuniti bimbingan harian.",
      },
      {
        q: "Adakah penyertaan dalam VIP Signal dan Roadtour dikenakan sebarang yuran?",
        a: "Tiada sebarang yuran pendaftaran atau caj bulanan tersembunyi. Akses kepada VIP Signal, analisis zon harian, dan tiket jelajah fizikal Roadtour disediakan secara percuma melalui pembukaan dan pengesahan akaun trading di bawah rakan broker institusi rasmi kami (VT Market).",
      },
      {
        q: "Bagaimana sistem Self-Rebate berfungsi dan bilakah ia dibayar?",
        a: "Berbeza dengan struktur IB biasa yang menyimpan komisen, sistem Self-Rebate OWL FX memulangkan tunai bagi setiap pusingan lot yang anda dagangkan (menang atau kalah). Rebat dikira secara telus (sehingga $10 - $15/lot) dan dikreditkan harian terus ke dompet akaun anda untuk pengeluaran bila-bila masa.",
      },
      {
        q: "Adakah OWL FX memegang atau menguruskan dana dagangan peserta?",
        a: "Sama sekali TIDAK. OWL FX bukan pengurus dana (fund manager) dan tidak mengambil deposit secara langsung. Semua transaksi deposit dan pengeluaran modal diuruskan secara eksklusif oleh broker berlesen antarabangsa dengan jaminan akaun terasing (Segregated Client Funds).",
      },
      {
        q: "Apakah perbezaan antara OWL ALGO dengan indikator konvensional?",
        a: "OWL ALGO dibangunkan berasaskan pengesanan zon Institutional Order Flow, pembersihan kecairan (Liquidity Sweep), serta penapisan pergerakan mendatar (fakeout filter). Ia tidak bergantung kepada purata harga lapuk semata-mata, sebaliknya memetakan kawasan kebarangkalian tinggi dengan nisbah Risk to Reward minimum 1:3.",
      },
      {
        q: "Bagaimana cara untuk menyertai program Introducing Broker (IB) OWL FX?",
        a: "Anda boleh memohon menerusi portal IB Development bagi wilayah Malaysia atau Indonesia. Pasukan pengurusan kami akan menyediakan geran pemasaran, kit merchandise korporat bersadur emas, latihan pembinaan agensi, serta portal analitik rakan kongsi.",
      },
    ],
    supportKicker: "Ada sebarang soalan yang belum terjawab?",
    supportLine:
      "Pasukan khidmat pelanggan kami beroperasi 24/7 melalui saluran WhatsApp rasmi.",
    supportBtn: "Hubungi Careline Kami",
    socialHeading: "SALURAN MEDIA SOSIAL & HUBUNGI KAMI",
    socialSub:
      "Ikuti perkembangan harian, jadual roadtour, dan video panduan kami di platform rasmi.",
    social: [
      { title: "Telegram VIP", sub: "OWLfxPublicChannel" },
      { title: "WhatsApp Careline", sub: "Hubungi Kami 24/7" },
      { title: "TikTok Rasmi", sub: "@wan.owlfx" },
      { title: "YouTube Channel", sub: "@owlfx.official" },
      { title: "Instagram Media", sub: "@wan.owlfx" },
    ],
  },
  sim: {
    demoTag: "DEMO",
    tfAria: "Pilih jangka masa simulator",
    speed: "Tukar kelajuan",
    play: "Main",
    pause: "Jeda",
    replay: "Ulang semula",
    layersAria: "Lapisan carta",
    layerOb: "Order Blocks",
    layerStruct: "BOS/CHoCH",
    layerPd: "Zon P/D",
    hudCompact: "HUD Ringkas",
    hudFull: "HUD Penuh",
    canvasLabel: "Simulator carta OWL ALGO XAUUSD (data ilustrasi)",
    timeline: "Garis masa candle",
    candle: "Candle",
    phase: "FASA",
    modeSim: "Simulator",
    modeReal: "Carta Sebenar",
    modeAria: "Mod paparan carta",
    disclaimer:
      "Data simulasi ilustrasi bagi menunjukkan cara OWL ALGO membaca struktur pasaran. Bukan data pasaran langsung atau sejarah, dan bukan nasihat pelaburan.",
    phases: {
      M1: [
        "Julat pantas: harga bergerak dalam julat sempit sambil memburu kecairan.",
        "Sapuan kecairan: sumbu panjang ke bawah mengambil stop-loss sebelum pantulan.",
        "CHoCH: struktur bertukar ke atas — petanda pertama pembeli mengambil alih.",
        "INSTANT ▲ BUY: Order Block bertahan dan harga melonjak dalam sambungan pantas.",
      ],
      M5: [
        "Pembinaan asas: pasaran konsolidasi sebelum anjakan.",
        "BOS: harga menutup di atas swing high — kesinambungan bullish disahkan.",
        "Retest Order Block: harga kembali menguji zon INSTANT ▲ BUY.",
        "Rally: pembeli mempertahankan zon dan anjakan ke atas diteruskan.",
      ],
      M15: [
        "Julat Asia: harga bergerak mendatar, kecairan terkumpul di kedua-dua hujung julat.",
        "Sapuan kecairan: sumbu panjang menyapu stop-loss di bawah julat.",
        "BOS / CHoCH: harga menutup di atas swing high — struktur bertukar bullish.",
        "INSTANT ▲ BUY: Order Block dikekalkan dan harga mengembang naik dengan swing berturutan.",
        "Distribusi: harga masuk zon Premium dan bergerak mendatar berhampiran puncak.",
        "INSTANT ▼ SELL: Order Block bearish terbentuk di zon Premium.",
        "CHoCH: harga menutup di bawah swing low — trend bertukar bearish.",
      ],
      M30: [
        "Swing rendah terbentuk di zon Discount.",
        "BOS berantai: swing high demi swing high dipatahkan.",
        "Zon Premium/Discount yang luas menunjukkan harga semakin mahal.",
        "Order Block swing menjadi sokongan semasa pullback.",
      ],
      H1: [
        "Struktur makro mula membina higher low.",
        "BOS pertama mengesahkan trend institusi ke atas.",
        "Order Block swing yang kukuh menahan setiap pullback.",
        "Trend makro berterusan dengan higher high baharu.",
      ],
    } as Record<"M1" | "M5" | "M15" | "M30" | "H1", string[]>,
  },
  foot: {
    desc: "Sertai ekosistem OWLFX untuk mendapatkan akses kepada analisis pasaran, komuniti trader dan sokongan pelanggan.",
    disclaimer:
      "PENAFIAN RISIKO: Perdagangan instrumen kewangan dan derivatif melibatkan risiko kerugian modal yang signifikan dan tidak sesuai untuk semua pelabur. Prestasi lalu bukan jaminan keputusan masa hadapan. Sila fahami risiko sebelum membuat keputusan perdagangan.",
  },
};

type SectionCopyB = typeof MY_COPY2;

const EN_COPY2: SectionCopyB = {
  about: {
    profileBadge: "FOUNDER & MENTOR PROFILE",
    title1: "WHO IS",
    title2: "WAN?",
    bio: "A trader, mentor and founder who believes trading is not just about chasing signals, but about building systems, discipline and a community that can grow together.",
    stats: [
      ["10+ Years", "In the Industry"],
      ["10,000+", "Trader Community"],
      ["Hundreds", "Classes & Webinars"],
      ["14 States", "Road Tour Malaysia + Indonesia"],
    ],
    imgAlt: "Wan - Founder of OWL FX",
    quote:
      "Wan's biggest achievement is when you can trade on your own with more clarity, discipline and consistency, using the right system.",
    quoteBy: "— Wan, Founder, OWL FX",
    quoteTag: "OFFICIAL QUOTE",
    philoBadge: "PHILOSOPHY & TRANSPARENCY STANDARD",
    h2a: "Bridging the Gap Between",
    h2b: "Retail Traders",
    h2c: "& Institutional Markets",
    philoDesc:
      "OWLFX was founded with one clear goal: to empower retail traders across Southeast Asia with smart quantitative tools, risk-management discipline and transparent Wall Street-grade cash rebates — all backed by a licensed broker ecosystem.",
    pillars: [
      {
        title: "Integrity & Pure Execution",
        subtitle: "Tier-1 Liquidity Access Without Conflicts of Interest",
        tag: "NO DEALING DESK",
        description:
          "OWLFX is built on absolute transparency. We operate directly through international institutional liquidity providers via the MIB account. No manipulation, no artificial spread spikes, and every order is sent straight to the interbank market (Interbank ECN).",
        points: [
          "ECN Raw Spread accounts starting from 0.0 pips on major currency pairs and Gold.",
          "Fast execution with server latency under 15 milliseconds (Equinix NY4/LD4).",
          "Segregated Client Funds held at institutional-grade chartered banks.",
        ],
      },
      {
        title: "Indicators & Algorithm Code",
        subtitle: "AI-Driven Market Structure Code",
        tag: "ORDER FLOW & ALGO",
        description:
          "The era of emotional, gut-feel trading is over. OWLFX combines quantitative data processing, statistical probability models and Institutional Order Flow zone detection to build indicators that give traders a statistical edge.",
        points: [
          "Automatic detection of Liquidity Sweep and Fair Value Gap (FVG) zones.",
          "Real-time market-volume filter to reject false signals in sideways markets.",
          "Minimum 1:3 risk-reward management to maintain a positive expectancy.",
        ],
      },
      {
        title: "Community Transparency & Self-Rebate",
        subtitle: "A Win-Win Ecosystem for Traders and IBs",
        tag: "TRANSPARENT ECOSYSTEM",
        description:
          "For us, a trader's long-term success is the core mission. We restructured the conventional Introducing Broker system by returning most of the commission rebate straight to the trader's own account (Self-Rebate), supported by regular in-person classes across 14 states.",
        points: [
          "Daily/weekly cash rebates that can be withdrawn instantly.",
          "Face-to-face coaching with no hidden fees through the National Roadtour.",
          "Fast trading-desk support via the community WhatsApp and Telegram.",
        ],
      },
    ],
    complianceTitle: "Global Institutional Standards Commitment",
    complianceDesc:
      "Every OWLFX community member is protected under professional risk-management guidelines and segregated account structures.",
    auditLabel: "AUDIT SYSTEM",
    auditStatus: "Risk Compliance Active",
    btnVip: "View VIP SIGNAL & SUPPORT",
  },
  ib: {
    statActiveMY: "ACTIVE IBs & PARTNERS",
    statActiveID: "ACTIVE PARTNERS",
    statVolume: "MONTHLY VOLUME",
    statRebate: "REBATES PROVIDED",
    statTier: "COMMISSION TIER",
    fallbackStats: {
      MY: ["100+ IBs", "$18.4M+ Lots Monthly", "RM 1,250,000+", "Up to $15 / Lot"],
      ID: ["280+ Nusantara IB Partners", "$12.8M+ Monthly Volume", "Rp 3.8 Billion+", "Up to $16 / Lot"],
    },
    defaultBadge: {
      MY: "🇲🇾 Official Malaysia Ecosystem",
      ID: "🇮🇩 Official Indonesia Ecosystem",
    },
    regionName: { MY: "Malaysia", ID: "Indonesia" },
    albumTitle: {
      MY: "Official Coverage & IB Activities Malaysia",
      ID: "Official Coverage & IB Activities Indonesia",
    },
    albumDesc:
      "Leadership workshops, recognition nights and the official merchandise kit.",
    zoomHint: "Click an image to zoom (HD Lightbox)",
    defaultActivity: "IB Activity",
    defaultCategory: "Program",
    defaultLocation: "Region",
    imgBadge: { MY: "IB MALAYSIA", ID: "IB INDONESIA" },
    emptyTitle: {
      MY: "Malaysia Region Activities Coming Soon",
      ID: "Indonesia Region Activities Coming Soon",
    },
    emptyDesc:
      "Event documentation and the photo gallery are being edited by the OWLFX team. IB partner registration remains open as usual.",
    regionDefault: {
      MY: {
        title: "Malaysia Region IB Development Programme",
        badge: "🇲🇾 Official Malaysia Ecosystem",
        description:
          "Malaysia's most comprehensive Introducing Broker (IB) support infrastructure. Access a multi-tier commission distribution system, automatic cash rebates, a trader CRM system and in-person training support across 14 states.",
        button: "Register as IB (Malaysia)",
      },
      ID: {
        title: "Indonesia Region IB Development Programme",
        badge: "🇮🇩 Official Indonesia Ecosystem",
        description:
          "A strategic Nusantara market-expansion initiative for Introducing Brokers and trading-community managers in Indonesia. Backed by instant local deposit integration, top-tier commissions and a structured education programme.",
        button: "Register as IB (Indonesia)",
      },
    },
    protocol: "PROTOCOL LINK:",
    supportLine:
      "Fast onboarding is backed by an institutional management desk, 24/7.",
  },
  edu: {
    badge: "BASIC TRADING ACADEMY",
    title1: "Learning Hub",
    title2: "Basic Trading",
    desc: "Master the fundamentals of market analysis, from chart structure and risk control to recorded community webinar coaching sessions.",
    liveBadge: "LIVE CLASS ACTIVE • WEEKLY WEBINAR",
    bannerTitle: "Online Class Schedule & Community Coaching",
    bannerDescPre: "Every week we run interactive live classes through",
    bannerDescPost:
      "Learn live market mapping, Q&A sessions and direct correction of trading mistakes together with the coach.",
    chipDay: "Schedule: Every Monday",
    chipTime: "Time: 9:00 PM (MYT)",
    chipPlatform: "Platform: Webinar",
    linkTitle: "Class Webinar Link",
    linkSub: "Provided exclusively for OWLFX community members",
    btnTelegram: "Join Telegram Channel",
    linkNote: "Session links are updated on the official channel",
    syllabusTitle: "Core Analysis Module Syllabus",
    prereq: "Prerequisite",
    moduleWord: "Module",
    syllabus: [
      {
        title: "Market Introduction & Market Structure",
        desc: "Understand how financial markets & XAUUSD move: the Market Structure cycle, Swing High/Low and Liquidity Pools.",
        tag: "Basics 01",
        level: "Beginner",
      },
      {
        title: "Candlestick Anatomy & Price Action",
        desc: "Read the language of Japanese candles: rejection wicks, momentum bodies, impulse waves and market manipulation zones.",
        tag: "Basics 02",
        level: "Beginner",
      },
      {
        title: "Support & Resistance + Supply & Demand (SND)",
        desc: "Identify Fresh Zones, hidden Order Blocks, Breaker Blocks and techniques for mapping critical levels.",
        tag: "Basics 03",
        level: "Intermediate",
      },
      {
        title: "Risk Management & Lot Size Formula",
        desc: "Strict capital management (1-2% risk per trade), Risk-to-Reward calculation (min 1:3) and emotional control.",
        tag: "Basics 04",
        level: "Essential",
      },
    ],
    recordsTitle: "Class Video Recordings & Webinar Archive",
    recordsSub: "Revisit the coaching highlights any time",
    watch: "Watch Recording",
    sessions: [
      {
        title:
          "Webinar Session: Dissecting the XAUUSD Market & Disciplined Entry Basics",
        instructor: "OWLFX Master Coach",
        date: "Webinar Archive Recording",
        type: "Recorded Meet",
        description:
          "A full review of the live trading-room session with the community: identifying the daily bias and key zones of the London & New York sessions.",
      },
      {
        title: "Basics Workshop: Discipline Psychology & 1:3 RR Risk Management",
        instructor: "OWLFX Analyst Team",
        date: "Webinar Recording",
        type: "Recorded Meet",
        description:
          "Understand why 90% of traders fail — not because of technique, but because of lot control, FOMO and having no written trading plan.",
      },
      {
        title:
          "Q&A & Practical Session: Spotting Candlestick Rejection & Fakeouts",
        instructor: "OWLFX Master Coach",
        date: "Webinar Recording",
        type: "Workshop",
        description:
          "Practical blank-chart exercises to identify false breakouts, liquidity grabs and genuine rejection zones.",
      },
    ],
    processing:
      "This webinar coaching recording is being processed and archived into the OWLFX video directory.",
    close: "Close",
    resTitle: "Resources & Registration",
    resDesc:
      "Register an account, join the masterclass, or download the official OwlAlgo e-books for free.",
    btnRegister: "Register with OWLFX",
    btnMasterclass: "Register for Masterclass",
    ebookIntro: "E-Book: Introduction",
    ebookEdu: "E-Book: Education",
  },
  road: {
    badge: "NATIONWIDE PHYSICAL EXPEDITION",
    title1: "Roadtour",
    title2: "OWLFX Community",
    v1: "SERIES 1.0 (COMPLETED ARCHIVE)",
    v2: "SERIES 2.0 (LATEST)",
    desc1:
      "Memories from the first series across all of Malaysia. We brought institutional-grade trading education and live chart breakdowns straight to a seminar hall in your state.",
    desc2:
      "A new phase begins! OWLFX Community 2.0 brings a bigger, higher-impact experience. The exclusive journey starts in the capital, Kuala Lumpur.",
    showcaseLabel: "OWLFX Roadtour visual preview",
    showcaseTag: "14 States • Malaysia",
    showcaseTitle: "OWLFX National Roadtour",
    archiveLabel: "TOUR 1.0 ARCHIVE (SELECT A STATE):",
    currentLabel: "LATEST TOUR 2.0 DESTINATIONS:",
    statesAvailable: "States Available",
    zoneLabels: {
      Semua: "All",
      "Pantai Timur": "East Coast",
      Selatan: "South",
      Utara: "North",
      Tengah: "Central",
      Borneo: "Borneo",
    },
    tourWord: "ROADTOUR",
    archiveWord: "ARCHIVE",
    currentWord: "LATEST",
    statusDone: "✓ COMPLETED",
    statusUpcoming: "⏳ UPCOMING (REGISTRATION OPEN)",
    statusSoon: "COMING SOON",
    dateLabel: "Event Date",
    attendLabel: "Attendance",
    venueLabel: "Venue",
    officialDoc: "OFFICIAL DOCUMENTATION",
    albumTitle: "Coverage Album & Event Photos",
    photos: "Photos",
    zoomHint: "Click an image to view full screen (HD Lightbox)",
    emptyTitle: "Coverage Album Coming Soon:",
    emptyDescPre: "The roadtour for",
    emptyDescMid: "is scheduled for",
    emptyDescPost:
      "VIP seat registration is open now, before the hall quota fills up.",
    reserve: "Reserve a VIP Seat for This State",
  },
  find: {
    badge: "OFFICIAL INSTITUTIONAL DESK",
    title1: "Contact",
    title2: "OWLFX",
    title3: "Admin",
    desc: "Join the official trader community channel or contact our management desk for any questions about registration, the cash-rebate system and the Roadtour coaching programme.",
    wa: {
      tag: "FAST DESK (24/7)",
      title: "WhatsApp Careline Support",
      desc: "Our operations team can help with MIB VT Market account verification, TradingView tool support or IB Development programme registration.",
      btn: "WhatsApp Careline",
      sub: "Fast Response From Service Officers",
    },
    tg: {
      tag: "LIVE BROADCAST",
      title: "Telegram Community Channel",
      desc: "Join the official public channel for daily market-structure analysis, Gold (XAUUSD) liquidity zones and announcements of national roadtour seminars.",
      btn: "Join Telegram Channel",
      sub: "Daily Updates & Free Analysis",
    },
    regTitle1: "Registration",
    regTitle2: "Forms",
    regDesc:
      "Pick the programme or module that suits you. Our fast registration system is ready to process your application.",
    cards: [
      { badge: "MALAYSIA", title: "OWLALGO MY", desc: "Official registration of the algotrading system for Malaysian clients.", cta: "Register Now" },
      { badge: "INDONESIA", title: "OWLALGO ID", desc: "Official registration of the algotrading system for Indonesian clients.", cta: "Register Now" },
      { badge: "MALAYSIA", title: "IB Development MY", desc: "Join the Introducing Broker career programme for the Malaysian market.", cta: "Apply Now" },
      { badge: "INDONESIA", title: "IB Development ID", desc: "Join the Introducing Broker career programme for the Indonesian market.", cta: "Apply Now" },
      { badge: "ACADEMY", title: "Masterclass Keyprice", desc: "Register for the exclusive class on mastering Keyprice Zones and market structure.", cta: "Join the Class" },
      { badge: "GENERAL", title: "Feedback Form", desc: "Have other questions or interested in our services? Leave your details.", cta: "Send Feedback" },
    ],
    faqBadge: "FAQ & TRANSPARENCY",
    faqTitle1: "FAQ &",
    faqTitle2: "TRANSPARENCY",
    faqDesc:
      "Transparent answers to the most frequently asked questions about modules, fund operations and the OWL FX rebate system.",
    faq: [
      {
        q: "What is OWL FX and how does the ecosystem work?",
        a: "OWL FX is an integrated quantitative trading and coaching ecosystem founded by Wan to bridge the gap between retail traders and institutions. It includes smart algorithmic tools, in-person roadtour training, the Self-Rebate cash-back system and a daily mentoring community.",
      },
      {
        q: "Is there any fee to join the VIP Signal and Roadtour?",
        a: "There are no registration fees or hidden monthly charges. Access to VIP Signal, daily zone analysis and Roadtour tickets is provided free through opening and verifying a trading account under our official institutional broker partner (VT Market).",
      },
      {
        q: "How does the Self-Rebate system work and when is it paid?",
        a: "Unlike a typical IB structure that keeps the commission, OWL FX's Self-Rebate system returns cash for every round-turn lot you trade (win or lose). Rebates are calculated transparently (up to $10 - $15/lot) and credited daily straight into your account wallet for withdrawal at any time.",
      },
      {
        q: "Does OWL FX hold or manage participants' trading funds?",
        a: "Absolutely NOT. OWL FX is not a fund manager and does not take deposits directly. All deposit and withdrawal transactions are handled exclusively by internationally licensed brokers with segregated client-fund guarantees.",
      },
      {
        q: "How is OWL ALGO different from a conventional indicator?",
        a: "OWL ALGO is built on Institutional Order Flow zone detection, liquidity sweeps and a sideways-movement (fakeout) filter. It does not rely solely on lagging price averages; instead it maps high-probability areas with a minimum 1:3 Risk to Reward ratio.",
      },
      {
        q: "How do I join the OWL FX Introducing Broker (IB) programme?",
        a: "You can apply through the IB Development portal for the Malaysia or Indonesia region. Our management team provides marketing grants, gold-plated corporate merchandise kits, agency-building training and a partner analytics portal.",
      },
    ],
    supportKicker: "Any questions still unanswered?",
    supportLine:
      "Our customer service team operates 24/7 through the official WhatsApp channel.",
    supportBtn: "Contact Our Careline",
    socialHeading: "SOCIAL MEDIA & CONTACT CHANNELS",
    socialSub:
      "Follow daily updates, roadtour schedules and our tutorial videos on the official platforms.",
    social: [
      { title: "Telegram VIP", sub: "OWLfxPublicChannel" },
      { title: "WhatsApp Careline", sub: "Contact Us 24/7" },
      { title: "Official TikTok", sub: "@wan.owlfx" },
      { title: "YouTube Channel", sub: "@owlfx.official" },
      { title: "Instagram Media", sub: "@wan.owlfx" },
    ],
  },
  sim: {
    demoTag: "DEMO",
    tfAria: "Select simulator timeframe",
    speed: "Change speed",
    play: "Play",
    pause: "Pause",
    replay: "Replay",
    layersAria: "Chart layers",
    layerOb: "Order Blocks",
    layerStruct: "BOS/CHoCH",
    layerPd: "P/D Zones",
    hudCompact: "Compact HUD",
    hudFull: "Full HUD",
    canvasLabel: "OWL ALGO XAUUSD chart simulator (illustrative data)",
    timeline: "Candle timeline",
    candle: "Candle",
    phase: "PHASE",
    modeSim: "Simulator",
    modeReal: "Real Charts",
    modeAria: "Chart display mode",
    disclaimer:
      "Illustrative simulated data showing how OWL ALGO reads market structure. Not live or historical market data, and not investment advice.",
    phases: {
      M1: [
        "Fast range: price coils in a tight range while hunting liquidity.",
        "Liquidity sweep: a long downside wick takes out stop-losses before the bounce.",
        "CHoCH: structure flips upward — the first sign buyers are taking over.",
        "INSTANT ▲ BUY: the Order Block holds and price springs higher in a fast follow-through.",
      ],
      M5: [
        "Base building: the market consolidates ahead of displacement.",
        "BOS: price closes above the swing high — bullish continuation confirmed.",
        "Order Block retest: price returns to test the INSTANT ▲ BUY zone.",
        "Rally: buyers defend the zone and the move higher continues.",
      ],
      M15: [
        "Asia range: price drifts sideways while liquidity builds at both ends of the range.",
        "Liquidity sweep: a long wick runs the stop-losses under the range.",
        "BOS / CHoCH: price closes above the swing high — structure turns bullish.",
        "INSTANT ▲ BUY: the Order Block holds and price expands higher in consecutive swings.",
        "Distribution: price enters the Premium zone and stalls near the highs.",
        "INSTANT ▼ SELL: a bearish Order Block forms in the Premium zone.",
        "CHoCH: price closes below the swing low — the trend turns bearish.",
      ],
      M30: [
        "A swing low forms in the Discount zone.",
        "Chained BOS: swing high after swing high is broken.",
        "The wide Premium/Discount zones show price becoming expensive.",
        "Swing Order Blocks act as support during pullbacks.",
      ],
      H1: [
        "Macro structure starts building higher lows.",
        "The first BOS confirms the institutional uptrend.",
        "Strong swing Order Blocks hold every pullback.",
        "The macro trend continues with a fresh higher high.",
      ],
    },
  },
  foot: {
    desc: "Join the OWLFX ecosystem for access to market analysis, a trader community and customer support.",
    disclaimer:
      "RISK WARNING: Trading financial instruments and derivatives carries a significant risk of capital loss and is not suitable for all investors. Past performance is no guarantee of future results. Please understand the risks before making any trading decision.",
  },
};

export type SectionCopy = SectionCopyA & SectionCopyB;

export const sectionCopy: Record<"MY" | "EN", SectionCopy> = {
  MY: { ...MY_COPY, ...MY_COPY2 },
  EN: { ...EN_COPY, ...EN_COPY2 },
};
