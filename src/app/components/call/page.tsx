// page.tsx
'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const CallSim = dynamic(() => import('./callSim'), { ssr: false });

export default function CallPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CallSim />
    </Suspense>
  );
}
