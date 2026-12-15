/** @type {import('next').NextConfig} */
const moved = {
  '/free-audit': '/free-store-audit',
  '/shopify-store-audit': '/free-store-audit',
  '/ui-ux-design-agency': '/ui-ux-design',
  '/content-creative-agency': '/content-creative',
  '/ai-chatbot-development': '/ai-agents-chatbots',
  '/custom-ai-tools': '/custom-ai-tools-saas',
};

const nextConfig = {
  reactStrictMode: true,
  // Old service URLs keep their Google rankings by redirecting permanently.
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
