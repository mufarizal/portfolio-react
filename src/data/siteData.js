// ============================================================
// SEMUA KONTEN WEB ADA DI FILE INI.
// Ubah teks / tambah project di sini saja, komponen otomatis ikut berubah.
// ============================================================

export const navLinks = [
  { id: "about", label: "Tentang" },
  { id: "experience", label: "Pengalaman" },
  { id: "projects", label: "Project" },
  { id: "skills", label: "Skill" },
  { id: "contact", label: "Kontak" },
];

export const profile = {
  name: "Ahmad Mufarizal Hammi",
  shortName: "Mufarizal",
  role: "IT Support & Web Developer",
  tagline:
    "Membangun aplikasi web, mengintegrasikan data perangkat, dan memastikan sistemnya berjalan di lapangan.",
  cvUrl: "/cv.pdf",
  about: [
    "Lulusan D3 Teknologi Informasi dengan pengalaman membangun aplikasi web lewat proyek individu, kerja tim, dan magang. Saya berminat pada backend, desain database, dan integrasi API.",
    "Pengalaman IT Support melengkapi sisi pengembangan: saya paham instalasi software, server, jaringan, dan cara menelusuri masalah langkah demi langkah.",
  ],
  areas: [
    {
      title: "Software development",
      items: [
        "Backend PHP & Laravel",
        "Database relasional (MySQL, PostgreSQL)",
        "Autentikasi berbasis role dan token",
        "REST API dan integrasi MQTT",
      ],
    },
    {
      title: "IT support & infrastruktur",
      items: [
        "Instalasi software enterprise di lokasi klien",
        "Setup server dan jaringan",
        "Troubleshooting hardware dan software",
        "Linux untuk kebutuhan sistem",
      ],
    },
  ],
};

// Kartu melayang di hero (isi contoh, bebas diganti)
export const heroChips = [
  { label: "Skor SAW", value: "V = 0,74", note: "Kategori Aman", speed: 0.14 },
  { label: "Device 0004", value: "33,0 °C", note: "Suhu terbaru", speed: 0.3 },
  { label: "MQTT", value: "3 detik", note: "Interval dashboard", speed: 0.2 },
];

export const experience = [
  {
    company: "PT Trimitra Nusantara Sakti",
    role: "Software & Hardware Installation Intern",
    period: "Agustus 2025 – Desember 2025",
    points: [
      "Mengembangkan integrasi IoT dengan backend serta website company profile untuk kebutuhan internal, promosi, dan perusahaan rekanan.",
      "Menginstal dan mengonfigurasi software enterprise di berbagai lokasi klien.",
      "Setup server, jaringan, dan infrastruktur IT, serta troubleshooting hardware dan software.",
      "Memberi dukungan teknis untuk implementasi dan pemeliharaan sistem.",
    ],
  },
];

export const projects = [
  {
    title: "EWS SMANSA v2",
    meta: "Tugas akhir individu",
    summary:
      "Aplikasi berbasis peran yang merangkum absensi, nilai, dan perilaku siswa menjadi skor SAW dan kategori prioritas. Hasil AI (Gemini) ditampilkan sebagai hipotesis yang perlu ditinjau guru.",
    stack: [
      "Laravel",
      "PostgreSQL",
      "Blade",
      "Tailwind CSS",
      "Chart.js",
      "Gemini API",
    ],
    flow: ["Data sekolah", "SAW", "Prioritas", "Gemini AI"],
    links: [
      {
        label: "Kode di GitHub",
        href: "https://github.com/mufarizal/ews-smansa-v2",
      },
    ],
  },
  {
    title: "CMSStaging: IoT Monitoring",
    meta: "Proyek magang, Nov–Des 2025",
    summary:
      "Dashboard untuk memantau arus listrik, suhu, dan kelembapan dari beberapa perangkat. Data masuk lewat MQTT, tersimpan sebagai riwayat, bisa difilter, dan diekspor ke Excel.",
    stack: ["Laravel", "PostgreSQL", "MQTT", "ApexCharts", "Tailwind CSS"],
    flow: ["Sensor IoT", "MQTT", "Laravel", "PostgreSQL", "Dashboard"],
    links: [
      {
        label: "Kode di GitHub",
        href: "https://github.com/mufarizal/iot-panel-v2",
      },
    ],
  },
  {
    title: "Ayumi Nihonggo Gakkou",
    meta: "Tim 2 developer",
    summary:
      "Sistem informasi internal lembaga pendidikan. Bagian saya: hak akses berbasis role, template tampilan per role, dan modul akademik (program, kelas, jadwal, pendaftaran, kegiatan, presensi).",
    stack: ["Laravel", "MySQL", "Laravel Breeze", "Blade", "Tailwind CSS"],
    links: [
      { label: "Aplikasi produksi", href: "https://freelancer.ayumi.co.id" },
    ],
    note: "Repository privat.",
  },
  {
    title: "Minori Student Admin",
    meta: "Tim 2 developer",
    summary:
      "Aplikasi pendataan siswa yang akan dan sudah berangkat ke Jepang. Saya berkontribusi di backend dan membuat fitur banner informasi kegiatan di dalam aplikasi.",
    stack: ["Laravel", "PHP", "MySQL", "REST API", "Git"],
    links: [],
    note: "Repository privat, bukti kontribusi tersedia di portofolio PDF.",
  },
  {
    title: "UMKM Registration & Lapak BIP",
    meta: "Dukungan aplikasi",
    summary:
      "Aplikasi pendaftaran peserta UMKM dan pengelolaan lapak per zona. Saya membantu integrasi WhatsApp Gateway, pengujian, dan penanganan kendala pada alur aplikasi.",
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "WhatsApp Gateway"],
    links: [],
    note: "Peran sebagai pendukung, bukan pengembang tunggal.",
  },
];

export const skills = {
  Backend: ["PHP", "Laravel", "MVC", "REST API", "MQTT"],
  Database: ["MySQL", "PostgreSQL"],
  Frontend: ["HTML", "CSS", "JavaScript", "Blade", "Tailwind CSS", "Bootstrap"],
  Tools: ["Git", "GitHub", "Postman", "Laravel Breeze"],
  Infrastruktur: ["Linux", "Server", "Jaringan"],
  "AI & sertifikasi": [
    "AI API",
    "BNSP Junior Web Developer",
    "DTS AI Beginner",
  ],
};

export const contact = {
  email: "ahmadmufaridzal@gmail.com",
  github: "https://github.com/mufarizal",
  linkedin: "https://linkedin.com/in/ahmad-mufarizal-hammi-70a909299",
};
