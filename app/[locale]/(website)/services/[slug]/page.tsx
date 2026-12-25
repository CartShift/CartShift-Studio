import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { generateMetadata as createSeoMetadata } from '@/lib/seo';
import germanServiceCopy from '@/content/i18n/inline-service-de.json';

type Locale = 'en' | 'he' | 'de';
type ServiceSlug = 'shopify-conversion-optimization' | 'shopify-b2b-integrations' | 'shopify-performance-seo' | 'shopify-hebrew-rtl';

interface ServiceContent {
  title: string;
  description: string;
  eyebrow: string;
  introduction: string;
  problemsHeading: string;
  problems: string[];
  workHeading: string;
  work: string[];
  processHeading: string;
  process: { title: string; text: string }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  ctaHeading: string;
  ctaDescription: string;
  ctaLabel: string;
  backLabel: string;
}

const services: Record<ServiceSlug, Record<'en' | 'he', ServiceContent>> = {
  'shopify-conversion-optimization': {
    en: {
      title: 'Shopify Conversion Rate Optimization | CartShift Studio',
      description: 'Find and fix friction in your Shopify buying journey. Practical product-page, mobile, cart, and trust improvements based on evidence, not generic scores.',
      eyebrow: 'SHOPIFY CONVERSION OPTIMIZATION',
      introduction: 'More traffic does not automatically mean more orders. We inspect the path from product discovery to purchase, identify obstacles we can actually observe, and turn findings into a focused implementation plan. Start with a review before committing to a larger redesign.',
      problemsHeading: 'When a conversion review makes sense',
      problems: [
        'Shoppers visit product pages but struggle to understand variants, sizing, shipping, or availability.',
        'Mobile product pages bury the add-to-cart action or make critical product information hard to find.',
        'The cart introduces surprises, unclear feedback, or unnecessary steps before checkout.',
        'You have traffic but cannot tell which UX issues are worth fixing first.'
      ],
      workHeading: 'What we can examine and improve',
      work: [
        'Product-page information hierarchy, buying controls, and variant selection.',
        'Mobile navigation, merchandising, accessibility signals, and buying-flow clarity.',
        'Cart interactions and publicly observable checkout handoff. Checkout changes depend on Shopify capabilities and plan restrictions.',
        'Evidence-backed priorities, implementation scope, and validation with available analytics.'
      ],
      processHeading: 'How an engagement works',
      process: [
        { title: 'Review the real journey', text: 'We inspect representative products and paths on desktop and mobile. Any areas requiring privileged access are flagged, not guessed.' },
        { title: 'Prioritize practical fixes', text: 'We separate verified observations from hypotheses and estimate implementation effort before changing the store.' },
        { title: 'Build and validate', text: 'After approval, we implement scoped improvements and assess the result using suitable UX checks and available conversion data.' }
      ],
      faqHeading: 'Common questions',
      faq: [
        { question: 'Can you guarantee a conversion lift?', answer: 'No. Conversion is influenced by traffic quality, offer, pricing, and many other factors. We can identify friction, implement improvements, and measure outcomes when usable data exists.' },
        { question: 'Do you need Shopify admin access for the first review?', answer: 'No. The initial review uses public pages. We request access only if a deeper investigation or implementation requires it.' },
        { question: 'Do we need a new theme?', answer: 'Not necessarily. We prefer targeted, maintainable changes when they address the problem without an unnecessary rebuild.' }
,
        { question: 'Why is there traffic but not enough orders?', answer: 'Usually not because there are too few visitors, but because of one place in the journey where people drop off: an unclear product page, shipping revealed only at checkout, search that cannot find, or a slow mobile experience. We find that place in the review, prioritize by impact and effort, and fix it before bringing more traffic.' }
      ],
      ctaHeading: 'Find the highest-impact friction first',
      ctaDescription: 'Tell us about your store. We will review the public customer journey and respond with a small number of prioritized observations.',
      ctaLabel: 'Request a free expert review',
      backLabel: 'Explore Shopify services'
    },
    he: {
      title: 'שיפור יחס המרה בחנויות Shopify | CartShift Studio',
      description: 'מזהים ומתקנים חיכוך בתהליך הקנייה בשופיפיי: דפי מוצר, מובייל, עגלה ואמון. המלצות מבוססות ממצאים ולא ציונים גנריים.',
      eyebrow: 'אופטימיזציית המרות לשופיפיי',
      introduction: 'יותר תנועה לא בהכרח מייצרת יותר הזמנות. אנחנו בודקים את מסלול הקנייה, מזהים בעיות שאפשר לראות ולהוכיח, ומגבשים תוכנית תיקון ממוקדת. אין צורך להתחייב לעיצוב מחדש לפני שמבינים מה באמת מפריע לקונים.',
      problemsHeading: 'מתי כדאי לבצע סקירת המרות?',
      problems: [
        'לקוחות מגיעים לדפי מוצר אבל מתקשים להבין אפשרויות, מידות, מלאי או משלוחים.',
        'במובייל כפתור הקנייה נעלם בתוך העמוד או שהמידע החשוב לא ברור.',
        'בעגלה יש הפתעות, חוסר בהירות או שלבים מיותרים.',
        'יש תנועה לחנות אבל לא ברור איזה שינוי בחוויית המשתמש כדאי לבצע קודם.'
      ],
      workHeading: 'מה נבדוק ומה אפשר לשפר?',
      work: [
        'היררכיית מידע בדפי מוצר, בחירת וריאנטים והוספה לעגלה.',
        'ניווט במובייל, הצגת מוצרים, נגישות ותחושת ביטחון בקנייה.',
        'התנהגות העגלה והמעבר לתשלום. שינויי Checkout כפופים ליכולות Shopify ולמגבלות התוכנית.',
        'סדר עדיפויות מבוסס ראיות, היקף יישום ואימות מול נתונים זמינים.'
      ],
      processHeading: 'איך עובדים איתנו?',
      process: [
        { title: 'סקירת מסלול הקנייה', text: 'בוחנים מוצרים מייצגים ומסלולים במחשב ובטלפון. כשנדרשת גישה פנימית מציינים זאת במקום לנחש.' },
        { title: 'בחירת תיקונים חכמים', text: 'מפרידים בין ממצא מאומת להשערה ומתכננים את היקף העבודה לפני שנוגעים בחנות.' },
        { title: 'פיתוח ואימות', text: 'לאחר אישור מיישמים שינויים ממוקדים ובודקים אותם באמצעות QA ונתוני המרה זמינים.' }
      ],
      faqHeading: 'שאלות נפוצות',
      faq: [
        { question: 'אתם מבטיחים שיפור באחוזי ההמרה?', answer: 'לא. ההמרות מושפעות גם ממחירים, הצעה עסקית, איכות התנועה ועוד. אנחנו יכולים למצוא חיכוך, לשפר את החוויה ולמדוד כשהנתונים מאפשרים זאת.' },
        { question: 'צריך לתת גישת מנהל לסקירה הראשונית?', answer: 'לא. מתחילים מעמודים ציבוריים ומבקשים הרשאות רק במידת הצורך ובהסכמה.' },
        { question: 'חייבים להחליף תבנית?', answer: 'ממש לא. כשאפשר לתקן בצורה ממוקדת ותחזוקתית, זה עדיף על בנייה מחדש ללא צורך.' }
,
        { question: 'למה יש תנועה אבל אין מספיק הזמנות?', answer: 'בדרך כלל לא בגלל שאין מספיק מבקרים, אלא בגלל מקום אחד במסלול שבו אנשים נופלים: דף מוצר לא ברור, משלוח שמתגלה רק בקופה, חיפוש שלא מוצא, או מובייל איטי. אנחנו מוצאים את המקום הזה בבדיקה, מתעדפים לפי השפעה ומאמץ, ומתקנים אותו לפני שמביאים עוד תנועה.' }
      ],
      ctaHeading: 'נתחיל במה שהכי מפריע לקונים',
      ctaDescription: 'ספרו לנו על החנות שלכם. נבחן את מסלול הקנייה הציבורי ונחזור עם מספר ממצאים לפי סדר עדיפות.',
      ctaLabel: 'בקשת סקירה מקצועית בחינם',
      backLabel: 'לשירותי Shopify'
    }
  },
  'shopify-b2b-integrations': {
    en: {
      title: 'Shopify B2B & Custom Integrations | CartShift Studio',
      description: 'Practical Shopify B2B workflows, inventory synchronization, and custom integrations designed around real operational constraints and maintainability.',
      eyebrow: 'SHOPIFY B2B & INTEGRATIONS',
      introduction: 'Wholesale, inventory, and fulfillment requirements rarely fit a one-size-fits-all app. We begin with your operational process and Shopify plan capabilities, then evaluate native functionality, trusted apps, and small custom integrations in that order.',
      problemsHeading: 'Operational problems worth solving',
      problems: [
        'Wholesale customers need pricing, catalogs, or access rules beyond the standard storefront.',
        'Stock quantities must stay aligned across Shopify and an external warehouse or logistics partner.',
        'Orders require routing, status updates, or fulfillment steps that currently depend on manual work.',
        'A collection of apps and manual workarounds is becoming difficult to monitor and maintain.'
      ],
      workHeading: 'Our implementation principles',
      work: [
        'Map source-of-truth ownership, roles, data flows, and failure scenarios before choosing a tool.',
        'Prefer supported Shopify capabilities and clear platform constraints over brittle theme hacks.',
        'For integrations, design retries, idempotency, reconciliation, and alerts around real-world failures.',
        'Document operational handover, expected running costs, and where manual intervention remains necessary.'
      ],
      processHeading: 'From requirements to a reliable workflow',
      process: [
        { title: 'Discover the process', text: 'We document how orders, accounts, pricing, and inventory actually move between systems.' },
        { title: 'Choose the simplest reliable approach', text: 'We compare native Shopify features, existing integration platforms, and custom code before committing to an architecture.' },
        { title: 'Test failure paths and hand over', text: 'We validate representative scenarios, define monitoring, and document what the team should do when data does not match.' }
      ],
      faqHeading: 'Common questions',
      faq: [
        { question: 'Do we need Shopify Plus for B2B?', answer: 'Some native B2B capabilities depend on Shopify plan eligibility. We review your exact requirements and plan before proposing an approach.' },
        { question: 'Can Make or another automation platform be enough?', answer: 'Sometimes. The right choice depends on order volume, consistency needs, failure recovery, and subscription costs. We will not present an automation workaround as a native platform guarantee.' },
        { question: 'Can you promise inventory will never drift?', answer: 'No system is immune to upstream outages and conflicting changes. Good integrations include reconciliation, monitoring, and explicit ownership for exceptions.' }
,
        { question: 'Is Shopify suitable for wholesale selling in Hebrew?', answer: 'Yes, when it is built properly. Business customers do not buy like private customers: they need prices before VAT, bulk ordering, fast search by SKU or size, and clear shipping terms up front. At Stiletto we built exactly that in Hebrew, for verified business accounts only.' }
      ],
      ctaHeading: 'Describe the workflow that is slowing you down',
      ctaDescription: 'Share your store and your operational challenge. We will identify the questions to resolve before proposing a technical solution.',
      ctaLabel: 'Request a free expert review',
      backLabel: 'Explore Shopify services'
    },
    he: {
      title: 'פתרונות Shopify B2B ואינטגרציות | CartShift Studio',
      description: 'פתרונות B2B, סנכרון מלאי ואינטגרציות מותאמות לשופיפיי המבוססים על התהליך העסקי שלכם, עם דגש על אמינות ותחזוקה.',
      eyebrow: 'SHOPIFY B2B ואינטגרציות',
      introduction: 'תהליכי סיטונאות, מלאי ושילוח לא תמיד מתאימים לאפליקציה אחת מוכנה. אנחנו מתחילים מהתהליך התפעולי ומהיכולות של תוכנית Shopify שלכם, ורק אז בוחנים פתרון מובנה, אפליקציה קיימת או פיתוח מותאם.',
      problemsHeading: 'בעיות תפעוליות שכדאי לפתור',
      problems: [
        'לקוחות סיטונאיים צריכים מחירים, קטלוגים או הרשאות שונות מהחנות הרגילה.',
        'כמויות המלאי צריכות להישאר מסונכרנות בין Shopify למחסן או ספק לוגיסטי.',
        'הזמנות דורשות ניתוב, שינוי סטטוס או טיפול ידני חוזר.',
        'אוסף אפליקציות ומעקפים הפך לקשה לתחזוקה ולמעקב.'
      ],
      workHeading: 'עקרונות הפיתוח שלנו',
      work: [
        'מגדירים מקור אמת, הרשאות, זרימת נתונים ותרחישי כשל לפני בחירת טכנולוגיה.',
        'מעדיפים יכולות Shopify נתמכות על פני מעקפים שבירים בתבנית.',
        'באינטגרציות מתכננים ניסיונות חוזרים, מניעת כפילויות, התאמות והתראות.',
        'מתעדים תפעול, עלויות שוטפות ומקרים שבהם עדיין דרוש טיפול אנושי.'
      ],
      processHeading: 'מדרישות למערכת שאפשר לסמוך עליה',
      process: [
        { title: 'ממפים את התהליך', text: 'מתעדים איך הזמנות, לקוחות, מחירים ומלאי עוברים בין המערכות בפועל.' },
        { title: 'בוחרים את הפתרון הפשוט והאמין', text: 'משווים יכולות מובנות, פלטפורמות אוטומציה וקוד מותאם לפני החלטה ארכיטקטונית.' },
        { title: 'בודקים גם תקלות', text: 'מאמתים תרחישים מייצגים, מגדירים ניטור ומסבירים לצוות מה לעשות כשנתונים אינם תואמים.' }
      ],
      faqHeading: 'שאלות נפוצות',
      faq: [
        { question: 'חייבים Shopify Plus בשביל B2B?', answer: 'חלק מיכולות ה־B2B המובנות תלויות בתוכנית Shopify. נבדוק את הדרישות והזכאות לפני שנמליץ על פתרון.' },
        { question: 'אפשר להסתפק ב־Make או אוטומציה דומה?', answer: 'לפעמים כן. זה תלוי בנפח הזמנות, צורך בעקביות נתונים, טיפול בתקלות ועלויות. לא נציג פתרון עוקף כהבטחה מובנית של Shopify.' },
        { question: 'אפשר להבטיח שהמלאי תמיד יהיה מסונכרן?', answer: 'לא. גם מערכות טובות מושפעות מתקלות ושינויים סותרים. לכן נדרשים ניטור, מנגנוני התאמה ובעלות ברורה על חריגות.' }
,
        { question: 'האם Shopify מתאים למכירה סיטונאית בעברית?', answer: 'כן, אם בונים את זה נכון. לקוחות עסקיים לא קונים כמו לקוחות פרטיים: הם צריכים מחירים לפני מע"מ, הזמנה מרוכזת, חיפוש מהיר לפי מק"ט או מידה, ותנאי משלוח ברורים מראש. ב-Stiletto בנינו בדיוק את זה בעברית, לחשבונות עסקיים מאומתים בלבד.' }
      ],
      ctaHeading: 'איזה תהליך גוזל לכם הכי הרבה זמן?',
      ctaDescription: 'שלחו את כתובת החנות ואת האתגר התפעולי. נגדיר מה צריך לברר לפני שמציעים פתרון.',
      ctaLabel: 'בקשת סקירה מקצועית בחינם',
      backLabel: 'לשירותי Shopify'
    }
  },
  'shopify-performance-seo': {
    en: {
      title: 'Shopify Technical SEO & Performance | CartShift Studio',
      description: 'Technical Shopify SEO and performance reviews covering indexability, canonical URLs, structured data, mobile experience, and the cost of heavy themes and apps.',
      eyebrow: 'SHOPIFY TECHNICAL SEO & PERFORMANCE',
      introduction: 'Search visibility and storefront speed share an important foundation: pages must be discoverable, understandable, and usable. We prioritize technical issues that affect real customer journeys before recommending expensive rebuilds or vague speed promises.',
      problemsHeading: 'Signals that deserve investigation',
      problems: [
        'Important product and collection URLs are missing from Google or appear under the wrong canonical.',
        'Variants, filters, language paths, or redirects create confusing duplicate URL signals.',
        'Third-party apps and scripts slow mobile interactions or disrupt product-page usability.',
        'SEO recommendations have accumulated, but nobody has verified which are real issues.'
      ],
      workHeading: 'What a focused technical review covers',
      work: [
        'Crawlability, indexability, canonicals, hreflang where applicable, sitemaps, and important redirects.',
        'Structured data that matches visible content and is supported by current search guidance.',
        'Core Web Vitals and loading behavior, with field data distinguished from lab simulations.',
        'Prioritized fixes and regression checks that preserve existing rankings and purchasing flows.'
      ],
      processHeading: 'A measurable technical approach',
      process: [
        { title: 'Collect evidence', text: 'We combine observable page behavior with Search Console, analytics, and performance data if you can provide access.' },
        { title: 'Separate impact from noise', text: 'We distinguish index-blocking issues from minor warnings and avoid treating every automated score as a business priority.' },
        { title: 'Fix and monitor', text: 'We implement agreed improvements, validate the URLs, and monitor search visibility and performance over time.' }
      ],
      faqHeading: 'Common questions',
      faq: [
        { question: 'Will fixing Core Web Vitals guarantee better Google rankings?', answer: 'No. Search performance depends on relevance, competition, site quality, and many signals. Performance improvements are valuable for users but do not guarantee ranking changes.' },
        { question: 'Should we install another SEO app?', answer: 'Only when it solves a verified problem. Many canonical, indexing, and structured-data issues are better addressed in the theme or site architecture.' },
        { question: 'Can you work without Search Console access?', answer: 'We can review public pages first, but impressions, queries, indexing details, and outcomes are much clearer with verified Search Console access.' }
,
        { question: 'Does a slow store hurt sales and Google visibility?', answer: 'Yes, both. A slow store feels untrustworthy, and Google and AI engines cannot cite a page they cannot read. We check speed, indexability, canonicals, sitemap and content structure, and implement the fixes ourselves. Not a report that stays in a drawer.' }
      ],
      ctaHeading: 'Know what to fix before buying more tools',
      ctaDescription: 'Request a focused store review and we will identify the most useful next technical checks.',
      ctaLabel: 'Request a free expert review',
      backLabel: 'Explore Shopify services'
    },
    he: {
      title: 'SEO טכני ושיפור ביצועים בשופיפיי | CartShift Studio',
      description: 'סקירה טכנית של Shopify: אינדוקס, קנוניקל, נתונים מובנים, מובייל, מהירות וההשפעה של אפליקציות וסקריפטים.',
      eyebrow: 'SEO טכני וביצועים לשופיפיי',
      introduction: 'נראות בגוגל ומהירות החנות נשענות על בסיס משותף: גוגל צריך להבין את הדפים, והלקוחות צריכים להשתמש בהם בקלות. אנחנו מתמקדים קודם בתקלות המשפיעות על המסע האמיתי של הלקוח, ולא מבטיחים ציון מהירות קסום.',
      problemsHeading: 'סימנים שכדאי לבדוק',
      problems: [
        'דפי מוצר או קולקציות חשובים לא מופיעים בגוגל או משויכים לכתובת קנונית לא נכונה.',
        'וריאנטים, פילטרים, שפות והפניות יוצרים אותות כפולים ומבלבלים.',
        'אפליקציות וסקריפטים מאטים את המובייל ופוגעים בשימוש בדפי מוצר.',
        'הצטברו המלצות SEO, אבל לא ברור אילו מהן הן בעיות אמיתיות.'
      ],
      workHeading: 'מה כוללת סקירה טכנית ממוקדת?',
      work: [
        'סריקה, אינדוקס, canonical, hreflang כשצריך, מפת אתר והפניות חשובות.',
        'נתונים מובנים שתואמים למה שמוצג בדף ולהנחיות מנועי החיפוש.',
        'Core Web Vitals והתנהגות טעינה, תוך הבחנה בין נתוני שטח לסימולציות מעבדה.',
        'סדר עדיפויות ותיקונים עם בדיקות רגרסיה להגנה על הדירוגים וחוויית הקנייה.'
      ],
      processHeading: 'תהליך טכני שאפשר למדוד',
      process: [
        { title: 'אוספים ראיות', text: 'משלבים התנהגות גלויה של הדפים עם Search Console, אנליטיקה ונתוני ביצועים אם יש גישה.' },
        { title: 'מפרידים עיקר מטפל', text: 'מבחינים בין חסימות אינדוקס לאזהרות קטנות ולא מתייחסים לכל ציון אוטומטי כיעד עסקי.' },
        { title: 'מתקנים ועוקבים', text: 'מיישמים תיקונים מאושרים, מאמתים כתובות ועוקבים אחר נראות וביצועים לאורך זמן.' }
      ],
      faqHeading: 'שאלות נפוצות',
      faq: [
        { question: 'שיפור Core Web Vitals מבטיח עלייה בדירוגים?', answer: 'לא. הדירוג מושפע מרלוונטיות, תחרות, איכות האתר ומאותות נוספים. שיפור ביצועים חשוב למשתמשים אבל אינו מבטיח שינוי בדירוג.' },
        { question: 'כדאי להתקין עוד אפליקציית SEO?', answer: 'רק אם היא פותרת בעיה מאומתת. בעיות רבות של אינדוקס, canonical ונתונים מובנים נפתרות טוב יותר בתבנית או בארכיטקטורה.' },
        { question: 'אפשר לבדוק בלי גישת Search Console?', answer: 'כן, נתחיל מעמודים ציבוריים. אבל מידע על שאילתות, חשיפות, אינדוקס ותוצאות יהיה מדויק יותר עם גישה מאומתת.' }
,
        { question: 'האם חנות איטית פוגעת במכירות ובגוגל?', answer: 'כן, בשתיהן. חנות איטית מרגישה לא אמינה, וגוגל ומנועי AI לא יכולים לצטט עמוד שהם לא מצליחים לקרוא. אנחנו בודקים מהירות, אינדוקס, canonicals, sitemap ומבנה תוכן, ומיישמים את התיקונים בעצמנו. לא דוח שנשאר במגירה.' }
      ],
      ctaHeading: 'נדע מה לתקן לפני שמוסיפים עוד כלים',
      ctaDescription: 'בקשו סקירה ממוקדת לחנות ונזהה אילו בדיקות טכניות הכי כדאי לבצע קודם.',
      ctaLabel: 'בקשת סקירה מקצועית בחינם',
      backLabel: 'לשירותי Shopify'
    }
  },
  'shopify-hebrew-rtl': {
    he: {
      title: 'פיתוח Shopify בעברית ו-RTL לחנויות בישראל | CartShift Studio',
      description: 'בנייה ושיפור של חנויות Shopify בעברית מלאה ו-RTL אמיתי: ניווט, דפי מוצר, חיפוש, עגלה ומיילים. מתחילים מבדיקת חנות חינם.',
      eyebrow: 'SHOPIFY בעברית ו-RTL',
      introduction: 'אנחנו ב-CartShift Studio בונים ומשפרים חנויות Shopify בעברית מלאה, עם RTL שנבנה מהיסוד ולא מודבק על תבנית באנגלית. העבודה כוללת ניווט, דפי מוצר וקולקציות, חיפוש בעברית, עגלה, מיילים ללקוחות וערבוב תקין של עברית, אנגלית ומספרים. עובדים בעברית, מרחוק, עם חנויות בישראל.',
      problemsHeading: 'למה RTL קוסמטי לא מספיק?',
      problems: [
        'כפתור בצד הלא נכון או מחיר שמתהפך בערבוב עברית ומספרים.',
        'חיפוש בעברית שלא מוצא מוצר קיים בחנות.',
        'טפסים, עגלה ומיילים שנראים מתורגמים ולא מקומיים.',
        'אלה לא בעיות עיצוב. אלה מקומות שבהם אנשים עוצרים ולא קונים.'
      ],
      workHeading: 'מה כבר בנינו בעברית?',
      work: [
        'Stiletto היא חנות Shopify חיה בעברית לסטודיואים מקצועיים, עם קטלוג B2B, ניווט לפי מידה ודיאלוג הזמנה מרוכזת.',
        'בנינו גם תבנית עברית מלאה עם שאלון התאמה למותג ישראלי, שנמצאת בבדיקת לקוחה לפני השקה. לא נציג אותה כחנות חיה עד שהיא באמת תעלה.',
        'בודקים את מסלול הקנייה כמו לקוחה שלא מכירה את החנות, ומתקנים קודם את מה שעוצר מכירה.',
        'ניווט, דפי מוצר וקולקציות, חיפוש, עגלה ומיילים, כולם בעברית מלאה ו-RTL אמיתי.'
      ],
      processHeading: 'איך מתחילים?',
      process: [
        { title: 'שולחים קישור לחנות', text: 'מספרים איפה החנות נתקעת. לא צריך לתת גישה לניהול החנות.' },
        { title: 'מקבלים ממצאים מתועדפים', text: 'אנחנו בודקים את העמודים הציבוריים ומחזירים 3 עד 5 ממצאים לפי סדר עדיפות, בלי התחייבות.' },
        { title: 'מחליטים אם ממשיכים', text: 'רק אז מציעים היקף ומחיר מוסכמים מראש. בלי הפתעות באמצע ובלי עבודה מיותרת.' }
      ],
      faqHeading: 'שאלות נפוצות',
      faq: [
        { question: 'כמה זה עולה?', answer: 'תלוי במה שבאמת צריך לתקן. לכן מתחילים מבדיקה חינם: עוברים על החנות הציבורית, מחזירים 3 עד 5 ממצאים מתועדפים, ורק אז מציעים היקף ומחיר מוסכמים מראש.' },
        { question: 'אתם בונים חנות מאפס או משפרים חנות קיימת?', answer: 'בעיקר משפרים חנויות פעילות. בונים מאפס או עוברים פלטפורמה רק כשזו באמת התשובה הנכונה.' },
        { question: 'אתם עובדים רק עם Shopify?', answer: 'Shopify היא ההתמחות המרכזית. במקרים מתאימים בודקים גם WooCommerce ואתרי WordPress.' },
        { question: 'צריך לתת לכם גישה לחנות כדי להתחיל?', answer: 'לא. הבדיקה הראשונית היא על העמודים הציבוריים. אם צריך בדיקה עמוקה יותר, נסביר ונבקש אישור מראש.' },
        { question: 'אתם מבטיחים עלייה במכירות או בדירוג?', answer: 'לא. מבטיחים בדיקה כנה, היקף מוסכם מראש, ועבודה שמתועדת. מי שמבטיח תוצאה לפני שראה את החנות, מנחש.' }
      ],
      ctaHeading: 'מתחילים בבדיקת חנות חינם',
      ctaDescription: 'שלחו קישור לחנות וספרו איפה היא נתקעת. נחזור עם ממצאים ראשוניים מתועדפים, בלי גישה לחנות ובלי התחייבות.',
      ctaLabel: 'בקשת סקירה מקצועית בחינם',
      backLabel: 'לשירותי Shopify'
    },
    en: {
      title: 'Hebrew and RTL Shopify Development for Israeli Stores | CartShift Studio',
      description: 'Building and improving Shopify stores in full Hebrew with real RTL: navigation, product pages, search, cart and customer emails. Start with a free store review.',
      eyebrow: 'SHOPIFY IN HEBREW AND RTL',
      introduction: 'At CartShift Studio we build and improve Shopify stores in full Hebrew, with RTL built from the ground up rather than pasted onto an English theme. The work covers navigation, product and collection pages, Hebrew search, cart, customer emails and correct mixing of Hebrew, English and numbers. We work in Hebrew and English, remotely, with stores in Israel.',
      problemsHeading: 'Why cosmetic RTL is not enough',
      problems: [
        'A button on the wrong side, or a price that flips when Hebrew meets numbers.',
        'Hebrew search that cannot find a product that exists in the store.',
        'Forms, cart and emails that look translated rather than local.',
        'These are not design problems. They are places where people stop and do not buy.'
      ],
      workHeading: 'What we have already built in Hebrew',
      work: [
        'Stiletto is a live Hebrew Shopify store for professional studios, with a B2B catalog, gauge-first navigation and a bulk-order dialog.',
        'We also built a full Hebrew theme with a fit quiz for an Israeli brand, currently in client review before launch. We will not present it as a live store until it actually launches.',
        'We walk the buying journey like a customer who does not know the store, and fix what stops sales first.',
        'Navigation, product and collection pages, search, cart and emails, all in full Hebrew with real RTL.'
      ],
      processHeading: 'How to start',
      process: [
        { title: 'Send a link to your store', text: 'Tell us where the store gets stuck. No store admin access is needed.' },
        { title: 'Get prioritized findings', text: 'We review the public pages and return 3 to 5 prioritized findings, with no commitment.' },
        { title: 'Decide whether to continue', text: 'Only then do we propose a scope and price agreed in advance. No surprises midway and no unnecessary work.' }
      ],
      faqHeading: 'Common questions',
      faq: [
        { question: 'How much does it cost?', answer: 'It depends on what actually needs fixing. That is why we start with a free review: we go over the public store, return 3 to 5 prioritized findings, and only then propose a scope and price agreed in advance.' },
        { question: 'Do you build stores from scratch or improve existing ones?', answer: 'Mainly we improve live stores. We build from scratch or migrate platforms only when that is genuinely the right answer.' },
        { question: 'Do you work only with Shopify?', answer: 'Shopify is our main specialty. In suitable cases we also look at WooCommerce and WordPress sites.' },
        { question: 'Do we need to give you store access to start?', answer: 'No. The first review uses public pages. If a deeper review is needed, we explain why and ask for approval first.' },
        { question: 'Do you promise higher sales or rankings?', answer: 'No. We promise an honest review, a scope agreed in advance, and documented work. Anyone who promises results before seeing the store is guessing.' }
      ],
      ctaHeading: 'Start with a free store review',
      ctaDescription: 'Send a link to your store and tell us where it gets stuck. We will return initial prioritized findings, with no store access and no commitment.',
      ctaLabel: 'Request a free expert review',
      backLabel: 'Explore Shopify services'
    }
  }
};

export function generateStaticParams() {
  return routing.locales.filter(locale => locale !== 'de').flatMap(locale => Object.keys(services).map(slug => ({ locale, slug })));
}

function isServiceSlug(slug: string): slug is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(services, slug);
}

function getServiceContent(slug: ServiceSlug, locale: Locale): ServiceContent {
  // Same page component, FAQ, process and imagery for every locale.
  // German copy is a 1:1 structural translation of the existing English record.
  return locale === 'de'
    ? (germanServiceCopy.shopify as Record<string, ServiceContent>)[slug] ?? services[slug].en
    : services[slug][locale];
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;
  if (!isServiceSlug(slug)) return { robots: { index: false, follow: false } };
  const locale: Locale = requestedLocale === 'he' ? 'he' : requestedLocale === 'de' ? 'de' : 'en';
  const page = getServiceContent(slug, locale);
  return createSeoMetadata({
    title: page.title,
    description: page.description,
    url: '/services/' + slug
  }, locale);
}

export default async function ShopifyServicePage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requestedLocale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  const locale: Locale = requestedLocale === 'he' ? 'he' : requestedLocale === 'de' ? 'de' : 'en';
  setRequestLocale(locale);
  const page = getServiceContent(slug, locale);

  return (
    <main className="min-h-screen bg-background text-surface-900 dark:bg-surface-950 dark:text-white">
      <section className="border-b border-surface-200 px-4 pb-20 pt-36 dark:border-white/10 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">{page.eyebrow}</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">{page.title.split(' | ')[0]}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-surface-600 dark:text-surface-300">{page.introduction}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/free-store-review" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">{page.ctaLabel}</Link>
            <Link href="/solutions/shopify" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-surface-300 px-6 py-3 font-semibold dark:border-white/20">{page.backLabel}</Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">{page.problemsHeading}</h2>
            <ul className="mt-6 list-disc space-y-4 ps-5 leading-relaxed text-surface-600 dark:text-surface-300">
              {page.problems.map(problem => <li key={problem}>{problem}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-surface-200 bg-surface-50 p-7 dark:border-white/10 dark:bg-surface-900">
            <h2 className="text-2xl font-bold">{page.workHeading}</h2>
            <ul className="mt-6 list-disc space-y-4 ps-5 leading-relaxed text-surface-600 dark:text-surface-300">
              {page.work.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface-50 px-4 py-16 dark:bg-surface-900/30 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold">{page.processHeading}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {page.process.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-white/10 dark:bg-surface-900">
                <span className="text-sm font-black text-primary-600">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-surface-600 dark:text-surface-300">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold">{page.faqHeading}</h2>
          <div className="mt-7 space-y-4">
            {page.faq.map(item => (
              <div key={item.question} className="border-b border-surface-200 pb-5 dark:border-white/10">
                <h3 className="font-semibold">{item.question}</h3>
                <p className="mt-2 leading-relaxed text-surface-600 dark:text-surface-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-50 px-4 py-20 dark:bg-surface-900/30 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">{page.ctaHeading}</h2>
          <p className="mt-4 leading-relaxed text-surface-600 dark:text-surface-300">{page.ctaDescription}</p>
          <Link href="/free-store-review" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-600 px-7 py-3 font-semibold text-white hover:bg-primary-700">{page.ctaLabel}</Link>
        </div>
      </section>
    </main>
  );
}
