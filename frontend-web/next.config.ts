/** @type {import('next').NextConfig} */
const nextConfig = {
  // Mengatur agar Next.js menghasilkan build statis di folder /out
  output: 'export',
  
  // Wajib ditambahkan jika kamu menggunakan komponen <Image /> dari 'next/image'
  images: {
    unoptimized: true,
  },
};

export default nextConfig;