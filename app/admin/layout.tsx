import type { Metadata } from 'next';
import { Suspense } from 'react';
import './admin.css';
import { Toast } from '@/components/admin/Toast';

export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s · ilyana admin' },
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <div className="ad">
      {children}
      <Suspense><Toast /></Suspense>
    </div>
  );
}
