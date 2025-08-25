/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: []
  },
  env: {
    SMARTTHINGS_API_URL: 'https://api.smartthings.com/v1/devices',
    SMARTTHINGS_ACCESS_TOKEN: process.env.SMARTTHINGS_ACCESS_TOKEN || 'da74a833-3c3f-4be4-ad10-bc0ea406dc79'
  }
}

module.exports = nextConfig