import { Suspense } from 'react';
import { OrderPortal } from '@/components/OrderPortal';
import { OrderView } from '@/components/OrderView';
import { getScenario } from '@/domain/scenarios';

export default function Page() {
  return (
    <Suspense fallback={<OrderView scenario={getScenario(undefined)} />}>
      <OrderPortal />
    </Suspense>
  );
}
