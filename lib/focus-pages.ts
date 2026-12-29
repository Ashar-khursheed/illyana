import type { Variant } from './landing-types';

/**
 * Pages that are not services: our two special offers, and one page per country we target.
 * Every country page has its own local content (payments, language, delivery, sale dates).
 * Prices and packages live in the catalog only; offer terms are agreed in the written proposal.
 */
type Card = { title: string; body: string };
type Head = { label: string; title: string; accent: string; sub?: string };

export type FocusPage = {
  slug: string;
  kind: 'offer' | 'market';
  nav: string;
  /** One line for link cards. */
  short: string;
  title: string;
  description: string;
  keyword: string;
  areaServed: string[];
  variant: Variant;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  sub: string;
  proof: string[];
  main: Head & { cards: Card[] };
  included: Head & { items: string[] };
  /** Case studies to show (ids from work-seed). */
  cases: string[];
  faqs: { q: string; a: string }[];
  /** Service pages to link, by slug. */
  services: string[];
  cta: { title: string; sub: string; button: string };
};

const EVERYWHERE = ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'United States', 'United Kingdom'];

export const FREE_SITE = 'free-website-with-ecommerce-management';
export const AI_PLANS = 'ai-automation-subscription';

export const focusPages: FocusPage[] = [
  {
    slug: FREE_SITE, kind: 'offer', nav: 'Free website offer', short: 'We run your e-commerce, the website is on us',
    title: 'Free Website with E-commerce Management',
    description: 'Let us run your full e-commerce every month and we build your online store website free. One team for products, updates, marketing and reports.',
    keyword: 'free e-commerce website with store management', areaServed: EVERYWHERE, variant: 'store',
    eyebrow: 'Free website with full e-commerce management',
    h1: 'We run your store.', h1Accent: 'The website is free.',
    sub: 'Hand us your full e-commerce management and we build your online store at no separate cost. One team designs it, fills it with products and runs it every month.',
    proof: ['No separate build fee', 'One team for the store and the daily work', 'Store and domain in your name'],
    main: {
      label: 'How the offer works', title: 'From no store', accent: 'to a store that runs.',
      cards: [
        { title: '1. Tell us about your business', body: 'We look at your products, your market and your current store if you have one, and agree what needs to be managed every month.' },
        { title: '2. You get a written plan', body: 'The proposal lists the website we build free, the monthly management work, the monthly fee and the terms, so everything is clear before you start.' },
        { title: '3. We build, then we run it', body: 'We design and launch the store, then the same team handles products, prices, sales, marketing and reports month after month.' },
      ],
    },
    included: {
      label: 'What we take over', title: 'Your full e-commerce,', accent: 'one monthly plan.', sub: 'The exact mix is agreed with you and written in your proposal.',
      items: ['Store design and setup, free with full management', 'Product listings, descriptions and images', 'Price, stock and collection updates', 'Sales, discounts and homepage banners', 'SEO, social media and paid ads', 'Payment, shipping and app checks', 'Quality checks before anything goes live', 'Monthly report and planning call'],
    },
    cases: ['chase-uk', 'nfm-jackets', 'chase-pakistan'],
    faqs: [
      { q: 'Is the website really free?', a: 'Yes. When you take our full e-commerce management, there is no separate fee for building the website. You pay the monthly management fee agreed in your proposal.' },
      { q: 'What do I still pay for?', a: 'The monthly management fee, plus third-party costs such as your Shopify plan, domain, paid themes or apps, and ad spend. We tell you these costs before you start.' },
      { q: 'Who owns the website?', a: 'The store and domain are set up in your name. All terms of the offer, including what happens if you stop the management, are written in your proposal so you can read them before you agree.' },
      { q: 'I already have a store. Can I use this offer?', a: 'Yes. We can redesign or rebuild your current store as part of the full management plan.' },
      { q: 'Can I buy only a website?', a: 'Yes. Websites and Shopify stores are also available as one-time projects with fixed prices on our pricing page.' },
    ],
    services: ['ecommerce-store-management', 'shopify-store-development', 'digital-marketing-agency', 'product-listing-catalog-management'],
    cta: { title: 'Get your free website plan.', sub: 'Tell us what you sell. We reply with what we would build free and what we would manage every month.', button: 'Get my free website plan' },
  },
  {
    slug: AI_PLANS, kind: 'offer', nav: 'AI plans: monthly or one-time', short: 'Subscribe monthly or pay once',
    title: 'AI Automation: Subscription or One-Time',
    description: 'Get AI chatbots, workflow automation and custom AI tools your way: a monthly subscription we run for you, or a one-time project you pay for once.',
    keyword: 'AI automation subscription', areaServed: EVERYWHERE, variant: 'ai',
    eyebrow: 'AI automation: monthly or one-time',
    h1: 'AI automation,', h1Accent: 'paid your way.',
    sub: 'Choose a monthly subscription where we build, run and improve the automation for you, or a one-time project that you pay for once. Same team, same quality.',
    proof: ['Monthly subscription or one-time project', 'Free automation review first', 'Written quote before work starts'],
    main: {
      label: 'Two ways to buy', title: 'Pick what fits', accent: 'your business.',
      cards: [
        { title: 'Monthly subscription', body: 'We build the automation, keep it running, watch the results and improve it every month. Best when you want to spread the cost and never think about maintenance.' },
        { title: 'One-time project', body: 'You pay once for a defined build. We set it up, test it with real data, train your team and hand it over. Best when the task is clear and will not change much.' },
        { title: 'Not sure which one?', body: 'Start with a free automation review. We show which tasks are worth automating and quote both options, so you can compare them side by side.' },
      ],
    },
    included: {
      label: 'What we automate', title: 'Less repeat work,', accent: 'more selling.', sub: 'Every item is available as a subscription or a one-time project.',
      items: ['WhatsApp and website AI chatbots', 'Order status and customer questions, 24/7', 'Lead capture and follow-ups', 'Orders sent to Google Sheets or your CRM', 'Courier booking and tracking updates', 'Automatic sales and stock reports', 'Bulk AI product content, checked by people', 'Custom AI tools built for your process'],
    },
    cases: [],
    faqs: [
      { q: 'What is the difference between the subscription and the one-time project?', a: 'With the subscription, one monthly fee covers building, running and improving the automation. With a one-time project, you pay once for the build and handover, and support after that is optional.' },
      { q: 'How much does it cost?', a: 'It depends on the task and the tools it connects to. After a free review you get a written quote for the subscription, the one-time project, or both.' },
      { q: 'Can I start one-time and move to monthly later?', a: 'Yes. Many automations grow over time, so you can add monthly support or move to a subscription when you need it.' },
      { q: 'Can I cancel the subscription?', a: 'Yes. Monthly services are month-to-month with no lock-in: cancel with 30 days’ written notice.' },
      { q: 'Are there any other costs?', a: 'Some tools charge for usage, for example WhatsApp messages or AI services. If your automation needs one, we tell you the expected cost in the quote.' },
      { q: 'Which languages can the chatbot use?', a: 'It can reply in the customer’s language, including English, Arabic and Urdu.' },
    ],
    services: ['ai-agents-chatbots', 'business-automation', 'custom-ai-tools-saas', 'ai-product-content'],
    cta: { title: 'Get a free automation review.', sub: 'Tell us which tasks take the most time. We reply with what can be automated and a quote for both options.', button: 'Get my free review' },
  },

  // ---------- Countries ----------
  {
    slug: 'ecommerce-agency-dubai-uae', kind: 'market', nav: 'Dubai & UAE', short: 'E-commerce and AI for UAE brands',
    title: 'E-commerce & AI Agency for Dubai, UAE',
    description: 'Shopify stores, full e-commerce management, SEO and AI automation for businesses in Dubai, Abu Dhabi and across the UAE. Free website with management.',
    keyword: 'ecommerce agency Dubai', areaServed: ['United Arab Emirates'], variant: 'store',
    eyebrow: 'E-commerce & AI agency for Dubai and the UAE',
    h1: 'Sell more online', h1Accent: 'across the UAE.',
    sub: 'We build, run and automate online stores for businesses in Dubai, Abu Dhabi, Sharjah and the rest of the Emirates, with English and Arabic shoppers in mind.',
    proof: ['Work with a UAE retailer in our portfolio', 'Only 1 hour ahead of Dubai time', 'Prices shown in AED'],
    main: {
      label: 'Built for the UAE', title: 'What shoppers here', accent: 'expect.',
      cards: [
        { title: 'Pay the way they like', body: 'Cards, Apple Pay, cash on delivery, and pay-later options such as Tabby and Tamara, set up and tested at checkout.' },
        { title: 'English and Arabic', body: 'A store that reads well in both languages, with right-to-left layout for Arabic pages.' },
        { title: 'Fast delivery, clearly shown', body: 'Emirate-based shipping rates, courier app setup and order updates, so customers know when their parcel arrives.' },
        { title: 'Ready for the big sales', body: 'Ramadan, Eid, White Friday, Dubai Shopping Festival and National Day offers planned and scheduled early.' },
        { title: 'VAT set up properly', body: 'Prices, invoices and checkout configured for 5% UAE VAT, following your accountant’s guidance.' },
        { title: 'Amazon.ae next to your store', body: 'Sell on your own store and on Amazon with the same product data, prices and stock.' },
      ],
    },
    included: {
      label: 'What we do for UAE businesses', title: 'One team,', accent: 'the whole job.',
      items: ['Shopify store design and development', 'Full e-commerce store management', 'SEO for Dubai and UAE searches', 'Google, Meta and TikTok ads', 'WhatsApp AI chatbot in English and Arabic', 'Order, courier and report automation', 'Product listing for large catalogs', 'Local SEO and Google Business Profile'],
    },
    cases: ['horeca-store'],
    faqs: [
      { q: 'Do you have an office in Dubai?', a: 'No. We are a remote team that works with UAE clients over WhatsApp, email and video calls. Our working day is one hour ahead of Dubai, so replies come during your business hours.' },
      { q: 'Can you build a Shopify store in Arabic and English?', a: 'Yes. We set up both languages, right-to-left layout for Arabic, and AED prices. If you have an approved translator we use their text.' },
      { q: 'Which payment methods can you add for UAE customers?', a: 'Cards, Apple Pay, cash on delivery and pay-later services such as Tabby and Tamara. Each provider approves your business before it goes live.' },
      { q: 'Can I pay in AED?', a: 'Prices on this website are shown in AED for UAE visitors, and your invoice currency is agreed in the proposal.' },
    ],
    services: ['shopify-store-development', 'ecommerce-store-management', 'seo-services', 'ai-agents-chatbots'],
    cta: { title: 'Grow your store in the UAE.', sub: 'Tell us what you sell and which emirates you deliver to. We reply with a clear plan and price.', button: 'Get my UAE plan' },
  },
  {
    slug: 'ecommerce-agency-saudi-arabia', kind: 'market', nav: 'Saudi Arabia', short: 'E-commerce and AI for Saudi brands',
    title: 'E-commerce & AI Agency for Saudi Arabia',
    description: 'Arabic-first online stores, full e-commerce management, SEO and AI automation for businesses in Riyadh, Jeddah, Dammam and across Saudi Arabia.',
    keyword: 'ecommerce agency Saudi Arabia', areaServed: ['Saudi Arabia'], variant: 'store',
    eyebrow: 'E-commerce & AI agency for Saudi Arabia',
    h1: 'An online store made', h1Accent: 'for Saudi shoppers.',
    sub: 'We build, run and automate online stores for businesses in Riyadh, Jeddah, Dammam and across the Kingdom, starting with Arabic and the payment methods people use every day.',
    proof: ['Arabic and English stores', '2 hours ahead of Riyadh time', 'Prices shown in SAR'],
    main: {
      label: 'Built for the Kingdom', title: 'Local details', accent: 'that decide the sale.',
      cards: [
        { title: 'Arabic comes first', body: 'Right-to-left design, clear Arabic product pages and an easy switch to English, not a translated afterthought.' },
        { title: 'mada at checkout', body: 'mada, Apple Pay, STC Pay and cards through a local payment gateway, plus Tabby and Tamara for pay-later.' },
        { title: 'Shipping across a large country', body: 'City-based delivery rates and times for Riyadh, Jeddah, Dammam and smaller cities, with tracking messages.' },
        { title: 'The Saudi sales calendar', body: 'Founding Day, Ramadan, Eid, National Day on 23 September and White Friday, planned well before the rush.' },
        { title: 'VAT and store policies', body: 'Checkout set up for 15% VAT, with return, privacy and contact pages in place. Your adviser confirms the legal details.' },
        { title: 'Support on WhatsApp', body: 'An AI assistant that answers order questions in Arabic and English and passes difficult cases to your team.' },
      ],
    },
    included: {
      label: 'What we do for Saudi businesses', title: 'Build it, run it,', accent: 'automate it.',
      items: ['Arabic and English Shopify stores', 'Full e-commerce store management', 'Arabic and English SEO', 'Google, Meta and TikTok ads', 'WhatsApp AI chatbot in Arabic', 'Order and report automation', 'Product listing and catalog clean-up', 'Mobile apps for iOS and Android'],
    },
    cases: ['horeca-store'],
    faqs: [
      { q: 'Can you add mada payments to my store?', a: 'Yes. mada is added through a payment gateway that supports it in Saudi Arabia. The gateway checks your business documents, and we handle the store setup and testing.' },
      { q: 'Do you build stores in Arabic?', a: 'Yes. We set up right-to-left Arabic pages with English as a second language, or the other way round.' },
      { q: 'Are you based in Riyadh?', a: 'No. We work remotely with clients in the Kingdom over WhatsApp, email and video calls. We are two hours ahead of Riyadh, so our working days overlap.' },
      { q: 'Can you run my store after launch?', a: 'Yes. We can manage products, prices, offers, ads and reports every month. With full management, the website itself is free.' },
    ],
    services: ['shopify-store-development', 'mobile-app-development-company', 'ecommerce-store-management', 'ai-agents-chatbots'],
    cta: { title: 'Start selling across the Kingdom.', sub: 'Tell us about your products and cities. We reply with a plan for your store, payments and marketing.', button: 'Get my Saudi plan' },
  },
  {
    slug: 'ecommerce-agency-usa', kind: 'market', nav: 'United States', short: 'E-commerce and AI for US brands',
    title: 'E-commerce & AI Automation Agency, USA',
    description: 'Shopify development, outsourced store management, SEO and AI automation for US online brands. Subscribe monthly or pay once. Free website offer.',
    keyword: 'ecommerce agency USA', areaServed: ['United States'], variant: 'marketing',
    eyebrow: 'E-commerce & AI automation agency for US brands',
    h1: 'Your e-commerce team,', h1Accent: 'without US payroll.',
    sub: 'We build, manage and automate online stores for US brands. You get developers, marketers and store operators in one remote team, for a clear monthly or one-time price.',
    proof: ['US brands in our portfolio', 'Work moves forward overnight', 'Prices shown in USD'],
    main: {
      label: 'Built for the US market', title: 'What it takes', accent: 'to compete here.',
      cards: [
        { title: 'A checkout that converts', body: 'Shop Pay, PayPal, Apple Pay, Google Pay and pay-later options, with fewer steps between cart and order.' },
        { title: 'Google Shopping that works', body: 'Clean product feeds, correct shipping and tax settings, and campaigns measured on return on ad spend.' },
        { title: 'Sales tax and shipping zones', body: 'Shopify Tax settings by state and carrier rates for USPS, UPS and FedEx, set up with your accountant’s guidance.' },
        { title: 'Black Friday to the holidays', body: 'Landing pages, offers, email and stock checks ready before the busiest weeks of the year.' },
        { title: 'Accessible pages', body: 'Readable contrast, labels, alt text and keyboard use built in, so more people can shop with you.' },
        { title: 'Overnight progress', body: 'Send tasks at the end of your day. Our team works while you sleep, and updates are waiting in the morning.' },
      ],
    },
    included: {
      label: 'What we do for US brands', title: 'Grow sales,', accent: 'not headcount.',
      items: ['Shopify design, development and migration', 'Outsourced store management', 'E-commerce and Shopify SEO', 'Google Shopping and Meta ads', 'AI chatbots and support automation', 'Bulk product listing and AI content', 'Amazon and eBay management', 'Dedicated e-commerce specialists'],
    },
    cases: ['nfm-jackets', 'horeca-store'],
    faqs: [
      { q: 'How do you work with US time zones?', a: 'We are a remote team, about ten hours ahead of New York. We agree a fixed time for calls, and daily work is done overnight for you.' },
      { q: 'Have you worked with US stores before?', a: 'Yes. Our case studies include a US leather jacket brand and a commercial kitchen equipment retailer selling in the US.' },
      { q: 'Is AI automation a subscription or a one-time cost?', a: 'Both are available. A subscription covers building, running and improving it every month. A one-time project is paid once and handed over to you.' },
      { q: 'How do we share access safely?', a: 'Through Shopify collaborator access and partner access on Google and Meta. You do not share passwords, and you can remove us at any time.' },
    ],
    services: ['shopify-store-development', 'dedicated-ecommerce-team', 'seo-services', 'business-automation'],
    cta: { title: 'Add a full team to your store.', sub: 'Tell us what is slowing your store down. We reply with a plan, a price and a start date.', button: 'Get my US plan' },
  },
  {
    slug: 'ecommerce-agency-uk', kind: 'market', nav: 'United Kingdom', short: 'E-commerce and AI for UK retailers',
    title: 'E-commerce & AI Automation Agency, UK',
    description: 'Shopify stores, outsourced e-commerce management, SEO and AI automation for UK retailers. One remote team, clear prices and a free website offer.',
    keyword: 'ecommerce agency UK', areaServed: ['United Kingdom'], variant: 'store',
    eyebrow: 'E-commerce & AI automation agency for UK retailers',
    h1: 'Run your UK store', h1Accent: 'with one team.',
    sub: 'From store build to daily updates, SEO, ads and automation, we look after e-commerce for UK retailers so owners can focus on buying and customers.',
    proof: ['We run a UK department store online', 'Same-day working hours', 'Prices shown in GBP'],
    main: {
      label: 'Built for UK retail', title: 'The details', accent: 'UK shoppers notice.',
      cards: [
        { title: 'Familiar ways to pay', body: 'Cards, PayPal, Apple Pay, Google Pay, Klarna and Clearpay, tested on mobile before launch.' },
        { title: 'Clear delivery and returns', body: 'Royal Mail, Evri or DPD options, delivery dates and a returns page that covers the 14-day online cancellation right.' },
        { title: 'VAT-inclusive prices', body: 'Prices shown the way UK shoppers expect, with VAT settings checked against your accountant’s advice.' },
        { title: 'Privacy and cookies', body: 'Cookie consent and marketing opt-ins set up with UK GDPR in mind.' },
        { title: 'British English content', body: 'Product pages, guides and ads written in UK English, with the words your customers search for.' },
        { title: 'Seasonal trading', body: 'Black Friday, Christmas, Boxing Day, Mother’s Day and summer sales planned with stock and ads together.' },
      ],
    },
    included: {
      label: 'What we do for UK retailers', title: 'Everything your store', accent: 'needs each week.',
      items: ['Shopify rebuilds and redesigns', 'Weekly store management', 'Product and collection page SEO', 'Meta and Google ads', 'Social media and creatives', 'AI chatbot for customer questions', 'Stock, order and report automation', 'Marketplace management for Amazon and eBay'],
    },
    cases: ['chase-uk'],
    faqs: [
      { q: 'Do you work with UK businesses already?', a: 'Yes. We rebuilt and run the online store of Chase Department Stores UK. You can read the case study on this website.' },
      { q: 'Are you based in the UK?', a: 'No. We are a remote team, four to five hours ahead of the UK, so your morning messages are answered the same day.' },
      { q: 'Can I get a free website?', a: 'Yes. When we take over your full e-commerce management, we build the website with no separate fee. The terms are written in your proposal.' },
      { q: 'Is there a long contract?', a: 'No. Monthly services are month-to-month with no lock-in: cancel with 30 days’ written notice.' },
    ],
    services: ['ecommerce-store-management', 'shopify-store-development', 'ecommerce-marketing-agency', 'business-automation'],
    cta: { title: 'Take the daily work off your desk.', sub: 'Tell us about your shop. We reply with what we would fix first and what it costs.', button: 'Get my UK plan' },
  },
  {
    slug: 'ecommerce-agency-qatar', kind: 'market', nav: 'Qatar', short: 'E-commerce and AI for Qatar brands',
    title: 'E-commerce & AI Agency for Qatar',
    description: 'Online stores, e-commerce management, SEO and AI automation for businesses in Doha and across Qatar. English and Arabic, with a free website offer.',
    keyword: 'ecommerce agency Qatar', areaServed: ['Qatar'], variant: 'store',
    eyebrow: 'E-commerce & AI agency for Doha and Qatar',
    h1: 'Bring your Doha business', h1Accent: 'online, properly.',
    sub: 'We build, run and automate online stores for retailers, restaurant suppliers and service businesses in Qatar, in English and Arabic.',
    proof: ['English and Arabic stores', '2 hours ahead of Doha time', 'Prices shown in QAR'],
    main: {
      label: 'Built for Qatar', title: 'A small country', accent: 'with high standards.',
      cards: [
        { title: 'Same-day and next-day delivery', body: 'Short distances mean customers expect speed. We set delivery areas, cut-off times and slots around Doha and beyond.' },
        { title: 'Local payments', body: 'Debit and credit cards through a gateway that works in Qatar, Apple Pay and cash on delivery.' },
        { title: 'Two languages, one store', body: 'English and Arabic pages with right-to-left layout and QAR prices.' },
        { title: 'Orders on WhatsApp', body: 'Many customers prefer to message first. An AI assistant answers, takes details and hands over to your team.' },
        { title: 'Moments that matter', body: 'Ramadan, Garangao, Eid and National Day on 18 December, with offers and gift pages ready in time.' },
        { title: 'B2B catalogs', body: 'Quote requests and large product lists for suppliers to hotels, restaurants and offices.' },
      ],
    },
    included: {
      label: 'What we do for Qatar businesses', title: 'From first page', accent: 'to daily orders.',
      items: ['Shopify stores and business websites', 'Full e-commerce store management', 'SEO for Doha and Qatar searches', 'Google and Meta ads', 'WhatsApp AI chatbot', 'Order and invoice automation', 'Bulk product listing', 'Branding and creatives'],
    },
    cases: ['horeca-store'],
    faqs: [
      { q: 'Do you work with businesses in Doha remotely?', a: 'Yes. We work over WhatsApp, email and video calls, and we are two hours ahead of Doha.' },
      { q: 'Can customers order through WhatsApp and the website?', a: 'Yes. Your store can take orders directly, and a WhatsApp assistant can answer questions and collect order details for your team.' },
      { q: 'Can you manage everything after launch?', a: 'Yes. We can run products, prices, offers, marketing and reports every month. With full management, the website build is free.' },
      { q: 'Can AI automation be a monthly plan?', a: 'Yes. You can subscribe monthly or pay once for a fixed project. We quote both after a free review.' },
    ],
    services: ['website-development-company', 'shopify-store-development', 'ecommerce-store-management', 'business-automation'],
    cta: { title: 'Launch in Qatar with confidence.', sub: 'Tell us about your business. We reply with a store plan, timeline and price.', button: 'Get my Qatar plan' },
  },
];

export const offers = focusPages.filter(p => p.kind === 'offer');
export const markets = focusPages.filter(p => p.kind === 'market');
export const focusPage = (slug: string) => focusPages.find(p => p.slug === slug);
/** Offer cards shown under a service's related links. */
export const offersFor = (slug: string, group: string) =>
  slug === 'free-store-audit' ? [] : offers.filter(o => (o.slug === AI_PLANS ? group === 'automate' : ['operate', 'build'].includes(group) && o.services.includes(slug)));
