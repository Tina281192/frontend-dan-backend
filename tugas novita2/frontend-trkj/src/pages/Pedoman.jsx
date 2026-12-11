import { useEffect, useState } from 'react';
import Card from '../components/Card';

export default function Pedoman() {
  const [pedoman, setPedoman] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/pedoman')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data pedoman');
        return res.json();
      })
      .then((data) => setPedoman(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h2 className="page-title">Pedoman Tugas Akhir</h2>
      {pedoman && (
        <Card title={pedoman.judul} subtitle="Dokumen Resmi Prodi TRKJ">
          <p>{pedoman.isi}</p>
          {pedoman.link_unduh && (
            <p>
              <a href={pedoman.link_unduh} target="_blank" rel="noreferrer">
                Unduh Pedoman (PDF)
              </a>
            </p>
          )}
        </Card>
      )}
    </div>
  );
}