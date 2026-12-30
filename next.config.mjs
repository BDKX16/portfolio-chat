/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Los enlaces al CV anterior llevan al actual
  async redirects() {
    return [
      {
        source: "/XavierGalarretaCV_05-01-2026.pdf",
        destination: "/XavierGalarretaCV_12-2026.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
