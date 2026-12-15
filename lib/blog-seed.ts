import { bothPrices } from './catalog';

/** Starter articles so the blog is useful from day one; editable in the admin panel. */
export const blogSeed = [
  {
    slug: 'shopify-store-launch-checklist',
    title: 'Shopify Store Launch Checklist: 25 Things to Check Before You Go Live',
    excerpt: 'Payments, COD, couriers, speed, SEO and tracking — the checklist we use before every Shopify launch, so your first ads actually convert.',
    tags: 'shopify, e-commerce, checklist',
    body: `Launching a Shopify store is exciting — and it is the moment most mistakes happen. Ads go live, traffic arrives, and a broken checkout or missing pixel quietly burns the budget. This is the checklist we use before every launch.

## Payments and checkout

- Place a real test order with every payment method you offer.
- Enable cash on delivery if your market expects it, and add an order-confirmation step to reduce failed deliveries.
- Connect a courier app so orders can be booked and tracked without copy-paste.
- Check that taxes, shipping zones and free-shipping thresholds are correct.

## Product pages

- Every product has a clear title, at least 4 good images and a description that answers size, material and delivery questions.
- Variants (size, colour) are set up as variants, not separate products.
- Collections and filters help people find products in two clicks.
- Reviews are visible on product pages.

## Speed

- Remove apps you do not use — each one can add scripts to every page.
- Compress large images and use the theme's responsive image settings.
- Test your homepage and a product page on a mobile connection, not office Wi-Fi.

## SEO basics

- Unique page titles and meta descriptions for the homepage, collections and top products.
- Clean URLs and no duplicate product pages.
- Submit your sitemap in Google Search Console.

## Tracking

- GA4 e-commerce events (view item, add to cart, purchase) fire exactly once.
- Meta Pixel and Conversions API are connected and deduplicated.
- Your cookie banner and privacy policy are live.

## Trust

- Contact details, WhatsApp, return and refund policies are easy to find.
- Shipping times are stated honestly on product pages and at checkout.

## After launch

Watch the first 50 orders closely: where people drop off, which payment methods they choose and how many COD orders fail. Small fixes in week one save months of wasted ad spend.

Want a second pair of eyes? Our free 40-point Shopify store audit checks all of this and more. A full Shopify starter store build starts at ${bothPrices('shopify-starter')}.`,
  },
  {
    slug: 'whatsapp-ai-chatbot-for-ecommerce',
    title: 'WhatsApp AI Chatbots for E-commerce: What They Can (and Can’t) Do',
    excerpt: 'Order status, FAQs, lead capture and human handover — a practical guide to using an AI agent on WhatsApp without annoying your customers.',
    tags: 'ai, whatsapp, chatbot, e-commerce',
    body: `Customers message online stores on WhatsApp all day: "Price?", "Is this in stock?", "Where is my order?". Answering fast sells more — but answering every message by hand does not scale. An AI agent can help, if it is set up carefully.

## What an AI agent does well

- **Answers repeat questions instantly** — prices, sizes, delivery times, return policy.
- **Shares order status** when connected to your store or courier.
- **Captures leads** — name, number and what they want — and saves them to a sheet or CRM.
- **Works after hours**, on weekends and during big sales.

## Where people must stay in control

- **Complaints and refunds** should go to a person, with the conversation so far.
- **Custom orders and negotiations** need human judgement.
- **Anything the AI is not sure about** should be handed over, not guessed.

## How to set one up well

1. Write down your top 30 questions and your policies in plain language.
2. Decide the handover rules: which topics, which words, and which hours.
3. Connect order and tracking data so answers are real, not generic.
4. Test with real past conversations before going live.
5. Review conversations every month and improve the answers.

## Privacy

Share only the data each task needs, tell customers they are chatting with an assistant, and use business settings that stop AI providers from training on your customers' messages where available.

## Cost

A WhatsApp or website AI chatbot with FAQs, order status, lead capture and handover starts at ${bothPrices('chatbot')}. Most stores see the value in hours saved within the first month.`,
  },
];
