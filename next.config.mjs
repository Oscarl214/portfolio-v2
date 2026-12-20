/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'newportv2.s3.us-east-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'portfolioprojectsol.s3.us-east-2.amazonaws.com',
      },
    ],
  },
};

import withVideos from 'next-videos';

export default withVideos(nextConfig);
