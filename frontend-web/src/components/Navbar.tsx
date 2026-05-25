// src/components/Navbar.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fungsi untuk menutup menu mobile saat link diklik
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand */}
          <div className="shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-md">
              O
            </div>
            <Link href="/" className="font-extrabold text-2xl text-slate-900 tracking-tight">
              OTW<span className="text-blue-600">.</span>
            </Link>
          </div>

          {/* Desktop Menu (Hidden di Mobile) */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
              Beranda
            </Link>
            <Link href="#services" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
              Daftar Harga
            </Link>
            <Link href="#order-section" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
              Cara Pesan
            </Link>
            <a 
              href="#order-section" 
              className="bg-slate-900 hover:bg-blue-600 text-white text-sm font-bold px-6 py-2.5 rounded-full transition-all shadow-md"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Hamburger Button untuk Mobile */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-blue-600 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown dengan Animasi Buka/Tutup */}
      <div 
        className={`md:hidden absolute w-full bg-white border-b border-slate-200 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-100 opacity-100 py-4' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="px-6 flex flex-col space-y-4">
          <Link href="/" onClick={closeMenu} className="block text-base font-semibold text-slate-700 hover:text-blue-600">
            Beranda
          </Link>
          <Link href="#services" onClick={closeMenu} className="block text-base font-semibold text-slate-700 hover:text-blue-600">
            Daftar Harga
          </Link>
          <Link href="#order-section" onClick={closeMenu} className="block text-base font-semibold text-slate-700 hover:text-blue-600">
            Cara Pesan
          </Link>
          <a 
            href="#order-section" 
            onClick={closeMenu}
            className="block w-full text-center bg-blue-600 text-white font-bold py-3 rounded-xl mt-4 shadow-md"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </nav>
  );
}