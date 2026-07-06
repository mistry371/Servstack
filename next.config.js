/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Disable caching completely for development
  onDemandEntries: {
    maxInactiveAge: 0,
    pagesBufferLength: 0,
  },
  // Force fresh builds
  generateBuildId: async () => {
    return 'build-' + Date.now()
  },
}

module.exports = nextConfig
