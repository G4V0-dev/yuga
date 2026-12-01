/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/yuga",
  assetPrefix: "/yuga/",
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
