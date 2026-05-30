export type City = {
  slug: string;
  city: string;
  code: string;
  region:
    | "Sumatra"
    | "Jawa"
    | "Kalimantan"
    | "Sulawesi"
    | "Bali Nusa"
    | "Papua Maluku";
  x: number;
  y: number;
  badge?: string;
  description: string;
  image: string;
  popularRoutes: { from: string; to: string; sla: string }[];
};

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CITIES: City[] = [
  {
    slug: "medan",
    city: "Medan",
    code: "MES",
    region: "Sumatra",
    x: 175,
    y: 180,
    description:
      "Hub Garda Cargo wilayah Sumatra Utara. Bandara Kualanamu (KNO) menjadi simpul utama untuk distribusi ke Aceh dan Riau pesisir.",
    image: img("photo-1583416750470-ada00a318e44"),
    popularRoutes: [
      { from: "Jakarta", to: "Medan", sla: "Same day / next day" },
      { from: "Medan", to: "Batam", sla: "Same day" },
      { from: "Medan", to: "Surabaya", sla: "Next day" },
    ],
  },
  {
    slug: "batam",
    city: "Batam",
    code: "BTH",
    region: "Sumatra",
    x: 270,
    y: 220,
    description:
      "Gerbang ekspor-impor strategis dengan banyak free trade zone. Pengiriman cepat untuk industri elektronik dan kelautan.",
    image: img("photo-1559827260-dc66d52bef19"),
    popularRoutes: [
      { from: "Jakarta", to: "Batam", sla: "Same day" },
      { from: "Batam", to: "Singapore (via mitra)", sla: "Next day" },
    ],
  },
  {
    slug: "pekanbaru",
    city: "Pekanbaru",
    code: "PKU",
    region: "Sumatra",
    x: 220,
    y: 215,
    badge: "Hub",
    description:
      "Hub kargo wilayah Riau, melayani sektor energi dan agroindustri kelapa sawit.",
    image: img("photo-1591608971362-f08b2a75731a"),
    popularRoutes: [
      { from: "Jakarta", to: "Pekanbaru", sla: "Next day" },
      { from: "Pekanbaru", to: "Medan", sla: "Same day" },
    ],
  },
  {
    slug: "palembang",
    city: "Palembang",
    code: "PLM",
    region: "Sumatra",
    x: 290,
    y: 270,
    description:
      "Pusat distribusi Sumatra Selatan. Banyak digunakan untuk kargo industri dan retail B2B.",
    image: img("photo-1531238533101-c66ecbd4d4ad"),
    popularRoutes: [
      { from: "Jakarta", to: "Palembang", sla: "Same day" },
      { from: "Palembang", to: "Surabaya", sla: "Next day" },
    ],
  },
  {
    slug: "jakarta",
    city: "Jakarta",
    code: "CGK",
    region: "Jawa",
    x: 360,
    y: 320,
    badge: "Main hub",
    description:
      "Hub utama Garda Cargo. Operasional 24/7 dari Soekarno-Hatta International (CGK), terintegrasi dengan area cargo terminal dan freighter.",
    image: img("photo-1555899434-94d1368aa7af"),
    popularRoutes: [
      { from: "Jakarta", to: "Makassar", sla: "Same day" },
      { from: "Jakarta", to: "Jayapura", sla: "Next day" },
      { from: "Jakarta", to: "Medan", sla: "Same day" },
      { from: "Jakarta", to: "Balikpapan", sla: "Next day" },
    ],
  },
  {
    slug: "bandung",
    city: "Bandung",
    code: "BDO",
    region: "Jawa",
    x: 395,
    y: 335,
    description:
      "Cakupan layanan Bandung & sekitar untuk industri kreatif, fashion, dan tekstil. Pickup harian dari area Cimahi dan Padalarang.",
    image: img("photo-1626202373052-9cb6c877eda1"),
    popularRoutes: [
      { from: "Bandung", to: "Jakarta", sla: "Same day" },
      { from: "Bandung", to: "Surabaya", sla: "Next day" },
    ],
  },
  {
    slug: "yogyakarta",
    city: "Yogyakarta",
    code: "JOG",
    region: "Jawa",
    x: 440,
    y: 348,
    description:
      "Layanan reguler dari Yogyakarta International (YIA), populer untuk UMKM kerajinan dan kuliner.",
    image: img("photo-1583309217394-d3d62b22dec0"),
    popularRoutes: [
      { from: "Yogyakarta", to: "Jakarta", sla: "Same day" },
      { from: "Yogyakarta", to: "Bali", sla: "Next day" },
    ],
  },
  {
    slug: "surabaya",
    city: "Surabaya",
    code: "SUB",
    region: "Jawa",
    x: 490,
    y: 345,
    badge: "Hub",
    description:
      "Hub Jawa Timur dari Juanda Airport (SUB). Simpul logistik untuk Madura, Bali, dan Indonesia Timur jalur selatan.",
    image: img("photo-1612266895619-1e6779d35d12"),
    popularRoutes: [
      { from: "Surabaya", to: "Jakarta", sla: "Same day" },
      { from: "Surabaya", to: "Bali", sla: "Same day" },
      { from: "Surabaya", to: "Makassar", sla: "Next day" },
    ],
  },
  {
    slug: "denpasar",
    city: "Denpasar",
    code: "DPS",
    region: "Bali Nusa",
    x: 540,
    y: 380,
    description:
      "Pengiriman ke Bali dari Ngurah Rai (DPS). Banyak dipakai oleh hotel, F&B, dan retail premium.",
    image: img("photo-1537996194471-e657df975ab4"),
    popularRoutes: [
      { from: "Jakarta", to: "Denpasar", sla: "Next day" },
      { from: "Surabaya", to: "Denpasar", sla: "Same day" },
    ],
  },
  {
    slug: "balikpapan",
    city: "Balikpapan",
    code: "BPN",
    region: "Kalimantan",
    x: 575,
    y: 235,
    description:
      "Hub Kalimantan Timur, kuat untuk industri energi dan pertambangan. Pickup di area Pesta dan Sepinggan.",
    image: img("photo-1601556123240-462c758a929c"),
    popularRoutes: [
      { from: "Jakarta", to: "Balikpapan", sla: "Next day" },
      { from: "Balikpapan", to: "Makassar", sla: "Next day" },
    ],
  },
  {
    slug: "banjarmasin",
    city: "Banjarmasin",
    code: "BDJ",
    region: "Kalimantan",
    x: 525,
    y: 285,
    description:
      "Pusat logistik Kalsel, populer untuk distribusi consumer goods dan agribisnis.",
    image: img("photo-1597475681011-9bb3df00ec9c"),
    popularRoutes: [{ from: "Jakarta", to: "Banjarmasin", sla: "Next day" }],
  },
  {
    slug: "manado",
    city: "Manado",
    code: "MDC",
    region: "Sulawesi",
    x: 720,
    y: 200,
    description:
      "Pintu gerbang Sulawesi Utara, melayani perikanan dan distribusi consumer goods.",
    image: img("photo-1582738410855-a02fcfeac0fa"),
    popularRoutes: [
      { from: "Jakarta", to: "Manado", sla: "Next day" },
      { from: "Makassar", to: "Manado", sla: "Same day" },
    ],
  },
  {
    slug: "makassar",
    city: "Makassar",
    code: "UPG",
    region: "Sulawesi",
    x: 620,
    y: 320,
    badge: "East hub",
    description:
      "Hub Indonesia Timur dari Sultan Hasanuddin (UPG). Disambungkan ke Maluku, Papua, dan Sulawesi melalui jadwal harian.",
    image: img("photo-1598935898639-81586f7d2129"),
    popularRoutes: [
      { from: "Jakarta", to: "Makassar", sla: "Same day" },
      { from: "Makassar", to: "Jayapura", sla: "Next day" },
      { from: "Makassar", to: "Ambon", sla: "Next day" },
    ],
  },
  {
    slug: "ambon",
    city: "Ambon",
    code: "AMQ",
    region: "Papua Maluku",
    x: 800,
    y: 305,
    description:
      "Pengiriman ke Maluku dari bandara Pattimura. Kuat untuk perikanan dan ritel khusus.",
    image: img("photo-1573108037329-37aa6b178bb3"),
    popularRoutes: [
      { from: "Makassar", to: "Ambon", sla: "Next day" },
      { from: "Jakarta", to: "Ambon", sla: "2 hari" },
    ],
  },
  {
    slug: "jayapura",
    city: "Jayapura",
    code: "DJJ",
    region: "Papua Maluku",
    x: 920,
    y: 280,
    description:
      "Endpoint Indonesia Timur dari bandara Sentani. Layanan tetap reguler untuk distribusi consumer goods, alat berat, dan project cargo.",
    image: img("photo-1605638586324-bb53dec1a6e3"),
    popularRoutes: [
      { from: "Jakarta", to: "Jayapura", sla: "Next day" },
      { from: "Makassar", to: "Jayapura", sla: "Next day" },
    ],
  },
  {
    slug: "biak",
    city: "Biak",
    code: "BIK",
    region: "Papua Maluku",
    x: 870,
    y: 250,
    description:
      "Cabang Papua untuk muatan reguler dan project cargo, terutama sektor energi dan perikanan.",
    image: img("photo-1572276596237-5db2c3e16c5d"),
    popularRoutes: [
      { from: "Makassar", to: "Biak", sla: "Next day" },
      { from: "Jayapura", to: "Biak", sla: "Same day" },
    ],
  },
];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
