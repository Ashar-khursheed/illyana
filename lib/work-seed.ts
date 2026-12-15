/**
 * Portfolio and case studies supplied by ilyana Digital (Dec 2026).
 * Portfolio cards are editable in Admin → Pages → Work; case studies live here.
 */

export type WorkItem = {
  title: string;
  client: string;
  category: string;
  summary: string;
  result: string;
  url: string;
  image: string;
  /** Market line, e.g. "United Kingdom". */
  market?: string;
  /** Country codes for the flags on the card, e.g. "GB" or "US AE". */
  flags?: string;
  engagement?: string;
  tags?: string[];
  /** Anchor on /case-studies, e.g. "chase-uk". */
  caseStudy?: string;
};

export const defaultWork: WorkItem[] = [
  {
    client: 'Chase Department Stores UK',
    title: 'A full 360° e-commerce partner for a UK department store.',
    market: 'United Kingdom', flags: 'GB', engagement: '360° e-commerce partner (ongoing)', category: 'Department store',
    tags: ['Store rebuild', 'Payment gateway', 'Product uploads', 'Collection pages', 'Policy pages', 'SEO', 'Speed optimisation', 'Landing pages', 'Social media management', 'Meta ads', 'Performance marketing', 'Creatives & content', 'Offer planning'],
    summary: 'We rebuilt the Shopify store from the ground up, integrated the payment gateway and manage payment issues with Shopify. We upload every product, build collection pages, wrote all policy pages, and run store-wide SEO and speed optimisation. We also run social media, Meta ads and performance marketing, build ad landing pages, create all creatives and content, and plan and launch offers across the store and social media.',
    result: '', url: '', image: '', caseStudy: 'chase-uk',
  },
  {
    client: 'Chase Department Stores Pakistan',
    title: 'Store, SEO and growth for a leading Pakistani department store.',
    market: 'Pakistan', flags: 'PK', engagement: '360° e-commerce partner', category: 'Department store',
    tags: ['Store rebuild', 'Payment gateway', 'Product uploads', 'Collection pages', 'Policy pages', 'SEO', 'Speed optimisation', 'Landing pages', 'Creatives & content', 'Offer planning'],
    summary: 'The same end-to-end e-commerce work as Chase UK: store rebuild, payment gateway, product and collection management, policy pages, SEO, speed optimisation, landing pages, creatives, content and offer planning.',
    result: '', url: '', image: '', caseStudy: 'chase-pakistan',
  },
  {
    client: 'NFM Jackets',
    title: 'Building and growing a US leather jacket brand online.',
    market: 'United States', flags: 'US', engagement: '360° e-commerce partner (ongoing)', category: 'Fashion',
    tags: ['Store build', 'Payment gateway', 'Product uploads', 'Collection pages', 'Policy pages', 'SEO', 'Speed optimisation', 'Landing pages', 'Social media management', 'Meta ads', 'Performance marketing', 'Creatives & content', 'Offer planning'],
    summary: 'A full 360° service for a US fashion brand: store, products, SEO, speed, social media, Meta ads, performance marketing, creatives, content and offers, all run by one team.',
    result: '', url: '', image: '', caseStudy: 'nfm-jackets',
  },
  {
    client: 'The Horeca Store (USA) & Horeca Store UAE',
    title: 'Catalog, SEO and creatives for a commercial kitchen equipment retailer in two markets.',
    market: 'United States & UAE', flags: 'US AE', engagement: 'Catalog, SEO and creative operations', category: 'Commercial kitchen equipment',
    tags: ['Product uploads', 'Brand research', 'SEO', 'Image editing', 'Infographic images', 'Website banners', 'Brand page banners'],
    summary: 'We upload products across the full website, research which brands to add and list them after approval, and run SEO for the product catalog. We edit product images, create infographic images, and design website and brand page banners.',
    result: '', url: '', image: '', caseStudy: 'horeca-store',
  },
  {
    client: 'The Mothercare PK & Swiss Miss PK',
    title: 'Online stores plus 30+ marketplace shops for two baby and lifestyle brands.',
    market: 'Pakistan', flags: 'PK', engagement: 'E-commerce operations and marketplace growth', category: 'Baby care & lifestyle',
    tags: ['Store build', 'Payment gateway', 'Product uploads', 'Collection pages', 'Policy pages', 'Speed optimisation', 'Creatives & content', 'Offer planning', 'Marketplace management'],
    summary: 'We built and run the online stores, from products, collections and policy pages to creatives, content and offers. We also created and manage shops on 30+ marketplaces, including Daraz, KraveMart, PandaMart, Dvago and Dawai.pk.',
    result: '', url: '', image: '', caseStudy: 'mothercare-swiss-miss',
  },
];

export type CaseStudy = {
  id: string;
  client: string;
  heading: string;
  snapshot: string[];
  challenge: string;
  didIntro?: string;
  did: string[];
  /** Big result numbers; the block is hidden while empty. */
  results: { value: string; label: string }[];
  services: { label: string; href?: string }[];
  quote?: { text: string; by: string };
  cta: { text: string; href: string };
};

const svc = {
  shopify: { label: 'Shopify Store Development', href: '/shopify-store-development' },
  store: { label: 'Store Management', href: '/ecommerce-store-management' },
  seo: { label: 'SEO Services', href: '/seo-services' },
  social: { label: 'Social Media Marketing', href: '/social-media-marketing' },
  digital: { label: 'Digital Marketing', href: '/digital-marketing-agency' },
  content: { label: 'Content & Creative', href: '/content-creative' },
  listing: { label: 'Product Listing & Catalog Management', href: '/product-listing-catalog-management' },
  aiContent: { label: 'AI Product Content at Scale', href: '/ai-product-content' },
  marketplace: { label: 'Marketplace Management', href: '/marketplace-management' },
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'chase-uk',
    client: 'Chase Department Stores UK',
    heading: 'One team running a UK department store online, end to end.',
    snapshot: ['Chase Department Stores', 'United Kingdom', 'Department store (fashion, home, kids)', 'Shopify', 'Ongoing 360° partnership'],
    challenge: 'The store needed a full rebuild, steady product and collection updates, clear policies, working payments, and marketing that brings in sales, without hiring a large in-house team.',
    did: [
      'Rebuilt the Shopify store from the ground up, with a faster, cleaner design.',
      'Integrated the payment gateway and now manage payment issues with Shopify on the client’s behalf.',
      'Run the catalog: upload every product and build SEO-friendly collection pages.',
      'Researched and wrote all policy pages (shipping, returns, privacy, terms).',
      'Store-wide SEO and speed optimisation for products, collections and pages.',
      'Marketing: social media management, Meta ads and performance marketing, with landing pages built for ads.',
      'Creatives and content: all ad, social and product creatives and copy, made in-house with AI-assisted workflows.',
      'Offers: we plan seasonal offers, get approval, then launch them on the store and social media.',
    ],
    results: [
      { value: '1,000', label: 'products live' },
      { value: '65%', label: 'faster page load' },
      { value: '60%', label: 'growth in organic traffic' },
      { value: '2 days', label: 'to restore Shopify Payments after appeal' },
      { value: '100%', label: 'growth in online orders' },
    ],
    services: [svc.shopify, svc.store, svc.seo, svc.social, svc.digital, svc.content],
    cta: { text: 'Want one team to run your store? Get a free store audit', href: '/free-store-audit' },
  },
  {
    id: 'chase-pakistan',
    client: 'Chase Department Stores Pakistan',
    heading: 'Bringing a leading department store online, the right way.',
    snapshot: ['Chase Department Stores', 'Pakistan', 'Department store', 'Shopify', 'E-commerce partner'],
    challenge: 'A large retail brand needed an online store that matches its in-store reputation: fast, easy to shop, with correct products, prices and offers.',
    did: ['Store rebuild', 'Payment gateway integration and payment support', 'Product uploads and collection pages', 'Policy pages', 'Store-wide SEO', 'Speed optimisation', 'Landing pages', 'Creatives and content', 'Offer planning and launch'],
    results: [
      { value: '30,000+', label: 'products live' },
      { value: '100%', label: 'growth in online orders' },
      { value: '100%', label: 'faster page load' },
    ],
    services: [svc.shopify, { label: 'CMS website migration' }, svc.store, svc.seo, svc.content],
    cta: { text: 'Get a free store audit', href: '/free-store-audit' },
  },
  {
    id: 'horeca-store',
    client: 'Horeca Store (USA & UAE)',
    heading: 'Thousands of commercial kitchen products, listed right, in two markets.',
    snapshot: ['Horeca Store', 'United States & UAE', 'Commercial kitchen and restaurant equipment', 'Custom platform', 'Ongoing catalog partner'],
    challenge: 'Technical products with long spec sheets, many brands to choose from, and a catalog that must be accurate, searchable and good-looking in two markets.',
    did: [
      'Brand research: we find which brands should be added, get approval, then list them.',
      'Product uploads across the full website, with specs and attributes from supplier data.',
      'Catalog SEO: titles, descriptions and meta for every product and category.',
      'Image editing and infographic images that explain key features at a glance.',
      'Website and brand page banners designed in-house.',
    ],
    results: [
      { value: '60,000+', label: 'SKUs listed' },
      { value: '300', label: 'brands added' },
    ],
    services: [svc.listing, svc.seo, svc.content, svc.aiContent],
    cta: { text: 'Have a big catalog? Send us 10 products for a free sample', href: '/product-listing-catalog-management#contact' },
  },
  {
    id: 'mothercare-swiss-miss',
    client: 'The Mothercare PK & Swiss Miss PK',
    heading: 'Two brands, two online stores, 30+ marketplace shops.',
    snapshot: ['The Mothercare PK & Swiss Miss PK', 'Pakistan', 'Baby care and lifestyle', 'E-commerce operations and marketplace growth'],
    challenge: 'Customers shop in many places. The brands needed their own online stores plus a presence on every major marketplace, with products, prices and stock kept the same everywhere.',
    did: [
      'Built and run both online stores: products, collections, policy pages, payments, speed, creatives, content and offers.',
      'Opened and set up shops on 30+ marketplaces, including Daraz, KraveMart, PandaMart, Dvago and Dawai.pk.',
      'Kept listings consistent across the stores and every marketplace.',
    ],
    results: [
      { value: '30+', label: 'marketplace shops live' },
      { value: '250+', label: 'products listed' },
      { value: '40%', label: 'of sales from marketplaces' },
      { value: '100%', label: 'growth in online orders' },
    ],
    services: [svc.store, svc.marketplace, svc.listing, svc.content],
    cta: { text: 'Want to sell on more marketplaces? Get a free marketplace audit', href: '/marketplace-management#contact' },
  },
  {
    id: 'nfm-jackets',
    client: 'NFM Jackets (USA)',
    heading: 'Building a US leather jacket brand online, with one team for everything.',
    snapshot: ['NFM Jackets', 'United States', 'Fashion (leather jackets)', 'Ongoing 360° partnership'],
    challenge: 'A growing fashion brand selling to US customers needed a store, products, marketing and creatives that work together, without managing several agencies and freelancers.',
    didIntro: 'The same 360° service as Chase UK:',
    did: [
      'Store build and payment gateway setup, with payment issues handled for the client.',
      'Products and collection pages: every product uploaded with SEO-ready content.',
      'Policy pages, store-wide SEO and speed optimisation.',
      'Marketing: social media management, Meta ads and performance marketing, with landing pages for ads.',
      'Creatives and content for ads, social media and products, made in-house.',
      'Offers: planned, approved by the client, then launched on the store and social media.',
    ],
    results: [
      { value: '1,500+', label: 'products live' },
      { value: '100%', label: 'growth in orders' },
    ],
    services: [svc.shopify, svc.store, svc.seo, svc.social, svc.digital, svc.content],
    cta: { text: 'Launching a fashion brand in the US? Get a free store audit', href: '/free-store-audit' },
  },
];

export const platforms = ['Shopify', 'WooCommerce', 'Laravel', 'Daraz', 'Amazon', 'Google Ads', 'Meta Ads', 'TikTok Ads'];
