'use client';

import { Suspense } from 'react';
import ScanQ from './ScanQ';  // Your QR component

export const dynamic = 'force-dynamic';

export default function ScanQRPage() {
  return (
    <Suspense fallback={<p>Loading QR Scanner...</p>}>
      <ScanQ />
    </Suspense>
  );
}
