import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Prodi TRKJ</Link>
      <ul className="nav-links">
        <li><Link to="/">Beranda</Link></li>
        <li><Link to="/dosen">Dosen</Link></li>
        <li><Link to="/berita">Berita</Link></li>
        <li><Link to="/karir">Karir</Link></li>
        <li
          className={`dropdown ${dropdownOpen ? 'open' : ''}`}
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button
            type="button"
            className="dropbtn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Tugas Akhir ▾
          </button>
          <div className="dropdown-content" onClick={() => setDropdownOpen(false)}>
            <Link to="/tugas-akhir/pedoman">Pedoman</Link>
            <Link to="/tugas-akhir/pendaftaran-proposal">Pendaftaran Proposal</Link>
            <Link to="/tugas-akhir/pendaftaran-sidang-akhir">Pendaftaran Sidang Akhir</Link>
            <Link to="/tugas-akhir/sidang-tutup">Sidang Tutup</Link>
            <Link to="/tugas-akhir/yudisium">Yudisium</Link>
          </div>
        </li>
      </ul>
    </nav>
  );
}