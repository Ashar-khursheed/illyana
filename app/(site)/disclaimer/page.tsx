import { LegalDoc, legalMetadata } from '@/components/site/LegalDoc';

export const revalidate = 3600;
export const generateMetadata = () => legalMetadata('disclaimer');

export default function Page() {
  return <LegalDoc slug="disclaimer" />;
}
