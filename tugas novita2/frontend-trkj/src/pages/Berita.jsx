import { useEffect, useState } from 'react';
import Card from '../components/Card';

export default function Berita() {
  const [daftarBerita, setDaftarBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/berita')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data berita');
        return res.json();
      })
      .then((data) => setDaftarBerita(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h2 className="page-title">Berita Terkini</h2>
      <div className="card-grid">
        {daftarBerita.map((b, index) => (
          <Card key={index} title={b.judul} subtitle={b.tanggal}>
            <p>{b.isi}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}