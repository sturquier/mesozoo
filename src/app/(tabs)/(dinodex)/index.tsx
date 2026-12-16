import { useRouter } from 'expo-router';
import { type ReactElement } from 'react';

import { TaxonGrid } from '@/features/dinodex';

export default function DinodexRoute(): ReactElement {
  const router = useRouter();

  return (
    <TaxonGrid
      onSelect={(id) => router.push({ pathname: '/taxon/[id]', params: { id: String(id) } })}
    />
  );
}
