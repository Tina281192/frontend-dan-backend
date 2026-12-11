import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'pendaftaran.json');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Simulasi jeda 800ms agar tulisan "Memuat..." terlihat jelas di frontend
app.use((req, res, next) => {
  setTimeout(next, 800);
});

// Helper baca & tulis data pendaftaran ke file JSON
function bacaPendaftaran() {
  if (!fs.existsSync(DATA_FILE)) {
    const awal = { proposal: [], 'sidang-akhir': [], 'sidang-tutup': [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(awal, null, 2));
    return awal;
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function simpanPendaftaran(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Data contoh langsung di kode
const profilProdi = {
  nama_prodi: 'Teknologi Rekayasa Komputer dan Jaringan (TRKJ)',
  singkatan: 'TRKJ',
  deskripsi:
    'Program studi vokasi yang berfokus pada rekayasa sistem komputer, administrasi jaringan, keamanan siber, dan pengembangan infrastruktur TI.',
  akreditasi: 'Baik Sekali',
};

const daftarDosen = [
  {
    nama: 'Dr. Budi Santoso, M.Kom.',
    bidang: 'Jaringan Komputer & Keamanan Siber',
    email: 'budi.santoso@kampus.ac.id',
  },
  {
    nama: 'Rina Wijaya, S.T., M.T.',
    bidang: 'Sistem Terdistribusi & Cloud Computing',
    email: 'rina.wijaya@kampus.ac.id',
  },
  {
    nama: 'Agus Pratama, M.Cs.',
    bidang: 'Rekayasa Perangkat Lunak & Web Backend',
    email: 'agus.pratama@kampus.ac.id',
  },
];

const daftarBerita = [
  {
    judul: 'Workshop Keamanan Jaringan & Cloud untuk Mahasiswa TRKJ',
    tanggal: '2026-11-15',
    isi: 'Prodi TRKJ menyelenggarakan pelatihan praktik konfigurasi firewall dan deployment aplikasi berbasis cloud.',
  },
  {
    judul: 'Pendaftaran Seminar Proposal Tugas Akhir Semester Gasal',
    tanggal: '2026-11-28',
    isi: 'Mahasiswa tingkat akhir dapat mendaftarkan judul dan berkas seminar proposal melalui koordinator prodi.',
  },
];

const infoKarir = [
  {
    posisi: 'Junior Network Engineer',
    perusahaan: 'PT Nusantara Digital Infrastruktur',
    lokasi: 'Jakarta / Hybrid',
    batas_waktu: '2026-12-20',
  },
  {
    posisi: 'Backend Node.js Developer Intern',
    perusahaan: 'CV Karya Teknologi Mandiri',
    lokasi: 'Remote',
    batas_waktu: '2026-12-28',
  },
];

const pedomanTugasAkhir = {
  judul: 'Buku Pedoman Penyusunan Tugas Akhir Prodi TRKJ',
  isi: 'Memuat ketentuan format penulisan laporan, struktur bab, bimbingan, sidang tugas akhir, dan luaran proyek.',
  link_unduh: 'https://example.com/pedoman-tugas-akhir-trkj.pdf',
};

const infoYudisium = {
  tanggal: '2027-01-18',
  tempat: 'Aula Gedung Teknologi Lantai 3',
  syarat: [
    'Lulus seluruh mata kuliah wajib tanpa nilai E',
    'Telah menyelesaikan dan menyerahkan laporan tugas akhir yang disahkan',
    'Bebas tanggungan perpustakaan, laboratorium, dan administrasi keuangan',
  ],
};

// Route utama
app.get('/', (req, res) => {
  res.json({
    message: 'API Backend Sederhana Prodi TRKJ berjalan',
    endpoints: [
      'GET /api/profil',
      'GET /api/dosen',
      'GET /api/berita',
      'GET /api/karir',
      'GET /api/pedoman',
      'GET /api/yudisium',
      'POST /api/pendaftaran/proposal',
      'POST /api/pendaftaran/sidang-akhir',
      'POST /api/pendaftaran/sidang-tutup',
    ],
  });
});

// Endpoint GET
app.get('/api/profil', (req, res) => res.json(profilProdi));
app.get('/api/dosen', (req, res) => res.json(daftarDosen));
app.get('/api/berita', (req, res) => res.json(daftarBerita));
app.get('/api/karir', (req, res) => res.json(infoKarir));
app.get('/api/pedoman', (req, res) => res.json(pedomanTugasAkhir));
app.get('/api/yudisium', (req, res) => res.json(infoYudisium));

// Handler untuk POST pendaftaran
function prosesPendaftaran(jenis) {
  return (req, res) => {
    const body = req.body;

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({ message: 'Data pendaftaran tidak boleh kosong.' });
    }

    const db = bacaPendaftaran();
    const dataBaru = {
      id: Date.now(),
      jenis,
      ...body,
      waktu_daftar: new Date().toISOString(),
    };

    db[jenis].push(dataBaru);
    simpanPendaftaran(db);

    return res.status(201).json({
      message: `Pendaftaran ${jenis} berhasil disimpan!`,
      data: dataBaru,
    });
  };
}

// Endpoint POST pendaftaran (Tugas 3)
app.post('/api/pendaftaran/proposal', prosesPendaftaran('proposal'));
app.post('/api/pendaftaran/sidang-akhir', prosesPendaftaran('sidang-akhir'));
app.post('/api/pendaftaran/sidang-tutup', prosesPendaftaran('sidang-tutup'));

// Endpoint GET opsional untuk melihat data yang masuk
app.get('/api/pendaftaran', (req, res) => {
  res.json(bacaPendaftaran());
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});