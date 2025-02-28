/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
    NEXT_PUBLIC_HOME_VALUE_CALCULATOR_API:
      process.env.HOME_VALUE_CALCULATOR_API,
    NEXT_PUBLIC_HARVAST_API: process.env.HARVAST_API,
    NEXT_PUBLIC_REPLIERS_API: process.env.REPLIERS_API,
    NEXT_PUBLIC_REPLIERS_API_KEY: process.env.REPLIERS_API_KEY,
    NEXT_PUBLIC_REPLIERS_IMAGE_URL: process.env.REPLIERS_IMAGE_URL,
    NEXT_PUBLIC_DATABASE_URL: process.env.DATABASE_URL,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  },
  images: {
    remotePatterns: [
      {
        hostname: "www.gravatar.com",
      },
      {
        hostname: "complego.com",
      },
      {
        hostname: "jolliprop-bucket-dev.s3.us-west-2.amazonaws.com",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
