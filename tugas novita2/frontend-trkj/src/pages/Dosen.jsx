import { useEffect, useState } from 'react';
import Card from '../components/Card';

export default function Dosen() {
  const [daftarDosen, setDaftarDosen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/dosen')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data dosen');
        return res.json();
      })
      .then((data) => setDaftarDosen(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h2 className="page-title">Daftar Dosen TRKJ</h2>
      <div className="card-grid">
        {daftarDosen.map((d, index) => (
          <Card key={index} title={d.nama} subtitle={d.bidang}>
            <p>Email: {d.email}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}