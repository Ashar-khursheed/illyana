import { LegalDoc, legalMetadata } from '@/components/site/LegalDoc';

export const revalidate = 3600;
export const generateMetadata = () => legalMetadata('terms-of-service');

export default function Page() {
  return <LegalDoc slug="terms-of-service" />;
}
