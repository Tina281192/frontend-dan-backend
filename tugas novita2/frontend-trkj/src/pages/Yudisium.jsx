import { useEffect, useState } from 'react';
import Card from '../components/Card';

export default function Yudisium() {
  const [yudisium, setYudisium] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/yudisium')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data yudisium');
        return res.json();
      })
      .then((data) => setYudisium(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h2 className="page-title">Informasi Yudisium</h2>
      {yudisium && (
        <Card
          title="Jadwal Yudisium Prodi TRKJ"
          subtitle={`Tanggal: ${yudisium.tanggal} | Tempat: ${yudisium.tempat}`}
        >
          <p><strong>Syarat Yudisium:</strong></p>
          {yudisium.syarat?.map((item, idx) => (
            <p key={idx}>- {item}</p>
          ))}
        </Card>
      )}
    </div>
  );
}