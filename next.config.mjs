/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
    NEXT_PUBLIC_HOME_VALUE_CALCULATOR_API:
      process.env.HOME_VALUE_CALCULATOR_API,
  },
};

export default nextConfig;
