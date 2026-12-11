import { useState } from 'react';

export default function FormPendaftaran({ jenisPendaftaran }) {
  const [formData, setFormData] = useState({
    nama: '',
    nim: '',
    judul: '',
    dosenPembimbing: '',
  });
  const [mengirim, setMengirim] = useState(false);
  const [pesanSukses, setPesanSukses] = useState('');
  const [pesanError, setPesanError] = useState('');

  // Menentukan endpoint POST sesuai prop jenisPendaftaran
  const getEndpoint = () => {
    const jenis = jenisPendaftaran.toLowerCase();
    if (jenis.includes('proposal')) {
      return 'http://localhost:3000/api/pendaftaran/proposal';
    }
    if (jenis.includes('sidang akhir')) {
      return 'http://localhost:3000/api/pendaftaran/sidang-akhir';
    }
    return 'http://localhost:3000/api/pendaftaran/sidang-tutup';
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMengirim(true);
    setPesanSukses('');
    setPesanError('');

    try {
      const response = await fetch(getEndpoint(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || 'Gagal mengirim pendaftaran.');
      }

      setPesanSukses(hasil.message || 'Pendaftaran berhasil dikirim!');
      setFormData({
        nama: '',
        nim: '',
        judul: '',
        dosenPembimbing: '',
      });
    } catch (err) {
      setPesanError(err.message || 'Terjadi kesalahan saat menghubungi server.');
    } finally {
      setMengirim(false);
    }
  };

  return (
    <div className="form-box">
      <h3>Form {jenisPendaftaran}</h3>
      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <div className="form-group">
          <label>Nama Mahasiswa</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            required
          />
        </div>
        <div className="form-group">
          <label>NIM</label>
          <input
            type="text"
            name="nim"
            value={formData.nim}
            onChange={handleChange}
            placeholder="Masukkan NIM"
            required
          />
        </div>
        <div className="form-group">
          <label>Judul Tugas Akhir</label>
          <input
            type="text"
            name="judul"
            value={formData.judul}
            onChange={handleChange}
            placeholder="Masukkan judul tugas akhir"
            required
          />
        </div>
        <div className="form-group">
          <label>Dosen Pembimbing</label>
          <input
            type="text"
            name="dosenPembimbing"
            value={formData.dosenPembimbing}
            onChange={handleChange}
            placeholder="Masukkan nama dosen pembimbing"
            required
          />
        </div>
        <button type="submit" className="btn-submit" disabled={mengirim}>
          {mengirim ? 'Mengirim...' : 'Kirim'}
        </button>
      </form>

      {pesanSukses && (
        <div className="alert-success" style={{ marginTop: '1rem' }}>
          {pesanSukses}
        </div>
      )}

      {pesanError && (
        <div
          className="alert-error"
          style={{
            marginTop: '1rem',
            color: '#b91c1c',
            backgroundColor: '#fee2e2',
            padding: '10px 14px',
            borderRadius: '6px',
          }}
        >
          Error: {pesanError}
        </div>
      )}
    </div>
  );
}