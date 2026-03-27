'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BrowseRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/explore');
  }, [router]);
  return (
    <div className="max-w-content mx-auto px-4 py-section text-center text-muted-foreground">
      Redirecting to Explore…
    </div>
  );
}
