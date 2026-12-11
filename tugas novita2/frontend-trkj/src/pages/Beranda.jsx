import Card from '../components/Card';

export default function Beranda() {
  return (
    <div>
      <h2 className="page-title">Beranda Prodi TRKJ</h2>
      <Card
        title="Teknologi Rekayasa Komputer dan Jaringan (TRKJ)"
        subtitle="Program Sarjana Terapan (D4)"
      >
        <p>
          Selamat datang di portal informasi akademik Program Studi Teknologi Rekayasa Komputer dan Jaringan.
          Program studi ini berfokus pada pengembangan infrastruktur jaringan, keamanan siber, komputasi awan, dan rekayasa sistem komputer.
        </p>
      </Card>
    </div>
  );
}