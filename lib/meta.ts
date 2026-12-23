/**
 * Search titles and descriptions for every page, written for buyers in any country.
 * Titles stay within 60 characters including " | ilyana Digital"; descriptions within 160.
 * Admin → SEO still overrides any of these.
 */
export type PageMeta = { title: string; description: string };

export const PAGE_META = {
  "/": { title: "E-commerce, Shopify & AI Services | ilyana Digital", description: "Build, grow and run your online store with one team: Shopify development, SEO, ads, store management and AI automation for brands in the US, UK, UAE and beyond." },
  "/services": { title: "E-commerce, Marketing & AI Services", description: "Websites, Shopify stores, apps, SEO, paid ads, store management and AI automation from one remote team. See every service, with clear scope and fixed prices." },
  "/pricing": { title: "Shopify, SEO & E-commerce Pricing", description: "See clear starting prices in USD for websites, Shopify stores, apps, SEO, ads, store management and AI chatbots. Fixed quote before work starts." },
  "/about": { title: "About Us: Built by E-commerce Operators", description: "Meet the team behind ilyana Digital: 9+ years building and running online stores in the UK, US and UAE, now helping brands worldwide build, grow and operate." },
  "/contact": { title: "Contact Us: Get a Free Consultation", description: "Tell us about your store, website or AI project. A senior lead replies on WhatsApp or email within 4 business hours, wherever in the world you are based." },
  "/work": { title: "Our Work: Shopify & E-commerce Stores", description: "See online stores we build, grow and run for retailers in the UK, US, UAE and Pakistan: Shopify rebuilds, SEO, ads, catalogs and marketplace management." },
  "/case-studies": { title: "E-commerce Case Studies & Results", description: "Read how we rebuilt Shopify stores, grew orders and managed large catalogs for retailers in the UK, US, UAE and Pakistan. Challenges, work done and results." },
  "/ai-automation": { title: "AI Automation Services for Business", description: "Save hours every week with AI chatbots, AI product content, workflow automation and custom AI tools, built around how your business works. Book a free review." },
  "/resources": { title: "E-commerce Resources, Guides & Free Audit", description: "Free store audit, practical e-commerce guides, clear pricing and straight answers to common questions about Shopify, SEO, ads and AI, all in one place." },
  "/blog": { title: "E-commerce, Shopify & AI Blog", description: "Practical guides to launching a Shopify store, growing online sales, improving SEO and using AI in e-commerce, written by people who run stores every day." },
  "/blog/shopify-store-launch-checklist": { title: "Shopify Launch Checklist: 25 Checks", description: "Launching a Shopify store? Use this 25-point checklist for payments, shipping, speed, SEO and tracking to find costly mistakes before you spend on ads." },
  "/blog/whatsapp-ai-chatbot-for-ecommerce": { title: "WhatsApp AI Chatbots for E-commerce", description: "What can a WhatsApp AI chatbot do for an online store? See how it handles order status, FAQs, leads and human handover, and where its limits are." },
  "/privacy-policy": { title: "Privacy Policy", description: "How ilyana Digital collects, uses, shares and protects your personal data, how long we keep it, and the rights you have over your own information." },
  "/terms-of-service": { title: "Terms of Service", description: "The terms for using our website and services: quotes, payments, monthly plans, intellectual property, warranty and how agreements with ilyana Digital can end." },
  "/refund-and-cancellation-policy": { title: "Refund & Cancellation Policy", description: "How refunds and cancellations work at ilyana Digital for fixed-price projects and monthly services, including notice periods and how to make a request." },
  "/cookie-policy": { title: "Cookie Policy", description: "Which cookies and similar tools the ilyana Digital website uses, why we use them, and how you can accept, reject or change your choices at any time." },
  "/disclaimer": { title: "Disclaimer", description: "Important information about the prices, estimates, illustrative examples, results and third-party content shown on the ilyana Digital website." },
} satisfies Record<string, PageMeta>;

export const metaFor = (path: string): PageMeta | undefined => (PAGE_META as Record<string, PageMeta>)[path];

/** Service pages: merged into the built-in service content (editable in Admin → Services). */
export const SERVICE_META: Record<string, PageMeta> = {
  "website-development-company": { title: "Website Development Company", description: "Get a fast, SEO-ready business website or landing page at a fixed price. Custom design, mobile-first build and tracking for companies worldwide, live in days." },
  "shopify-store-development": { title: "Shopify Store Development Services", description: "Launch a Shopify store that loads fast and sells. Custom design, product upload, payments, apps and SEO by a Shopify Partner serving the US, UK, UAE and beyond." },
  "mobile-app-development-company": { title: "Mobile App Development Company", description: "Turn your idea into an iOS and Android app from one codebase. React Native and Flutter development with a fixed quote and App Store and Google Play submission." },
  "branding-agency": { title: "Branding Agency: Logo & Brand Identity", description: "Look like a brand customers trust. Brand strategy, logo design, guidelines and social templates for new and growing businesses worldwide, at a fixed price." },
  "ui-ux-design": { title: "UI/UX Design Services for Web & Apps", description: "UI/UX design that turns visitors into customers. User research, wireframes, clickable prototypes and design systems for websites, online stores, apps and SaaS." },
  "digital-marketing-agency": { title: "Digital Marketing Agency for Growth", description: "SEO, Google Ads, Meta Ads and social media run as one growth plan. Get weekly reports, accounts in your own name and a team working across time zones." },
  "ecommerce-marketing-agency": { title: "E-commerce Marketing Agency", description: "Grow orders and repeat sales with Google Shopping, Meta catalog ads, email flows, product SEO and conversion work for Shopify and online stores worldwide." },
  "seo-services": { title: "E-commerce & Technical SEO Services", description: "SEO services that bring buyers, not just traffic. Technical fixes, Shopify and e-commerce SEO, content and links, with monthly reports on rankings and sales." },
  "google-ads-management": { title: "Google Ads Management & PPC Services", description: "Get more sales from your ad budget. Google Search, Shopping, Performance Max and YouTube campaigns with conversion tracking, weekly tuning and clear reports." },
  "social-media-marketing": { title: "Social Media Marketing Services", description: "Content plans, posts, reels, community replies and paid ads for Instagram, Facebook, TikTok and LinkedIn. Social media management built to bring you sales." },
  "content-creative": { title: "Content & Ad Creative Services", description: "Reels, ad creatives, social posts, product photo editing and website copy that stop the scroll and sell. Fresh, on-brand content for your store every month." },
  "ecommerce-store-management": { title: "Shopify Store Management Services", description: "Outsource your daily store work: product listings, inventory, prices, banners, sales and reports. A trained team runs your Shopify or online store each month." },
  "product-listing-catalog-management": { title: "Product Listing & Catalog Management", description: "Turn supplier files into clean, SEO-ready product pages. Bulk upload, content, attributes and image editing for Shopify, WooCommerce, Amazon and custom stores." },
  "marketplace-management": { title: "Amazon & eBay Marketplace Management", description: "Sell more on Amazon, eBay, Daraz and other marketplaces. Account setup, listing optimisation, campaigns, stock sync and account health, managed for you." },
  "free-store-audit": { title: "Free Shopify & E-commerce Store Audit", description: "Find out what is costing your store sales. Get a free 40-point audit of speed, SEO, conversion, tracking and listings, with a clear list of what to fix first." },
  "dedicated-ecommerce-team": { title: "Hire a Dedicated E-commerce Team", description: "Add trained e-commerce specialists, listing experts, designers and marketers without hiring in-house. They work only on your store, and we manage quality." },
  "ai-agents-chatbots": { title: "AI Chatbot Development for Business", description: "Answer customers 24/7 on WhatsApp and your website. AI chatbots and agents that reply to FAQs, track orders, capture leads and hand over to your team." },
  "ai-product-content": { title: "AI Product Descriptions at Scale", description: "Get SEO-ready titles, descriptions, attributes and meta tags for thousands of SKUs. Written with AI, checked by people and matched to your brand voice." },
  "business-automation": { title: "Business Process Automation Services", description: "Stop repeating manual work. We connect your store, CRM, sheets and couriers to automate orders, invoices, reports and follow-ups with fewer mistakes." },
  "custom-ai-tools-saas": { title: "Custom AI & SaaS Development Services", description: "Turn a business problem into working software. We design and build custom AI tools, dashboards, portals and SaaS products, from first idea to launch." },
};
