import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/Beranda';
import Dosen from './pages/Dosen';
import Berita from './pages/Berita';
import Karir from './pages/Karir';
import Pedoman from './pages/Pedoman';
import PendaftaranProposal from './pages/PendaftaranProposal';
import PendaftaranSidangAkhir from './pages/PendaftaranSidangAkhir';
import SidangTutup from './pages/SidangTutup';
import Yudisium from './pages/Yudisium';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/dosen" element={<Dosen />} />
            <Route path="/berita" element={<Berita />} />
            <Route path="/karir" element={<Karir />} />
            <Route path="/tugas-akhir/pedoman" element={<Pedoman />} />
            <Route path="/tugas-akhir/pendaftaran-proposal" element={<PendaftaranProposal />} />
            <Route path="/tugas-akhir/pendaftaran-sidang-akhir" element={<PendaftaranSidangAkhir />} />
            <Route path="/tugas-akhir/sidang-tutup" element={<SidangTutup />} />
            <Route path="/tugas-akhir/yudisium" element={<Yudisium />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}