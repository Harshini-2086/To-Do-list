const nextConfig = {
  turbopack: { root: process.cwd() },
  distDir: process.env.NEXT_BUILD_DIR || '.next',
};

export default nextConfig;
