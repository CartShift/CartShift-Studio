import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';
import { fileURLToPath } from 'url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)));

const withNextIntl = createNextIntlPlugin();


/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: projectRoot,
  // Keep serverless Chromium outside the Turbopack server bundle so its
  // package-relative binary lookup remains valid at runtime.
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],
  // Chromium resolves its Brotli-packed binaries dynamically, so Next's
  // static tracer cannot reliably discover them. Explicitly include the
  // package for the CV renderer function, including pnpm's virtual-store path.
  outputFileTracingIncludes: {
    '/api/cv/render': [
      './node_modules/@sparticuz/chromium/**/*',
      './node_modules/.pnpm/@sparticuz+chromium@*/node_modules/@sparticuz/chromium/**/*',
    ],
  },
  turbopack: {
    root: projectRoot,
  },
  experimental: {
    optimizePackageImports: ['framer-motion'],
    // Content-heavy blog prerenders can otherwise oversubscribe each export worker.
    staticGenerationMaxConcurrency: 4,
  },
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    localPatterns: [
      {
        pathname: '/images/**',
      },
    ],
  },
  poweredByHeader: false,

  // Phase 12 (2026-12-23): personal portfolio moved to yotamfaraggi.com
  // with clean URLs (English unprefixed, Hebrew under /he). Permanent
  // redirects preserve query strings; agency routes are untouched.
  async redirects() {
    const dest = 'https://yotamfaraggi.com';
    return [
      { source: '/yotam', destination: dest + '/', permanent: true },
      { source: '/yotam/:path*', destination: dest + '/:path*', permanent: true },
      { source: '/en/yotam', destination: dest + '/', permanent: true },
      { source: '/en/yotam/:path*', destination: dest + '/:path*', permanent: true },
      { source: '/he/yotam', destination: dest + '/he', permanent: true },
      { source: '/he/yotam/:path*', destination: dest + '/he/:path*', permanent: true },
      { source: '/de/yotam/:path*', destination: dest + '/:path*', permanent: true },
      { source: '/en/portfolio/:slug', destination: dest + '/work/:slug', permanent: true },
      { source: '/he/portfolio/:slug', destination: dest + '/he/work/:slug', permanent: true },
      { source: '/portfolio', destination: dest + '/work', permanent: true },
      { source: '/portfolio/:slug', destination: dest + '/work/:slug', permanent: true },
      { source: '/cv', destination: dest + '/experience', permanent: true },
      { source: '/cv-v2', destination: dest + '/experience', permanent: true },
      { source: '/en/cv', destination: dest + '/experience', permanent: true },
      { source: '/he/cv', destination: dest + '/he/experience', permanent: true },
      { source: '/portfolio-v2', destination: dest + '/', permanent: true },
      { source: '/portfolio-v5', destination: dest + '/', permanent: true },
      { source: '/portfolio-v5/:path*', destination: dest + '/:path*', permanent: true },
      { source: '/cv/:file.pdf', destination: dest + '/cv/:file.pdf', permanent: true },
      { source: '/api/cv/render', destination: dest + '/api/cv/render', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
        ],
      },
    ];
  },
  reactStrictMode: true,
  typescript: {
    // Keep full-project type diagnostics in the editor/dev server, but avoid
    // checking tests and tooling while producing the deployed application.
    // The production config inherits all strict compiler options.
    ignoreBuildErrors: false,
    tsconfigPath: process.env.NODE_ENV === 'production' ? 'tsconfig.build.json' : 'tsconfig.json',
  },
};

export default withNextIntl(nextConfig);
