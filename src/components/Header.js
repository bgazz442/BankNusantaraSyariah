import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDropdown = () => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    if (isMobile) {
      // Di mobile: ketika menu utama sedang terbuka, biarkan dropdown tetap terbuka
      // sehingga user tidak perlu bolak-balik mengetuk tombol More.
      setIsDropdownOpen(prev => {
        // Jika menu belum dibuka, izinkan toggle normal agar pengguna tetap bisa
        // membuka/tutup secara eksplisit.
        if (!isMenuOpen) return !prev;
        // Jika menu sudah terbuka, paksa tetap true.
        return true;
      });
      return;
    }

    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  const toggleMenu = () => {
    const next = !isMenuOpen;
    setIsMenuOpen(next);

    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile) {
      // Di mobile: ketika panel nav dibuka, otomatis buka dropdown More.
      // Ketika panel nav ditutup, ikut tutup dropdown.
      setIsDropdownOpen(next);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const menu = [
    { name: "Beranda", href: "/" },
    { name: "Produk", href: "/products" },
    { name: "Tentang Kami", href: "/vision-mission" },
    { name: "Kontak", href: "/about-contact" },
  ];

  const moreMenu = [
    { name: "Pengetahuan Umum Bank Syariah", href: "/knowledge-bank-syariah" },
    { name: "Perbedaan Bank Syariah Dan bank konvensional", href: "/difference-bank-syariah" },
    { name: "Perbedaan Bunga dan bagin hasil", href: "/difference-bunga-bagi-hasil" },
    { name: "Produk bank nusantara syariah", href: "/produk-bank-nusantara-syariah" },
    { name: "PROFIL PERUSAHAAN", href: "/profil-bank" },
  ];

  return (
    <nav className="navbar">
      {(isMenuOpen || isDropdownOpen) && (
        <div
          className="nav-overlay"
          onClick={() => { closeMenu(); closeDropdown(); }}
        />
      )}
      <div className="nav-container">
        {/* LOGO */}
        <Link to="/" className="nav-logo-link">
          <img src="/images/logo-bank-nusantara-transparent.png" alt="Bank Nusantara Syariah Logo" className="nav-logo-img" />
          <span className="nav-logo-text">BANK NUSANTARA SYARIAH</span>
        </Link>

        {/* Separator */}
        <span className="separator"></span>

        {/* MENU LIST */}
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {menu.map((item, i) => (
            <Link
              key={i}
              to={item.href}
              className={`nav-link ${location.pathname === item.href ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {item.name}
            </Link>
          ))}

          {/* MORE DROPDOWN */}
          <div className={`dropdown ${isDropdownOpen ? 'open' : ''}`}>
            <button onClick={toggleDropdown} className="more-button">
              More
            </button>
            <ul className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}>
              {moreMenu.map((item, i) => (
                <li key={i}>
                  <Link to={item.href} onClick={() => { closeDropdown(); closeMenu(); }}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* HAMBURGER MENU */}
        <div className="hamburger" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Header;
