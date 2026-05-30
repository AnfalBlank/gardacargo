import type { LucideIcon } from "lucide-react";
import {
  Plane,
  Rocket,
  PackageCheck,
  Boxes,
  Truck,
  ShieldAlert,
  Building2,
  Warehouse,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  icon: LucideIcon;
  tone: string;
  image: string;
  sla: string;
  cutoff: string;
  weight: string;
  benefits: { title: string; desc: string }[];
  useCases: string[];
  faqs: { q: string; a: string }[];
};

// Dummy photos: Unsplash, all logistics / cargo / aviation related.
const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const SERVICES: Service[] = [
  {
    slug: "cargo-udara",
    title: "Cargo Udara",
    short:
      "Pengiriman lintas pulau via maskapai utama dengan SLA terukur dan tracking real-time.",
    long: "Cargo Udara adalah layanan inti Garda Cargo: pengiriman barang reguler antar kota di seluruh Indonesia menggunakan jalur penerbangan komersial dan freighter. Kami menangani booking maskapai, manifesting, X-ray screening, hingga last-mile delivery di kota tujuan.",
    icon: Plane,
    tone: "from-[#f3d6b8] to-[#e6924f]",
    image: img("photo-1436491865332-7a61a109cc05"), // airplane wing
    sla: "1–2 hari kerja",
    cutoff: "16:00 WIB",
    weight: "1 kg – 5 ton per shipment",
    benefits: [
      {
        title: "75+ kota tujuan",
        desc: "Jaringan udara mencakup hub utama Sabang hingga Merauke, plus kota tier-2 dan tier-3.",
      },
      {
        title: "Booking prioritas",
        desc: "Slot kargo disiapkan H+1 untuk pelanggan reguler, jadi kapasitas tidak menjadi masalah.",
      },
      {
        title: "Asuransi all-risk opsional",
        desc: "Coverage hingga 110% nilai barang untuk kategori sensitif dan high-value.",
      },
      {
        title: "Tracking event-based",
        desc: "Update otomatis pada setiap fase: pickup, manifest, depart, arrive, delivered.",
      },
    ],
    useCases: [
      "Distribusi produk retail antar pulau",
      "Restock cabang outlet di luar Jawa",
      "Pengiriman dokumen korporat & sample",
      "Spare-part urgent untuk industri",
    ],
    faqs: [
      {
        q: "Apa saja barang yang tidak dapat dikirim?",
        a: "Bahan eksplosif, narkotika, dan barang larangan udara sesuai regulasi DGCA. Untuk bahan reaktif, lihat layanan Dangerous Goods.",
      },
      {
        q: "Apakah dimensi besar bisa dilayani?",
        a: "Ya, hingga 320cm panjang. Untuk over-dimension, gunakan layanan Heavy Cargo atau Project Cargo.",
      },
    ],
  },
  {
    slug: "same-day-delivery",
    title: "Same Day Delivery",
    short:
      "Sampai hari yang sama untuk rute strategis dengan first-flight priority.",
    long: "Same Day Delivery memanfaatkan first-flight priority dan jaringan kurir last-mile gabungan untuk memastikan kargo Anda berangkat pagi dan sampai sebelum jam tutup operasi penerima. Cocok untuk dokumen tender, sample lab, dan retail launch.",
    icon: Rocket,
    tone: "from-[#f5c4a8] to-[#cf4500]",
    image: img("photo-1474302770737-173ee21bab63"), // courier running
    sla: "Sampai hari yang sama",
    cutoff: "09:00 WIB",
    weight: "1 kg – 100 kg",
    benefits: [
      {
        title: "Tersedia 12 rute prioritas",
        desc: "Jakarta–Surabaya, Jakarta–Medan, Jakarta–Makassar, Surabaya–Bali, dan rute strategis lain.",
      },
      {
        title: "Slot terjamin",
        desc: "Kapasitas dialokasikan khusus pelanggan same-day, tidak bersaing dengan reguler.",
      },
      {
        title: "Dedicated dispatcher",
        desc: "Setiap shipment didampingi dispatcher yang memantau dari origin hingga destinasi.",
      },
    ],
    useCases: [
      "Dokumen tender & legal urgen",
      "Sampel lab medis dan farmasi",
      "Suku cadang downtime industri",
      "Launch produk retail & e-commerce flash sale",
    ],
    faqs: [
      {
        q: "Kalau saya melewati cut-off jam 09:00?",
        a: "Kargo akan dialihkan ke layanan Next Day Delivery secara otomatis tanpa biaya tambahan booking.",
      },
      {
        q: "Apakah tersedia akhir pekan?",
        a: "Ya, untuk rute prioritas. Dengan biaya weekend surcharge.",
      },
    ],
  },
  {
    slug: "next-day-delivery",
    title: "Next Day Delivery",
    short:
      "Pengiriman terjadwal H+1 dengan pickup terjadwal dan COD opsional.",
    long: "Next Day Delivery adalah layanan default kami untuk pengiriman terencana. Pickup di hari yang sama, transit malam, dan delivery di hari berikutnya. Ideal untuk volume harian, e-commerce, dan distribusi terjadwal.",
    icon: PackageCheck,
    tone: "from-[#e8e2da] to-[#9a3a0a]",
    image: img("photo-1530939027401-1c91b6e6cb8b"), // delivery boxes
    sla: "1 hari kerja",
    cutoff: "14:00 WIB",
    weight: "1 kg – 1 ton",
    benefits: [
      {
        title: "Pickup harian",
        desc: "Pickup terjadwal harian untuk akun bisnis, tanpa minimum order.",
      },
      {
        title: "COD nasional",
        desc: "Cash on delivery aktif di 50+ kota dengan settlement H+1.",
      },
      {
        title: "Bulk discount",
        desc: "Diskon volume otomatis dari 50 shipment per bulan ke atas.",
      },
    ],
    useCases: [
      "E-commerce fulfillment harian",
      "Distribusi B2B retail",
      "Penjualan online marketplace",
      "Pengiriman supplier ke gudang",
    ],
    faqs: [
      {
        q: "Apakah ada notifikasi otomatis ke penerima?",
        a: "Ya, otomatis via WhatsApp dan email pada saat pickup, in-transit, dan delivered.",
      },
    ],
  },
  {
    slug: "project-cargo",
    title: "Project Cargo",
    short:
      "Mobilisasi alat berat, EPC, dan pengiriman proyek bersifat kustom.",
    long: "Project Cargo adalah penanganan kargo proyek non-standar: alat berat, modul EPC, equipment pertambangan, hingga komponen oil & gas. Tim kami menyiapkan permit, packing engineering, dan koordinasi multi-modal sampai project site.",
    icon: Boxes,
    tone: "from-[#d2dafc] to-[#0b1c3d]",
    image: img("photo-1542838132-92c53300491e"), // industrial site
    sla: "Custom (tergantung scope)",
    cutoff: "Pre-survey 2 minggu sebelumnya",
    weight: "1 ton – 50 ton+",
    benefits: [
      {
        title: "Project engineering",
        desc: "Lifting plan, lashing engineering, dan stowage diagram untuk muatan kompleks.",
      },
      {
        title: "Permit & klaim",
        desc: "Pengurusan rute izin, asuransi marine cargo, dan dokumentasi end-to-end.",
      },
      {
        title: "Multi-modal",
        desc: "Kombinasi udara, laut, dan darat untuk efisiensi waktu dan biaya.",
      },
    ],
    useCases: [
      "Mobilisasi turbin & genset",
      "Equipment EPC oil & gas",
      "Pengiriman alat berat tambang",
      "Material konstruksi project remote",
    ],
    faqs: [
      {
        q: "Apa yang harus saya siapkan untuk project quotation?",
        a: "Spesifikasi muatan (P×L×T×berat), origin, destinasi, target tanggal, dan akses lokasi (jalan, dermaga, runway).",
      },
    ],
  },
  {
    slug: "heavy-cargo",
    title: "Heavy Cargo",
    short:
      "Layanan over-dimension dan over-weight cargo dengan handling khusus.",
    long: "Heavy Cargo menangani muatan berat dan berdimensi besar yang memerlukan handling khusus: forklift, crane, palet penguat, dan koordinasi dengan ground handling bandara untuk loading aman ke pesawat freighter.",
    icon: Truck,
    tone: "from-[#f4f4f4] to-[#262627]",
    image: img("photo-1494412574643-ff11b0a5c1c3"), // forklift warehouse
    sla: "1–3 hari kerja",
    cutoff: "Booking H-1",
    weight: "300 kg – 5 ton per item",
    benefits: [
      {
        title: "Freighter dedicated",
        desc: "Akses freighter dengan main deck door yang menerima muatan oversize.",
      },
      {
        title: "Crating engineering",
        desc: "Tim packing kami merancang crate sesuai dimensi & berat untuk lashing pesawat.",
      },
      {
        title: "Ground handling",
        desc: "Forklift, hand truck, dan dolly disiapkan di hub origin & destinasi.",
      },
    ],
    useCases: [
      "Mesin produksi pabrik",
      "Generator & kompresor",
      "Equipment medis besar (MRI/CT)",
      "Material konstruksi prefabrikasi",
    ],
    faqs: [
      {
        q: "Bagaimana penagihan untuk heavy cargo?",
        a: "Volumetric weight diberlakukan: max(actual weight, dimensional weight). Tim sales akan menghitung detail di quotation.",
      },
    ],
  },
  {
    slug: "dangerous-goods",
    title: "Dangerous Goods Handling",
    short:
      "DG handling sertifikasi IATA untuk material reaktif, baterai, dan lain-lain.",
    long: "Dangerous Goods Handling adalah layanan kargo yang mengikuti regulasi IATA DGR untuk muatan kelas 1–9: bahan reaktif, baterai litium, gas bertekanan, dan material berisiko lain. Penanganan dilakukan oleh staff bersertifikat IATA DGR.",
    icon: ShieldAlert,
    tone: "from-[#fde0d2] to-[#cf4500]",
    image: img("photo-1601598851547-4302969d0614"), // hazardous cargo
    sla: "1–2 hari kerja",
    cutoff: "12:00 WIB (perlu pre-screening)",
    weight: "1 kg – 500 kg per shipment",
    benefits: [
      {
        title: "Sertifikasi IATA DGR",
        desc: "Tim packer dan dispatcher kami bersertifikat IATA DGR aktif & rekuren.",
      },
      {
        title: "MSDS & dokumen lengkap",
        desc: "Bantuan penyusunan Shipper's Declaration, MSDS review, dan UN packaging.",
      },
      {
        title: "Compliance audit",
        desc: "Pre-shipment audit untuk memastikan packing memenuhi PI (Packing Instruction) IATA.",
      },
    ],
    useCases: [
      "Baterai litium ion (UN3480/UN3481)",
      "Sample farmasi & vaksin",
      "Bahan kimia laboratorium",
      "Komponen pesawat & otomotif (paint, aerosol)",
    ],
    faqs: [
      {
        q: "Apakah Garda menyediakan UN packaging?",
        a: "Ya, kami punya stok UN-marked packaging untuk Class 3, 6, 8, dan 9 yang umum.",
      },
    ],
  },
  {
    slug: "corporate-logistics",
    title: "Corporate Logistics",
    short:
      "Solusi end-to-end untuk supply chain enterprise dan corporate.",
    long: "Corporate Logistics adalah paket layanan terintegrasi untuk perusahaan dengan volume tinggi: dedicated account manager, kontrak SLA tertulis, integrasi API, dan reporting bulanan. Kami menjadi extension dari tim supply chain Anda.",
    icon: Building2,
    tone: "from-[#cdd9ff] to-[#2a6df4]",
    image: img("photo-1552664730-d307ca884978"), // corporate dashboard
    sla: "Negotiable per kontrak",
    cutoff: "Per perjanjian",
    weight: "Tanpa batas",
    benefits: [
      {
        title: "Dedicated account",
        desc: "AM tunggal yang memahami flow bisnis Anda, plus tim CS pengganti.",
      },
      {
        title: "API integration",
        desc: "REST API untuk create resi, tracking, webhook event ke ERP/WMS.",
      },
      {
        title: "Reporting & BI",
        desc: "Dashboard performa pengiriman: SLA, biaya per rute, anomali, dan rekomendasi.",
      },
    ],
    useCases: [
      "Retail chain dengan ratusan outlet",
      "Manufaktur multi-pabrik",
      "Distributor FMCG",
      "Healthcare cold chain",
    ],
    faqs: [
      {
        q: "Berapa lama setup integrasi API?",
        a: "Rata-rata 2–3 minggu termasuk sandbox testing, didampingi tim teknis kami.",
      },
    ],
  },
  {
    slug: "warehouse-distribution",
    title: "Warehouse & Distribution",
    short:
      "Bonded warehouse, fulfillment, dan distribusi multi-channel.",
    long: "Warehouse & Distribution adalah layanan 3PL kami untuk klien yang ingin outsource end-to-end fulfillment. Kami menyediakan bonded warehouse di Jakarta, Surabaya, dan Makassar, dengan WMS terintegrasi dan distribusi nasional.",
    icon: Warehouse,
    tone: "from-[#eadfd1] to-[#5c4126]",
    image: img("photo-1586528116311-ad8dd3c8310d"), // warehouse aisle
    sla: "D+1 dari pesanan masuk",
    cutoff: "16:00 WIB",
    weight: "Storage minimum 1 m³",
    benefits: [
      {
        title: "Bonded warehouse",
        desc: "Fasilitas bonded di hub utama dengan akses kepabeanan langsung.",
      },
      {
        title: "Pick, pack, ship",
        desc: "Standar fulfillment marketplace siap dipakai di hari pertama.",
      },
      {
        title: "Multi-channel",
        desc: "Sinkronisasi stok ke marketplace, B2B portal, dan offline channel.",
      },
    ],
    useCases: [
      "E-commerce yang scale antar pulau",
      "Brand global yang masuk Indonesia",
      "Distributor butuh stocking lokal",
      "Reverse logistics & retur",
    ],
    faqs: [
      {
        q: "Berapa minimum kontrak?",
        a: "Kontrak minimum 6 bulan untuk dedicated rack. Untuk shared warehouse tersedia bulanan.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
