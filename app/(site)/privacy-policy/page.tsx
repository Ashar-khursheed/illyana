import { LegalDoc, legalMetadata } from '@/components/site/LegalDoc';

export const revalidate = 3600;
export const generateMetadata = () => legalMetadata('privacy-policy');

export default function Page() {
  return <LegalDoc slug="privacy-policy" />;
}
