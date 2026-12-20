'use client';

import { useSearchParams } from 'next/navigation';
import { getScenario } from '@/domain/scenarios';
import { OrderView } from '@/components/OrderView';

export function OrderPortal() {
  const params = useSearchParams();
  const scenario = getScenario(params.get('demo') ?? undefined);
  return <OrderView scenario={scenario} />;
}
