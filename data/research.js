// ============================================================
// DATA PENELITIAN SKRIPSI
// "Analisis Percakapan Olahraga Lari Menggunakan Topic Modeling:
//  Perbandingan LDA dan BERTopic"
// ============================================================
// CHANGELOG v3.1 → v3.2 (Audit ulang berbasis dokumen skripsi final, Bab III–V):
// [AUDIT-1] Dataset LDA final pemodelan: 4.890 → 4.516 dokumen (Bab IV, basis %
//           ldaTopics juga 4.516; 4.890 adalah jumlah pasca-dedup sebelum
//           preprocessing lanjutan, bukan dataset pemodelan akhir)
// [AUDIT-2] Dataset BERTopic: 4.142 → 4.147 dokumen (Bab IV)
// [AUDIT-3] Topic Diversity LDA: 0.8524 → 0.8929 (K=10, 125/140 kata unik, Bab IV)
// [AUDIT-4] Coherence Score BERTopic: 0.5835 → 0.5612 (rata-rata 14 topik, Tabel 4.22)
// [AUDIT-5] Topic Diversity BERTopic: 0.8571 → 0.8786 (K=10, 123/140 kata unik, Bab IV)
//           => Hasil: LDA kini UNGGUL pada Topic Diversity, BERTopic unggul pada Coherence
//              (bukan lagi "BERTopic unggul di kedua metrik")
// [AUDIT-6] bertopic.topicCount: 20 → 14 (jumlah topik RELEVAN final setelah 5 topik
//           noise/T9,T10,T11,T17,T18 dikecualikan dari 19 topik aktual hasil
//           reduce_topics(nr_topics=20))
// [AUDIT-7] bertopicTopics: diganti total — 14 topik relevan sesuai Tabel 4.20 & 4.22
//           (id, label, jumlah dokumen, coherence per topik). T19 (estimasi,
//           tidak ada di skripsi) dihapus.
// [AUDIT-8] fomoData.bertopic: docs 423 → 471, coherence 1.0000 → 0.8692
//           (Topik 1 FOMO BERTopic, Tabel 4.20 & 4.22 — BUKAN topik dengan Cv
//           sempurna; Cv=1.0000 dimiliki Topik 8 & Topik 14, bukan topik FOMO)
// [AUDIT-9] topicCards: docs & coherence per kartu disesuaikan dengan pemetaan
//           topik final BERTopic yang benar (lihat komentar masing-masing kartu)
// [AUDIT-10] ldaTopics.keywords: disesuaikan dengan top-4 kata berprobabilitas
//            tertinggi per topik pada Tabel 4.12

export const researchMeta = {
  title: "Analisis Percakapan Olahraga Lari Menggunakan Topic Modeling",
  subtitle: "Perbandingan LDA dan BERTopic",
  tagline: "Pendekatan Probabilistik vs Pendekatan Semantik dalam Memahami Budaya Lari Digital",
  platform: "X / Twitter",
  periode: "Des 2024 – Des 2025",
  keywords: ["olahraga lari", "topic modeling", "LDA", "BERTopic", "media sosial", "FOMO"],
};

export const overviewStats = [
  { label: "Platform",       value: "X / Twitter", icon: "brand-twitter", suffix: "" },
  // [AUDIT-1] 4890 → 4516: dataset final yang dipakai untuk pemodelan LDA (Bab IV)
  { label: "Tweet LDA",      value: 4516, icon: "database", suffix: " tweet", animated: true },
  // [AUDIT-2] 4142 → 4147: dataset BERTopic sesuai Bab IV
  { label: "Tweet BERTopic", value: 4147, icon: "database", suffix: " tweet", animated: true },
  // Topik: LDA=14, BERTopic=14 topik relevan final (label diperjelas di OverviewCards)
  { label: "Topik LDA",      value: 14,   icon: "layout-grid", suffix: " topik", animated: true },
];

export const modelMetrics = {
  lda: {
    name: "LDA",
    fullName: "Latent Dirichlet Allocation",
    approach: "Probabilistik / Bag-of-Words",
    color: "#2563EB",
    colorLight: "#DBEAFE",
    // Coherence C_v tertinggi pada eksplorasi K=5-20 dicapai pada K=14 (Tabel 4.11)
    coherence: 0.4846,
    // [AUDIT-3] Topic Diversity K=10 → 125/140 kata unik = 0.8929 (Bab IV)
    diversity: 0.8929,
    // [AUDIT-1] "4.890 tweet" → "4.516 tweet" (dataset final pemodelan LDA, Bab IV)
    dataset: "4.516 tweet",
    topicCount: 14,
    library: "Gensim",
    strengths: [
      "Stabil & konsisten di K=5–20",
      "Mudah diinterpretasi manual",
      "Tidak butuh post-processing",
      "Andal untuk teks informal multilingual",
      // [AUDIT-3] Topic Diversity LDA kini lebih tinggi dari BERTopic
      "Topic Diversity lebih tinggi (0.8929 vs 0.8786)",
    ],
    weaknesses: [
      "Representasi semantik terbatas",
      "Berbasis frekuensi kata (bukan konteks)",
    ],
  },
  bertopic: {
    name: "BERTopic",
    fullName: "BERTopic (Transformer-based)",
    approach: "Embedding Semantik / SBERT",
    color: "#EA580C",
    colorLight: "#FFEDD5",
    // [AUDIT-4] 0.5835 → 0.5612 (rata-rata Cv 14 topik relevan, Tabel 4.22)
    coherence: 0.5612,
    // [AUDIT-5] 0.8571 → 0.8786 (K=10, 123/140 kata unik, Bab IV)
    diversity: 0.8786,
    // [AUDIT-2] "4.142 tweet" → "4.147 tweet"
    dataset: "4.147 tweet",
    // [AUDIT-6] 20 → 14 (topik RELEVAN final, setelah 5 topik noise dikecualikan
    // dari 19 topik aktual hasil reduce_topics(nr_topics=20))
    topicCount: 14,
    library: "BERTopic + SBERT",
    strengths: [
      // [AUDIT-4] "0.5835" → "0.5612"
      "Coherence Score lebih tinggi (0.5612)",
      "Representasi semantik kaya & kontekstual",
      "Mendukung bigram (ngram 1–2)",
      // [AUDIT-8] Topik FOMO (T1) BUKAN topik dengan C_v sempurna — Cv=0.8692
      "Topik FOMO (T1) C_v = 0.8692 — kategori Sangat Baik",
      "Dua topik (T8 & T14) mencapai C_v = 1.0 (sempurna)",
    ],
    weaknesses: [
      "Outlier awal 38.6% (butuh post-processing 2 tahap)",
      "Sangat sensitif terhadap preprocessing",
      "Lebih berat komputasi (UMAP + HDBSCAN)",
      // [AUDIT-6] tambahan: 5 dari 19 topik harus dikecualikan sebagai noise
      "5 dari 19 topik dikecualikan sebagai noise",
    ],
  },
};

// ─── LDA Topics ─────────────────────────────────────────────────────────────
// K=14 Final · sum(docs) = 4516 · basis persentase = 4516 dokumen terproses
// [AUDIT-10] keywords = top-4 kata dengan probabilitas tertinggi per topik (Tabel 4.12)
export const ldaTopics = [
  { id: 1,  label: "Pembelian Sepatu Running",        docs: 143,  pct: 3.17,  keywords: ["beli", "sepatu", "sl", "brand"] },
  { id: 2,  label: "Aktivitas Olahraga Kebugaran",    docs: 196,  pct: 4.34,  keywords: ["olahraga", "gym", "tas", "jogging"] },
  { id: 3,  label: "Preferensi Penggunaan Sepatu",    docs: 248,  pct: 5.49,  keywords: ["olahraga", "adidas", "suka", "pilih"] },
  { id: 4,  label: "Brand Sepatu Running ASICS",      docs: 192,  pct: 4.25,  keywords: ["asics", "novablast", "gear", "time"] },
  { id: 5,  label: "Harga Sepatu Running",            docs: 202,  pct: 4.47,  keywords: ["sepatu", "harga", "olahraga", "shopee"] },
  { id: 6,  label: "Olahraga Pagi dan Jalan Kaki",   docs: 655,  pct: 14.50, keywords: ["olahraga", "jalan", "kaki", "pake"] },
  { id: 7,  label: "Interaksi Sosial Olahraga",      docs: 68,   pct: 1.51,  keywords: ["pace", "main", "teman", "warna"] },
  { id: 8,  label: "Fenomena FOMO dalam Olahraga",   docs: 1293, pct: 28.63, keywords: ["olahraga", "fomo", "orang", "sehat"] },
  { id: 9,  label: "Event dan Komunitas Lari",        docs: 232,  pct: 5.14,  keywords: ["run", "event", "tim", "komunitas"] },
  { id: 10, label: "Program dan Tren Olahraga Lari", docs: 478,  pct: 10.58, keywords: ["fomo", "real", "program", "nike"] },
  { id: 11, label: "Kegiatan Harian Olahraga",       docs: 102,  pct: 2.26,  keywords: ["day", "besok", "rest", "mari"] },
  { id: 12, label: "Strength Training Pelari",        docs: 200,  pct: 4.43,  keywords: ["training", "strength", "latihan", "support"] },
  { id: 13, label: "Latihan Fisik dan Beban",         docs: 379,  pct: 8.39,  keywords: ["olahraga", "latih", "fisik", "badan"] },
  { id: 14, label: "Event Outdoor Running",           docs: 128,  pct: 2.83,  keywords: ["olahraga", "gelar", "keliling", "produk"] },
];

// ─── BERTopic Topics ─────────────────────────────────────────────────────────
// [AUDIT-7] Diganti total — 14 topik RELEVAN final sesuai Tabel 4.20 (jumlah
// dokumen & kata kunci) dan Tabel 4.22 (Coherence Score per topik).
// Total dataset BERTopic = 4.147 dokumen.
// - Sum 14 topik relevan = 3.862 dokumen
// - Outlier (-1)         = 109 dokumen (2.6%)
// - Sisa 176 dokumen ada pada 5 topik NOISE (T9, T10, T11, T17, T18) yang
//   dikecualikan dari evaluasi & visualisasi (Tabel 4.19)
export const bertopicTopics = [
  { id: 0,  label: "Olahraga Lari Umum",              docs: 1656, coherence: 0.5142, keywords: ["lari olahraga", "olahraga lari", "run", "marathon", "latihan"] },
  { id: 1,  label: "Fenomena FOMO Lari",              docs: 471,  coherence: 0.8692, keywords: ["dibilang fomo", "lari fomo", "orang fomo", "fomo doang"] },
  { id: 2,  label: "Rekomendasi Sepatu Lari",         docs: 360,  coherence: 0.4701, keywords: ["sepatu olahraga", "rekomendasi sepatu", "sepatu lari", "shoes"] },
  { id: 3,  label: "Event dan Lomba Lari",            docs: 303,  coherence: 0.4435, keywords: ["run 2025", "fun run", "event lari", "lomba lari"] },
  { id: 4,  label: "Latihan dan Kebugaran (Cross Training)", docs: 303, coherence: 0.4967, keywords: ["strength training", "workout", "exercise", "endurance"] },
  { id: 5,  label: "Motivasi dan Pikiran Tentang Lari", docs: 220, coherence: 0.1855, keywords: ["kepikiran lari", "mikir lari", "malah kepikiran"] },
  { id: 6,  label: "Aktivitas dan Aksesori Lari",     docs: 165,  coherence: 0.9038, keywords: ["jogging", "running belt", "lari jogging", "futsal"] },
  { id: 7,  label: "Ekspresi Umum Seputar Lari",     docs: 149,  coherence: 0.4034, keywords: ["semangat", "hehehe", "suka", "lari krn"] },
  { id: 8,  label: "Pikiran Acak Tentang Lari",      docs: 67,   coherence: 1.0000, keywords: ["kepikiran lari", "random", "malah lari"] },
  { id: 12, label: "Aktivitas Lari Harian",          docs: 39,   coherence: 0.0402, keywords: ["lari keliling", "lari makanya", "lari walaupun"] },
  { id: 13, label: "Rutinitas dan Kebiasaan Olahraga", docs: 35, coherence: 0.4362, keywords: ["olahraga rutin", "lari bersama", "kegiatan olahraga"] },
  { id: 14, label: "Perencanaan dan Jadwal Olahraga", docs: 33,  coherence: 1.0000, keywords: ["jadwal olahraga", "workout", "olahraga rutin"] },
  { id: 15, label: "Perlengkapan Lari",              docs: 31,   coherence: 0.7536, keywords: ["baju lari", "celana", "sepatu", "baju olahraga"] },
  { id: 16, label: "Cedera dan Keluhan Fisik",       docs: 30,   coherence: 0.3407, keywords: ["cedera", "sakit", "nyeri", "kaki"] },
];
// Noise (dikecualikan dari visualisasi & evaluasi): T9, T10, T11, T17, T18

export const fomoData = {
  lda: {
    topicId: 8,
    docs: 1293,
    pct: 28.63,
    rank: 1,
    description: "Topik terbesar dalam keseluruhan dataset LDA",
    keywords: ["olahraga", "fomo", "orang", "sehat", "liat", "suka", "ikut", "kena", "pagi", "padel"],
  },
  bertopic: {
    topicId: 1,
    // [AUDIT-8] 423 → 471 (Tabel 4.20 & Bab V)
    docs: 471,
    // [AUDIT-8] 1.0000 → 0.8692 — Topik FOMO (T1) BUKAN topik dengan Cv sempurna.
    // Cv sempurna (1.0000) dimiliki Topik 8 & Topik 14 (topik kecil lain), bukan T1.
    coherence: 0.8692,
    rank: 2,
    description: "Coherence Score sangat tinggi (Cv = 0.8692, kategori Sangat Baik) — mengonfirmasi independen temuan FOMO dari LDA",
    keywords: ["dibilang fomo", "lari fomo", "orang fomo", "fomo doang", "karna fomo"],
  },
  bubbles: [
    { text: "ikut race",        size: "lg" },
    { text: "takut tertinggal", size: "md" },
    { text: "trend lari",       size: "lg" },
    { text: "validasi sosial",  size: "sm" },
    { text: "FOMO",             size: "xl" },
    { text: "padel",            size: "md" },
    { text: "liat temen",       size: "sm" },
    { text: "kena fomo",        size: "md" },
    { text: "olahraga bareng",  size: "sm" },
    { text: "identitas digital",size: "sm" },
  ],
  tweetExamples: [
    { text: "FOMO banget liat temen ikut race 😭 padahal gue males banget lari", user: "@pelari_mager" },
    { text: "Latihan strength penting buat runner, jangan cuma cardio doang",    user: "@runnerindo"   },
    { text: "Kena fomo liat orang olahraga pagi, besok gue juga mau mulai!",     user: "@newrunner_id" },
    { text: "Event lari makin banyak nih, tapi sepatu gue udah butut 😅",        user: "@sporty_aja"   },
  ],
};

export const topicCards = [
  {
    id: "fomo",
    icon: "mood-nervous",
    title: "Fenomena FOMO",
    titleEn: "Fear of Missing Out",
    description: "Topik paling dominan di kedua model. Tekanan sosial mendorong partisipasi olahraga lari, bukan semata motivasi kesehatan.",
    keywords: ["fomo", "dibilang fomo", "lari fomo", "orang fomo"],
    lda:      { docs: 1293, pct: "28.63%" },
    // [AUDIT-8] "1.00"/423 → "0.87"/471 — BERTopic T1 (Fenomena FOMO Lari), Tabel 4.20 & 4.22
    bertopic: { coherence: "0.87",  docs: 471 },
    color: "#DC2626", colorLight: "#FEF2F2",
  },
  {
    id: "shoes",
    icon: "shoe",
    title: "Sepatu Running",
    titleEn: "Running Shoes",
    description: "Pembahasan mendalam tentang rekomendasi, harga, dan brand sepatu lari — ASICS, Nike, Adidas mendominasi.",
    keywords: ["sepatu", "ASICS", "nike", "harga", "nyaman"],
    lda:      { docs: 785, pct: "17.38%" },           // T1+T3+T4+T5 = 785 ✓ (Tabel 4.14)
    // [AUDIT-9] BERTopic T2 "Rekomendasi Sepatu Lari" (360, Cv 0.4701) + T15 "Perlengkapan Lari"
    // (31, Cv 0.7536) → docs=391, weighted avg Cv = (360*0.4701+31*0.7536)/391 ≈ 0.4927
    bertopic: { coherence: "0.49", docs: 391 },        // T2(360)+T15(31) = 391
    color: "#2563EB", colorLight: "#EFF6FF",
  },
  {
    id: "event",
    icon: "trophy",
    title: "Event & Komunitas",
    titleEn: "Events & Community",
    description: "Lomba lari, fun run, dan dinamika komunitas pelari Indonesia. Ajang lari semakin menjamur sepanjang 2024–2025.",
    keywords: ["event", "run 2025", "fun run", "lomba lari"],
    lda:      { docs: 360, pct: "7.97%" },             // T9(232)+T14(128) = 360 ✓ (Tabel 4.14)
    // [AUDIT-9] BERTopic T3 "Event dan Lomba Lari" (303, Cv 0.4435), Tabel 4.20 & 4.22
    bertopic: { coherence: "0.44",  docs: 303 },        // T3 = 303
    color: "#7C3AED", colorLight: "#F5F3FF",
  },
  {
    id: "training",
    icon: "barbell",
    title: "Strength Training",
    titleEn: "Physical Training",
    description: "Latihan kekuatan dan kebugaran sebagai pelengkap lari. Kesadaran pentingnya cross-training di kalangan pelari.",
    keywords: ["strength", "latihan", "endurance", "muscle"],
    lda:      { docs: 579, pct: "12.82%" },            // T12(200)+T13(379) = 579 ✓ (Tabel 4.14)
    // [AUDIT-9] BERTopic T4 "Latihan dan Kebugaran (Cross Training)" (303, Cv 0.4967)
    bertopic: { coherence: "0.50",  docs: 303 },        // T4 = 303
    color: "#059669", colorLight: "#ECFDF5",
  },
  {
    id: "injury",
    icon: "bandage",
    title: "Cedera Pelari",
    titleEn: "Runner's Injury",
    description: "Aspek keselamatan dan keluhan fisik — cedera, nyeri kaki, dan keluhan fisik muncul sebagai temuan unik BERTopic dan tidak terbentuk sebagai topik tersendiri pada LDA.",
    keywords: ["cedera", "sakit", "nyeri", "kaki"],
    // [AUDIT-9] LDA TIDAK memiliki topik "cedera" tersendiri di antara 14 topiknya
    // (Tabel 4.13/4.14) — ini ditegaskan dalam skripsi sebagai temuan unik BERTopic.
    // docs: null ditampilkan sebagai "Tidak ada topik spesifik" agar tidak terbaca
    // sebagai data kosong/error.
    lda:      { docs: null, pct: "Tidak ada topik spesifik" },
    // [AUDIT-9] BERTopic T16 "Cedera dan Keluhan Fisik" (30, Cv 0.3407)
    bertopic: { coherence: "0.34",  docs: 30 },
    color: "#D97706", colorLight: "#FFFBEB",
  },
  {
    id: "motivation",
    icon: "heart",
    title: "Olahraga Pagi & Motivasi",
    titleEn: "Morning Exercise & Motivation",
    description: "Aktivitas olahraga pagi, jalan kaki, dan motivasi memulai lari — tema terbesar kedua dalam dataset LDA (T6).",
    keywords: ["pagi", "jalan kaki", "semangat", "mulai lari"],
    lda:      { docs: 655, pct: "14.50%" },            // T6 ✓ (Tabel 4.14)
    // [AUDIT-9] BERTopic T5 "Motivasi dan Pikiran Tentang Lari" (220, Cv 0.1855 — kategori Kurang)
    bertopic: { coherence: "0.19",  docs: 220 },        // T5 = 220
    color: "#DB2777", colorLight: "#FDF2F8",
  },
];

// ─── Outlier Reduction Progress ──────────────────────────────────────────────
// [FIX-3,4,5] Semua 3 tahap dikoreksi ke nilai notebook BERTopic
// Sebelumnya (salah): 38.9%/1617 → 21.6%/897 → 2.4%/98
// Sekarang  (benar):  38.6%/1599 → 21.0%/872 → 2.6%/109
export const outlierProgress = [
  { stage: "Awal (sebelum post-processing)",                   pct: 38.6, count: 1599 },
  { stage: "Setelah Pass 1 (c-TF-IDF, threshold 0.1)",         pct: 21.0, count: 872  },
  { stage: "Setelah Pass 2 (embeddings cosine, threshold 0.5)", pct: 2.6,  count: 109  },
];
// Total outlier yang berhasil dipindahkan ke topik: 1599 - 109 = 1.490 dokumen ✓
// (Pass 1: 727 dok; Pass 2: 763 dok; sesuai notebook)

export const conclusions = [
  {
    icon: "award",
    title: "BERTopic Unggul pada Coherence",
    // [AUDIT-4,8] "0.5835" → "0.5612"; "Topik FOMO mendapatkan C_v = 1.0 (sempurna)"
    // → FOMO (T1) Cv = 0.8692 (Sangat Baik). Cv=1.0 dimiliki T8 & T14 (topik kecil lain).
    body: "Coherence Score BERTopic (0.5612) lebih tinggi dari LDA (0.4846). Topik FOMO (T1) mencapai C_v = 0.8692 — kategori Sangat Baik.",
    color: "#EA580C",
  },
  {
    icon: "shield-check",
    title: "LDA Lebih Stabil & Lebih Beragam",
    // [AUDIT-3,5] Tambahan: LDA unggul pada Topic Diversity (0.8929 vs 0.8786)
    body: "LDA unggul dalam Topic Diversity (0.8929 vs 0.8786), distribusi dokumen merata, kemudahan implementasi tanpa post-processing kompleks, dan interpretabilitas manual.",
    color: "#2563EB",
  },
  {
    icon: "arrows-join",
    title: "Kedua Metode Saling Melengkapi",
    body: "LDA sebagai baseline andal; BERTopic untuk kedalaman semantik. Evaluasi kuantitatif dan inspeksi manual bersifat komplementer.",
    color: "#7C3AED",
  },
  {
    icon: "trending-up",
    title: "FOMO sebagai Fenomena Dominan",
    body: "Tekanan sosial, bukan semata kesehatan, menjadi pendorong utama partisipasi olahraga lari di media sosial X.",
    color: "#DC2626",
  },
];

export const grandQuote =
  "Percakapan olahraga lari di media sosial tidak hanya mencerminkan aktivitas fisik, tetapi juga dinamika sosial dan identitas digital.";
