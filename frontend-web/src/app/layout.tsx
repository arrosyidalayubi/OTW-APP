import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Import komponen menggunakan relative path
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'OTW (On Tailor Way) | Jasa Vermak Panggilan',
  description: 'Solusi digitalisasi tukang vermak keliling. Panggil jasa vermak profesional ke rumah atau kosan Anda dengan harga transparan.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans`}>
        <Navbar />
        
        {/* pt-20 untuk memberi ruang pada fixed navbar */}
        <div className="pt-20 min-h-screen">
          {children} {/* <-- page.tsx akan otomatis dirender di dalam sini */}
        </div>

        <Footer />
      </body>
    </html>
  );
}