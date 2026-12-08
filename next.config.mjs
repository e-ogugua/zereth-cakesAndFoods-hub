/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimized for Vercel deployment
  images: {
    domains: ['zereth-cakes-hub.vercel.app'],
    formats: ['image/webp', 'image/avif'],
    // Optimize images more aggressively
    // Enable device sizes for better responsive loading
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Enable image optimization for local images
    unoptimized: false,
  },
  // Enable experimental features for better performance
  experimental: {
    optimizeCss: false, // Disabled to avoid build issues
    // Enable optimizePackageImports for better tree shaking
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  // Production optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

export default nextConfig
