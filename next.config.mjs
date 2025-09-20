/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'exemple.com',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  
  // serverActions est maintenant une option de premier niveau
  serverActions: true, 
};

export default nextConfig;