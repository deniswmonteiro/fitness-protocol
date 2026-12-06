/** @type {import('next').NextConfig} */

const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

const nextConfig = phase => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    reactStrictMode: true,
    turbopack: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
    },
    webpack(config) {
      const fileLoaderRule = config.module.rules.find(rule => rule.test?.test?.(".svg"));

      if (fileLoaderRule) {
        config.module.rules.push(
          {
            ...fileLoaderRule,
            test: /\.svg$/i,
            resourceQuery: /url/,
          },
          {
            test: /\.svg$/i,
            issuer: /\.[jt]sx?$/,
            resourceQuery: { not: /url/ },
            use: ["@svgr/webpack"],
          }
        );

        fileLoaderRule.exclude = /\.svg$/i;
      }

      return config;
    },
    env: isDev
      ? {
          NEXTAUTH_URL: "http://localhost:3000",
          NEXTAUTH_SECRET: "N6rmb+F34RR7AGT3EiNSBhu4/H17BRVF9XVwm4JtbAg=",
          DB_USERNAME: "deniswmonteiro",
          DB_PASSWORD: "woftam-corMat-1pipna",
          DB_NAME: "fitness-protocol-db",
        }
      : {
          NEXTAUTH_URL: "https://fitnessprotocol.vercel.app",
          NEXTAUTH_SECRET: "EmvuPP8SCub18UsakDdCn9NHGzNzKB9yKgyvdx0cwz4=",
          DB_USERNAME: "deniswmonteiro",
          DB_PASSWORD: "woftam-corMat-1pipna",
          DB_NAME: "fitness-protocol-db",
        },
  };
};

module.exports = nextConfig;
