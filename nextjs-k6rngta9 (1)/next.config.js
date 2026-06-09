/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/bracket',
        destination: '/app/bracket',
      },
      {
        source: '/leaderboard',
        destination: '/app/leaderboard',
      },
      {
        source: '/admin',
        destination: '/app/admin',
      },
    ]
  },
}

module.exports = nextConfig