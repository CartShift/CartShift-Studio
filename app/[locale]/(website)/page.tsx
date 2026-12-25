import { Hero } from '@/components/sections/Hero';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { CaseStudiesTeaser } from '@/components/sections/CaseStudiesTeaser';
import { Testimonials } from '@/components/sections/Testimonials';
import { Process } from '@/components/sections/Process';
import { BlogTeaser } from '@/components/sections/BlogTeaser';
import { CTABanner } from '@/components/sections/CTABanner';
import { getAllPosts } from '@/lib/markdown';
import { toBlogPostSummary } from '@/lib/blog-summary';
import { getAllCaseStudies } from '@/lib/case-studies';
import {
  generateMetadata as genMeta,
  generateWebSiteSchema,
  generateProfessionalServiceSchema,
} from '@/lib/seo';
import { setRequestLocale } from 'next-intl/server';
import Script from 'next/script';
import { Link } from '@/i18n/navigation';
import type { Metadata } from 'next';

const identityCopy = {
  he: {
    heading: 'מי אנחנו, במשפט אחד',
    text: 'CartShift Studio הוא סטודיו קטן לפיתוח מסחר אלקטרוני. אנחנו משפרים חנויות Shopify פעילות, במיוחד חנויות בעברית ו-RTL בישראל: דפי מוצר שלא ממירים, חנות איטית, תהליכי B2B וסיטונאות, סנכרון מלאי ו-SEO טכני. מתחילים מבדיקת חנות חינם עם 3 עד 5 ממצאים מתועדפים, בלי גישה לחנות ובלי התחייבות. המחיר של עבודה נוספת נקבע אחרי הבדיקה, לפי היקף מוסכם מראש.',
    linkLabel: 'פיתוח Shopify בעברית ו-RTL',
  },
  en: {
    heading: 'Who we are, in one paragraph',
    text: 'CartShift Studio is a small e-commerce development studio. We improve existing Shopify stores, especially Hebrew and RTL storefronts for Israeli merchants: product pages that do not convert, slow stores, B2B and wholesale flows, inventory sync and technical SEO. We start with a free store review with 3 to 5 prioritized findings, no store access needed and no commitment. Further work is scoped and priced after the review, agreed in writing before it starts.',
    linkLabel: 'Hebrew and RTL Shopify development',
  },
  de: {
    heading: 'Wer wir sind, in einem Absatz',
    text: 'CartShift Studio ist ein kleines Studio für E-Commerce-Entwicklung. Wir verbessern bestehende Shopify-Shops, besonders hebräische RTL-Storefronts für Händler in Israel: Produktseiten, die nicht konvertieren, langsame Shops, B2B- und Großhandelsprozesse, Bestandssynchronisation und technisches SEO. Wir beginnen mit einer kostenlosen Shop-Prüfung mit 3 bis 5 priorisierten Befunden, ohne Shop-Zugang und ohne Verpflichtung. Weitere Arbeit wird nach der Prüfung im Umfang und Preis schriftlich vereinbart.',
    linkLabel: 'Shopify-Entwicklung auf Hebräisch und RTL',
  },
} as const;

function IdentitySection({ locale }: { locale: 'en' | 'he' | 'de' }) {
  const copy = identityCopy[locale];
  return (
    <section aria-labelledby="cartshift-identity" className="bg-background px-4 py-14 text-surface-900 dark:bg-surface-950 dark:text-white sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 id="cartshift-identity" className="text-2xl font-bold">{copy.heading}</h2>
        <p className="mt-4 text-lg leading-relaxed text-surface-600 dark:text-surface-300">{copy.text}</p>
        <Link href="/services/shopify-hebrew-rtl" className="mt-5 inline-block font-semibold text-primary-600 hover:text-primary-700">
          {copy.linkLabel}
        </Link>
      </div>
    </section>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isHe = locale === 'he';
  return genMeta(
    {
      title: locale === 'de'
        ? 'Partner für Shopify-Entwicklung und technisches SEO | CartShift Studio'
        : isHe
        ? 'שותף ל-Shopify ול-SEO טכני | CartShift Studio'
        : 'Shopify Development and SEO Partner | CartShift Studio',
      description: locale === 'de'
        ? 'CartShift Studio unterstützt E-Commerce-Teams mit Shopify-Entwicklung, technischem SEO, Migrationen, Performance-Optimierung und conversionorientierter Umsetzung auf Englisch und Hebräisch.'
        : isHe
        ? 'CartShift Studio עוזרת לצוותי ecommerce לצמוח דרך פיתוח Shopify, SEO טכני, מיגרציות, שיפור מהירות ואופטימיזציה ממוקדת המרות בעברית ובאנגלית.'
        : 'CartShift Studio helps ecommerce teams grow through Shopify development, technical SEO, migration support, speed optimization, and conversion-focused implementation in English and Hebrew.',
      url: '/',
      keywords: [
        ...(locale === 'de'
          ? ['Shopify-Entwicklung', 'technisches Shopify-SEO', 'Shopify-Migration', 'E-Commerce-Optimierung']
          : isHe
          ? [
              'קידום אתרי שופיפיי',
              'פיתוח שופיפיי',
              'SEO טכני לשופיפיי',
              'ייעוץ איקומרס',
              'סוכנות שופיפיי',
            ]
          : [
              'shopify development agency',
              'shopify seo partner',
              'technical seo for shopify',
              'shopify migration support',
              'ecommerce development',
              'conversion optimization agency',
              'hebrew shopify agency',
              'shopify consultants',
            ]),
      ],
    },
    locale as 'en' | 'he' | 'de'
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as 'en' | 'he' | 'de');
  const websiteSchema = generateWebSiteSchema(locale as 'en' | 'he' | 'de');
  const professionalServiceSchema = generateProfessionalServiceSchema();
  const posts = await getAllPosts();
  const latestPosts = posts.slice(0, 4).map(toBlogPostSummary);
  // Curate documented work with reviewable deliverables; do not imply measured uplift.
  const selectedCaseSlugs = new Set([
    'i-love-my-honeypot-eco-ecommerce',
    'stiletto-piercing-disposable-jewelry-supply',
    'curalife-metabolic-wellness-platform',
  ]);
  const selectedCaseStudies = getAllCaseStudies(locale).filter(study =>
    selectedCaseSlugs.has(study.slug)
  );

  return (
    <>
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="professional-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <Hero />
      <IdentitySection locale={locale as 'en' | 'he' | 'de'} />
      <ServicesOverview />
      <CaseStudiesTeaser caseStudies={selectedCaseStudies} locale={locale as 'en' | 'he' | 'de'} />
      <Process />
      <WhyChoose />
      <Testimonials />
      <BlogTeaser posts={latestPosts} />
      <CTABanner />
    </>
  );
}
