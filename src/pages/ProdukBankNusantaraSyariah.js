import React from 'react';
import { Link } from 'react-router-dom';
import './ProdukBankNusantaraSyariah.css';

const ProdukBankNusantaraSyariah = () => {
  const categories = [
    {
      title: 'Pendanaan',
      items: [
        {
          name: 'NuSa MABRUR iB',
          description: 'Tabungan Umrah: solusi mudah untuk perjalanan ibadah yang terencana.',
          categoryParam: 'PENDANAAN',
          scrollToId: 7
        },
        {
          name: 'NuSa PRIORITY iB',
          description: 'Rasakan layanan eksklusif, kemudahan transaksi premium, dan kenyamanan pengelolaan dana berbasis syariah.',
          categoryParam: 'PENDANAAN',
          scrollToId: 10
        }
      ]
    },
    {
      title: 'Pembiayaan',
      items: [
        {
          name: 'NuSa UMKM iB',
          description: 'Pembiayaan UMKM yang memudahkan Anda mengembangkan usaha dengan modal aman dan terjangkau.',
          categoryParam: 'PEMBIAYAAN',
          scrollToId: 1
        },
        {
          name: 'NuSa GRIYA iB',
          description: 'Bawa keluarga ke hunian terbaik melalui pembiayaan yang aman dan terjangkau.',
          categoryParam: 'PEMBIAYAAN',
          scrollToId: 5
        }
      ]
    },
    {
      title: 'Jasa & Layanan',
      items: [
        {
          name: 'NuSa SAFE iB',
          description: 'Lindungi barang berharga Anda dengan Safe Deposit Box yang aman dan terjaga.',
          categoryParam: 'JASA & LAYANAN',
          scrollToId: 13
        },
        {
          name: 'NuSa DANA iB',
          description: 'Nikmati kemudahan transaksi, kenyamanan pengelolaan dana, dan ketenangan karena semuanya halal.',
          categoryParam: 'JASA & LAYANAN',
          scrollToId: 11
        }
      ]
    }
  ];

  return (
    <div className="nusa-products-container">
      <div className="nusa-content-layer">
        {/* Hero Section */}
        <section className="nusa-hero-section">
          <div className="nusa-hero-content">
            <h1 className="nusa-hero-title">Produk Unggulan Bank Nusantara Syariah</h1>
            <p className="nusa-hero-subtitle">Produk best seller yang paling banyak dipilih nasabah untuk pendanaan, pembiayaan, serta jasa & layanan.</p>
            <div className="nusa-hero-actions">
              <button className="nusa-hero-cta" onClick={() => {
                const productsSection = document.querySelector('.nusa-featured-section');
                if (productsSection) {
                  productsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}>Lihat Produk Unggulan</button>
              <button className="nusa-hero-secondary" onClick={() => {
                const footer = document.querySelector('footer');
                if (footer) {
                  footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}>Hubungi Kami</button>
            </div>
          </div>
        </section>

        {/* Featured Products by Category */}
        <section className="nusa-featured-section">
          <div className="nusa-section-container">
            <h2 className="nusa-section-title">Produk Best Seller</h2>
            <p className="nusa-section-subtitle">Disusun Rapi per kategori tanpa problem, fokus pada kemudahan membaca dan kenyamanan nasabah.</p>

            <div className="nusa-featured-grid">
              {categories.map((category, catIdx) => (
                <div key={catIdx} className="nusa-featured-column">
                  <h3 className="nusa-featured-category-title">{category.title}</h3>
                  <ul className="nusa-featured-list">
                    {category.items.map((item, idx) => {
                      const query = new URLSearchParams();
                      if (item.categoryParam) {
                        query.set('category', item.categoryParam);
                      }
                      if (item.scrollToId) {
                        query.set('scrollTo', String(item.scrollToId));
                      }

                      return (
                        <li key={idx} className="nusa-featured-item">
                          <Link
                            to={`/products?${query.toString()}`}
                            className="nusa-check-item"
                            aria-label={`Produk ${item.name}`}
                          >
                            <span className="nusa-check-icon" aria-hidden="true"></span>
                            <span className="nusa-check-text">
                              <span className="nusa-check-name">{item.name}</span>
                              <span className="nusa-check-desc">{item.description}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Back Button */}
        <section className="nusa-advantages-section">
          <div className="nusa-section-container">
            <div className="nusa-advantages-grid">
              <div className="nusa-advantage-card">
                <div className="nusa-advantage-icon">
                  
                </div>
                <h3>Kembali?</h3>
                <Link
                  to="/knowledge-bank-syariah"
                  className="nusa-cta"
                  style={{ textDecoration: 'none', display: 'inline-block', marginTop: '1rem' }}
                >
                  Kembali ke Pengetahuan Bank Syariah
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProdukBankNusantaraSyariah;
