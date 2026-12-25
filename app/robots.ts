import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// Paths no crawler should index, repeated in every named group because a
// named group is not bound by the wildcard group's disallow rules.
const privatePaths = [
  '/api/',
  '/portal/',
  '/_next/',
  '/admin/',
  '/he/admin/',
  '/en/admin/',
  '/auth/',
];

// AI search crawlers decide whether CartShift can be cited in AI answers.
// User-triggered fetchers let an agent a person sent read the site.
// Training crawlers stay allowed, as before; blocking them is a separate
// decision and would not affect AI search visibility.
const aiCrawlers = [
  'OAI-SearchBot',
  'PerplexityBot',
  'Claude-SearchBot',
  'ChatGPT-User',
  'Perplexity-User',
  'Claude-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-Web',
  'Google-Extended',
  'CCBot',
  'anthropic-ai',
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cart-shift.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          ...privatePaths,
          '/*?utm_*',
          '/*?fbclid=*',
          '/*?gclid=*',
          '/*?msclkid=*',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: privatePaths,
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: privatePaths,
      },
      ...aiCrawlers.map(userAgent => ({
        userAgent,
        allow: '/',
        disallow: privatePaths,
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
