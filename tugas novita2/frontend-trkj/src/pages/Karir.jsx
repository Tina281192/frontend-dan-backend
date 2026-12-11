import { useEffect, useState } from 'react';
import Card from '../components/Card';

export default function Karir() {
  const [lowongan, setLowongan] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/karir')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data karir');
        return res.json();
      })
      .then((data) => setLowongan(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const lowonganTersaring = lowongan.filter((l) => {
    const q = kataKunci.toLowerCase();
    return (
      l.posisi.toLowerCase().includes(q) ||
      l.perusahaan.toLowerCase().includes(q)
    );
  });

  if (loading) return <p>Memuat...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h2 className="page-title">Informasi Karir & Lowongan</h2>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Cari berdasarkan posisi atau perusahaan..."
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          style={{ padding: '8px 12px', width: '100%', maxWidth: '400px' }}
        />
      </div>

      <div className="card-grid">
        {lowonganTersaring.length > 0 ? (
          lowonganTersaring.map((l, index) => (
            <Card key={index} title={l.posisi} subtitle={`${l.perusahaan} - ${l.lokasi}`}>
              <p>Batas Pendaftaran: {l.batas_waktu}</p>
            </Card>
          ))
        ) : (
          <p>Lowongan tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}