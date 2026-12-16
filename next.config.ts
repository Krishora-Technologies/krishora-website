import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  outputFileTracingRoot: path.resolve(__dirname),
  allowedDevOrigins: ["192.168.1.33", "localhost"],
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.{glsl,vs,fs,vert,frag}": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "krishoratech.com",
          },
        ],
        destination: "https://www.krishoratech.com/:path*",
        permanent: true,
      },
      {
        source: "/blog/best-software-agency-in-mumbai",
        destination: "/ai-automation-agency-mumbai",
        permanent: true,
      },
      {
        source: "/blog/top-ai-consulting-services-mumbai",
        destination: "/ai-automation-agency-mumbai",
        permanent: true,
      },
      {
        source: "/blog/best-software-agency-in-thane",
        destination: "/ai-automation-agency-thane",
        permanent: true,
      },
      {
        source: "/blog/leading-ai-software-agency-maharashtra",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/best-llm-development-company-india",
        destination: "/llm-development-company-mumbai",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
