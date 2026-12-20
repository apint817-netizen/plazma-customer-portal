import type { DemoScenarioId, ScenarioState } from './order';

export const SCENARIOS: ScenarioState[] = [
  {
    id: 'received',
    label: 'Заявка получена',
    processingStatus: 'received',
    processedCount: 0,
    paymentStatus: 'not_billed',
    invoiceAvailable: false,
  },
  {
    id: 'matching',
    label: 'Идёт подбор',
    processingStatus: 'matching',
    processedCount: 4,
    paymentStatus: 'not_billed',
    invoiceAvailable: false,
  },
  {
    id: 'partial',
    label: 'Текущая заявка',
    processingStatus: 'partial',
    processedCount: 9,
    paymentStatus: 'unpaid',
    invoiceAvailable: true,
  },
  {
    id: 'paid',
    label: 'Счёт оплачен',
    processingStatus: 'partial',
    processedCount: 9,
    paymentStatus: 'paid',
    invoiceAvailable: true,
  },
];

export const DEFAULT_SCENARIO: DemoScenarioId = 'partial';

export function getScenario(id: string | null | undefined): ScenarioState {
  const found = SCENARIOS.find((s) => s.id === id);
  return found ?? SCENARIOS.find((s) => s.id === DEFAULT_SCENARIO)!;
}
