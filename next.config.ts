import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/proyectos/vehiculo-autonomo",
        destination: "/projects/autonomous-vehicle",
        permanent: true,
      },
      {
        source: "/proyectos/:slug",
        destination: "/projects/:slug",
        permanent: true,
      },
    ];
  },
};

export default config;
