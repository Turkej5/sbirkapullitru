import type { NextConfig } from "next";

const PRESUNUTE_PULLITRY: [string, string][] = [
  ["pullitr-s-reliefem-krale", "gambrinus-13"],
  ["sklenice-bez-oznaceni-4", "rohozec-3"],
  ["sklenice-bez-oznaceni-6", "staropramen-11"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return PRESUNUTE_PULLITRY.map(([z, na]) => ({
      source: `/pullitr/${z}`,
      destination: `/pullitr/${na}`,
      permanent: true,
    })).concat({
      source: "/pullitr/sklenice-bez-oznaceni-9",
      destination: "/pivovar/gambrinus",
      permanent: true,
    });
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
      },
    ],
  },
};

export default nextConfig;
