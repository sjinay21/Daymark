const nextConfig = {

  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css", }, }},
  async rewrites() {
    const backendApiUrl = process.env.BACKEND_API_URL;
    if (!backendApiUrl) {
      return [];
    }

    return [{ source: "/api/:path*", destination: `${backendApiUrl.replace(/\/$/, "")}/:path*`, }];
  },
};

export default nextConfig;
