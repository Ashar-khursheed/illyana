import { Landing, steps } from '../landing-types';
import { SERVICE_META } from '../meta';

/**
 * Page copy supplied by ilyana Digital (Dec 2026). Each entry replaces the matching fields of the
 * built-in service page; anything not listed here (KPIs, commitment timeline, comparison table,
 * packages, animated scene) stays as it was. Price FAQs from the base page are kept after these FAQs.
 */
const MARKETING_PROMISES = ['You own your ad accounts and data', 'Weekly report', 'Month-to-month, no lock-in (30 days’ written notice)'];

export const copy: Record<string, Partial<Landing>> = {
  'website-development-company': {
    related: ['shopify-store-development', 'ui-ux-design', 'seo-services', 'ai-agents-chatbots'],
  },
  'mobile-app-development-company': {
    related: ['custom-ai-tools-saas', 'ui-ux-design', 'website-development-company'],
  },
  'branding-agency': {
    related: ['content-creative', 'website-development-company', 'social-media-marketing'],
  },
  'digital-marketing-agency': {
    proof: MARKETING_PROMISES,
    why: ['One partner for the full 360°: your store, content, ads and operations work together', 'We keep a 90-day growth plan so every month builds on the last', 'Reports straight from Google, Meta and your store'],
    related: ['seo-services', 'google-ads-management', 'social-media-marketing', 'content-creative', 'ecommerce-store-management'],
  },
  'ecommerce-marketing-agency': {
    proof: MARKETING_PROMISES,
    related: ['ecommerce-store-management', 'product-listing-catalog-management', 'google-ads-management', 'social-media-marketing'],
  },
  'shopify-store-development': {
    keyword: 'Shopify store development',
    h1: 'Shopify stores built to sell',
    h1Accent: 'from day one.',
    sub: 'We plan, design and launch your Shopify store, with your products, payments, shipping and tracking ready on launch day. Then we can run and grow it for you.',
    proof: ['Shopify Partner', '9+ years running online stores', 'Stores built and run in the UK, US and Middle East', 'Your store stays in your name'],
    deliverables: [
      'Store setup: plan, domain, settings, taxes, shipping zones and policies',
      'Theme setup and customisation, or a fully custom design',
      'Product upload: titles, descriptions, images, variants, collections and filters',
      'Payments: Shopify Payments, cards, PayPal, Apple Pay, local gateways and cash on delivery where available',
      'Shipping and courier apps, order and delivery notifications',
      'Apps: reviews, upsells, bundles, abandoned cart, email and SMS',
      'Speed optimisation and technical SEO (titles, meta, schema, sitemap)',
      'Tracking: GA4, Meta Pixel and Conversions API, Google Ads conversions',
      'Training video so your team can manage the store',
    ],
    framework: steps('How it works', 'Six steps from first call to a live store, with an option to keep us on to run and grow it.', [
      'Discovery call and store plan', 'Design approval', 'Build, products and apps', 'Testing: orders, payments, mobile and speed', 'Launch and training', 'Optional: monthly store management and marketing',
    ]),
    lists: [{ title: 'Packages at a glance', items: ['Starter: new stores, up to 50 products', 'Growth: growing brands, up to 300 products', 'Custom / Plus: large catalogs, B2B, custom features'] }],
    notes: [
      { title: 'Already on Shopify?', body: 'We also do redesigns, speed fixes, theme updates, app clean-up and migrations from WooCommerce, Wix or custom platforms.' },
      { title: 'Not sure what your store needs?', body: 'Get a free 40-point Shopify Store Audit.', href: '/free-store-audit', link: 'Get my free audit' },
    ],
    faqs: [
      { q: 'How long does it take?', a: 'Starter stores go live in 7–10 working days, Growth stores in 10–15 working days.' },
      { q: 'Who owns the store?', a: 'You do. The store, domain and all accounts are in your name.' },
      { q: 'Can you move my store from WooCommerce or another platform?', a: 'Yes, including products, customers and order history where possible.' },
      { q: 'What happens after launch?', a: 'You get free bug fixes for 30 days, then you can choose a care plan or monthly store management.' },
      { q: 'Do I need to buy a theme or apps?', a: 'Some stores need a paid theme or apps. We recommend only what you need and tell you the cost first.' },
    ],
    related: ['ecommerce-store-management', 'product-listing-catalog-management', 'ecommerce-marketing-agency', 'free-store-audit'],
    cta: { title: 'Start your Shopify store.', sub: 'Tell us about your products and we will send a store plan with a fixed price.', button: 'Start your Shopify store' },
  },

  'seo-services': {
    keyword: 'SEO services',
    eyebrow: 'E-commerce & Shopify SEO services',
    h1: 'Get found by buyers,',
    h1Accent: 'not just visitors.',
    sub: 'Our SEO services fix what stops Google from ranking your site, target the keywords your customers search, and build content and links that keep traffic growing month after month.',
    deliverables: [
      'Technical SEO audit and fixes: speed, Core Web Vitals, indexing, crawl errors, schema',
      'Keyword research and a keyword map for every important page',
      'On-page SEO: titles, meta descriptions, headings, internal links and image alt text',
      'E-commerce SEO: product and collection pages, filters, duplicate content and product schema',
      'Local SEO: Google Business Profile, local citations and reviews',
      'SEO content: blog posts and guides that answer what buyers search',
      'Link building from relevant, quality websites',
      'Monthly ranking, traffic and conversions report',
    ],
    lists: [{ title: 'Types of SEO we offer', items: ['E-commerce and Shopify SEO', 'Technical SEO', 'Local SEO', 'SEO for service businesses', 'SEO migrations and redesigns'] }],
    framework: steps('How it works', 'A clear monthly rhythm: fix the foundations first, then build content and links that compound.', [
      'Free SEO audit', 'Keyword and content plan', 'Technical fixes', 'On-page and content work every month', 'Links, reporting and next steps',
    ]),
    why: ['Led by a team that has run SEO for large product catalogs and online stores', 'We fix the website ourselves, not just send a report', 'Reports show traffic, leads and sales, not just rankings'],
    faqs: [
      { q: 'How long does SEO take?', a: 'Most sites see early movement in 2–3 months and stronger results in 4–6 months.' },
      { q: 'Do you guarantee first position on Google?', a: 'No honest SEO company can. We guarantee the work, the reporting and clear progress.' },
      { q: 'Do you do SEO for Shopify stores?', a: 'Yes, Shopify SEO is one of our specialties. We work on collection and product pages, filters and duplicate URLs, product schema, internal links and store speed, and we make the fixes inside your store ourselves.' },
      { q: 'Is there a long contract?', a: 'No long contract. It’s month-to-month with no lock-in: cancel with 30 days’ written notice. SEO usually needs 3–6 months to show strong results, so we recommend giving it that time.' },
    ],
    notes: [
      { title: 'Shopify SEO', body: 'For Shopify stores we optimise collection and product pages, clean up filters and duplicate URLs, add product schema and improve theme speed.', href: '/shopify-store-development', link: 'Shopify store development' },
    ],
    related: ['google-ads-management', 'content-creative', 'product-listing-catalog-management', 'shopify-store-development'],
    cta: { title: 'Get a free SEO audit.', sub: 'We check your site and send the fixes that will move rankings and sales first.', button: 'Get a free SEO audit' },
  },

  'google-ads-management': {
    keyword: 'Google Ads management',
    h1: 'Google Ads that',
    h1Accent: 'pay for themselves.',
    sub: 'Our Google Ads management and PPC services put your products and services in front of people who are ready to buy, and keep every rupee or dollar of ad spend accountable.',
    deliverables: [
      'Google Ads account audit and setup',
      'Search campaigns with keyword research and ad copy',
      'Google Shopping and Performance Max for online stores',
      'Product feed setup and optimisation in Google Merchant Center',
      'YouTube and Display remarketing',
      'Conversion tracking with GA4, Google Tag Manager and Enhanced Conversions',
      'Landing page recommendations to raise conversion rates',
      'Weekly optimisation and a monthly report on cost per lead, ROAS and sales',
    ],
    framework: steps('How it works', 'Tracking first, then spend. Every week we keep what works and cut what doesn’t.', [
      'Account audit or setup', 'Tracking fixed first', 'Campaigns launched', 'Weekly bid, keyword and ad testing', 'Scale what works, cut what doesn’t',
    ]),
    why: ['Tracking set up before we spend a cent', 'Ad accounts stay in your name', 'We also improve the landing pages and store, so clicks turn into sales'],
    faqs: [
      { q: 'Is ad spend included in your fee?', a: 'No. You pay Google directly; our fee covers management.' },
      { q: 'What budget do I need?', a: 'We recommend a starting budget based on your market and goals during the free audit.' },
      { q: 'Do you manage Microsoft (Bing) Ads too?', a: 'Yes, on request.' },
      { q: 'Will I own the account?', a: 'Yes. The account is yours; we work through partner access.' },
    ],
    related: ['seo-services', 'ecommerce-marketing-agency', 'social-media-marketing', 'content-creative'],
    cta: { title: 'Get a free Google Ads audit.', sub: 'We review your account or plan and show where budget is wasted and where to scale.', button: 'Get a free Google Ads audit' },
  },

  'product-listing-catalog-management': {
    keyword: 'product listing services',
    h1: 'Thousands of products.',
    h1Accent: 'Zero messy listings.',
    sub: 'Our product listing and catalog management services turn supplier catalogs, price sheets and spec sheets into clean, complete, SEO-ready product pages, uploaded to your store and checked twice before they go live.',
    proof: ['Large catalogs of technical and commercial products', 'Written listing guidelines for every client', 'Two-step quality check', 'Daily progress sheet'],
    pains: [
      { title: 'Missing and wrong data', body: 'Missing attributes, wrong specs and copy-pasted supplier text cost you sales and make filters stop working.' },
      { title: 'Inconsistent, blurry listings', body: 'Inconsistent titles and blurry images make the store look careless and rank poorly on Google.' },
      { title: 'Nobody owns it', body: 'Listing is slow, detailed work. Most stores fall behind because nobody is responsible for it.' },
    ],
    deliverables: [
      'Bulk product upload: Shopify, WooCommerce, Amazon, Daraz and custom platforms, by CSV, API or admin panel',
      'Product data research: specs, dimensions, materials and features from supplier catalogs, PDFs and manufacturer websites',
      'Attribute and filter mapping, so filters, comparisons and Google Shopping feeds work',
      'SEO product content: titles, descriptions, key features, meta titles and descriptions, in UK or US English',
      'Image editing: background removal, white background, resizing, cropping, compression, SEO file names and alt text',
      'Variants, collections and tags set up correctly',
      'Manufacturer documents: spec sheets, manuals and warranty documents attached per SKU',
      'Price and stock updates from your price lists',
      'Two-step quality check against the source data and your guideline before go-live',
    ],
    lists: [
      { title: 'Platforms', items: ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce', 'Amazon', 'eBay', 'Daraz', 'Laravel and custom platforms'] },
      { title: 'Industries we know', items: ['Commercial kitchen and restaurant equipment', 'Fashion and apparel', 'Home and kitchen', 'Baby and kids', 'Beauty and health', 'Electronics and B2B products'] },
    ],
    framework: steps('How it works', 'A written guideline and a free sample first, so bulk work is right the first time.', [
      'You send your product data, supplier catalog or price sheet', 'We create a written listing guideline with you (titles, tone, attributes, image style)', 'We list 10 sample products for your approval', 'Bulk upload starts, with a daily progress sheet you can check any time', 'Two-step quality check, then a final QC report and handover',
    ]),
    priceNote: 'Per SKU (based on complexity) or a monthly listing team for ongoing work.',
    faqs: [
      { q: 'Which platforms do you work on?', a: 'Shopify, WooCommerce, Magento, BigCommerce, Amazon, eBay, Daraz and custom platforms.' },
      { q: 'Can you work from PDFs, price sheets and spec sheets?', a: 'Yes. Turning messy supplier data into clean listings is our specialty.' },
      { q: 'How do you keep quality at high volume?', a: 'A written guideline for every client, a 10-product sample before bulk work, and a two-step quality check.' },
      { q: 'How many products can you list per day?', a: 'It depends on the product and detail needed; we agree a daily target after the sample.' },
      { q: 'Do you use AI?', a: 'Yes, for speed. Every product is still checked by a person against the source data.' },
      { q: 'Can you write in UK or US English?', a: 'Yes, we follow your market’s spelling and style.' },
    ],
    related: ['ai-product-content', 'ecommerce-store-management', 'marketplace-management', 'seo-services'],
    cta: { title: 'Send us 10 products.', sub: 'We’ll list them as a free sample, so you can see the quality before bulk work starts.', button: 'Get 10 free sample listings' },
  },

  'ecommerce-store-management': {
    keyword: 'e-commerce store management',
    h1: 'Your store, run like a full-time team,',
    h1Accent: 'for less than one hire.',
    sub: 'Our e-commerce store management services take care of the daily work on your Shopify or online store: new products, sales, banners, inventory, apps and reports, so you can focus on buying, branding and growth.',
    deliverables: [
      'New product listings every month (titles, descriptions, images, variants, SEO meta)',
      'Price, stock and inventory updates',
      'Landing page optimisation for Meta and Google Ads',
      'Sale, discount and promo code setup for every campaign',
      'Homepage banners, collections and menu updates',
      'Shopify app and theme management',
      'Payment, checkout and policy checks to keep the store compliant',
      'Monthly performance report and next month’s plan',
    ],
    framework: steps('How it works', 'One shared board, written guidelines and a quality check before anything goes live.', [
      'Store audit and onboarding', 'We agree your listing and design guidelines', 'Daily and weekly tasks through one shared board', 'Quality check before anything goes live', 'Monthly report and planning call',
    ]),
    why: ['We have run online stores in the UK, US and Middle East for years', 'Written guidelines so every product looks the same', 'Two-step quality check', 'One point of contact'],
    who: 'Shopify and online store owners in the UK, US and UAE who want reliable outsourced e-commerce operations, and growing brands that don’t want to hire an in-house team.',
    notes: [{ title: 'Need a full-time person instead?', body: 'Get a trained specialist who works only on your store, managed by us.', href: '/dedicated-ecommerce-team', link: 'See Dedicated E-commerce Team' }],
    faqs: [
      { q: 'Which platforms do you manage?', a: 'Shopify, WooCommerce and custom stores.' },
      { q: 'How do I send tasks?', a: 'Through a shared task board, email or WhatsApp.' },
      { q: 'How many products can you add each month?', a: 'It depends on your plan; we agree a monthly quota upfront.' },
      { q: 'Is there a long contract?', a: 'No long contract. It’s month-to-month with no lock-in: cancel with 30 days’ written notice.' },
    ],
    related: ['dedicated-ecommerce-team', 'product-listing-catalog-management', 'marketplace-management', 'ecommerce-marketing-agency'],
    cta: { title: 'Get a free store audit.', sub: 'We review your store and show what we would take off your plate first.', button: 'Get a free store audit' },
  },

  'marketplace-management': {
    keyword: 'marketplace management services',
    h1: 'Sell more on Amazon, Daraz and eBay,',
    h1Accent: 'without the daily hassle.',
    sub: 'Our marketplace management services handle your seller accounts end to end: listings that rank, campaigns that sell, stock that stays in sync and account health that stays green.',
    deliverables: [
      'Seller account setup and verification support',
      'Listing optimisation: keyword-rich titles, bullet points, descriptions, images and attributes',
      'Bulk product upload and catalog clean-up',
      'Sponsored ads and marketplace campaigns (Amazon PPC, Daraz Sponsored Solutions)',
      'Vouchers, flash sales and mega-campaign participation',
      'Stock and price sync between your website and every marketplace',
      'Account health: policy compliance, reviews, ratings and return rates',
      'Monthly sales report with next month’s plan',
    ],
    lists: [{ title: 'Marketplaces we manage', items: ['Amazon', 'eBay', 'Daraz', 'Noon', 'Walmart', 'Etsy', 'Other regional marketplaces on request'] }],
    framework: steps('How it works', 'Fix the account and catalog first, then grow with listings, ads and campaigns.', [
      'Free marketplace audit', 'Account and catalog fixes', 'Listing optimisation', 'Ads and campaigns', 'Weekly checks and a monthly growth report',
    ]),
    why: ['Years of hands-on work across more than a dozen online marketplaces', 'One team for your website and marketplaces, so stock, prices and content always match', 'Clear monthly reporting'],
    who: 'Brands that want to start selling on marketplaces, and sellers whose sales or account health have stalled.',
    faqs: [
      { q: 'Which marketplaces do you manage?', a: 'Amazon, eBay, Daraz, Noon, Walmart, Etsy and more.' },
      { q: 'Can you fix a suspended or restricted account?', a: 'We help with appeals and compliance fixes, but the final decision is the marketplace’s.' },
      { q: 'Do you manage marketplace ads?', a: 'Yes, including Amazon PPC and Daraz sponsored ads. Ad spend is paid directly to the marketplace.' },
      { q: 'Can you sync my website stock with marketplaces?', a: 'Yes, through apps or a custom integration.' },
    ],
    related: ['product-listing-catalog-management', 'ecommerce-store-management', 'business-automation'],
    cta: { title: 'Contact ilyana Digital for more details.', sub: 'Tell us where you sell today and where you want to grow.', button: 'Talk to us about marketplaces' },
  },

  'dedicated-ecommerce-team': {
    keyword: 'hire e-commerce team',
    h1: 'Your own e-commerce team,',
    h1Accent: 'without the hiring headache.',
    sub: 'Get e-commerce specialists from our own team, already trained in our processes and approved by us before they join your business. They work only on your store, every working day, while we manage and quality-check their work. Need more people? We can add them within 2–4 working days.',
    proof: ['From our own trained team', 'Extra people in 2–4 working days', 'Quality-checked by us', 'Month-to-month, no lock-in'],
    lists: [{ title: 'Roles you can hire', items: ['E-commerce Specialist', 'Product Listing / Catalog Specialist', 'Image Editor', 'Content Writer', 'Marketplace Manager', 'Social Media Executive', 'Performance Marketer', 'Shopify Developer', 'Virtual Assistant for online stores'] }],
    framework: steps('How it works', 'Your specialist works in your tools as part of your team; we handle training, quality and cover.', [
      'Tell us the role, tasks and working hours you need', 'We assign a specialist from our own team, already trained and approved by us', 'They work in your tools (Shopify, Slack, WhatsApp, Sheets) as part of your team', 'A team lead on our side checks quality and reports to you weekly', 'Need more people or a replacement? We add trained, approved specialists within 2–4 working days',
    ]),
    why: ['Specialists come from our own trained and approved team', 'Extra people within 2–4 working days', 'One monthly fee, no recruitment or HR costs', 'Trained in our processes and listing guidelines', 'Quality checks and backup cover included', 'Hours that overlap with your business day', 'Month-to-month, no lock-in (scale up, down or cancel with 30 days’ written notice)'],
    who: 'Online stores in the UK, US and UAE that want offshore support at a lower cost, and growing brands that need help but are not ready to hire in-house.',
    faqs: [
      { q: 'Is the person full-time on my business?', a: 'Yes, for full-time plans. Part-time plans are also available.' },
      { q: 'Who manages them?', a: 'We do. You give direction; we handle training, quality and attendance.' },
      { q: 'What if it doesn’t work out?', a: 'We replace the person at no extra cost.' },
    ],
    related: ['ecommerce-store-management', 'product-listing-catalog-management', 'marketplace-management'],
    cta: { title: 'Tell us the role you need.', sub: 'Share the tasks and hours, and we will propose the right specialist.', button: 'Tell us the role you need' },
  },

  'free-store-audit': {
    nav: 'Shopify Store Audit',
    short: 'Free 40-point store review',
    keyword: 'free Shopify store audit',
    eyebrow: 'Free store audit',
    h1: 'Find out what’s stopping your store from selling more.',
    h1Accent: 'Free.',
    sub: 'We check your store on 40 points and send you a clear report with the fixes that will make the biggest difference, ranked by impact.',
    proof: ['40 points in 6 areas', 'No payment details', 'Report within 3 working days'],
    deliverables: [
      'Speed and mobile: page speed, Core Web Vitals, mobile layout, image sizes, apps slowing the store',
      'SEO: titles and meta, product and collection SEO, indexing, broken links, structured data',
      'Conversion: homepage, product pages, trust signals, reviews, checkout friction, cart abandonment',
      'Tracking: GA4, Meta Pixel and Conversions API, Google Ads conversions, consent banner',
      'Catalog: product titles, descriptions, images, variants, filters, collections',
      'Marketing: email and SMS flows, retargeting, offers, social links',
    ],
    notes: [
      { title: 'Free audit', body: 'A short report with your top 10 issues and quick wins, plus a 20-minute call.' },
      { title: 'Detailed audit (paid)', body: 'The full 40-point report with screenshots, priority list and a 90-day action plan. If you hire us within 30 days, the fee is adjusted against your first invoice.' },
    ],
    faqs: [
      { q: 'Is it really free?', a: 'Yes. No payment details, no obligation.' },
      { q: 'Do you need access to my store?', a: 'No. The free audit uses only what is public. For the detailed audit we may ask for read-only access.' },
      { q: 'Only Shopify?', a: 'No. We audit WooCommerce and custom stores too.' },
    ],
    related: ['shopify-store-development', 'ecommerce-store-management', 'seo-services'],
    form: 'audit',
    cta: { title: 'Request your free audit.', sub: 'Send your store link. Your audit will be in your inbox within 3 working days.', button: 'Request my free audit' },
  },

  'social-media-marketing': {
    keyword: 'social media marketing services',
    h1: 'Social media that sells,',
    h1Accent: 'not just posts.',
    sub: 'Our social media management services plan, create, post and promote your content on Instagram, Facebook, TikTok and LinkedIn, then measure what turns followers into customers.',
    deliverables: [
      'Social media strategy and a monthly content calendar',
      'Posts, carousels, stories and reels designed in your brand style',
      'Captions, hashtags and posting at the best times',
      'Paid social: Meta (Facebook and Instagram) ads and TikTok ads, with retargeting',
      'Influencer and UGC coordination on request',
      'Monthly report: reach, engagement, leads and sales from social',
    ],
    lists: [{ title: 'Platforms', items: ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube Shorts', 'Pinterest'] }],
    framework: steps('How it works', 'Plan, create, approve, post and promote, then learn from the numbers every month.', [
      'Brand and competitor review', 'Content strategy and calendar', 'Content created and approved', 'Posting, community management and ads', 'Monthly review and next month’s plan',
    ]),
    why: ['Content and ads run by one team, so posts and campaigns tell the same story', 'Built for e-commerce: product posts, launches and sales that drive orders, not just likes', 'Linked to your store analytics, so you see real sales'],
    who: 'Online stores and brands that need consistent social media marketing without hiring an in-house team.',
    faqs: [
      { q: 'How many posts do I get each month?', a: 'It depends on the plan; most brands start with 12–20 posts and 4–8 reels a month.' },
      { q: 'Is ad spend included?', a: 'No. Ad spend is paid directly to Meta or TikTok; our fee covers management and creatives.' },
      { q: 'Can you work with my designer or photographer?', a: 'Yes. We can use your content or create it for you.' },
    ],
    related: ['content-creative', 'ecommerce-marketing-agency', 'digital-marketing-agency'],
    cta: { title: 'Get a free social media audit.', sub: 'We review your pages and ads and show what to post, promote and stop.', button: 'Get a free social media audit' },
  },

  'content-creative': {
    keyword: 'content creation services',
    h1: 'Content that stops the scroll',
    h1Accent: 'and sells.',
    sub: 'From social posts and reels to ad creatives, product images and website copy, we create the content your brand needs every week, in one consistent style.',
    deliverables: [
      'Social media posts, carousels and stories',
      'Short videos and reels (scripts, editing, captions)',
      'Ad creatives for Meta, TikTok and Google',
      'Product photo editing: background removal, retouching, resizing, white-background and lifestyle images',
      'Copywriting: website pages, product descriptions, blogs, emails and ad copy',
      'Seasonal campaign creatives (sales, launches, holidays)',
      'Brand templates so every post looks consistent',
    ],
    framework: steps('How it works', 'A monthly calendar, drafts for your approval, and a review of what performed best.', [
      'Brand and goals brief', 'Monthly content calendar', 'Drafts for approval', 'Final files delivered or posted', 'Monthly review of what performed best',
    ]),
    who: 'E-commerce brands that need fresh content every week, and businesses running ads that need new creatives to keep costs down.',
    faqs: [
      { q: 'Do you shoot photos and videos?', a: 'We edit and design from your photos and clips, and can arrange shoots on request.' },
      { q: 'Can I get content only, without management?', a: 'Yes. Content can be a one-off pack or a monthly plan.' },
      { q: 'Who owns the content?', a: 'You do, once it is paid for.' },
    ],
    related: ['social-media-marketing', 'ai-product-content', 'ecommerce-marketing-agency'],
    cta: { title: 'Get a sample content plan for your brand.', sub: 'Tell us your goals and we will draft a month of content ideas.', button: 'Get a sample content plan' },
  },

  'ui-ux-design': {
    keyword: 'UI/UX design services',
    h1: 'Design that people understand',
    h1Accent: 'in seconds.',
    sub: 'We design websites, online stores, mobile apps and business software that look good, feel simple and help your customers do what they came for: buy, book or get in touch.',
    deliverables: ['User and competitor research', 'User journeys and site maps', 'Wireframes', 'High-fidelity UI design in Figma', 'Clickable prototypes', 'Mobile-first and responsive layouts', 'Design systems (colours, type, components)', 'Accessibility checks (WCAG)', 'Developer-ready handoff'],
    lists: [{ title: 'What we design', items: ['Websites and landing pages', 'Shopify and e-commerce stores', 'Mobile apps (iOS and Android)', 'Dashboards, portals and internal tools', 'Redesigns of existing products'] }],
    framework: steps('How it works', 'Research and wireframes before pixels, so the final design solves the right problem.', [
      'Discovery call and goals', 'Research and user journeys', 'Wireframes for approval', 'Final UI design and prototype', 'Handoff to development (ours or yours)',
    ]),
    who: 'Brands launching a new product, stores with low conversion rates, and teams whose software is hard to use.',
    faqs: [
      { q: 'Can you design only, without development?', a: 'Yes. You get Figma files and a developer-ready handoff.' },
      { q: 'Do you redesign existing websites and apps?', a: 'Yes. We start with a UX audit of what is not working.' },
      { q: 'How many revisions do I get?', a: 'Each proposal states the revision rounds; usually 2 per stage.' },
      { q: 'Will the design work on mobile?', a: 'Every design is mobile-first and tested on common screen sizes.' },
    ],
    related: ['website-development-company', 'shopify-store-development', 'mobile-app-development-company'],
    cta: { title: 'Get a free UX review of your website.', sub: 'We point out what confuses visitors and what to fix first.', button: 'Get a free UX review' },
  },

  'ai-agents-chatbots': {
    nav: 'AI Agents & Chatbots',
    keyword: 'AI chatbot development',
    h1: 'An AI assistant that answers your customers',
    h1Accent: '24/7.',
    sub: 'We build AI chatbots and agents that reply instantly on WhatsApp, your website, Instagram and Messenger, trained on your products, prices and policies, so your team only handles what really needs a person.',
    deliverables: [
      'Answer product, price, delivery and return questions',
      'Track orders and share delivery status',
      'Capture leads and book calls or appointments',
      'Recommend products and send links to buy',
      'Collect complaints and create support tickets',
      'Hand over to a human, with the full chat history',
      'Internal agents for your team: search documents, draft replies, update sheets and CRM',
    ],
    lists: [{ title: 'Where it works', items: ['WhatsApp Business', 'Website chat', 'Instagram and Facebook Messenger', 'Shopify and WooCommerce', 'Google Sheets, CRM and helpdesk tools'] }],
    framework: steps('How it works', 'Trained on your real questions and data, tested with real chats, improved every month.', [
      'We map your top customer questions', 'Train the assistant on your data', 'Connect it to your store and tools', 'Test with real chats', 'Go live and improve every month',
    ]),
    faqs: [
      { q: 'Will it give wrong answers?', a: 'It answers only from your approved information, and passes anything else to your team.' },
      { q: 'Can it speak Urdu or Arabic?', a: 'Yes. It can reply in the customer’s language.' },
      { q: 'Is customer data safe?', a: 'We use business-grade AI services and only the data the chatbot needs.' },
    ],
    related: ['ai-automation', 'business-automation', 'ai-product-content', 'custom-ai-tools-saas'],
    cta: { title: 'See a demo chatbot for your business.', sub: 'Share your website and top questions; we will show how the assistant would answer.', button: 'See a demo chatbot' },
  },

  'ai-product-content': {
    nav: 'AI Product Content at Scale',
    keyword: 'AI product descriptions',
    h1: 'Thousands of product pages.',
    h1Accent: 'Written in days, not months.',
    sub: 'We turn supplier catalogs, spec sheets and messy product data into clean, SEO-ready product content, using AI for speed and people for accuracy.',
    deliverables: ['Product titles', 'Descriptions and key features', 'Attributes and filter values', 'SEO meta titles and descriptions', 'Collection and category copy', 'Alt text for images', 'Translations'],
    framework: steps('How it works', 'AI drafts every SKU; people check facts, specs and brand rules before you get the file.', [
      'You share your product data, catalogs or spec sheets', 'We agree a content guideline (tone, format, keywords)', 'Our AI pipeline drafts content for every SKU', 'Our team checks facts, specs and brand rules', 'You get a ready-to-upload file (Shopify CSV or your format), or we upload it for you',
    ]),
    why: ['Built from real catalog work on thousands of commercial products', 'Same style across every SKU', 'Facts checked against source data', 'Much lower cost per SKU than manual writing'],
    faqs: [
      { q: 'Will Google penalise AI content?', a: 'Google ranks helpful, accurate content however it is made. Every page is reviewed by a person for accuracy.' },
      { q: 'How many SKUs can you handle?', a: 'From 50 to 50,000+.' },
      { q: 'Can you work with PDFs and spec sheets?', a: 'Yes. That is our specialty.' },
    ],
    related: ['product-listing-catalog-management', 'ai-automation', 'seo-services'],
    cta: { title: 'Get 10 sample product pages free.', sub: 'Send 10 products and see the quality before you commit.', button: 'Get 10 free sample pages' },
  },

  'business-automation': {
    keyword: 'business process automation',
    h1: 'Stop doing the same task',
    h1Accent: 'twice.',
    sub: 'We find the repetitive work in your business (copying data, sending updates, making reports) and automate it, so your team saves hours every week and makes fewer mistakes.',
    deliverables: [
      'New orders to Google Sheets, CRM or your accounting software',
      'Courier booking and tracking updates to customers',
      'Lead capture from ads, forms and WhatsApp into your CRM, with instant follow-up',
      'Daily and weekly sales, stock and ad reports sent to your inbox or WhatsApp',
      'Invoices, payment reminders and receipts',
      'Stock and price sync between your website and marketplaces',
      'Approvals and task assignments for your team',
    ],
    lists: [{ title: 'Tools we connect', items: ['Shopify', 'WooCommerce', 'Google Workspace', 'WhatsApp Business', 'Meta and Google Ads', 'HubSpot and other CRMs', 'Slack', 'Courier and payment APIs', 'n8n, Make and Zapier, or custom code'] }],
    framework: steps('How it works', 'We map the steps, estimate the hours saved, then build, test and train.', [
      'Free process review call', 'We map the steps and estimate hours saved', 'Build and test the automation', 'Train your team', 'Monitor and improve',
    ]),
    faqs: [
      { q: 'Do I need new software?', a: 'Usually not. We connect the tools you already use.' },
      { q: 'What if something breaks?', a: 'Automations include error alerts, and care plans cover fixes.' },
      { q: 'How fast is it?', a: 'Simple automations go live in days; larger workflows in 2–4 weeks.' },
    ],
    related: ['ai-automation', 'ai-agents-chatbots', 'custom-ai-tools-saas', 'marketplace-management'],
    cta: { title: 'Book a free automation review.', sub: 'We find the tasks that take the most time and show what can run on its own.', button: 'Book a free automation review' },
  },

  'custom-ai-tools-saas': {
    nav: 'Custom AI Tools & SaaS',
    keyword: 'custom AI tools',
    h1: 'Have a problem?',
    h1Accent: 'We’ll build the tool that solves it.',
    sub: 'When ready-made software doesn’t fit, we build your own: internal tools, AI-powered apps, client portals, dashboards and full SaaS products, designed around how your business really works.',
    deliverables: [
      'AI tools that read, write, sort and check data for your team',
      'Internal tools and admin panels',
      'Dashboards that pull data from all your systems into one view',
      'Client and vendor portals',
      'SaaS products and MVPs, ready for paying users',
      'Integrations and APIs between your existing systems',
    ],
    framework: steps('How it works', 'Discovery and a prototype before any big build, then short sprints with weekly demos.', [
      'Discovery: we understand the problem and the users', 'Scope, prototype and fixed quote', 'Build in short sprints with weekly demos', 'Launch, test and train', 'Support and new features as you grow',
    ]),
    why: ['We run e-commerce operations ourselves, so we build tools that solve real day-to-day problems', 'Fixed scope and price', 'Your custom code belongs to you once fully paid', 'Weekly progress you can see'],
    faqs: [
      { q: 'I only have an idea. Can you help?', a: 'Yes. We start with a short discovery and prototype before any big build.' },
      { q: 'Who owns the software?', a: 'You do, including the source code, once paid.' },
      { q: 'Can you add AI to software we already have?', a: 'Yes, through integrations and APIs.' },
    ],
    related: ['ai-automation', 'business-automation', 'ai-agents-chatbots', 'ui-ux-design'],
    cta: { title: 'Tell us your problem.', sub: 'We’ll suggest the tool that solves it, with a prototype before any big build.', button: 'Tell us your problem' },
  },
};

/** Apply the supplied copy to a built-in service page. */
/** Doc copy and search titles/descriptions win over the base page. */
export function withCopy(l: Landing): Landing {
  const m = SERVICE_META[l.slug];
  const c: Partial<Landing> = { ...copy[l.slug], ...(m ? { metaTitle: m.title, metaDescription: m.description } : {}) };
  const priceFaqs = c.faqs ? l.faqs.filter(f => /cost|price|much/i.test(f.q) && !c.faqs!.some(x => x.q === f.q)) : [];
  return { ...l, ...c, faqs: c.faqs ? [...c.faqs, ...priceFaqs] : l.faqs, cta: { ...l.cta, ...c.cta } };
}
