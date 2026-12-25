import { Metadata } from 'next';
import { germanMarketingEnabled, isGermanMarketingPath } from '@/lib/i18n/german-routes';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cart-shift.com';
const defaultOgImage = `${siteUrl}/images/og-default.png`;
type Locale = 'en' | 'he' | 'de';

const localePathPattern = /^\/(en|he|de)(?:\/|$)/;

function toAbsoluteAssetUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  return `${siteUrl}${url.startsWith('/') ? url : `/${url}`}`;
}

function getImageMimeType(url: string): string {
  if (/\.webp(?:$|\?)/i.test(url)) return 'image/webp';
  if (/\.jpe?g(?:$|\?)/i.test(url)) return 'image/jpeg';
  return 'image/png';
}

export function toAbsoluteLocalizedUrl(url?: string, locale: Locale = 'en'): string {
  const rawUrl = url?.trim() || '/';

  if (/^https?:\/\//i.test(rawUrl)) {
    return rawUrl;
  }

  if (rawUrl === '#' || rawUrl.startsWith('#')) {
    return `${siteUrl}/${locale}`;
  }

  const path = rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`;

  if (path === '/') {
    return `${siteUrl}/${locale}`;
  }

  if (localePathPattern.test(path)) {
    return `${siteUrl}${path}`;
  }

  return `${siteUrl}/${locale}${path}`;
}

export interface SEOConfig {
  title: string;
  description: string;
  url?: string;
  image?: string;
  socialImage?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  keywords?: string[];
  noindex?: boolean;
}

export function generateMetadata(config: SEOConfig, locale?: Locale): Metadata {
  const imageUrl = toAbsoluteAssetUrl(config.socialImage || config.image) || defaultOgImage;
  const rawPath = config.url?.replace(siteUrl, '').replace(/^\/(en|he|de)(?=\/|$)/, '') || '';
  const pathOnly = rawPath === '/' ? '' : rawPath;
  const currentLocale = locale || 'en';
  const hasGermanAlternative = germanMarketingEnabled() && isGermanMarketingPath(pathOnly || '/');
  const canonicalUrl = `${siteUrl}/${currentLocale}${pathOnly}`;

  const alternates: Metadata['alternates'] = {
    canonical: canonicalUrl,
    languages: {
      en: `${siteUrl}/en${pathOnly}`,
      he: `${siteUrl}/he${pathOnly}`,
      ...(hasGermanAlternative ? { de: `${siteUrl}/de${pathOnly}` } : {}),
      'x-default': `${siteUrl}/en${pathOnly}`,
    },
  };

  return {
    // Next.js appends the layout title template to strings. Preserve branded titles
    // as absolute so pages already naming CartShift do not duplicate the brand.
    title: /CartShift/i.test(config.title) ? { absolute: config.title } : config.title,
    description: config.description,
    keywords: config.keywords,
    robots: config.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: config.title,
      description: config.description,
      url: canonicalUrl,
      siteName: 'CartShift Studio',
      locale: currentLocale === 'he' ? 'he_IL' : currentLocale === 'de' ? 'de_DE' : 'en_US',
      alternateLocale: (['en_US', 'he_IL', ...(hasGermanAlternative ? ['de_DE'] : [])] as string[]).filter(
        code => code !== (currentLocale === 'he' ? 'he_IL' : currentLocale === 'de' ? 'de_DE' : 'en_US')
      ),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: config.title,
          type: getImageMimeType(imageUrl),
        },
      ],
      type: config.type || 'website',
      ...(config.publishedTime && { publishedTime: config.publishedTime }),
      ...(config.modifiedTime && { modifiedTime: config.modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: [imageUrl],
      creator: '@cartshiftstudio',
      site: '@cartshiftstudio',
    },
    alternates,
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteUrl}/#organization`,
    name: 'CartShift Studio',
    alternateName: 'CartShift',
    email: 'hello@cart-shift.com',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/apple-touch-icon.png`,
      width: 152,
      height: 152,
    },
    image: `${siteUrl}/images/og-default.png`,
    description:
      'Small e-commerce development studio improving existing Shopify stores, especially Hebrew and RTL storefronts for Israeli merchants: product pages, speed, B2B and wholesale flows, inventory sync and technical SEO. Start with a free human store review.',
    foundingDate: '2024',
    slogan: 'Bold eCommerce Solutions Built for Your Vision',
    knowsAbout: [
      'Shopify Development',
      'Hebrew RTL e-commerce',
      'Shopify B2B and wholesale',
      'WordPress Development',
      'E-commerce Solutions',
      'Custom Theme Development',
      'Store Migration',
      'Inventory synchronization',
      'Performance Optimization',
      'SEO for E-commerce',
    ],
    areaServed: ['IL', 'DE'],
    availableLanguage: ['he', 'en'],
    founder: {
      '@type': 'Person',
      '@id': `${siteUrl}/#yotam`,
      name: 'Yotam Faraggi',
      jobTitle: 'Founder and lead developer, CartShift Studio',
      worksFor: { '@id': `${siteUrl}/#organization` },
      sameAs: [
        'https://www.linkedin.com/in/yotam-faraggi',
        'https://github.com/yotamon',
        'https://yotamfaraggi.com/',
      ],
    },
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Free store review in Hebrew',
        description:
          'Human review of a live store with 3 to 5 prioritized findings, no store access needed and no commitment.',
        price: '0',
        priceCurrency: 'ILS',
        url: `${siteUrl}/he/free-store-review`,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'E-commerce Development Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Shopify Development',
            description: 'Custom Shopify store development, themes, and apps',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'WordPress Development',
            description: 'Custom WordPress sites for content and publishing',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'E-commerce Migration',
            description: 'Seamless migration to Shopify or WordPress',
          },
        },
      ],
    },
    sameAs: [
      'https://twitter.com/cartshiftstudio',
      'https://linkedin.com/company/cartshift-studio',
      'https://github.com/CartShift',
      'https://www.facebook.com/cartshiftstudio',
      'https://www.instagram.com/cart.shift/',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hebrew', ...(germanMarketingEnabled() ? ['German'] : [])],
      url: `${siteUrl}/en/contact`,
    },
  };
}

export interface ServiceSchemaConfig {
  name: string;
  description: string;
  url?: string;
  image?: string;
  priceRange?: string;
  locale?: Locale;
  offers?: Array<{
    name: string;
    description: string;
    price?: string;
  }>;
}

export function generateServiceSchema(
  serviceName: string,
  description: string,
  config?: Partial<ServiceSchemaConfig>
) {
  const serviceUrl = toAbsoluteLocalizedUrl(config?.url || '/', config?.locale || 'en');

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/#service-${serviceName.toLowerCase().replace(/\s+/g, '-')}`,
    serviceType: serviceName,
    name: serviceName,
    description: description,
    url: serviceUrl,
    image: config?.image || `${siteUrl}/images/og-default.png`,
    provider: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'CartShift Studio',
      url: siteUrl,
    },
    areaServed: {
      '@type': 'GeoShape',
      name: 'Worldwide',
    },
    hasOfferCatalog: config?.offers
      ? {
          '@type': 'OfferCatalog',
          name: `${serviceName} Packages`,
          itemListElement: config.offers.map((offer, index) => ({
            '@type': 'Offer',
            '@id': `${siteUrl}/#offer-${index}`,
            name: offer.name,
            description: offer.description,
            ...(offer.price && { price: offer.price, priceCurrency: 'USD' }),
          })),
        }
      : undefined,
    ...(config?.priceRange && { priceRange: config.priceRange }),
  };
}

export function generateProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#professional-service`,
    name: 'CartShift Studio',
    url: siteUrl,
    image: `${siteUrl}/images/og-default.png`,
    description:
      'Expert Shopify & WordPress development agency specializing in custom e-commerce solutions',
    areaServed: 'Worldwide',
    serviceType: [
      'Web Development',
      'E-commerce Development',
      'Shopify Development',
      'WordPress Development',
    ],
    knowsAbout: [
      'Shopify',
      'WordPress',
      'E-commerce',
      'Web Development',
      'SEO',
      'Performance Optimization',
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Shopify Store Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'WordPress Site Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'E-commerce Migration',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Maintenance & Support',
        },
      },
    ],
  };
}

export interface SoftwareApplicationSchemaConfig {
  name: string;
  description: string;
  url?: string;
  operatingSystem?: string;
  applicationCategory?: string;
  locale?: Locale;
  offers?: {
    price: string;
    priceCurrency: string;
  };
}

export function generateSoftwareApplicationSchema(config: SoftwareApplicationSchemaConfig) {
  const appUrl = toAbsoluteLocalizedUrl(config.url || '/tools/store-analyzer', config.locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: config.name,
    description: config.description,
    applicationCategory: config.applicationCategory || 'BusinessApplication',
    operatingSystem: config.operatingSystem || 'Any',
    url: appUrl,
    provider: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'CartShift Studio',
    },
    offers: config.offers
      ? {
          '@type': 'Offer',
          price: config.offers.price,
          priceCurrency: config.offers.priceCurrency,
        }
      : undefined,
    featureList: [
      'Performance Analysis',
      'SEO Audit',
      'Product UX Review',
      'Cart & Checkout Analysis',
      'Trust Signal Assessment',
      'Mobile Responsiveness Check',
    ],
  };
}

export function generateArticleSchema(post: {
  title: string;
  description: string;
  date?: string;
  url: string;
  locale?: Locale;
  author?: string;
  category?: string;
  image?: string;
  socialImage?: string;
  modifiedDate?: string;
  wordCount?: number;
  readingTime?: number;
}) {
  const language = post.locale === 'he' ? 'he-IL' : post.locale === 'de' ? 'de-DE' : 'en-US';
  const articleUrl = toAbsoluteLocalizedUrl(post.url, post.locale || 'en');
  const imageUrl = toAbsoluteAssetUrl(post.socialImage || post.image) || defaultOgImage;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}/#article`,
    headline: post.title,
    description: post.description,
    ...(post.date && { datePublished: post.date }),
    ...((post.modifiedDate || post.date) && {
      dateModified: post.modifiedDate || post.date,
    }),
    author: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: post.author || 'CartShift Studio',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'CartShift Studio',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    inLanguage: language,
    copyrightHolder: {
      '@type': 'Organization',
      name: 'CartShift Studio',
    },
    ...(post.date && { copyrightYear: new Date(post.date).getFullYear() }),
    ...(post.category && { articleSection: post.category }),
    ...(post.wordCount && { wordCount: post.wordCount }),
    ...(post.readingTime && { timeRequired: `PT${post.readingTime}M` }),
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: 1200,
      height: 630,
    },
  };
}

export function generateHowToSchema(howTo: {
  name: string;
  description: string;
  totalTime?: string;
  estimatedCost?: { currency: string; value: string };
  steps: Array<{
    name: string;
    text: string;
    url?: string;
    image?: string;
  }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: howTo.name,
    description: howTo.description,
    ...(howTo.totalTime && { totalTime: howTo.totalTime }),
    ...(howTo.estimatedCost && {
      estimatedCost: {
        '@type': 'MonetaryAmount',
        currency: howTo.estimatedCost.currency,
        value: howTo.estimatedCost.value,
      },
    }),
    step: howTo.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.url && { url: step.url }),
      ...(step.image && {
        image: {
          '@type': 'ImageObject',
          url: step.image,
        },
      }),
    })),
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#localbusiness`,
    name: 'CartShift Studio',
    description: 'E-commerce development agency specializing in Shopify and WordPress solutions',
    url: siteUrl,
    image: `${siteUrl}/images/og-default.png`,
    // Do not invent a local business address or service radius; those require verified details.
    areaServed: 'Worldwide',
    knowsLanguage: ['English', 'Hebrew', ...(germanMarketingEnabled() ? ['German'] : [])],
  };
}

export function generateWebSiteSchema(locale?: Locale) {
  const localizedSiteUrl = `${siteUrl}/${locale || 'en'}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${localizedSiteUrl}/#website`,
    name: 'CartShift Studio',
    url: localizedSiteUrl,
    description:
      'Expert Shopify & WordPress development agency. Custom e-commerce stores, migrations, and optimization.',
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
    },
    inLanguage: ['en-US', 'he-IL', ...(germanMarketingEnabled() ? ['de-DE'] : [])],
    potentialAction: [
      {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${localizedSiteUrl}/blog?search={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
      {
        '@type': 'ReadAction',
        target: `${localizedSiteUrl}/blog`,
      },
    ],
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
  locale: Locale = 'en'
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteLocalizedUrl(item.url, locale),
    })),
  };
}

export function generateFAQPageSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateReviewSchema(
  reviews: Array<{
    author: string;
    text: string;
    rating: number;
    date?: string;
  }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CartShift Studio',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length,
      reviewCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map(review => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      reviewBody: review.text,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      ...(review.date && { datePublished: review.date }),
    })),
  };
}

export function generatePersonSchema(person: {
  name: string;
  jobTitle?: string;
  description?: string;
  url?: string;
  image?: string;
  sameAs?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    ...(person.jobTitle && { jobTitle: person.jobTitle }),
    ...(person.description && { description: person.description }),
    ...(person.url && { url: person.url }),
    ...(person.image && {
      image: {
        '@type': 'ImageObject',
        url: person.image.startsWith('http') ? person.image : `${siteUrl}${person.image}`,
      },
    }),
    ...(person.sameAs && person.sameAs.length > 0 && { sameAs: person.sameAs }),
    worksFor: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'CartShift Studio',
      url: siteUrl,
    },
  };
}

export function generateCollectionPageSchema(page: {
  name: string;
  description: string;
  url: string;
  locale?: Locale;
  items: Array<{
    name: string;
    url: string;
    description?: string;
  }>;
}) {
  const locale = page.locale || 'en';

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.name,
    description: page.description,
    url: toAbsoluteLocalizedUrl(page.url, locale),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: page.items.length,
      itemListElement: page.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: toAbsoluteLocalizedUrl(item.url, locale),
        ...(item.description && { description: item.description }),
      })),
    },
  };
}
