/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH — https://malezy.me
 * ============================================================================
 * Edit this file to update Akmal Ramadhan's bio, project links, research papers,
 * technical stack, and contact details. No backend, CMS, or API required.
 * After editing, run `npm run build` to produce a standalone static `dist/`.
 * ============================================================================
 */

export type Locale = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export type ProjectStatus = 'live' | 'open-source' | 'private-pipeline';

export interface ProjectItem {
  id: string;
  name: string;
  url: string | null;
  displayUrl: string;
  status: ProjectStatus;
  statusLabel: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  highlights: string[];
  stack: string[];
  ctaLabel: LocalizedText;
  /** Optional expandable technical notes (ideal for private pipelines without a public URL). */
  architectureNotes?: LocalizedText[];
}

export type PaperStatus = 'under-review' | 'in-preparation' | 'roadmap';

export interface ResearchPaper {
  id: string;
  number: string;
  title: LocalizedText;
  status: PaperStatus;
  track?: LocalizedText;
  studyArea: LocalizedText;
  scaleMetric: string;
  summary: LocalizedText;
  methods: string[];
  methodologyBrief: LocalizedText;
  year: string;
  bibtexKey: string;
  /** Optional DOI, preprint, or repository URL when publicly released. */
  paperUrl: string | null;
}

export interface MethodGroup {
  id: 'geospatial' | 'systems' | 'reproducible';
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  tags: string[];
  workflowNote: LocalizedText;
}

export interface StudyRegionPreview {
  id: 'jakarta' | 'batam';
  label: string;
  coordinates: string;
  unitCount: string;
  unitLabel: LocalizedText;
  modelStack: string;
  focus: LocalizedText;
  layers: {
    name: string;
    metric: string;
    accent: 'emerald' | 'amber' | 'slate';
    barPercent: number;
  }[];
}

export interface PortfolioData {
  site: {
    domain: string;
    canonicalUrl: string;
    copyrightYear: string;
    defaultTheme: 'dark' | 'light';
    defaultLocale: Locale;
    privacyNote: LocalizedText;
  };
  profile: {
    name: string;
    initials: string;
    eyebrow: LocalizedText;
    role: LocalizedText;
    tagline: LocalizedText;
    coordinates: string;
    regionTag: string;
    primaryCta: {
      exploreProjects: LocalizedText;
      researchPapers: LocalizedText;
      launchToefl: {
        label: LocalizedText;
        url: string;
      };
    };
    metrics: {
      value: string;
      label: LocalizedText;
    }[];
  };
  studyRegions: StudyRegionPreview[];
  projects: ProjectItem[];
  papers: ResearchPaper[];
  methodGroups: MethodGroup[];
  contact: {
    heading: LocalizedText;
    description: LocalizedText;
    /** Replace with your preferred institutional or personal academic email. */
    academicEmail: string;
    academicEmailPlaceholderNote: LocalizedText;
    githubUrl: string;
    githubHandle: string;
    location: LocalizedText;
    /** Optional academic profiles — populate any URL string to display automatically. */
    orcidUrl: string | null;
    googleScholarUrl: string | null;
    linkedinUrl: string | null;
  };
  ui: {
    nav: {
      projects: LocalizedText;
      research: LocalizedText;
      methods: LocalizedText;
      contact: LocalizedText;
    };
    sections: {
      projectsEyebrow: LocalizedText;
      projectsTitle: LocalizedText;
      projectsSubtitle: LocalizedText;
      researchEyebrow: LocalizedText;
      researchTitle: LocalizedText;
      researchSubtitle: LocalizedText;
      methodsEyebrow: LocalizedText;
      methodsTitle: LocalizedText;
      methodsSubtitle: LocalizedText;
    };
    filters: {
      all: LocalizedText;
      'under-review': LocalizedText;
      'in-preparation': LocalizedText;
      roadmap: LocalizedText;
    };
    actions: {
      copyBibtex: LocalizedText;
      copiedBibtex: LocalizedText;
      readBrief: LocalizedText;
      hideBrief: LocalizedText;
      inspectPipeline: LocalizedText;
      hidePipeline: LocalizedText;
      copyEmail: LocalizedText;
      copiedEmail: LocalizedText;
      openGithub: LocalizedText;
      backToTop: LocalizedText;
      switchToLight: LocalizedText;
      switchToDark: LocalizedText;
    };
    atlas: {
      badge: LocalizedText;
      schematicDisclaimer: LocalizedText;
    };
  };
}

export const portfolio: PortfolioData = {
  site: {
    domain: 'malezy.me',
    canonicalUrl: 'https://malezy.me',
    copyrightYear: '2026',
    defaultTheme: 'dark',
    defaultLocale: 'en',
    privacyNote: {
      en: 'Privacy-first static architecture — zero tracking cookies, zero ad pixels, zero proprietary backend runtime.',
      id: 'Arsitektur statis berorientasi privasi — tanpa cookie pelacak, tanpa piksel iklan, tanpa backend proprietary.',
    },
  },

  profile: {
    name: 'Akmal Ramadhan',
    initials: 'AR',
    eyebrow: {
      en: 'Urban Economics · Geospatial AI · Applied Systems',
      id: 'Ekonomi Perkotaan · Geospatial AI · Sistem Terapan',
    },
    role: {
      en: 'Urban Economics, Geospatial AI & Applied Systems Researcher',
      id: 'Peneliti Ekonomi Perkotaan, Geospatial AI & Sistem Terapan',
    },
    tagline: {
      en: 'Bridging explainable spatial econometrics (MGWR, GeoShapley, XGBoost), reproducible open-source research tooling, and fast edge-native web applications.',
      id: 'Menghubungkan ekonometrika spasial yang terjelaskan (MGWR, GeoShapley, XGBoost), perkakas riset open-source yang reprodusibel, dan aplikasi web edge yang cepat.',
    },
    coordinates: '6.2088° S, 106.8456° E',
    regionTag: 'Jakarta · Batam FTZ',
    primaryCta: {
      exploreProjects: {
        en: 'Explore Projects',
        id: 'Jelajahi Proyek',
      },
      researchPapers: {
        en: 'Research Papers',
        id: 'Publikasi & Riset',
      },
      launchToefl: {
        label: {
          en: 'Launch TOEFL-Mal',
          id: 'Buka TOEFL-Mal',
        },
        url: 'https://toefl.malezy.me',
      },
    },
    metrics: [
      {
        value: '6,810',
        label: {
          en: 'Jakarta ZNT Zones Modeled',
          id: 'Zona Nilai Tanah DKI Dimodelkan',
        },
      },
      {
        value: '4',
        label: {
          en: 'Active Research Tracks',
          id: 'Jalur Riset Aktif',
        },
      },
      {
        value: '3,330+',
        label: {
          en: 'Edge Audio & Studio Dialogs',
          id: 'Audio Kosakata & Dialog Studio',
        },
      },
      {
        value: '1,465+',
        label: {
          en: 'Curated TOEFL & C1 Forensics',
          id: 'Pembahasan TOEFL & Forensik C1',
        },
      },
    ],
  },

  studyRegions: [
    {
      id: 'jakarta',
      label: 'DKI Jakarta',
      coordinates: '6.2088° S · 106.8456° E',
      unitCount: '6,810',
      unitLabel: {
        en: 'Land Value Zones (ZNT)',
        id: 'Zona Nilai Tanah (ZNT)',
      },
      modelStack: 'MGWR + GeoShapley + XGBoost',
      focus: {
        en: 'Multi-scale spatial heterogeneity, non-linear valuation interactions, and TOD vs. flood capitalization.',
        id: 'Heterogenitas spasial multi-skala, interaksi valuasi non-linear, serta kapitalisasi TOD vs. risiko banjir.',
      },
      layers: [
        {
          name: 'MGWR Local Bandwidths',
          metric: 'Spatially Varying β(u, v)',
          accent: 'emerald',
          barPercent: 88,
        },
        {
          name: 'GeoShapley Attribution',
          metric: 'Spatial + Feature Interaction',
          accent: 'amber',
          barPercent: 79,
        },
        {
          name: 'Flood vs. TOD Surface',
          metric: 'Rail Premium vs. Hazard',
          accent: 'slate',
          barPercent: 68,
        },
      ],
    },
    {
      id: 'batam',
      label: 'Batam FTZ',
      coordinates: '1.0456° N · 104.0305° E',
      unitCount: 'FTZ',
      unitLabel: {
        en: 'Dual-Governance Boundary',
        id: 'Batas Tata Kelola Ganda',
      },
      modelStack: 'Spatial Discontinuity · Habitat Intl. Track',
      focus: {
        en: 'Institutional fragmentation, overlapping land regimes, and abrupt land-value cliffs across FTZ zones.',
        id: 'Fragmentasi kelembagaan, tumpang-tindih rezim pertanahan, dan jurang nilai tanah lintas batas FTZ.',
      },
      layers: [
        {
          name: 'Jurisdictional Boundary',
          metric: 'BP Batam / Municipal Interface',
          accent: 'amber',
          barPercent: 92,
        },
        {
          name: 'Value Cliff Gradient',
          metric: 'Boundary Discontinuity',
          accent: 'emerald',
          barPercent: 81,
        },
        {
          name: 'Tenure & Allocation',
          metric: 'Institutional Friction Index',
          accent: 'slate',
          barPercent: 72,
        },
      ],
    },
  ],

  projects: [
    {
      id: 'toefl-mal',
      name: 'TOEFL-Mal',
      url: 'https://toefl.malezy.me',
      displayUrl: 'toefl.malezy.me',
      status: 'live',
      statusLabel: {
        en: 'Live · v1.5.3 Voice + C1 Lab',
        id: 'Live · v1.5.3 Voice + C1 Lab',
      },
      category: {
        en: 'Applied EdTech & Voice Lab',
        id: 'Platform EdTech & Voice Lab',
      },
      summary: {
        en: 'Interactive TOEFL ITP and speaking preparation platform featuring 100% coverage of 1,390 deep distractor-trap explanations, a 50-item Academic Reading & Written Expression mastery pack, 25 C1 academic collocation & L1-transfer drills, a 3,330+ edge-cached audio studio, and a 4D Speaking & MNC Interview Voice Lab with 20 multi-speaker dialogues.',
        id: 'Platform persiapan TOEFL ITP dan speaking interaktif dengan cakupan 100% (1.390 pembahasan pengecoh), 50 soal penguasaan Academic Reading & Written Expression, 25 drill kolokasi C1 & jebakan L1 Indonesia, studio audio 3.330+, serta 4D Speaking & MNC Interview Voice Lab dengan 20 dialog studio.',
      },
      highlights: ['1,465+ Curated Items & Drills', '4D Voice Lab + 20 Dialogs', '3,330+ Edge Audio'],
      stack: ['Cloudflare Pages & D1', 'Gradium Full-Duplex TTS', 'Edge-Cached S3 Audio', 'Privacy-First'],
      ctaLabel: {
        en: 'Launch TOEFL-Mal',
        id: 'Buka TOEFL-Mal',
      },
    },
    {
      id: 'loker-batam',
      name: 'Loker Batam',
      url: 'https://loker.malezy.me',
      displayUrl: 'loker.malezy.me',
      status: 'live',
      statusLabel: {
        en: 'Live · v1.2.1 Edge + GIS',
        id: 'Live · v1.2.1 Edge + GIS',
      },
      category: {
        en: 'Batam Career & Job Intelligence',
        id: 'Intelijen Karier & Loker Batam',
      },
      summary: {
        en: 'Verified Batam career intelligence platform combining 116 AI-enriched official ATS/portal openings, an interactive Leaflet GIS industrial zone map, a 5-zone MNC Industrial Playbook & 15 bilingual technical interview Q&As, an R01–R10 deterministic anti-scam forensic engine, a UMK 2027 (Rp 5.82M) salary negotiation matrix, and strict 2-Zone ZDR AI CV matching.',
        id: 'Platform intelijen karier & loker Batam terverifikasi berisi 116 lowongan ATS/portal resmi ter-enrich AI, peta GIS interaktif kawasan industri, Playbook 5 Kawasan Industri MNC & 15 simulasi interview teknis bilingual, mesin forensik anti-scam 10 aturan (R01–R10), matriks negosiasi gaji UMK 2027 (Rp 5,82 jt), dan AI CV matcher ZDR 2-Zona.',
      },
      highlights: ['116 AI-Enriched Jobs', '5-Zone Industrial Playbook', 'R01–R10 Anti-Scam & UMK 2027'],
      stack: ['Cloudflare Pages & D1', 'Leaflet GIS', 'Workers AI ZDR', 'Forensic Rule Engine'],
      ctaLabel: {
        en: 'Open Loker Batam',
        id: 'Buka Loker Batam',
      },
    },
    {
      id: 'scholarflow-mcp',
      name: 'ScholarFlow MCP',
      url: 'https://github.com/AkmalRamadhan04/scholarflow-mcp',
      displayUrl: 'github.com/AkmalRamadhan04/scholarflow-mcp',
      status: 'open-source',
      statusLabel: {
        en: 'Open Source · v0.2.1 MCP',
        id: 'Open Source · v0.2.1 MCP',
      },
      category: {
        en: 'Reproducible Research Tooling',
        id: 'Perkakas Riset Reprodusibel',
      },
      summary: {
        en: 'Open-source Model Context Protocol server + Agent Skill bundle with 16 MCP tools (15 deterministic reproducibility tools + Stage 1c opt-in 3-model blinded Adaption triage) for federated OpenAlex/Crossref/SciSpace/Semantic Scholar discovery, SPAR-4-SLR & PRISMA 2020 conservation, blinded human IRR, and 4-way manuscript integrity audits.',
        id: 'Server Model Context Protocol + bundel Agent Skill open-source berisi 16 tool MCP (15 tool reprodusibilitas deterministik + Stage 1c triase buta 3-model Adaption opsional) untuk pencarian literatur terfederasi, konservasi alur SPAR-4-SLR & PRISMA 2020, reliabilitas antar-penilai manusia tersamar, dan audit integritas 4-arah.',
      },
      highlights: ['16 MCP Tools · SPAR-4-SLR / PRISMA', 'Blinded Multi-Agent & Human IRR', '4-Way Integrity Audit'],
      stack: ['Python · FastMCP', 'Federated Scholarly Search', 'Multi-Agent Triage', 'Prelint Spec-Verified'],
      ctaLabel: {
        en: 'Inspect Repository',
        id: 'Lihat Repositori',
      },
    },
    {
      id: 'jakarta-trip-planner',
      name: 'Jakarta Trip Planner',
      url: 'https://jakarta-trip-akmal.pages.dev',
      displayUrl: 'jakarta-trip-akmal.pages.dev',
      status: 'live',
      statusLabel: {
        en: 'Live · Edge App',
        id: 'Live · Aplikasi Edge',
      },
      category: {
        en: 'Spatial Transit Web App',
        id: 'Aplikasi Web Transit Spasial',
      },
      summary: {
        en: 'Real-time spatial itinerary and transit planner designed for navigating metropolitan Jakarta routes, transfer corridors, and schedule-aware multi-stop urban trips.',
        id: 'Perencana rute spasial dan transit real-time untuk menavigasi koridor transportasi, titik transit, dan jadwal perjalanan multi-tujuan di Jakarta Metropolitan.',
      },
      highlights: ['Spatial Itinerary', 'Transit-Aware Routing', 'Zero-Cold-Start Edge'],
      stack: ['Cloudflare Pages', 'Geospatial UX', 'Lightweight Web'],
      ctaLabel: {
        en: 'Open Planner',
        id: 'Buka Perencana',
      },
    },
    {
      id: 'propdata-id',
      name: 'PropData ID',
      url: null,
      displayUrl: 'Private Research Pipeline',
      status: 'private-pipeline',
      statusLabel: {
        en: 'Private Research Pipeline',
        id: 'Pipeline Riset Privat',
      },
      category: {
        en: 'Spatial Valuation Data Engineering',
        id: 'Rekayasa Data Valuasi Spasial',
      },
      summary: {
        en: 'Indonesian urban property and spatial valuation dataset pipeline capturing structured market listings, temporal price snapshots, and geospatial linkages to support open Automated Valuation Model (AVM) research.',
        id: 'Pipeline dataset properti perkotaan dan valuasi spasial Indonesia yang merekam listing terstruktur, snapshot harga temporal, dan tautan geospasial untuk mendukung riset AVM terbuka.',
      },
      highlights: ['Urban Property Panel', 'Spatial Linkages', 'Open AVM Research'],
      stack: ['Python', 'SQLite', 'Dual-S3 Backup', 'GeoPandas'],
      ctaLabel: {
        en: 'Pipeline Scope',
        id: 'Detail Pipeline',
      },
      architectureNotes: [
        {
          en: 'Captures longitudinal urban listing observations with automated deduplication and immutable price-snapshot history.',
          id: 'Merekam observasi listing perkotaan longitudinal dengan deduplikasi otomatis dan riwayat snapshot harga yang terukur.',
        },
        {
          en: 'Links parcel-level spatial attributes to public administrative, transit, and hazard layers for transparent AVM benchmarking.',
          id: 'Menautkan atribut spasial properti dengan lapisan administrasi, transit, dan risiko kebencanaan untuk tolok ukur AVM yang transparan.',
        },
        {
          en: 'Maintained as a private academic collection pipeline with versioned dual-object-storage backups; curated methodological releases follow publication schedules.',
          id: 'Dikelola sebagai pipeline koleksi akademik privat dengan cadangan dual-S3 berversi; rilis metodologis terkurasi mengikuti jadwal publikasi.',
        },
      ],
    },
  ],

  papers: [
    {
      id: 'jakarta-spatial-heterogeneity',
      number: '01',
      title: {
        en: 'Spatial Heterogeneity & Land Valuation in DKI Jakarta',
        id: 'Heterogenitas Spasial & Valuasi Lahan di DKI Jakarta',
      },
      status: 'under-review',
      track: {
        en: 'Urban Economics & Spatial AI',
        id: 'Ekonomi Perkotaan & Geospatial AI',
      },
      studyArea: {
        en: 'DKI Jakarta · 6,810 ZNT Zones',
        id: 'DKI Jakarta · 6.810 Zona Nilai Tanah',
      },
      scaleMetric: '6,810 ZNT zones',
      summary: {
        en: 'Investigates multi-scale spatial non-stationarity and non-linear amenity capitalization across 6,810 Land Value Zones (ZNT) in DKI Jakarta by coupling Multiscale Geographically Weighted Regression (MGWR) with GeoShapley-interpreted XGBoost.',
        id: 'Mengkaji non-stasioneritas spasial multi-skala dan kapitalisasi amenitas non-linear pada 6.810 Zona Nilai Tanah (ZNT) DKI Jakarta dengan memadukan MGWR dan XGBoost berbasis interpretasi GeoShapley.',
      },
      methods: ['MGWR', 'GeoShapley', 'XGBoost', '6,810 ZNT Zones'],
      methodologyBrief: {
        en: 'Contrasts covariate-specific spatial bandwidths from MGWR against Shapley-based spatial interaction attributions in tree-boosted hedonic models to isolate local accessibility, land-use, and neighborhood gradients.',
        id: 'Membandingkan bandwidth spasial spesifik-kovariat dari MGWR terhadap atribusi interaksi spasial berbasis GeoShapley pada model hedonik gradient boosting untuk memisahkan gradien aksesibilitas, guna lahan, dan lingkungan.',
      },
      year: '2026',
      bibtexKey: 'ramadhan2026jakarta_znt',
      paperUrl: null,
    },
    {
      id: 'batam-institutional-fragmentation',
      number: '02',
      title: {
        en: 'Institutional Fragmentation & Land Value Cliffs in Batam Free Trade Zone',
        id: 'Fragmentasi Kelembagaan & Jurang Nilai Lahan di Kawasan Perdagangan Bebas Batam',
      },
      status: 'under-review',
      track: {
        en: 'Habitat International Track',
        id: 'Jalur Habitat International',
      },
      studyArea: {
        en: 'Batam Free Trade Zone, Indonesia',
        id: 'Kawasan Perdagangan Bebas Batam, Indonesia',
      },
      scaleMetric: 'FTZ Boundary Design',
      summary: {
        en: 'Analyzes how fragmented institutional authority and overlapping land governance regimes generate discrete spatial discontinuities (“land value cliffs”) across Batam’s Free Trade Zone.',
        id: 'Menganalisis bagaimana fragmentasi otoritas kelembagaan dan tumpang-tindih rezim tata kelola pertanahan membentuk diskontinuitas spasial tajam (“jurang nilai lahan”) di Kawasan Perdagangan Bebas Batam.',
      },
      methods: ['Institutional Economics', 'Spatial Discontinuity', 'Habitat International Track', 'GIS'],
      methodologyBrief: {
        en: 'Combines boundary-discontinuity spatial econometrics with institutional mapping of tenure administration to quantify valuation wedges attributable to governance fragmentation rather than physical geography alone.',
        id: 'Menggabungkan ekonometrika diskontinuitas batas spasial dengan pemetaan kelembagaan administrasi pertanahan untuk mengukur selisih valuasi akibat fragmentasi tata kelola di luar faktor fisik semata.',
      },
      year: '2026',
      bibtexKey: 'ramadhan2026batam_ftz',
      paperUrl: null,
    },
    {
      id: 'jakarta-flood-vs-tod',
      number: '03',
      title: {
        en: 'Flood Exposure vs. Transit-Oriented Development (TOD) Capitalization in Metropolitan Jakarta',
        id: 'Paparan Banjir vs. Kapitalisasi Transit-Oriented Development (TOD) di Metropolitan Jakarta',
      },
      status: 'in-preparation',
      track: {
        en: 'Working Paper · Empirical Urban',
        id: 'Working Paper · Empiris Perkotaan',
      },
      studyArea: {
        en: 'Metropolitan Jakarta',
        id: 'Metropolitan Jakarta',
      },
      scaleMetric: 'Hazard × Transit',
      summary: {
        en: 'Measures the competing capitalization of rail Transit-Oriented Development (TOD) accessibility premiums against chronic flood-exposure discounts across Metropolitan Jakarta’s evolving urban fabric.',
        id: 'Mengukur kapitalisasi yang saling berlawanan antara premi aksesibilitas Transit-Oriented Development (TOD) berbasis rel terhadap diskon paparan banjir kronis di lanskap Metropolitan Jakarta.',
      },
      methods: ['TOD Capitalization', 'Flood Risk Surfaces', 'Spatial Hedonics', 'GeoPandas'],
      methodologyBrief: {
        en: 'Integrates multi-modal station catchment geometries with historical flood inundation surfaces to evaluate whether transit investments offset or compound climate-hazard pricing asymmetries.',
        id: 'Mengintegrasikan geometri jangkauan stasiun multi-moda dengan permukaan genangan banjir historis untuk mengevaluasi apakah investasi transit mengimbangi atau memperdalam asimetri harga risiko iklim.',
      },
      year: '2026',
      bibtexKey: 'ramadhan2026jakarta_flood_tod',
      paperUrl: null,
    },
    {
      id: 'open-hybrid-gis-avm',
      number: '04',
      title: {
        en: 'Open-Source Hybrid GIS-AVM Architecture for Emerging Markets',
        id: 'Arsitektur GIS-AVM Hibrida Open-Source untuk Pasar Berkembang',
      },
      status: 'roadmap',
      track: {
        en: 'Research Roadmap · Methodology & Tooling',
        id: 'Peta Jalan Riset · Metodologi & Perkakas',
      },
      studyArea: {
        en: 'Emerging-Market Urban Cadastres',
        id: 'Kadaster Perkotaan Pasar Berkembang',
      },
      scaleMetric: 'Open Reference Stack',
      summary: {
        en: 'Proposes a transparent, reproducible hybrid GIS and Automated Valuation Model (AVM) architecture uniting spatial econometrics, explainable machine learning, and open geospatial data for data-constrained cities.',
        id: 'Mengusulkan arsitektur hibrida GIS dan Automated Valuation Model (AVM) yang transparan dan reprodusibel dengan memadukan ekonometrika spasial, machine learning terjelaskan, serta data geospasial terbuka.',
      },
      methods: ['Hybrid GIS-AVM', 'Open-Source Stack', 'Explainable Spatial ML', 'Reproducible Pipeline'],
      methodologyBrief: {
        en: 'Translates empirical lessons from Jakarta and Batam into a modular, auditable valuation blueprint designed for municipal tax offices, urban researchers, and emerging-market housing analytics.',
        id: 'Menerjemahkan temuan empiris dari Jakarta dan Batam menjadi cetak biru valuasi modular yang dapat diaudit bagi pemerintah daerah, peneliti perkotaan, dan analitik perumahan negara berkembang.',
      },
      year: '2027',
      bibtexKey: 'ramadhan2027hybrid_gis_avm',
      paperUrl: null,
    },
  ],

  methodGroups: [
    {
      id: 'geospatial',
      code: '01 / SPATIAL',
      title: {
        en: 'Geospatial & Econometrics',
        id: 'Geospasial & Ekonometrika',
      },
      subtitle: {
        en: 'Spatial modeling, local parameter diagnostics, and interpretable machine learning for urban land markets.',
        id: 'Pemodelan spasial, diagnostik parameter lokal, dan machine learning terjelaskan untuk pasar lahan perkotaan.',
      },
      tags: [
        'Python',
        'GeoPandas',
        'MGWR',
        'GeoShapley',
        'SHAP',
        'XGBoost',
        'QGIS',
        'PostGIS',
        'Spatial Econometrics',
        'Hedonic & AVM',
      ],
      workflowNote: {
        en: 'Parcel/zone geometry → spatial weights → local elasticity & attribution diagnostics.',
        id: 'Geometri persil/zona → bobot spasial → diagnostik elastisitas lokal & atribusi.',
      },
    },
    {
      id: 'systems',
      code: '02 / SYSTEMS',
      title: {
        en: 'AI & Systems Engineering',
        id: 'AI & Rekayasa Sistem',
      },
      subtitle: {
        en: 'Lean, low-latency research tooling and static/edge web applications engineered without heavy lock-in.',
        id: 'Perkakas riset berlatensi rendah dan aplikasi web statis/edge tanpa ketergantungan vendor yang berat.',
      },
      tags: [
        'Cloudflare Workers & Pages',
        'Model Context Protocol (MCP)',
        'RAG / Qdrant',
        'Multi-Model Routing',
        'React / Vite / TypeScript',
        'Tailwind CSS',
        'SQLite & S3 Edge Proxy',
        'Static-First Delivery',
      ],
      workflowNote: {
        en: 'Deterministic APIs & edge caching → fast global delivery on minimal infrastructure.',
        id: 'API deterministik & caching edge → pengiriman global cepat dengan infrastruktur minimal.',
      },
    },
    {
      id: 'reproducible',
      code: '03 / RIGOR',
      title: {
        en: 'Reproducible Science',
        id: 'Sains Reprodusibel',
      },
      subtitle: {
        en: 'Auditable evidence synthesis, transparent screening logs, and publication-grade cartographic outputs.',
        id: 'Sintesis bukti yang dapat diaudit, log penyaringan transparan, dan kartografi siap publikasi.',
      },
      tags: [
        'SPAR-4-SLR',
        'PRISMA 2020',
        'Cohen’s κ / PABAK',
        'Blinded Co-Coding',
        'Data Lineage Audits',
        'BibTeX / Zotero Automation',
        '300 DPI Cartography',
        'Open Documentation',
      ],
      workflowNote: {
        en: 'Traceable search pathways → deterministic counts → synchronized tables & figures.',
        id: 'Jalur pencarian terlacak → rekonsiliasi deterministik → tabel & figur tersinkron.',
      },
    },
  ],

  contact: {
    heading: {
      en: 'Open to research collaborations, datasets, and applied systems.',
      id: 'Terbuka untuk kolaborasi riset, diskusi dataset, dan sistem terapan.',
    },
    description: {
      en: 'Reach out regarding working papers, urban economics & spatial AI research partnerships, open-source MCP tooling, or feedback on live web apps.',
      id: 'Hubungi saya terkait working paper, kemitraan riset ekonomi perkotaan & Geospatial AI, perkakas MCP open-source, atau masukan untuk aplikasi web.',
    },
    academicEmail: 'akmal@malezy.me',
    academicEmailPlaceholderNote: {
      en: 'Academic & Collaboration Contact',
      id: 'Kontak Akademik & Kolaborasi',
    },
    githubUrl: 'https://github.com/AkmalRamadhan04',
    githubHandle: 'github.com/AkmalRamadhan04',
    location: {
      en: 'Indonesia · UTC+7',
      id: 'Indonesia · WIB (UTC+7)',
    },
    orcidUrl: null,
    googleScholarUrl: null,
    linkedinUrl: null,
  },

  ui: {
    nav: {
      projects: { en: 'Projects', id: 'Proyek' },
      research: { en: 'Research', id: 'Riset' },
      methods: { en: 'Methods', id: 'Metode' },
      contact: { en: 'Contact', id: 'Kontak' },
    },
    sections: {
      projectsEyebrow: {
        en: '01 · Live Products & Open-Source Apps',
        id: '01 · Produk Live & Aplikasi Open-Source',
      },
      projectsTitle: {
        en: 'Built for everyday learners, researchers, and spatial workflows.',
        id: 'Dibangun untuk pembelajar, peneliti, dan alur kerja spasial.',
      },
      projectsSubtitle: {
        en: 'Production web apps, open-source research servers, and longitudinal valuation pipelines.',
        id: 'Aplikasi web produksi, server riset open-source, dan pipeline valuasi longitudinal.',
      },
      researchEyebrow: {
        en: '02 · Research Portfolio',
        id: '02 · Portofolio Riset',
      },
      researchTitle: {
        en: 'Empirical urban economics meets explainable geospatial AI.',
        id: 'Ekonomi perkotaan empiris berpadu dengan Geospatial AI terjelaskan.',
      },
      researchSubtitle: {
        en: 'Filter active manuscripts and research tracks by stage. Each card includes a methodological brief and copyable BibTeX citation.',
        id: 'Saring manuskrip dan jalur riset berdasarkan tahap. Setiap kartu memuat ringkasan metodologi dan sitasi BibTeX siap salin.',
      },
      methodsEyebrow: {
        en: '03 · Technical Stack & Research Methods',
        id: '03 · Stack Teknis & Metode Riset',
      },
      methodsTitle: {
        en: 'Integrated methods from raw spatial geometry to edge deployment.',
        id: 'Metode terintegrasi dari geometri spasial mentah hingga deployment edge.',
      },
      methodsSubtitle: {
        en: 'A compact overview of econometric frameworks, systems engineering primitives, and reproducible science workflows.',
        id: 'Ringkasan padat kerangka ekonometrika, rekayasa sistem, dan alur kerja sains reprodusibel.',
      },
    },
    filters: {
      all: { en: 'All Papers', id: 'Semua' },
      'under-review': { en: 'Under Review', id: 'Under Review' },
      'in-preparation': { en: 'In Preparation', id: 'In Preparation' },
      roadmap: { en: 'Roadmap', id: 'Roadmap' },
    },
    actions: {
      copyBibtex: { en: 'Copy BibTeX', id: 'Salin BibTeX' },
      copiedBibtex: { en: 'Copied BibTeX', id: 'BibTeX Tersalin' },
      readBrief: { en: 'Method Brief', id: 'Ringkasan Metode' },
      hideBrief: { en: 'Hide Brief', id: 'Tutup Ringkasan' },
      inspectPipeline: { en: 'Pipeline Architecture', id: 'Arsitektur Pipeline' },
      hidePipeline: { en: 'Hide Details', id: 'Tutup Detail' },
      copyEmail: { en: 'Copy', id: 'Salin' },
      copiedEmail: { en: 'Copied', id: 'Tersalin' },
      openGithub: { en: 'GitHub Profile', id: 'Profil GitHub' },
      backToTop: { en: 'Top', id: 'Ke Atas' },
      switchToLight: { en: 'Switch to light theme', id: 'Ganti ke tema terang' },
      switchToDark: { en: 'Switch to dark theme', id: 'Ganti ke tema gelap' },
    },
    atlas: {
      badge: {
        en: 'Spatial Research Scope',
        id: 'Cakupan Riset Spasial',
      },
      schematicDisclaimer: {
        en: 'Conceptual spatial field diagram · static vector preview',
        id: 'Diagram medan spasial konseptual · pratinjau vektor statis',
      },
    },
  },
};

export function formatPaperBibtex(paper: ResearchPaper): string {
  const statusNote =
    paper.status === 'under-review'
      ? 'Manuscript under review'
      : paper.status === 'in-preparation'
        ? 'Working paper in preparation'
        : 'Research roadmap paper';

  return `@unpublished{${paper.bibtexKey},
  author = {Ramadhan, Akmal},
  title  = {{${paper.title.en}}},
  year   = {${paper.year}},
  note   = {${statusNote} (${paper.studyArea.en})},
  url    = {${paper.paperUrl ?? portfolio.site.canonicalUrl + '/#research'}}
}`;
}
