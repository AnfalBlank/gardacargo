export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Air Freight" | "Packaging" | "Logistics Insight" | "Tips Cargo" | "Business Logistics";
  read: string;
  date: string;
  tone: string;
  image: string;
  body: string[]; // paragraphs
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const ARTICLES: Article[] = [
  {
    slug: "same-day-vs-next-day",
    title: "Kapan harus pakai same day vs next day cargo udara?",
    excerpt:
      "Trade-off antara kecepatan dan biaya tidak selalu jelas. Berikut framework praktis untuk memilih.",
    category: "Air Freight",
    read: "5 min",
    date: "2026-04-12",
    tone: "from-[#f4d3b5] to-[#cf4500]",
    image: img("photo-1569154941061-e231b4725ef1"),
    body: [
      "Banyak tim operasional default ke same day setiap kali ada kata 'urgent'. Padahal selisih biaya same day vs next day bisa 1.4–1.8x. Untuk volume harian, ini berdampak besar di P&L.",
      "Kami rekomendasikan klien menerapkan dua pertanyaan: apakah penundaan satu hari menyebabkan revenue loss yang lebih besar dari selisih biaya pengiriman? dan apakah ada slot first-flight yang masih tersedia di rute tujuan?",
      "Jika kedua jawabannya 'ya', same day adalah pilihan tepat. Jika tidak, next day delivery dengan pickup pagi sudah cukup.",
      "Tim Garda Cargo menyediakan dashboard kecil yang membantu klien menganalisis pola pengiriman bulanan dan merekomendasikan layanan optimal per shipment, bukan blanket policy.",
    ],
  },
  {
    slug: "iata-packing-electronics",
    title: "Standar packing IATA untuk barang elektronik bernilai tinggi.",
    excerpt:
      "Box biasa tidak cukup untuk gadget mahal yang naik pesawat. Cek standar packing yang aman.",
    category: "Packaging",
    read: "7 min",
    date: "2026-03-20",
    tone: "from-[#cdd9ff] to-[#0b1c3d]",
    image: img("photo-1607082348824-0a96f2a4b9da"),
    body: [
      "Barang elektronik high-value, terutama yang berbaterai litium, diatur ketat oleh IATA Packing Instruction. PI 965-970 mencakup baterai litium ion stand-alone, terpasang dalam alat, atau dikemas bersama alat.",
      "Standar minimal: outer carton dual-wall, foam atau air pillow tebal minimal 5 cm di tiap sisi, label fragile dan baterai litium standar IATA, serta declarations form untuk shipment komersial.",
      "Garda Cargo menyediakan packaging kit pre-tested untuk smartphone, laptop, dan equipment audio. Untuk volume reguler, kami sediakan SOP dan training packing di gudang klien.",
    ],
  },
  {
    slug: "lead-time-hub-upg",
    title: "Studi kasus: turunkan lead time 30% dengan hub UPG.",
    excerpt:
      "Salah satu klien e-commerce kami memangkas lead time Indonesia Timur dengan re-routing.",
    category: "Logistics Insight",
    read: "9 min",
    date: "2026-02-08",
    tone: "from-[#e8e2da] to-[#262627]",
    image: img("photo-1586528116493-a029325540fa"),
    body: [
      "Sebelumnya, klien e-commerce kami mengirim seluruh order ke Indonesia Timur dari hub Jakarta. Lead time rata-rata 3.4 hari ke Jayapura.",
      "Setelah analisis pola pesanan dan stocking, kami merekomendasikan hub Makassar (UPG) sebagai pre-positioning untuk SKU bestseller. Hasilnya: lead time turun ke 2.3 hari, atau 32% lebih cepat.",
      "Kuncinya bukan pesawat, melainkan stocking yang benar dan pemilihan hub. Itulah yang dilakukan corporate logistics tim kami dalam 6 minggu workshop awal.",
    ],
  },
  {
    slug: "tips-pickup-pagi",
    title: "5 tips pickup pagi yang bisa menghemat 8 jam transit.",
    excerpt:
      "Pickup yang tepat waktu bisa membuat shipment masuk first flight, bukan flight kedua.",
    category: "Tips Cargo",
    read: "4 min",
    date: "2026-01-22",
    tone: "from-[#fde0d2] to-[#cf4500]",
    image: img("photo-1556761175-5973dc0f32e7"),
    body: [
      "Tip 1: konsolidasi packing malam sebelumnya. Tip 2: siapkan invoice dan packing list dalam dua copy. Tip 3: book slot pickup minimal H-1.",
      "Tip 4: gunakan label barcode yang sudah disediakan dashboard Garda. Tip 5: untuk volume harian, sediakan staging area khusus pickup di gudang Anda.",
      "Klien yang menerapkan kelima ini rata-rata punya 96%+ shipment masuk first flight, dibanding rata-rata industri 78%.",
    ],
  },
  {
    slug: "kpi-supply-chain-2026",
    title: "5 KPI supply chain yang harus dimonitor di 2026.",
    excerpt:
      "Bukan cuma cost per shipment. Ada metric lain yang lebih prediktif untuk keputusan bisnis.",
    category: "Business Logistics",
    read: "8 min",
    date: "2026-01-05",
    tone: "from-[#cdd9ff] to-[#2a6df4]",
    image: img("photo-1551288049-bebda4e38f71"),
    body: [
      "1. On-time delivery rate per rute. 2. Cost per kg per kota. 3. Damage & loss rate. 4. First-time-right pickup. 5. Customer NPS pasca-delivery.",
      "Kelima KPI ini bersama membentuk gambar lengkap. Banyak tim hanya pantau cost dan OTD, padahal damage rate seringkali sumber churn customer.",
      "Tim corporate logistics kami menyediakan dashboard KPI bulanan untuk akun corporate, dengan rekomendasi tindakan per quarter.",
    ],
  },
  {
    slug: "sla-yang-realistis",
    title: "SLA yang realistis vs SLA marketing: mana yang harus Anda tuntut?",
    excerpt:
      "Banyak ekspedisi menjanjikan 'same day' tapi tidak mendefinisikan secara tertulis. Hati-hati.",
    category: "Tips Cargo",
    read: "6 min",
    date: "2025-12-18",
    tone: "from-[#eadfd1] to-[#5c4126]",
    image: img("photo-1521791136064-7986c2920216"),
    body: [
      "SLA yang baik harus menjelaskan: cut-off time, ETA window (bukan single point), exception list, dan kompensasi jika gagal.",
      "Di Garda, SLA kami tertulis dalam kontrak corporate, dengan kompensasi ongkir gratis untuk setiap shipment yang melebihi window. Itu adalah cara kami memaksa diri untuk akuntabel.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
