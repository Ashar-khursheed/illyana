import { LegalDoc, legalMetadata } from '@/components/site/LegalDoc';

export const revalidate = 3600;
export const generateMetadata = () => legalMetadata('refund-and-cancellation-policy');

export default function Page() {
  return <LegalDoc slug="refund-and-cancellation-policy" />;
}
