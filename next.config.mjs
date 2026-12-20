/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/committees/early-wwii-europe', destination: '/committees/ad-hoc', permanent: false }];
  },
};
export default nextConfig;
