/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  compiler: {
    styledComponents: true,
  },
  transpilePackages: ["lumishade-ui"],
};

export default nextConfig;
