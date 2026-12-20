import type { ProcessingStatus, PaymentStatus } from './order';

export const PROCESSING_STEPS: {
  code: ProcessingStatus;
  title: string;
  description: string;
}[] = [
  { code: 'received', title: 'Заявка получена', description: 'Заявка зарегистрирована в учётной системе' },
  { code: 'matching', title: 'Подбираем товары', description: 'Менеджер ищет предложения поставщиков' },
  { code: 'partial', title: 'Предложение готово частично', description: 'Часть товаров подобрана, доступны цены и счёт' },
  { code: 'ready', title: 'Предложение готово', description: 'Все позиции подобраны, итоговая стоимость известна' },
  { code: 'fulfillment', title: 'Готовим к отгрузке', description: 'Согласованные товары готовятся к отправке' },
  { code: 'shipped', title: 'Заказ отгружен', description: 'Товары переданы в доставку' },
];

export function processingTitle(code: ProcessingStatus): string {
  return PROCESSING_STEPS.find((s) => s.code === code)?.title ?? code;
}

export function stepIndex(code: ProcessingStatus): number {
  return PROCESSING_STEPS.findIndex((s) => s.code === code);
}

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  not_billed: 'Счёт ещё не выставлен',
  unpaid: 'Ожидает оплаты',
  paid: 'Оплачен',
};
